import type { Block, Question } from '../content/types';
import { getTutor } from '../data/tutors';
import { getSubject } from '../data/subjects';
import type { PracticeItem, TutorRequest, TutorResponse } from './types';

/**
 * The offline Atlas Tutor.
 * Deterministic, zero-cost and always available. It builds explanations only from the
 * verified lesson, topic and question content in front of the learner — never from thin air.
 */

export function answerTextForQuestion(q: Question): string {
  switch (q.type) {
    case 'mcq':
      return q.options[q.answer] ?? '—';
    case 'multi':
      return q.answers.map((i) => q.options[i]).join('; ');
    case 'truefalse':
      return q.answer ? 'True' : 'False';
    case 'match':
      return q.left.map((l, i) => `${l} → ${q.right[q.pairs[i]] ?? '—'}`).join('; ');
    case 'order':
      return q.correctOrder.map((i) => q.items[i]).join(' → ');
    case 'fill':
      return q.blanks.map((b, i) => `Gap ${i + 1}: ${b.answers[0] ?? '—'}`).join('; ');
    case 'numeric':
      return `${q.answer}${q.unit ? ` ${q.unit}` : ''}`;
    case 'written':
    case 'extended':
      return q.modelAnswer;
    default:
      return '—';
  }
}

function blocksOfType(blocks: Block[] | undefined, type: Block['type']): string[] {
  if (!blocks) return [];
  const out: string[] = [];
  for (const b of blocks) {
    if (b.type === type) {
      if (b.type === 'text') out.push(b.text);
      else if (b.type === 'key' || b.type === 'tip') out.push(b.text);
    }
  }
  return out;
}

function exampleFromLesson(req: TutorRequest): string | undefined {
  const lesson = req.context.lesson;
  if (!lesson) return undefined;
  for (const page of lesson.pages) {
    for (const block of page.blocks ?? []) {
      if (block.type === 'example') {
        return `Worked example — ${block.title}: ${block.steps.join(' ')}${block.answer ? ` Answer: ${block.answer}` : ''}`;
      }
    }
  }
  return undefined;
}

function collectPractice(req: TutorRequest, limit = 3): PracticeItem[] {
  const topic = req.context.topic;
  const items: PracticeItem[] = [];
  const seen = new Set<string>([req.context.question?.id ?? '']);
  const add = (q: Question) => {
    if (items.length >= limit || seen.has(q.id)) return;
    seen.add(q.id);
    const model = answerTextForQuestion(q);
    items.push({
      prompt: q.prompt,
      answer: model.length > 220 ? `${model.slice(0, 217)}…` : model,
      explanation: q.explanation,
    });
  };
  // Prefer flashcards as quick recall prompts, then original questions from the topic.
  for (const c of req.context.lesson?.flashcards ?? []) {
    if (items.length >= limit) break;
    items.push({ prompt: c.front, answer: c.back, explanation: 'Flashcard from this lesson. Say the answer aloud before you check.' });
  }
  for (const lesson of topic?.lessons ?? []) {
    for (const page of lesson.pages) for (const q of page.questions ?? []) add(q);
  }
  for (const q of topic?.booster ?? []) add(q);
  return items;
}

function explain(req: TutorRequest): string {
  const { lesson, topic, course } = req.context;
  if (!lesson) {
    if (topic) {
      return `This topic is “${topic.title}”. ${topic.description} Key goals: ${topic.objectives.slice(0, 3).join(' ')} Open the first lesson to start learning it step by step.`;
    }
    return 'Pick a lesson and I can explain it in small steps, give you a hint, or make extra practice for you. I use the Atlas lesson content, so everything I say comes from the course you are studying.';
  }
  const pages = lesson.pages;
  const keyPoints = pages.flatMap((p) => blocksOfType(p.blocks, 'key')).slice(0, 2);
  const tips = pages.flatMap((p) => blocksOfType(p.blocks, 'tip')).slice(0, 1);
  const parts: string[] = [];
  parts.push(`Let’s look at “${lesson.title}” together.`);
  parts.push(`Your goal: ${lesson.objective}`);
  if (keyPoints.length > 0) {
    parts.push(`Remember: ${keyPoints.join(' ')}`);
  } else {
    const firstText = pages.flatMap((p) => blocksOfType(p.blocks, 'text'))[0];
    if (firstText) parts.push(firstText.replace(/\*\*/g, '').slice(0, 260));
  }
  const example = exampleFromLesson(req);
  if (example) parts.push(example);
  if (tips.length > 0) parts.push(`Tip: ${tips[0]}`);
  if (req.context.weakTopics && req.context.weakTopics.length > 0) {
    parts.push(`You have found “${req.context.weakTopics[0]}” tricky recently, so go slowly and check each step.`);
  }
  parts.push('Tell me which step is unclear and I will break it down further.');
  void topic;
  void course;
  return parts.join(' ');
}

