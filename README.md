# DOM Explorer - Interactive Task Manager

An educational Task Manager built with plain HTML, CSS, and JavaScript.

The app combines practical task management features with interactive demos to explain how browsers and the DOM work in real projects.

## What this project includes

- Create, edit, complete, delete, and filter tasks
- Local persistence using `localStorage`
- Theme switching (light/dark)
- Interactive demonstrations for core browser concepts

## Project structure

```text
task-manager/
├── index.html
├── css/
│   └── styles.css
└── js/
	├── main.js
	├── taskManager.js
	├── eventHandlers.js
	├── themeManager.js
	└── renderingPipeline.js
```

## How to run

1. Open `index.html` in your browser.
2. Open DevTools Console to see additional educational logs.
3. Interact with tasks and demo sections on the page.

---

## Browser rendering and DOM concepts

### 1) Parsing

Parsing is the browser process that reads HTML source code character by character and understands its structure.

In this project:

- The browser parses `index.html` to create a structured representation of elements (sections, forms, buttons, etc.).
- JavaScript then accesses those parsed elements via methods like `getElementById` and `querySelector`.

### 2) Tokenization

Tokenization is part of parsing. The browser converts raw characters into tokens such as:

- Start tags (example: `<section>`)
- End tags (example: `</section>`)
- Text nodes
- Attributes

Those tokens are later assembled into nodes.

In this project:

- All markup in `index.html` is tokenized before the DOM tree is built.
- The `renderingPipeline.js` module explains this step conceptually in the console.

### 3) DOM Tree

The DOM (Document Object Model) Tree is the in-memory tree of nodes created from tokenized HTML.

In this project, DOM tree usage is everywhere:

- Selecting nodes: `document.getElementById`, `querySelector`, `querySelectorAll`
- Creating nodes dynamically: `createElement`, `createTextNode`, `createDocumentFragment`
- Updating nodes: `textContent`, `classList`, `setAttribute`, `appendChild`

Example behavior:

- Task cards are generated dynamically in JavaScript and inserted into the tasks container.

### 4) CSSOM Tree

The CSSOM (CSS Object Model) Tree is built by parsing CSS rules.

In this project:

- `styles.css` is parsed into CSSOM.
- Theme variables (`:root` and `html[data-theme="dark"]`) are part of that style model.
- When theme changes, the browser recalculates style values from CSSOM for affected nodes.

### 5) Render Tree

The Render Tree is created by combining DOM + CSSOM for visible elements.

Important points:

- It includes visual nodes only.
- It excludes non-rendered content (`display: none`).
- It is used for layout and paint.

In this project:

- Task updates, modal open/close, filter changes, and theme toggles trigger render updates.
- The rendering pipeline section in the UI explains the flow from HTML/CSS to final pixels.

---

## Event propagation concepts

### 6) Event Bubbling

Event bubbling is the default propagation phase where an event travels upward:

Target element -> parent -> ancestor -> document

In this project:

- The Event Bubbling demo shows child-to-parent-to-grandparent order.
- You can see the order in the on-page output and in the console.

### 7) Event Capturing

Event capturing is the propagation phase where the event travels downward first:

document -> ancestor -> parent -> target

In this project:

- The Event Capturing demo uses `addEventListener(..., true)`.
- It demonstrates top-down handling before bubbling.

### 8) Event Delegation

Event delegation is a pattern where one listener is attached to a parent container, and child interactions are handled based on the event target.

Why it is useful:

- Better performance (fewer listeners)
- Works with dynamically created elements
- Cleaner and more maintainable code

In this project:

- The task list container has one click listener.
- The handler checks whether the clicked target is complete/edit/delete and runs the matching action.
- This is essential because task cards are created dynamically after page load.

---

## Learning highlights in this app

- Difference between HTML attributes and DOM properties
- Event bubbling vs capturing
- Practical event delegation in dynamic UIs
- Render pipeline concepts: parsing, tokenization, DOM, CSSOM, render tree
- Efficient DOM updates with `DocumentFragment`

## Notes

- Data is saved in browser `localStorage` under task and theme keys.
- Clearing browser storage resets the app state.
