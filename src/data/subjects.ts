import type { SubjectDef } from '../curriculum/types';

/** Subject catalogue metadata used across all four nations. */
export const SUBJECTS: SubjectDef[] = [
  { id: 'maths', name: 'Mathematics', short: 'Maths', tutorId: 'felix', color: '#F26B21', soft: '#FFE9D6', icon: 'maths', description: 'Number, algebra, geometry, data and problem solving.' },
  { id: 'english', name: 'English', short: 'English', tutorId: 'lex', color: '#E8A23A', soft: '#FFF0D2', icon: 'english', description: 'Reading, writing, speaking and listening.' },
  { id: 'english-literature', name: 'English Literature', short: 'English Lit', tutorId: 'lex', color: '#C98A2E', soft: '#FBEFD8', icon: 'english', description: 'Poetry, prose and drama, studied closely.' },
  { id: 'science', name: 'Science', short: 'Science', tutorId: 'ivy', color: '#4DBB6C', soft: '#DEF7E5', icon: 'science', description: 'Biology, chemistry and physics working together.' },
  { id: 'biology', name: 'Biology', short: 'Biology', tutorId: 'ivy', color: '#4DBB6C', soft: '#DEF7E5', icon: 'biology', description: 'Living organisms and how they work.' },
  { id: 'chemistry', name: 'Chemistry', short: 'Chemistry', tutorId: 'newton', color: '#2E9BE8', soft: '#DDF1FF', icon: 'chemistry', description: 'Matter, atoms, reactions and materials.' },
  { id: 'physics', name: 'Physics', short: 'Physics', tutorId: 'volt', color: '#7A5AE6', soft: '#EAE3FF', icon: 'physics', description: 'Energy, forces, waves, electricity and space.' },
  { id: 'computing', name: 'Computing', short: 'Computing', tutorId: 'byte', color: '#3F78E0', soft: '#DFE9FF', icon: 'computing', description: 'Algorithms, programming, data and computer systems.' },
  { id: 'geography', name: 'Geography', short: 'Geography', tutorId: 'terra', color: '#E8673C', soft: '#FFE4D8', icon: 'geography', description: 'Places, landscapes, people and environments.' },
  { id: 'history', name: 'History', short: 'History', tutorId: 'chronos', color: '#7FA04A', soft: '#EEF4DC', icon: 'history', description: 'People, events and evidence from the past.' },
  { id: 'art', name: 'Art & Design', short: 'Art', tutorId: 'pixel', color: '#2BA8A0', soft: '#DDF5F2', icon: 'art', description: 'Drawing, painting, colour and design.' },
  { id: 'music', name: 'Music', short: 'Music', tutorId: 'melody', color: '#8B5CF6', soft: '#ECE7FF', icon: 'music', description: 'Listening, performing and composing.' },
  { id: 'french', name: 'French', short: 'French', tutorId: 'mira', color: '#E0453C', soft: '#FFE1DE', icon: 'languages', description: 'Speak, read and understand French.' },
  { id: 'spanish', name: 'Spanish', short: 'Spanish', tutorId: 'mira', color: '#E0453C', soft: '#FFE1DE', icon: 'languages', description: 'Speak, read and understand Spanish.' },
  { id: 'welsh', name: 'Welsh', short: 'Welsh', tutorId: 'mira', color: '#D6453D', soft: '#FFE1DE', icon: 'languages', description: 'Cymraeg: speak, read and understand Welsh.' },
  { id: 'languages', name: 'Modern Languages', short: 'Languages', tutorId: 'mira', color: '#E0453C', soft: '#FFE1DE', icon: 'languages', description: 'Modern languages: French, Spanish and more.' },
  { id: 're', name: 'Religious Education', short: 'RE', tutorId: 'sage', color: '#3D8C6B', soft: '#DFF3EA', icon: 're', description: 'Beliefs, ethics and worldviews.' },
  { id: 'rmps', name: 'Religious, Moral and Philosophical Studies', short: 'RMPS', tutorId: 'sage', color: '#3D8C6B', soft: '#DFF3EA', icon: 're', description: 'Beliefs, morality and philosophy.' },
  { id: 'business', name: 'Business', short: 'Business', tutorId: 'penny', color: '#D9772E', soft: '#FFEAD8', icon: 'business', description: 'Enterprise, marketing, finance and operations.' },
  { id: 'economics', name: 'Economics', short: 'Economics', tutorId: 'sterling', color: '#946130', soft: '#F2E6DA', icon: 'economics', description: 'Markets, money, choices and the economy.' },
  { id: 'psychology', name: 'Psychology', short: 'Psychology', tutorId: 'echo', color: '#7C8DB5', soft: '#E7ECF7', icon: 'psychology', description: 'How minds and behaviour work.' },
  { id: 'sociology', name: 'Sociology', short: 'Sociology', tutorId: 'socrates', color: '#C9975B', soft: '#F8EBD9', icon: 'sociology', description: 'Society, inequality and social change.' },
  { id: 'pe', name: 'Physical Education', short: 'PE', tutorId: 'dash', color: '#E8B323', soft: '#FFF3CF', icon: 'pe', description: 'Movement, training, health and sport.' },
  { id: 'dt', name: 'Design & Technology', short: 'D&T', tutorId: 'sketch', color: '#5B84C4', soft: '#E1ECFA', icon: 'dt', description: 'Designing, making and evaluating products.' },
  { id: 'drama', name: 'Drama', short: 'Drama', tutorId: 'nova', color: '#2B7FD4', soft: '#DCEBFF', icon: 'drama', description: 'Performing, devising and theatre skills.' },
  { id: 'media', name: 'Media Studies', short: 'Media', tutorId: 'nova', color: '#2B7FD4', soft: '#DCEBFF', icon: 'media', description: 'Film, television, online and print media.' },
  { id: 'citizenship', name: 'Citizenship', short: 'Citizenship', tutorId: 'civic', color: '#334A7A', soft: '#E0E7F4', icon: 'citizenship', description: 'Democracy, rights, law and taking action.' },
  { id: 'llw', name: 'Learning for Life and Work', short: 'LLW', tutorId: 'civic', color: '#334A7A', soft: '#E0E7F4', icon: 'citizenship', description: 'Employability, citizenship and personal development.' },
  { id: 'world-around-us', name: 'The World Around Us', short: 'World Around Us', tutorId: 'terra', color: '#E8673C', soft: '#FFE4D8', icon: 'geography', description: 'Science, geography and history in the world around us.' },
  { id: 'technologies', name: 'Technologies', short: 'Technologies', tutorId: 'sketch', color: '#5B84C4', soft: '#E1ECFA', icon: 'dt', description: 'Computing science, design and technology.' },
];

export const SUBJECT_MAP: Record<string, SubjectDef> = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));

export function getSubject(id: string | undefined): SubjectDef {
  return (id && SUBJECT_MAP[id]) || SUBJECT_MAP.maths;
}