function hint(req: TutorRequest): string {
  const q = req.context.question;
  if (q?.hint) return `Here is a hint, not the answer: ${q.hint}`;
  const lesson = req.context.lesson;
  if (lesson) {
    const tips = lesson.pages.flatMap((p) => blocksOfType(p.blocks, 'tip'));
    if (tips.length > 0) return `Here is a hint, not the answer: ${tips[0]}`;
  }
  return 'Here is a hint, not the answer: re-read the question and underline exactly what it asks. Then name the idea from the lesson that it reminds you of. Try one step, and check it against the worked example.';
}

function feedback(req: TutorRequest): string {
  const q = req.context.question;
  const explanation = q?.explanation ?? 'Look again at the key idea in the lesson.';
  if (req.context.markCorrect) {
    return `Well done — that is right. ${explanation}`;
  }
  return `Good try. Mistakes are part of learning. ${explanation} Read that once more, then try the practice again or open the booster set for this topic.`;
}

function plan(req: TutorRequest): string {
  const weak = req.context.weakTopics ?? [];
  if (weak.length === 0) {
    return 'Here is a simple plan for today: review your due flashcards first, then take a short mixed quick quiz. Little and often beats one long session. You choose when to stop — missing a day is never a problem.';
  }
  const first = weak[0];
  const second = weak.slice(1, 2)[0];
  return `Here is my suggestion. Spend about ten minutes on “${first}” first, because it is your weakest topic right now. Read the key idea, then do a short practice set.${second ? ` After that, do five minutes on “${second}”.` : ''} Finish with your due flashcards. If you feel tired, one step is enough for today.`;
}

function practiceText(req: TutorRequest): string {
  const items = collectPractice(req, 3);
  if (items.length === 0) return 'This lesson has no extra practice questions yet. Try the checkpoint or ask for an explanation instead.';
  return `Try these ${items.length} quick questions. Say or write your answer before you reveal it.`;
}

export function offlineTutor(req: TutorRequest): TutorResponse {
  const tutor = getTutor(req.tutorId);
  void getSubject;
  void tutor;
  let mode = req.mode;
  const msg = (req.message ?? '').toLowerCase();
  if (mode === 'chat') {
    if (/\b(hint|stuck|help me start)\b/.test(msg)) mode = 'hint';
    else if (/\b(practi[cs]e|quiz|test me|more questions?)\b/.test(msg)) mode = 'practice';
    else if (/\b(plan|revis|schedule|what should i (do|study))\b/.test(msg)) mode = 'plan';
    else if (/\b(check|correct|wrong|mistake|feedback)\b/.test(msg) && req.context.question) mode = 'feedback';
    else mode = 'explain';
  }

  switch (mode) {
    case 'hint':
      return { tutorId: req.tutorId, source: 'offline', text: hint(req) };
    case 'feedback':
      return { tutorId: req.tutorId, source: 'offline', text: feedback(req) };
    case 'plan':
      return { tutorId: req.tutorId, source: 'offline', text: plan(req) };
    case 'practice': {
      const practice = collectPractice(req, 3);
      return { tutorId: req.tutorId, source: 'offline', text: practiceText(req), practice };
    }
    default:
      return { tutorId: req.tutorId, source: 'offline', text: explain(req) };
  }
}
