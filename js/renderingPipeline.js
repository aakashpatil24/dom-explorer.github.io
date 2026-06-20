/**
 * Rendering Pipeline Visualization Module
 * Explains how browsers render content
 * 
 * This module provides educational information about:
 * - Parsing and Tokenization
 * - DOM Tree Construction
 * - CSSOM Tree Construction
 * - Render Tree Creation
 * - Layout and Paint
 */

const RenderingPipeline = {
    /**
     * Detailed explanation of parsing and tokenization
     */
    parsing: {
        title: 'Parsing & Tokenization',
        description: `
            The browser starts by reading the HTML file character by character.
            Characters are converted into tokens:
            - Start Tag Token: <div>
            - End Tag Token: </div>
            - Comment Token: <!-- -->
            - Character Token: Text content
            
            Example:
            HTML: <p>Hello</p>
            Tokens: StartTag(p) → Char(Hello) → EndTag(p)
        `
    },

    /**
     * Detailed explanation of DOM tree construction
     */
    domTree: {
        title: 'DOM Tree Construction',
        description: `
            Tokens are converted into DOM nodes.
            A tree structure is built with parent-child relationships.
            
            Each node (DOM Element) has:
            - Attributes (from HTML): <div id="main" class="container">
            - Properties (JavaScript accessible): element.id, element.className
            - Methods: appendChild(), removeChild(), querySelector()
            
            The DOM tree is a live, in-memory representation of the HTML.
        `
    },

    /**
     * Detailed explanation of CSSOM tree construction
     */
    cssomTree: {
        title: 'CSSOM Tree Construction',
        description: `
            CSS files are parsed similarly to create the CSS Object Model.
            Stylesheets are processed:
            1. Parse CSS rules
            2. Create selector tokens
            3. Build style inheritance tree
            4. Calculate computed styles
            
            CSSOM combines:
            - External stylesheets <link>
            - Internal <style> tags
            - Inline styles (style="")
            - Browser default styles
        `
    },

    /**
     * Detailed explanation of render tree
     */
    renderTree: {
        title: 'Render Tree Creation',
        description: `
            The Render Tree is created by combining DOM + CSSOM.
            Only visible elements are included:
            - Elements with display: none are NOT in the render tree
            - :before, :after pseudo-elements ARE included
            
            For each DOM node:
            1. Check if it should be rendered (display, visibility)
            2. Find matching CSS rules
            3. Apply styles
            4. Create corresponding render object
            
            The Render Tree only contains what will be painted to the screen.
        `
    },

    /**
     * Detailed explanation of layout
     */
    layout: {
        title: 'Layout (Reflow)',
        description: `
            The browser calculates the exact position and size of each element.
            
            Layout Process:
            1. Start from root render object
            2. Calculate width based on parent
            3. Calculate height based on content and CSS
            4. Calculate position (x, y coordinates)
            5. Recurse for child elements
            
            Layout Triggers:
            - DOM modifications
            - CSS changes (width, height, position)
            - Window resize
            - JavaScript reading offsetWidth, scrollTop, etc.
            
            Layout is expensive and can cause performance issues.
        `
    },

    /**
     * Detailed explanation of paint
     */
    paint: {
        title: 'Paint (Rasterization)',
        description: `
            The browser renders pixels to the screen based on the layout.
            
            Paint Process:
            1. Walk through render tree
            2. Call paint methods for each render object
            3. Convert layout information to pixels
            4. Draw backgrounds, borders, text
            5. Apply visual effects (shadows, filters)
            
            Paint Triggers:
            - Layout changes
            - CSS property changes (color, background)
            - JavaScript animations
            
            Paint is also expensive. Minimize paint areas when possible.
        `
    },

    /**
     * Performance tips
     */
    performanceTips: [
        'Minimize DOM manipulation - batch changes using DocumentFragment',
        'Avoid layout thrashing - read DOM properties, then write them',
        'Use CSS transforms and opacity for animations (no paint)',
        'Debounce window resize and scroll events',
        'Use requestAnimationFrame for smooth animations',
        'Remove display: none elements to improve render tree size'
    ]
};

// Log rendering pipeline information to console
console.log('%c=== Browser Rendering Pipeline ===', 'color: blue; font-weight: bold; font-size: 14px;');
console.log('1. Parsing: HTML is parsed into tokens');
console.log('2. DOM Tree: Tokens become DOM nodes');
console.log('3. CSSOM Tree: CSS rules are parsed');
console.log('4. Render Tree: DOM + CSSOM combined (visible elements only)');
console.log('5. Layout: Calculate positions and sizes');
console.log('6. Paint: Render to screen');