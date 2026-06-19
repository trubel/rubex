# Getting Started with Rubex

<!-- docs/getting-started.md -->

Rubex lets you build reactive UIs using CFML-style tags directly in the browser.

## Quick Start (Phase 1)

1. Clone or include the runtime from src/
2. Use `<rbx:*>` tags inside any element
3. Call `mount(selector, data)` from runtime.js

```html
<div id="demo">
  <rbx:if condition="show">
    <p>{{ message }}</p>
  </rbx:if>
</div>

<script type="module">
  import { mount } from '../src/runtime.js';
  mount('#demo', { show: true, message: 'Hello Rubex' });
</script>
```

## Project Layout

- `src/` — Parser, runtime, expression engine
- `tags/core/` — Built-in tag implementations
- `examples/` — Live demos
- `docs/` — Guides

See README.md for goals and Phase 1 status.
