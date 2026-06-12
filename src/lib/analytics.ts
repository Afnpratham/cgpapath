/**
 * Analytics event helpers for CGPA Path.
 * Uses placeholder Google Analytics ID — replace G-XXXXXXXXXX before launch.
 *
 * To activate:
 * 1. Replace G-XXXXXXXXXX in BaseLayout.astro <head> with your real GA4 ID
 * 2. These functions will then send events via gtag()
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type EventName =
  | 'calculate_target_cgpa'
  | 'calculate_sgpa'
  | 'calculate_cgpa'
  | 'calculate_cgpa_to_percentage'
  | 'calculate_percentage_to_cgpa'
  | 'calculate_grade_point'
  | 'copy_result'
  | 'share_result'
  | 'reset_calculator'
  | 'save_result'
  | 'clear_saved_data'
  | 'toggle_dark_mode';

export function trackEvent(event: EventName, params?: Record<string, string | number | boolean>): void {
  try {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', event, params);
    }
  } catch {
    // Analytics should never break the app
  }
}
