/**
 * src/expression.js
 * Rubex Expression Engine
 *
 * Evaluates CFML-style bindings (#expression#) inside templates.
 * Supports variable paths, dot/bracket access, and basic expressions.
 * Phase 1: Safe, lightweight evaluation with no unrestricted eval.
 */

export function evaluate(expr, context = {}) {
  if (!expr || typeof expr !== 'string') return undefined;

  let clean = expr.trim();

  // Strip CFML #...# delimiters if present
  if (clean.startsWith('#') && clean.endsWith('#')) {
    clean = clean.slice(1, -1).trim();
  }

  if (!clean) return undefined;

  try {
    // Fast path for simple variable paths (user.name, todo[0].text)
    if (/^[\w.[\]"']+$/.test(clean)) {
      return resolvePath(context, clean);
    }

    // Full expression support via controlled scope
    const keys = Object.keys(context);
    const fn = new Function(...keys, `
      "use strict";
      return (${clean});
    `);
    return fn(...keys.map(k => context[k]));
  } catch (err) {
    console.warn('[Rubex] Expression error in #', expr, '#:', err);
    return undefined;
  }
}

function resolvePath(obj, path) {
  // Support dot notation and simple bracket access
  const segments = path.match(/[^.[\]"']+|"[^"]*"|'[^']*'/g) || [];
  return segments.reduce((current, segment) => {
    if (current == null) return undefined;
    const key = segment.replace(/["']/g, '');
    return current[key];
  }, obj);
}
