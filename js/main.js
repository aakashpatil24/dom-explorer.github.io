/**
 * Main.js - Application Entry Point
 * 
 * This file initializes all modules and handles app startup
 * 
 * Modules Initialized:
 * 1. ThemeManager - Handles dark/light mode
 * 2. TaskManager - Manages task data
 * 3. EventHandlers - Handles all user interactions
 * 4. RenderingPipeline - Educational information
 */

console.log('%c╔═══════════════════════════════════════════════════════╗', 'color: #6366f1; font-weight: bold;');
console.log('%c║     DOM EXPLORER - INTERACTIVE TASK MANAGER 🎯        ║', 'color: #6366f1; font-weight: bold;');
console.log('%c╚═══════════════════════════════════════════════════════╝', 'color: #6366f1; font-weight: bold;');

/**
 * Application Class
 * Main controller for the entire application
 */
class TaskManagerApp {
    constructor() {
        console.log('%c[APP] Initializing Task Manager Application', 'color: #10b981; font-weight: bold;');
        
        this.initModules();
        this.setupDocumentFragmentDemo();
        this.printDocumentation();
    }

    /**
     * Initialize all modules
     */
    initModules() {
        console.log('%c[APP] Modules loaded:', 'color: #3b82f6;');
        console.log('  ✓ ThemeManager');
        console.log('  ✓ TaskManager');
        console.log('  ✓ EventHandlers');
        console.log('  ✓ RenderingPipeline');
    }

    /**
     * Demonstrate DocumentFragment usage
     * Used in renderTasks() for better performance
     */
    setupDocumentFragmentDemo() {
        console.log('%c[DEMO] DocumentFragment Usage', 'color: #f59e0b; font-weight: bold;');
        console.log(`
DocumentFragment is a light-weight DOM node that:
1. Doesn't cause reflow/repaint when adding elements
2. Improves performance when adding multiple elements
3. Acts as a temporary container

Usage in this app:
const fragment = document.createDocumentFragment();
tasks.forEach(task => {
    const taskCard = createTaskElement(task);
    fragment.appendChild(taskCard); // No reflow yet
});
container.appendChild(fragment); // Single reflow/repaint
        `);
    }

    /**
     * Print complete documentation to console
     */
    printDocumentation() {
        console.log('%c╔═════════════════════════════════════════════════════════════╗', 'color: #6366f1;');
        console.log('%c║                 LEARNING OBJECTIVES                         ║', 'color: #6366f1;');
        console.log('%c╚═════════════════════════════════════════════════════════════╝', 'color: #6366f1;');

        const docs = {
            'HTML Parsing & Tokenization': `
The browser converts raw HTML text into tokens:
• StartTag: <div>, <p>, <span>
• EndTag: </div>, </p>, </span>
• Comment: <!-- -->
• Text: Plain text content

Example: <p>Hello</p>
Becomes: StartTag(p) → Text(Hello) → EndTag(p)
            `,

            'DOM Tree': `
Tokens are assembled into a hierarchical tree structure.
Each element becomes a DOM Node with:
• Properties: id, className, textContent, etc.
• Methods: appendChild, removeChild, querySelector
• Event support: addEventListener, dispatchEvent

Live, in-memory representation of HTML.
Can be modified by JavaScript in real-time.
            `,

            'CSSOM Tree': `
CSS files are parsed into a CSS Object Model tree.
Contains all style rules and computed values.

Built from:
• External <link> stylesheets
• Internal <style> tags
• Inline style="" attributes
• Browser default styles
            `,

            'Render Tree': `
Combines DOM + CSSOM to create the visual tree.
Only includes elements that will be rendered:
• Excludes display: none elements
• Includes ::before and ::after pseudo-elements
• Applies computed styles to each node

NOT visible to JavaScript - internal browser structure.
            `,

            'Event Bubbling': `
Default event propagation (upward):
Child → Parent → Grandparent

1. Event fires on target element
2. Bubbles up through parent elements
3. Calls handlers in order from target to root

Can be stopped with: event.stopPropagation()
            `,

            'Event Capturing': `
Reverse event propagation (downward):
Grandparent → Parent → Child

Set useCapture: true in addEventListener:
element.addEventListener('click', handler, true);

Runs before bubbling phase.
Rarely used in modern JavaScript.
            `,

            'Event Delegation': `
Attach single listener to parent instead of each child.

Benefits:
✓ Better performance
✓ Works with dynamically added elements
✓ Simpler code

Implementation:
parent.addEventListener('click', (e) => {
    if (e.target.matches('.button-class')) {
        // Handle click
    }
});
            `,

            'Attributes vs Properties': `
ATTRIBUTES:
• Defined in HTML markup
• Accessed via getAttribute()
• Always return strings
• Don't reflect current state

Example:
<input value="initial">
getAttribute('value') → "initial" (static)

PROPERTIES:
• JavaScript object properties
• Accessed via dot notation (.value)
• Return actual values
• Reflect current state

Example:
input.value → "user typed this" (dynamic)

Key: Properties update, attributes don't!
            `
        };

        for (const [title, content] of Object.entries(docs)) {
            console.log(`%c${title}`, 'color: #10b981; font-weight: bold; font-size: 12px;');
            console.log(content);
        }
    }
}

/**
 * Wait for DOM to be fully loaded before initializing app
 */
