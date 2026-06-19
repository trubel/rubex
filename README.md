# Rubex

Rubex is a modern client-side templating language inspired by CFML. It uses custom HTML tags with the `<rbx:` prefix to build reactive web UIs entirely in the browser. Fast, clean, and developer-friendly.

## Key Goals

- **Zero build step**: Works directly in the browser via a single script include or ES module import.
- **CFML heritage**: Familiar tag syntax (`<rbx:if>`, `<rbx:foreach>`) for ColdFusion/Lucee developers transitioning to modern frontend.
- **Reactive core**: Automatic DOM updates driven by data changes with minimal overhead.
- **Extensible & embeddable**: Register custom tags/components; plays well with existing HTML/JS.
- **Pragmatic DX**: Clear errors, small footprint, no heavy dependencies.

## Phase 1 Summary (Foundation)

Phase 1 delivers the core engine for parsing and rendering:

- `src/expression.js`: Safe evaluation of `{{ }}` expressions and attribute bindings.
- `src/parser.js`: Converts `<rbx:*>` tags + HTML into an internal template AST.
- `src/runtime.js`: Mounts templates to DOM elements, wires reactivity, and manages updates.
- `tags/core/`: Home for built-in tags (if/foreach/bind/etc.) - stubs ready for implementation.
- `examples/index.html` + `docs/getting-started.md`: Immediate runnable example and onboarding.

Later phases will introduce `.rbx` page files, `.rbc` components, a tag registry, and production bundling.

## Basic Usage Example

```html
<div id="app">
  <rbx:if condition="user.loggedIn">
    <h1>Hello, {{ user.name }}!</h1>
    <ul>
      <rbx:foreach items="todos" as="todo">
        <li rbx:bind="todo.text"></li>
      </rbx:foreach>
    </ul>
  </rbx:if>
</div>

<script type="module">
  import { mount } from './src/runtime.js';
  
  const data = {
    user: { loggedIn: true, name: 'Tim' },
    todos: [ { text: 'Ship Rubex parser' }, { text: 'Add reactivity' } ]
  };
  
  mount('#app', data);
</script>
```

## License

This project is licensed under the GNU Affero General Public License v3. See the [LICENSE](LICENSE) file for the full text.

© 2026 Timothy B. Rubel