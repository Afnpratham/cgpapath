// Site metadata
export const SITE = {
  name: 'CGPA Path',
  url: 'https://cgpapath.com',
  tagline: 'Plan your CGPA before it is too late.',
  description: 'CGPA Path helps Indian students calculate SGPA, CGPA, and plan future semesters with a simple target-based calculator.',
  email: 'hello@cgpapath.com',
  gaId: 'G-XXXXXXXXXX',
} as const;

// Grade mapping for Indian 10-point grading system
export const GRADE_MAP: Record<string, number> = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'P': 4,
  'F': 0,
} as const;

export const GRADE_OPTIONS = [
  { label: 'O (Outstanding)', value: 'O', points: 10 },
  { label: 'A+ (Excellent)', value: 'A+', points: 9 },
  { label: 'A (Very Good)', value: 'A', points: 8 },
  { label: 'B+ (Good)', value: 'B+', points: 7 },
  { label: 'B (Above Average)', value: 'B', points: 6 },
  { label: 'C (Average)', value: 'C', points: 5 },
  { label: 'P (Pass)', value: 'P', points: 4 },
  { label: 'F (Fail)', value: 'F', points: 0 },
] as const;

// Feasibility thresholds
export const FEASIBILITY = {
  IMPOSSIBLE: { min: 10.01, label: 'Not mathematically possible', emoji: '❌', color: 'red' },
  VERY_DIFFICULT: { min: 9.01, max: 10, label: 'Possible but very difficult', emoji: '⚠️', color: 'amber' },
  ACHIEVABLE: { min: 8, max: 9, label: 'Achievable with consistent performance', emoji: '💪', color: 'blue' },
  COMFORTABLE: { min: 0, max: 8, label: 'Comfortably achievable', emoji: '✅', color: 'green' },
} as const;

// Navigation links
export const NAV_TOOLS = [
  { title: 'Target CGPA Planner', href: '/tools/target-cgpa-calculator', description: 'Plan what SGPA you need to reach your target CGPA' },
  { title: 'SGPA Calculator', href: '/tools/sgpa-calculator', description: 'Calculate SGPA from subjects, credits, and grades' },
  { title: 'CGPA Calculator', href: '/tools/cgpa-calculator', description: 'Calculate CGPA from semester-wise SGPA' },
  { title: 'CGPA to Percentage', href: '/tools/cgpa-to-percentage', description: 'Convert CGPA to approximate percentage' },
  { title: 'Percentage to CGPA', href: '/tools/percentage-to-cgpa', description: 'Convert percentage to approximate CGPA' },
  { title: 'Grade Point Calculator', href: '/tools/grade-point-calculator', description: 'Calculate grade points for a subject' },
] as const;

export const NAV_GUIDES = [
  { title: 'How to Calculate SGPA', href: '/guides/how-to-calculate-sgpa' },
  { title: 'SGPA Needed for 9 CGPA', href: '/guides/how-much-sgpa-needed-for-9-cgpa' },
  { title: 'SGPA vs CGPA', href: '/guides/sgpa-vs-cgpa' },
  { title: 'CGPA to Percentage', href: '/guides/cgpa-to-percentage-india' },
  { title: 'How to Improve CGPA', href: '/guides/how-to-improve-cgpa' },
] as const;

// localStorage keys
export const STORAGE_KEYS = {
  THEME: 'cgpapath-theme',
  TARGET_PLANNER: 'cgpapath-target-planner',
  SGPA_CALC: 'cgpapath-sgpa-calc',
  CGPA_CALC: 'cgpapath-cgpa-calc',
  CGPA_TO_PCT: 'cgpapath-cgpa-to-pct',
  PCT_TO_CGPA: 'cgpapath-pct-to-cgpa',
  GRADE_POINT: 'cgpapath-grade-point',
} as const;