document.addEventListener('DOMContentLoaded', () => {
    // Create app instance
    const app = new TaskManagerApp();

    console.log('%c[APP] Ready for user interaction! 🚀', 'color: #10b981; font-weight: bold;');
    console.log('%cStart by creating a task in the form above 👆', 'color: #3b82f6; font-style: italic;');
});

/**
 * Utility: Demonstrate DOM Methods Used in This Project
 */
const DOMMethodsGuide = {
    /**
     * Element Creation Methods
     */
    creation: {
        createElement: `
document.createElement('div')
→ Creates new element node
→ Not yet in DOM
→ Must appendChild() to add to DOM
        `,
        
        createTextNode: `
document.createTextNode('text')
→ Creates text node
→ Cannot have child elements
→ Must appendChild() to add to DOM
        `,
        
        createDocumentFragment: `
document.createDocumentFragment()
→ Lightweight container
→ Multiple appendChild() calls
→ Single final appendChild() triggers reflow once
→ Better performance than individual additions
        `
    },

    /**
     * DOM Manipulation Methods
     */
    manipulation: {
        appendChild: `
parent.appendChild(child)
→ Adds child as last child of parent
→ Removes from old location if already in DOM
→ Triggers reflow/repaint
        `,

        prepend: `
parent.prepend(child)
→ Adds child as first child of parent
→ Same as insertBefore(child, parent.firstChild)
        `,

        before: `
element.before(newElement)
→ Inserts newElement before element
→ As previous sibling
        `,

        after: `
element.after(newElement)
→ Inserts newElement after element
→ As next sibling
        `,

        replaceWith: `
oldElement.replaceWith(newElement)
→ Replaces oldElement with newElement
→ oldElement removed from DOM
        `,

        remove: `
element.remove()
→ Removes element from DOM
→ Modern method (IE not supported)
        `,

        removeChild: `
parent.removeChild(child)
→ Removes child from parent
→ Returns removed child
        `
    },

    /**
     * Attribute Methods
     */
    attributes: {
        getAttribute: `
element.getAttribute('name')
→ Returns attribute value as string
→ Returns null if not exists
→ Static - doesn't reflect changes
        `,

        setAttribute: `
element.setAttribute('name', 'value')
→ Sets attribute value
→ Creates if doesn't exist
→ Always converts to string
        `,

        removeAttribute: `
element.removeAttribute('name')
→ Removes attribute completely
→ getAttribute() returns null after
        `,

        hasAttribute: `
element.hasAttribute('name')
→ Returns true/false
→ Checks if attribute exists
        `,

        dataset: `
element.dataset.myData = 'value'
→ Access data-* attributes via properties
→ data-my-data becomes dataset.myData
→ Much cleaner than getAttribute()
        `
    },

    /**
     * Event Methods
     */
    events: {
        addEventListener: `
element.addEventListener('click', handler)
element.addEventListener('click', handler, true)
→ Attaches event listener
→ Third param: useCapture (true=capturing, false=bubbling)
→ Can attach multiple listeners to same element
        `,

        removeEventListener: `
element.removeEventListener('click', handler)
→ Removes previously attached listener
→ Must reference same handler function
        `,

        preventDefault: `
event.preventDefault()
→ Stops default behavior
→ Form submit, link navigation, etc.
→ Does NOT stop propagation
        `,

        stopPropagation: `
event.stopPropagation()
→ Stops event bubbling/capturing
→ Does NOT stop default behavior
→ Other listeners on same element still fire
        `,

        stopImmediatePropagation: `
event.stopImmediatePropagation()
→ Stops propagation
→ Stops other listeners on same element
→ Most restrictive
        `
    },

    /**
     * ClassList Methods
     */
    classList: {
        add: `
element.classList.add('class1', 'class2')
→ Adds one or more classes
→ Doesn't remove existing
        `,

        remove: `
element.classList.remove('class1')
→ Removes class
→ Does nothing if not present
        `,

        toggle: `
element.classList.toggle('class')
→ Adds if not present
→ Removes if already present
→ Returns true/false
        `,

        contains: `
element.classList.contains('class')
→ Returns true if element has class
→ Returns false otherwise
        `,

        replace: `
element.classList.replace('old', 'new')
→ Replaces old class with new
→ Does nothing if old not present
        `
    }
};

// Log DOM Methods Guide
console.log('%c╔═════════════════════════════════════════════════════════════╗', 'color: #8b5cf6;');
console.log('%c║                    DOM METHODS USED                         ║', 'color: #8b5cf6;');
console.log('%c╚═════════════════════════════════════════════════════════════╝', 'color: #8b5cf6;');

console.log('%cCreation Methods:', 'color: #10b981; font-weight: bold;');
console.table(Object.keys(DOMMethodsGuide.creation));

console.log('%cManipulation Methods:', 'color: #10b981; font-weight: bold;');
console.table(Object.keys(DOMMethodsGuide.manipulation));

console.log('%cAttribute Methods:', 'color: #10b981; font-weight: bold;');
console.table(Object.keys(DOMMethodsGuide.attributes));

console.log('%cEvent Methods:', 'color: #10b981; font-weight: bold;');
console.table(Object.keys(DOMMethodsGuide.events));

console.log('%cClassList Methods:', 'color: #10b981; font-weight: bold;');
console.table(Object.keys(DOMMethodsGuide.classList));