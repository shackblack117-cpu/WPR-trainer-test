// Questions transcribed from the user's CSS quiz notes PDF, plus original
// easy-to-medium HTML/CSS/JavaScript practice based on the Web course topics.
// Tuples: [question, A, B, C, D, answerIndex, explanation]
window.WEB_CSS_BANK = [
  { week: 1, mcq: [
    ['How do you make text italic in CSS?', 'text-style: italic;', 'font-style: italic;', 'text-variant: italic;', 'font-variant: italic;', 1, 'font-style controls italic or oblique text.'],
    ['How can you make a list that lists its items with circles?', 'list-style-type: circle;', 'list-type: circle;', 'list: circle;', 'bullet: circle;', 0, 'list-style-type sets the marker shape.'],
    ['Which is the correct CSS syntax?', '{body:color=black;}', 'body { color: black; }', '{body;color:black;}', 'body:color=black;', 1, 'A rule uses a selector followed by declarations inside braces.'],
    ['How do you set the maximum width of an element?', 'max-height', 'max-width', 'width-max', 'max-size', 1, 'max-width sets an upper limit on an element’s width.'],
    ['Which property controls the order of flex items?', 'order', 'flex-order', 'item-order', 'flex-item-order', 0, 'The order property changes a flex item’s visual order.'],
    ['How do you make each word in text start with a capital letter?', 'transform: capitalize;', 'transform: cap;', 'text-transform: capitalize;', 'text-transform: cap;', 2, 'text-transform: capitalize applies title-style capitalization.'],
    ['Which property sets the space between content and its border?', 'border', 'padding', 'margin', 'space', 1, 'Padding is the inner space between content and border.'],
    ['How can text be displayed in multiple columns?', 'columns', 'column-count', 'multi-column', 'column-layout', 1, 'column-count specifies the number of columns.'],
    ['What is the default value of the position property?', 'static', 'fixed', 'relative', 'absolute', 0, 'Elements use position: static unless another position is specified.'],
    ['Which property specifies the type of list-item marker?', 'list-marker', 'bullet-type', 'list-style-type', 'marker-style', 2, 'list-style-type chooses markers such as disc, circle, square, or decimal.'],
    ['How do you make an element take only the minimum width its content needs?', 'width: auto;', 'width: max-content;', 'width: fit-content;', 'width: min-content;', 3, 'min-content uses the smallest width that avoids avoidable line breaks.'],
    ['Which selector targets only the last li in a list?', 'ul li:last-child {}', 'ul:last-child(li) {}', 'ul:nth-child(last) {}', 'ul:last-child li {}', 0, ':last-child matches the final child of its parent.'],
    ['How do you make a list that uses square markers?', 'list-type: square;', 'list: square;', 'list-style-type: square;', 'bullet: square;', 2, 'list-style-type: square sets square list markers.'],
    ['How do you set a background image for an element?', 'background-img: url(image);', 'background-image: url(image);', 'bg-image: url(image);', 'background: image(url);', 1, 'background-image accepts a url() image value.'],
    ['Which rule is a common way to keep an image responsive?', 'height: auto;', 'width: 100%;', 'max-width: 100%;', 'max-height: 100%;', 2, 'max-width: 100% prevents overflow while allowing the image to shrink.'],
    ['Which type of CSS is written on an HTML element as an attribute?', 'external', 'embedded', 'inline', 'imported', 2, 'Inline CSS is placed in an element’s style attribute.'],
    ['How do you align flex items along the main axis?', 'justify-items', 'justify-content', 'align-items', 'align-content', 1, 'justify-content distributes items along the flex main axis.'],
    ['Which property controls wrapping or breaking long words in a block?', 'text-wrap', 'word-break', 'word-wrap', 'text-break', 1, 'word-break controls where words may break to prevent overflow.'],
    ['Which property specifies space inside an element’s border?', 'content-spacing', 'spacing', 'margin', 'padding', 3, 'Padding is inside the border; margin is outside it.'],
    ['Which values are valid CSS colors?', '#fca2ef', 'rgb(15, 25, 35)', '#ffa5e4a', 'color(fuchsia)', 0, 'A six-digit hexadecimal color and rgb() are valid; the shown 7-digit hex is invalid.'],
    ['Which property controls content that overflows its box?', 'overflow-control', 'overflow-style', 'overflow', 'overflow-size', 2, 'overflow controls clipping, scrolling, or visible overflow.'],
    ['How do you keep text on a single line?', 'text-overflow: nowrap;', 'white-space: no-wrap;', 'text-wrap: nowrap;', 'white-space: nowrap;', 3, 'white-space: nowrap prevents line wrapping.'],
    ['How do you select all p elements inside a div?', 'div', 'div + p', 'div#p', 'div p', 3, 'The descendant selector uses a space between the ancestor and descendant.'],
    ['Which property aligns flex items on the cross axis?', 'align-items', 'justify-content', 'align-content', 'align-self', 0, 'align-items sets cross-axis alignment for items in a flex line.'],
    ['Which property changes an element’s text color?', 'text-color', 'color', 'fgcolor', 'foreground-color', 1, 'color sets the foreground text color.'],
    ['Which property changes an element’s background color?', 'bgcolor', 'color', 'background-color', 'bg-color', 2, 'background-color sets the element background color.'],
    ['How do you create rounded corners in CSS?', 'border[round]: 8px;', 'corner-effect: round;', 'alpha-effect: round-corner;', 'border-radius: 8px;', 3, 'border-radius rounds an element’s corners.'],
    ['Which property makes text bold?', 'style', 'font', 'text', 'font-weight', 3, 'font-weight controls the weight of text.'],
    ['Which property sets the space between words?', 'letter-spacing', 'text-spacing', 'word-spacing', 'word-space', 2, 'word-spacing changes spacing between words.'],
    ['Which property controls vertical alignment of an inline element?', 'text-align', 'align-self', 'align-items', 'vertical-align', 3, 'vertical-align affects inline, inline-block, and table-cell alignment.'],
    ['Which option is not a Flexbox property?', 'justify-spacing', 'align-items', 'flex-direction', 'justify-content', 0, 'justify-spacing is not a standard Flexbox property.'],
    ['Which rule gives the page a #00CED1 background?', 'body { bgcolor: #00CED1; }', 'body { background-color: #00CED1; }', 'document { background: #00CED1; }', 'document { bgcolor: #00CED1; }', 1, 'Use the body selector and background-color declaration.'],
    ['Which property sets border thickness?', 'border-style', 'border-width', 'border-size', 'border-thickness', 1, 'border-width controls the thickness of the border.'],
    ['How do you make text bold in CSS?', 'font-style: bold;', 'font-weight: bold;', 'text-decoration: bold;', 'text-style: strong;', 1, 'font-weight: bold requests bold text.'],
    ['What is a valid way to group h1 and h2 under the same rule?', 'h1 h2 { color: navy; }', 'h1, h2 { color: navy; }', 'h1 + h2 { color: navy; }', 'h1|h2 { color: navy; }', 1, 'Separate grouped selectors with commas.'],
    ['How do you select an element whose id is header and class is main?', '.main#header', 'header', '#header .main', '#header.main', 3, 'Combine the id and class selectors without a space to match one element.']
  ], short: [
    ['Explain the difference between padding and margin.', 'Padding is space inside the border around content. Margin is space outside the border that separates neighboring elements.'],
    ['What is the difference between a class selector and an id selector?', 'A class selector starts with a dot and can match many elements, such as .card. An id selector starts with # and is intended to identify one element, such as #header.'],
    ['Write CSS that makes an image responsive without stretching it wider than its container.', 'img { max-width: 100%; height: auto; }'],
    ['Name the four parts of the CSS box model from inside to outside.', 'Content, padding, border, and margin.'],
    ['How do justify-content and align-items differ in a flex container?', 'justify-content positions items along the main axis. align-items aligns items along the cross axis.'],
    ['Write a CSS rule that gives every paragraph dark gray text and 16px font size.', 'p { color: #333; font-size: 16px; }']
  ]},
  { week: 1, mcq: [
    ['Which HTML element creates a hyperlink?', '<link>', '<a>', '<href>', '<url>', 1, 'The anchor element creates a link, usually with an href attribute.'],
    ['Which attribute supplies alternative text for an image?', 'title', 'alt', 'name', 'label', 1, 'The alt text describes an image for screen readers and fallback display.'],
    ['Which element is intended for the main unique content of a page?', '<section>', '<main>', '<article>', '<body>', 1, 'main identifies the page’s dominant content.'],
    ['Which element creates a numbered list?', '<ul>', '<dl>', '<ol>', '<li>', 2, 'ol represents an ordered list; li represents each item.'],
    ['Which input type provides built-in email-format validation?', 'text', 'mail', 'email', 'address', 2, 'type="email" enables browser email input behavior and basic constraint validation.'],
    ['Where should the document title shown in the browser tab be placed?', 'Inside <main>', 'Inside <head> using <title>', 'Inside <footer>', 'As an <h1> attribute', 1, 'The title element is metadata in the head.'],
    ['Which element associates a text caption with a form control?', '<caption>', '<label>', '<legend>', '<summary>', 1, 'A label can be connected to a control with for and the control id.'],
    ['Which attribute makes a form control mandatory before submission?', 'required', 'validate', 'mandatory', 'checked', 0, 'required enables native constraint validation for supported controls.'],
    ['Which semantic element typically contains site navigation links?', '<nav>', '<aside>', '<figure>', '<address>', 0, 'nav marks a major navigation section.'],
    ['Which element embeds a video with browser controls?', '<media controls>', '<video controls>', '<movie controls>', '<source controls>', 1, 'The video element embeds video; controls displays built-in controls.'],
    ['What does the for attribute on a label refer to?', 'The form action URL', 'The id of its associated control', 'The input type', 'The label’s CSS class', 1, 'label for matches the id of the form control.'],
    ['Which element is best for a standalone, reusable post or news item?', '<span>', '<article>', '<nav>', '<br>', 1, 'article represents a self-contained composition.']
  ], short: [
    ['Write an HTML link to https://example.com with the visible text “Visit”.', '<a href="https://example.com">Visit</a>'],
    ['What is the purpose of the alt attribute on an image?', 'It provides a text alternative describing the image, useful for screen readers and when the image cannot load.'],
    ['Show a semantic page outline with a header, navigation, main area, and footer.', '<header>...</header>\n<nav>...</nav>\n<main>...</main>\n<footer>...</footer>'],
    ['How do id and class attributes differ in typical use?', 'An id identifies one element in a document; a class can be reused on multiple elements for shared styling or behavior.']
  ]},
  { week: 2, mcq: [
    ['What does box-sizing: border-box do?', 'Includes padding and border within the declared width and height', 'Removes the border', 'Adds margin inside the content', 'Makes the box position fixed', 0, 'With border-box, the declared dimensions include content, padding, and border.'],
    ['Which declaration creates a two-column CSS Grid?', 'display: grid; grid-template-columns: 1fr 1fr;', 'display: flex; flex-direction: 2;', 'columns: grid(2);', 'grid: 2 columns;', 0, 'grid-template-columns defines the grid tracks.'],
    ['Which selector has the highest specificity?', 'p', '.notice', '#notice', '*', 2, 'An ID selector has greater specificity than a class, type, or universal selector.'],
    ['Which pseudo-class applies styles when a pointer is over a link?', 'a::before', 'a:hover', 'a:visited:hovered', 'a:mouse', 1, ':hover matches an element while it is hovered.'],
    ['How can a CSS custom property named accent be declared?', '--accent: teal;', '$accent: teal;', 'var-accent: teal;', 'accent := teal;', 0, 'Custom properties start with two hyphens and are commonly declared in a rule.'],
    ['Which declaration lets a flex container wrap items onto another line?', 'flex-wrap: wrap;', 'flex-flow: new-line;', 'flex-break: wrap;', 'wrap: flex;', 0, 'flex-wrap controls whether flex items stay on one line or wrap.'],
    ['What does position: relative primarily allow?', 'Offsets the element from its normal position and provides a containing block for positioned descendants', 'Removes the element from layout in every case', 'Pins the element to the viewport', 'Converts it to a grid', 0, 'Relative positioning keeps its normal flow space while allowing offsets.'],
    ['Which unit is relative to the root element font size?', 'em', 'rem', 'vw', 'px', 1, 'rem is relative to the root element font size.'],
    ['Which property sets the space between CSS Grid tracks?', 'gap', 'padding', 'outline', 'line-height', 0, 'gap sets gutters between rows and columns.'],
    ['What does overflow: auto commonly do?', 'Adds scrollbars when content needs them', 'Always hides overflowing content', 'Always expands the font', 'Centers the content', 0, 'auto provides scrolling when content overflows.'],
    ['What does the cascade use when two rules set the same property?', 'Only the first rule in the file', 'Origin, importance, specificity, and source order', 'The HTML element name only', 'Random selection', 1, 'The cascade resolves declarations using these precedence factors.'],
    ['Which property controls the space between lines of text?', 'word-spacing', 'line-height', 'letter-spacing', 'text-indent', 1, 'line-height sets line box height and affects vertical spacing between lines.']
  ], short: [
    ['Write a media query that gives .card 2 columns when the viewport is at least 700px wide.', '@media (min-width: 700px) { .card { display: grid; grid-template-columns: 1fr 1fr; } }'],
    ['What is CSS specificity, in simple terms?', 'It is the priority used to choose between matching CSS rules; IDs generally outrank classes, and classes outrank element selectors.'],
    ['Give one difference between Flexbox and Grid.', 'Flexbox is primarily one-dimensional and lays items along a row or column. Grid manages rows and columns together in a two-dimensional layout.'],
    ['Write a CSS rule to make an element use a 2px solid blue border with rounded corners.', 'element { border: 2px solid blue; border-radius: 8px; }']
  ]},
  { week: 2, mcq: [
    ['According to Lecture 2, what is Flexbox mainly used for?', 'Aligning and distributing content in a layout', 'Storing data in browser memory', 'Creating database tables', 'Adding JavaScript event listeners', 0, 'Lecture 2 introduces Flexbox as CSS properties for aligning block-level content.'],
    ['What does `display: flex` do to an element?', 'Makes it a flex container', 'Makes it a flex item only', 'Turns it into a grid container', 'Hides its children', 0, 'The element with display:flex is the parent flex container.'],
    ['Which elements become flex items?', 'Every element on the page', 'Only the direct children of a flex container', 'Only text nodes', 'All descendants at every nesting depth', 1, 'Lecture 2 emphasizes that anything directly nested in a flex container becomes a flex item.'],
    ['A child is nested inside a flex item, but is not itself a direct child of the flex container. Is it a flex item of that outer container?', 'Yes, all descendants are flex items', 'No, only direct children are flex items', 'Only if it has an id', 'Only if it uses position:absolute', 1, 'A nested descendant belongs to its immediate parent’s layout, not the outer flex container.'],
    ['What is the default main-axis direction for a flex container?', 'row', 'column', 'column-reverse', 'inherit-only', 0, 'The initial flex-direction is row, laying direct children horizontally.'],
    ['Which property changes the direction in which flex items are laid out?', 'align-items', 'flex-direction', 'justify-items', 'order-direction', 1, 'flex-direction can set row, row-reverse, column, or column-reverse.'],
    ['Which property distributes flex items along the main axis?', 'align-items', 'justify-content', 'align-self', 'vertical-align', 1, 'justify-content controls distribution along the main axis.'],
    ['Which property aligns flex items across the cross axis?', 'justify-content', 'align-items', 'text-align', 'order', 1, 'align-items controls cross-axis alignment for items on a line.'],
    ['Which pair can center flex items horizontally and vertically in a row container?', 'justify-content:center; align-items:center;', 'text-align:center; vertical-align:center;', 'align-items:center; order:center;', 'margin:center; padding:center;', 0, 'For a row layout, justify-content centers on the horizontal main axis and align-items centers on the vertical cross axis.'],
    ['Which `justify-content` value distributes items with equal space around them, including space at both ends?', 'space-between', 'space-around', 'space-evenly', 'stretch', 2, 'space-evenly distributes equal gaps before, between, and after items. Tutorial 2 asks for this spacing in its card activity.'],
    ['In Tutorial 2’s flashcard activity, how should the four images be spaced horizontally?', 'space-between', 'space-evenly', 'flex-start', 'center with no gaps', 1, 'The tutorial asks for the four images to be spaced evenly across the card.'],
    ['In the same flashcard activity, which alignment centers the images vertically inside the card?', 'align-items: center;', 'justify-content: center;', 'text-align: center;', 'order: center;', 0, 'For a row flex container, align-items:center centers items on the vertical cross axis.'],
    ['The tutorial says the four images should occupy about 70% of the card height. Which CSS property directly sets that dimension?', 'height', 'order', 'flex-direction', 'justify-content', 0, 'The exercise describes image height as 70% of the card height; percentage sizing needs a defined containing height.'],
    ['How can a flex container move items onto an additional line when space runs out?', 'flex-wrap: wrap;', 'flex-direction: wrap;', 'justify-content: wrap;', 'order: wrap;', 0, 'flex-wrap:wrap allows items to wrap onto multiple flex lines.'],
    ['On a wide screen, the tutorial’s main content and sidebar should appear next to each other. Which direction fits that layout?', 'row', 'column', 'column-reverse only', 'wrap-reverse only', 0, 'A row flex direction places the main content and sidebar side by side.'],
    ['On a small screen, the tutorial asks for the sidebar to appear below the main content. Which flex direction is appropriate?', 'row', 'row-reverse', 'column', 'inherit', 2, 'A column direction stacks the main content and sidebar vertically.'],
    ['Which CSS feature can switch a flex layout from row on desktop to column on mobile?', 'A media query', 'A keyframe only', 'A pseudo-element only', 'A JavaScript alert', 0, 'The tutorial combines Flexbox with media queries to adapt the layout to screen size.'],
    ['Which statement about `order` on flex items is correct?', 'It changes their visual order in the flex layout', 'It changes the HTML source permanently', 'It changes their font size', 'It creates a new flex container', 0, 'The order property rearranges flex items visually without rewriting the HTML.'],
    ['What is the initial value of the `order` property for flex items?', '0', '1', '-1', 'auto-row', 0, 'Flex items have order:0 unless another value is set.'],
    ['In the tutorial activity asking for the sequence 3, 2, 1, 0, what CSS feature is it asking you to try?', 'The `order` property', 'The `font-weight` property', 'The `z-index` property', 'The `text-transform` property', 0, 'Tutorial 2 explicitly asks learners to use order to rearrange numbered cards.'],
    ['What should you check first if `justify-content` seems to have no effect?', 'That the parent is a flex container and has available space to distribute', 'That every child has a different font', 'That the child has an id', 'That position is fixed', 0, 'Flex alignment properties apply to a flex container; distribution is visible when there is free space.'],
    ['How does Flexbox differ from CSS Grid in the Lecture 2 introduction?', 'Flexbox is mainly one-dimensional; Grid lays out rows and columns in two dimensions', 'Grid is for text only; Flexbox is for images only', 'Flexbox requires JavaScript', 'There is no difference', 0, 'The lecture introduces Flexbox for a flexible axis and Grid for a two-dimensional layout.'],
    ['Which HTML/CSS relationship creates a flex layout for a set of cards?', 'Set display:flex on their common parent', 'Set display:flex on each text node only', 'Set order on the page title', 'Set align-items on an unrelated footer', 0, 'Flex layout is established on the parent; its direct children become flex items.'],
    ['A responsive page has a header, navigation, main content, sidebar, and footer. Which approach best matches Tutorial 2?', 'Use Flexbox for the layout and a media query to change the arrangement on small screens', 'Use fixed pixel positions for every item', 'Use JavaScript to rewrite all HTML at each width', 'Put every region inside one paragraph', 0, 'The tutorial asks for a responsive page using Flexbox and media queries.']
  ], short: [
    ['Explain the relationship between a flex container and its flex items.', 'The element with display:flex is the flex container. Its direct children are flex items; deeper descendants are not items of that outer container unless their own parent is also a flex container.'],
    ['What is the difference between the main axis and cross axis in a row flex container?', 'In a row container, the main axis runs horizontally and the cross axis runs vertically. justify-content works on the main axis; align-items works on the cross axis.'],
    ['Write CSS that places the direct children of .cards in a row, spaces them evenly, and centers them vertically.', '.cards { display: flex; justify-content: space-evenly; align-items: center; }'],
    ['Write a media query that stacks .content and .sidebar vertically when the viewport is 600px wide or less.', '@media (max-width: 600px) { .layout { flex-direction: column; } }'],
    ['How would you arrange a page’s main content and sidebar side by side on desktop, then stack the sidebar below the content on mobile?', 'Make their shared parent a flex container with row direction by default. In a max-width media query, change that parent to flex-direction: column.'],
    ['What does the `order` property do, and does it rewrite the HTML order?', 'It changes the visual order of flex items. It does not change their order in the HTML source or the document structure.'],
    ['Summarize the Flexbox requirements of Tutorial 2’s four-image card.', 'The card contains four images; size them to about 70% of the card height, center them vertically, and distribute them evenly horizontally. The card needs a usable height for percentage sizing.'],
    ['Why might a percentage height on a flex item not produce the expected size?', 'A percentage height depends on a definite height in the containing block. Give the card/container a defined height, then size the item relative to it.'],
    ['Give a simple Flexbox rule for a navigation bar with links in one horizontal row and a gap between them.', '.navigation { display: flex; flex-direction: row; gap: 1rem; }'],
    ['What layout changes does the responsive page activity require between desktop and mobile?', 'On desktop, place the sidebar next to the main content. On small screens, place the sidebar below the main content, using Flexbox and a media query.'],
    ['When would CSS Grid be a better fit than Flexbox for a layout?', 'Grid is a good fit when the layout needs coordinated rows and columns in two dimensions. Flexbox is suited to arranging items along one primary row or column.'],
    ['A flex item is not moving when you change `order`. Name two things to inspect.', 'Check that the element is a direct child of the flex container and that the order rule targets the right item. Also check whether another rule overrides the value.']
  ]},
  { week: 3, mcq: [
    ['Which keyword declares a block-scoped variable that can be reassigned?', 'const', 'let', 'static', 'define', 1, 'let declares a block-scoped binding that can be reassigned.'],
    ['What does === compare?', 'Only whether two values are truthy', 'Value after coercion only', 'Value and type without coercion', 'Whether two variables have the same name', 2, 'Strict equality compares value and type without type coercion.'],
    ['Which array method returns a new array by transforming each item?', 'forEach()', 'map()', 'find()', 'some()', 1, 'map calls a callback for each item and returns the resulting array.'],
    ['Which method selects the first element matching a CSS selector?', 'document.getSelector()', 'document.querySelector()', 'document.findElement()', 'window.query()', 1, 'querySelector returns the first matching element or null.'],
    ['How do you register a click handler on a button element stored in btn?', 'btn.click = handler;', 'btn.addEventListener("click", handler);', 'btn.on("click", handler);', 'addEvent("click", btn);', 1, 'addEventListener registers an event handler.'],
    ['What does JSON.parse(text) do?', 'Converts a JavaScript value to JSON text', 'Parses JSON text into a JavaScript value', 'Sends JSON to a server', 'Validates an HTML form', 1, 'JSON.parse parses a JSON-formatted string.'],
    ['What is the result of Boolean(0)?', 'true', 'false', '0', 'undefined', 1, 'Zero is a falsy value, so Boolean(0) is false.'],
    ['Which syntax safely reads user.name when user may be null?', 'user &&.name', 'user?.name', 'user??.name', 'user!.name', 1, 'Optional chaining short-circuits if user is null or undefined.'],
    ['Which statement stops the current loop iteration and moves to the next one?', 'break', 'continue', 'return', 'throw', 1, 'continue skips the rest of the current iteration.'],
    ['What does Array.filter() return?', 'A boolean', 'A new array of items that pass the test', 'The first item only', 'The original array sorted', 1, 'filter returns a shallow copy containing matching elements.'],
    ['Which event is commonly used to handle form submission?', 'submit', 'hover', 'resize', 'focusout only', 0, 'A form submit event is handled on the form element.'],
    ['What does event.preventDefault() do in a form submit handler?', 'Stops the browser’s default submission behavior', 'Deletes the form', 'Stops all JavaScript execution', 'Clears every input', 0, 'It prevents the default action, such as navigation or reload.'],
    ['Which operator provides a fallback only when the left value is null or undefined?', '||', '&&', '??', '!', 2, 'Nullish coalescing checks specifically for null or undefined.'],
    ['What does fetch(url) return?', 'A Response immediately', 'A Promise that fulfills with a Response', 'A parsed JSON object immediately', 'An HTML element', 1, 'fetch returns a promise for the response; reading the body is a separate asynchronous step.']
  ], short: [
    ['Write JavaScript that selects a button and logs “Clicked” when it is clicked.', 'document.querySelector("button").addEventListener("click", () => console.log("Clicked"));'],
    ['Explain one difference between let and const.', 'Both are block-scoped. A let binding can be reassigned; a const binding cannot be reassigned, though an object or array it refers to may still be mutated.'],
    ['Write a function that returns the square of a number n.', 'function square(n) { return n * n; }'],
    ['How would you convert a JSON string into a JavaScript object?', 'Use JSON.parse(jsonText), handling invalid JSON if the input is not trusted or guaranteed valid.'],
    ['What is the difference between map() and filter()?', 'map transforms every element into a new array of the same length. filter returns a new array containing only elements that pass a condition.'],
    ['Write a short example that prevents a form from reloading the page when submitted.', 'form.addEventListener("submit", event => { event.preventDefault(); });']
  ]}
];

