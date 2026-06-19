/**
 * src/runtime.js
 * Rubex Runtime
 *
 * Mounts parsed templates to the DOM and manages reactivity.
 * Exposes mount(selector, data) and tag/component registration.
 * Phase 1: Basic mount + stub reactivity. Later: signals, batch updates, custom elements.
 */

import { parse } from './parser.js';
import { evaluate } from './expression.js';

export function mount(selector, initialData = {}) {
  const container = document.querySelector(selector);
  if (!container) {
    throw new Error(`[Rubex] Container not found: ${selector}`);
  }

  // TODO: parse, render initial view, setup watchers
  console.log('[Rubex Runtime] Stub mounted to', selector);
  container.innerHTML = '<p style="color:#666">Rubex runtime active (Phase 1 stub)</p>';

  return {
    update(newData) {
      console.log('[Rubex] update() called with', newData);
      // TODO: diff & patch DOM
    }
  };
}

export function registerTag(name, handler) {
  console.log(`[Rubex] registerTag('${name}') stub`);
  // TODO: store in registry for parser/runtime use
}
