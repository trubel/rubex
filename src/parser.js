/**
 * src/parser.js
 * Rubex Parser
 *
 * Parses HTML containing <rbx:*> custom tags into an internal AST.
 * Phase 1 focus: tag detection, attribute extraction, and expression capture.
 * Future: full CFML-like tag support, error recovery, and .rbx file loading.
 */

export function parse(templateString) {
  // TODO: Implement tokenizer + AST builder
  console.log('[Rubex Parser] Stub: received template of length', templateString.length);
  return {
    type: 'root',
    children: []
  };
}
