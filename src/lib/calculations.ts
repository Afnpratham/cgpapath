/**
 * Core calculation functions for CGPA Path.
 * All functions are pure — no side effects, no DOM access.
 */

import { GRADE_MAP } from './constants';

// ── Target CGPA Planner ──────────────────────────────────────

export interface SemesterInput {
  sgpa: number;
  credits?: number;
}

export interface TargetPlannerInput {
  completedSemesters: SemesterInput[];
  remainingSemesters: number;
  remainingCreditsPerSem?: number;
  targetCGPA: number;
}

export interface TargetPlannerResult {
  currentCGPA: number;
  requiredAverage: number;
  highestPossibleCGPA: number;
  feasibility: 'impossible' | 'very_difficult' | 'achievable' | 'comfortable';
  feasibilityLabel: string;
  completedCredits: number;
  remainingCredits: number;
  totalCredits: number;
  usedCredits: boolean;
  suggestedPath: number[];
}

export function calculateTargetPlan(input: TargetPlannerInput): TargetPlannerResult {
  const { completedSemesters, remainingSemesters, remainingCreditsPerSem, targetCGPA } = input;

  // Determine if credits are being used
  const hasCredits = completedSemesters.some(s => s.credits !== undefined && s.credits > 0);
  const usedCredits = hasCredits && remainingCreditsPerSem !== undefined && remainingCreditsPerSem > 0;

  let currentCGPA: number;
  let completedCredits: number;
  let remainingCredits: number;
  let totalCredits: number;

  if (usedCredits) {
    // Weighted calculation with credits
    let totalWeighted = 0;
    let totalCreds = 0;
    for (const sem of completedSemesters) {
      const c = sem.credits ?? 0;
      totalWeighted += sem.sgpa * c;
      totalCreds += c;
    }
    completedCredits = totalCreds;
    currentCGPA = totalCreds > 0 ? totalWeighted / totalCreds : 0;
    remainingCredits = remainingSemesters * (remainingCreditsPerSem ?? 0);
    totalCredits = completedCredits + remainingCredits;
  } else {
    // Simple average (equal weight)
    const numCompleted = completedSemesters.length;
    const sumSGPA = completedSemesters.reduce((sum, s) => sum + s.sgpa, 0);
    currentCGPA = numCompleted > 0 ? sumSGPA / numCompleted : 0;
    completedCredits = numCompleted;
    remainingCredits = remainingSemesters;
    totalCredits = numCompleted + remainingSemesters;
  }

  // Required average SGPA in remaining semesters
  const requiredAverage = remainingCredits > 0
    ? ((targetCGPA * totalCredits) - (currentCGPA * completedCredits)) / remainingCredits
    : 0;

  // Highest possible CGPA (score 10 in all remaining)
  const highestPossibleCGPA = totalCredits > 0
    ? ((currentCGPA * completedCredits) + (10 * remainingCredits)) / totalCredits
    : 0;

  // Determine feasibility
  let feasibility: TargetPlannerResult['feasibility'];
  let feasibilityLabel: string;

  if (requiredAverage > 10) {
    feasibility = 'impossible';
    feasibilityLabel = 'Not mathematically possible';
  } else if (requiredAverage > 9) {
    feasibility = 'very_difficult';
    feasibilityLabel = 'Possible but very difficult';
  } else if (requiredAverage >= 8) {
    feasibility = 'achievable';
    feasibilityLabel = 'Achievable with consistent performance';
  } else {
    feasibility = 'comfortable';
    feasibilityLabel = 'Comfortably achievable';
  }

  // Suggested path: equal distribution across remaining semesters
  const suggestedPath = Array(remainingSemesters).fill(
    Math.min(10, Math.max(0, round(requiredAverage, 2)))
  );

  return {
    currentCGPA: round(currentCGPA, 2),
    requiredAverage: round(requiredAverage, 2),
    highestPossibleCGPA: round(highestPossibleCGPA, 2),
    feasibility,
    feasibilityLabel,
    completedCredits,
    remainingCredits,
    totalCredits,
    usedCredits,
    suggestedPath,
  };
}


// ── SGPA Calculator ──────────────────────────────────────────

export interface SubjectInput {
  name: string;
  credits: number;
  grade: string;
}

export interface SGPAResult {
  sgpa: number;
  totalCredits: number;
  totalGradePoints: number;
  subjects: Array<{ name: string; credits: number; grade: string; gradePoint: number; weightedPoints: number }>;
}

export function calculateSGPA(subjects: SubjectInput[]): SGPAResult {
  let totalCredits = 0;
  let totalGradePoints = 0;
  const subjectResults = subjects.map(sub => {
    const gradePoint = GRADE_MAP[sub.grade] ?? 0;
    const weightedPoints = sub.credits * gradePoint;
    totalCredits += sub.credits;
    totalGradePoints += weightedPoints;
    return {
      name: sub.name,
      credits: sub.credits,
      grade: sub.grade,
      gradePoint,
      weightedPoints,
    };
  });

  const sgpa = totalCredits > 0 ? totalGradePoints / totalCredits : 0;

  return {
    sgpa: round(sgpa, 2),
    totalCredits,
    totalGradePoints: round(totalGradePoints, 2),
    subjects: subjectResults,
  };
}


// ── CGPA Calculator ──────────────────────────────────────────

export interface CGPASemesterInput {
  sgpa: number;
  credits?: number;
}

export interface CGPAResult {
  cgpa: number;
  totalCredits: number;
  usedCredits: boolean;
}

export function calculateCGPA(semesters: CGPASemesterInput[]): CGPAResult {
  const hasCredits = semesters.some(s => s.credits !== undefined && s.credits > 0);

  if (hasCredits) {
    let totalWeighted = 0;
    let totalCredits = 0;
    for (const sem of semesters) {
      const c = sem.credits ?? 1;
      totalWeighted += sem.sgpa * c;
      totalCredits += c;
    }
    return {
      cgpa: round(totalCredits > 0 ? totalWeighted / totalCredits : 0, 2),
      totalCredits,
      usedCredits: true,
    };
  } else {
    const sum = semesters.reduce((acc, s) => acc + s.sgpa, 0);
    return {
      cgpa: round(semesters.length > 0 ? sum / semesters.length : 0, 2),
      totalCredits: semesters.length,
      usedCredits: false,
    };
  }
}


// ── Conversion Calculators ───────────────────────────────────

export function cgpaToPercentage(cgpa: number): number {
  return round(cgpa * 9.5, 2);
}

export function percentageToCGPA(percentage: number): number {
  return round(percentage / 9.5, 2);
}

export function gradePointCalc(credits: number, grade: string): { gradePoint: number; totalPoints: number } {
  const gradePoint = GRADE_MAP[grade] ?? 0;
  return {
    gradePoint,
    totalPoints: round(credits * gradePoint, 2),
  };
}


// ── Utilities ────────────────────────────────────────────────

function round(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
