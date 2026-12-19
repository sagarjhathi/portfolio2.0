// Card -> project navigation uses the View Transitions API where supported. When it does, the
// page's own enter animation (PageTransition) steps aside so the two don't fight.
let markedAt = 0

export const supportsViewTransitions = () => typeof document !== 'undefined' && typeof document.startViewTransition === 'function'

export function markViewTransition() {
  if (supportsViewTransitions()) markedAt = Date.now()
}

export const viewTransitionActive = () => markedAt > 0 && Date.now() - markedAt < 5000