for (const extra of window.WEB_CSS_BANK) {
  const week = (window.WEB_QUIZ || []).find(item => item.week === extra.week);
  if (!week) continue;
  week.mcq.push(...extra.mcq.map(q => ({ q: q[0], o: q.slice(1, 5), a: q[5], e: q[6] })));
  week.short.push(...extra.short.map(q => ({ q: q[0], a: q[1] })));
}
const cssStats = document.querySelectorAll('.web-stats .web-chip');
if (cssStats[1]) cssStats[1].textContent = `${(window.WEB_QUIZ || []).reduce((n, w) => n + w.mcq.length, 0)} câu trắc nghiệm`;
if (cssStats[2]) cssStats[2].textContent = `${(window.WEB_QUIZ || []).reduce((n, w) => n + w.short.length, 0)} câu short answer`;
const countSelect = document.querySelector('#exam-count');
if (countSelect) {
  const allMcq = (window.WEB_QUIZ || []).reduce((n, w) => n + w.mcq.length, 0) +
    (window.WEB_EXTRA_MCQ || []).reduce((n, w) => n + w.items.length, 0);
  const last = countSelect.querySelector('option:last-child');
  if (last) { last.value = String(allMcq); last.textContent = `Toàn bộ ngân hàng · ${allMcq} câu`; }
  if (![...countSelect.options].some(o => o.value === String(allMcq))) {
    const option = document.createElement('option'); option.value = String(allMcq); option.textContent = `Toàn bộ ngân hàng · ${allMcq} câu`; countSelect.append(option);
  }
  if (allMcq >= 200 && ![...countSelect.options].some(o => o.value === '200')) {
    const option = document.createElement('option'); option.value = '200'; option.textContent = '200 câu · khoảng 140 phút'; countSelect.append(option);
  }
}
