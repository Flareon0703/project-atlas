import type { Course } from './types';
import { applyExpansions } from './expansions';
import { engKs2Maths } from './maths-ks2';
import { engKs3Maths } from './maths-ks3';
import { engKs4Maths } from './maths-gcse';
import { walesPs4Maths } from './maths-wales';
import { walesPs2MathsFull, walesPs3MathsFull } from './maths-wales-ks';
import { walesPs5MathsFull } from './maths-wales-ps5';
import {
  scotlandAhMaths,
  scotlandFourthMaths,
  scotlandHigherMaths,
  scotlandN4Maths,
  scotlandN5Maths,
  scotlandThirdMaths,
} from './maths-scotland';
import { scotlandFirstMathsFull, scotlandSecondMathsFull } from './maths-scotland-bge';
import { niKs3Maths, niKs4Maths, niPost16Maths } from './maths-ni';
import { niKs1MathsFull, niKs2MathsFull } from './maths-ni-primary';
import { engKs1Maths } from './eng-ks1-maths';
import { engKs1English } from './eng-ks1-english';
import { engKs2Science } from './eng-ks2-science';
import { engKs3English } from './eng-ks3-english';
import { engKs4EnglishLit } from './eng-ks4-english-lit';
import { engKs4CombinedScience } from './eng-ks4-science';
import { engKs4French } from './eng-ks4-french';
import { engKs4Business } from './eng-ks4-business';
import { engKs4Economics } from './eng-ks4-economics';
import { engKs4Psychology } from './eng-ks4-psychology';
import { engKs4Sociology } from './eng-ks4-sociology';
import { engKs4Pe } from './eng-ks4-pe';
import { engKs4Citizenship } from './eng-ks4-citizenship';
import { engKs4Re } from './eng-ks4-re';
import { engKs3Science } from './science-ks3';
import { engKs4Chemistry } from './chemistry-gcse';
import { engKs4Biology } from './biology-gcse';
import { engKs4Physics } from './physics-gcse';
import { engKs4Computing } from './computing-gcse';
import { engKs2English } from './english-ks2';
import { engKs4English } from './english-gcse';
import { engKs4History } from './history-gcse';
import { engKs4Geography } from './geography-gcse';
import { engKs4Spanish } from './spanish-gcse';
import { engKs1Courses, engKs2Courses, engKs3Courses } from './skeletons-england-primary';
import { engKs4SkeletonCourses, engPost16Courses } from './skeletons-england-secondary';
import {
  walesPost16Courses,
  walesPs1Courses,
  walesPs2Courses,
  walesPs3Courses,
  walesPs4SkeletonCourses,
  walesPs5Courses,
} from './skeletons-wales';
import { scotlandAhCourses, scotlandBgeCourses, scotlandHigherCourses, scotlandN5Courses } from './skeletons-scotland';
import { niKs3SkeletonCourses, niKs4Courses, niPost16SkeletonCourses, niPrimaryCourses } from './skeletons-ni';

/** Skeleton entries that were replaced by full, published course modules. */
const SUPERSEDED_SKELETONS = new Set([
  'eng-ks1-maths',
  'eng-ks1-english',
  'eng-ks2-science',
  'eng-ks3-english',
  'eng-ks4-english-literature',
  'eng-ks4-science',
  'eng-ks4-french',
  'eng-ks4-business',
  'eng-ks4-economics',
  'eng-ks4-psychology',
  'eng-ks4-sociology',
  'eng-ks4-pe',
  'eng-ks4-citizenship',
  'eng-ks4-re',
]);

const notSuperseded = (c: Course): boolean => !SUPERSEDED_SKELETONS.has(c.id);

/** The raw course catalogue. Expansion files in ./expansions replace mapped-only topics with full lessons. */
const RAW_COURSES: Course[] = [
  // England (published)
  engKs2Maths,
  engKs2English,
  engKs3Maths,
  engKs3Science,
  engKs4Maths,
  engKs4Biology,
  engKs4Chemistry,
  engKs4Physics,
  engKs4Computing,
  engKs4English,
  engKs4History,
  engKs4Geography,
  engKs4Spanish,
  engKs1Maths,
  engKs1English,
  engKs2Science,
  engKs3English,
  engKs4EnglishLit,
  engKs4CombinedScience,
  engKs4French,
  engKs4Business,
  engKs4Economics,
  engKs4Psychology,
  engKs4Sociology,
  engKs4Pe,
  engKs4Citizenship,
  engKs4Re,
  // England (mapped, lessons in development)
  ...engKs1Courses.filter(notSuperseded),
  ...engKs2Courses.filter(notSuperseded),
  ...engKs3Courses.filter(notSuperseded),
  ...engKs4SkeletonCourses.filter(notSuperseded),
  ...engPost16Courses.filter(notSuperseded),
  // Wales
  walesPs4Maths,
  walesPs2MathsFull,
  walesPs3MathsFull,
  walesPs5MathsFull,
  ...walesPs1Courses,
  ...walesPs2Courses,
  ...walesPs3Courses,
  ...walesPs4SkeletonCourses,
  ...walesPs5Courses,
  ...walesPost16Courses,
  // Scotland
  scotlandN5Maths,
  scotlandFirstMathsFull,
  scotlandSecondMathsFull,
  scotlandThirdMaths,
  scotlandFourthMaths,
  scotlandN4Maths,
  scotlandHigherMaths,
  scotlandAhMaths,
  ...scotlandBgeCourses,
  ...scotlandN5Courses,
  ...scotlandHigherCourses,
  ...scotlandAhCourses,
  // Northern Ireland
  niKs3Maths,
  niKs1MathsFull,
  niKs2MathsFull,
  niKs4Maths,
  niPost16Maths,
  ...niPrimaryCourses,
  ...niKs3SkeletonCourses,
  ...niKs4Courses,
  ...niPost16SkeletonCourses,
];

/** The complete Atlas course catalogue: skeleton and published courses with all expansions applied. */
export const COURSES: Course[] = applyExpansions(RAW_COURSES);

export const CONTENT_VERSION = '2026.12.25';

