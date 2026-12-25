# Accessibility

Atlas aims to meet WCAG 2.2 level AA for core learning journeys. This page records what is built and what has been checked.

## Built-in features

- Semantic landmarks: skip link, header, main, navigation, complementary regions where relevant.
- Every interactive control is a real button, link, input or radio with an accessible name and visible focus outline.
- Colour contrast: dark navy text on white or pale surfaces; status is never shown by colour alone (labels and icons are always included).
- Text size control (Standard, Larger, Largest), easy-read font (Atkinson Hyperlegible) and high-contrast mode, saved locally.
- Reduced motion: Atlas respects the device `prefers-reduced-motion` setting and has its own Reduce motion switch that stops character and particle animations.
- Keyboard use: logical tab order, focus styles, dialogs with close buttons, forms with labels and error messages.
- Questions use real form controls: option buttons with `role="radio"` and `aria-checked` (single choice), `role="checkbox"` and `aria-checked` (multi-select), labelled inputs and a word counter.
- Speech is optional. Every spoken line is also shown as text. Voice mode can be set to "Speak when requested" or "Muted".
- Reading support: short paragraphs, headings, worked examples, vocabulary cards and transcripts for explainer scenes.
- Tutor panel dialog is labelled, opens on request without taking over the page, moves focus to its question box when opened, closes with Escape, and returns focus to the floating button.

## How accessibility was checked

- Manual keyboard and DOM inspection of the main pages during development with the browser tools.
- Automated content tests check that every question is well formed (valid options, answers in range, mark schemes present, unique ids).
- Narrow viewport and mobile layout were checked in the browser preview; the tutor button offset at mobile widths was corrected after the independent audit so it clears the two-row lesson navigation at 390 px.

## Not yet checked

- Full screen-reader testing with NVDA, JAWS, VoiceOver and TalkBack on real devices.
- Automated axe-core or Lighthouse accessibility audits.
- Formal WCAG 2.2 AA conformance audit by an independent tester.
- Users with cognitive or motor disabilities testing the flows end to end.

If something is hard to use, treat that as a bug. Record it with the page, the device and the assistive technology used.
