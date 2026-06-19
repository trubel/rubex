/**
 * src/expression.js
 * Rubex Expression Engine
 *
 * Evaluates expressions inside templates ({{ expr }} or rbx:condition="...").
 * Phase 1: Context-aware eval with basic safety. Future: proper expression parser (no eval).
 */

export function evaluate(expr, context = {}) {
  if (!expr || typeof expr !== 'string') return undefined;

  try {
    // Naive but functional stub for Phase 1 exploration
    const keys = Object.keys(context);
    const fn = new Function(...keys, `return (${expr})`);
    return fn(...keys.map(k => context[k]));
  } catch (err) {
    console.warn('[Rubex Expression] Eval error for:', expr, err);
    return undefined;
  }
}
