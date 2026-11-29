// Short-answer practice uses concise 2–3 word answers instead of essay prompts.
// Each entry is [short prompt, expected keyword/phrase].
const WEB_SHORT_REWRITE = {
  1: [
    ['HTML describes document ___, while CSS controls its appearance.', 'structure and meaning'],
    ['Name the semantic page elements for the header, main content, and footer.', '<header> <main> <footer>'],
    ['Which box-model layer sits between content and border?', 'padding layer'],
    ['Which box-model layer separates neighboring elements outside the border?', 'margin spacing'],
    ['Which CSS setting caps an image at its container width?', 'max-width: 100%'],
    ['What is the innermost box-model area?', 'content area'],
    ['Which property aligns flex items along the main axis?', 'justify-content property'],
    ['Which CSS property sets text color?', 'color property'],
    ['Which HTML tag creates a hyperlink?', '<a> tag'],
    ['What does image alt text provide?', 'image description'],
    ['Which semantic element wraps a page’s primary content?', '<main> element'],
    ['Which selector type can be reused on many elements?', 'class selector']
  ],
  2: [
    ['What CSS model contains content, padding, border, and margin?', 'box model'],
    ['Which DOM method registers an event listener?', 'addEventListener method'],
    ['Which keyword creates a block-scoped variable?', 'let keyword'],
    ['Which DOM property changes an element’s text?', 'textContent property'],
    ['What is upward event propagation called?', 'event bubbling'],
    ['Which property inserts plain text without parsing HTML?', 'textContent property'],
    ['Which API supports multiple handlers for one event?', 'addEventListener method'],
    ['Which CSS feature applies styles at a viewport breakpoint?', 'media query'],
    ['Which selector has the greatest specificity: type, class, or ID?', 'ID selector'],
    ['Which CSS layout system arranges rows and columns in two dimensions?', 'CSS Grid'],
    ['Which property rounds an element’s corners?', 'border-radius property'],
    ['Which box-model area sits outside the border?', 'margin spacing'],
    ['What are a flex container’s direct children called?', 'flex items'],
    ['In a row flex container, which axis does justify-content control?', 'main axis'],
    ['Which declaration stacks the content and sidebar vertically?', 'flex-direction: column'],
    ['Which flex direction places the content and sidebar side by side?', 'flex-direction: row'],
    ['Which property changes the visual order of flex items?', 'order property'],
    ['What value evenly distributes space around flex items?', 'space-evenly distribution'],
    ['What must the parent provide for a percentage height to resolve?', 'definite parent height'],
    ['Which CSS property sets the gap between navigation links?', 'gap property'],
    ['Which responsive feature moves the sidebar below content on mobile?', 'media query'],
    ['Which CSS layout is best suited to a two-dimensional track layout?', 'CSS Grid'],
    ['A flex item must be what relative to its flex container?', 'direct child']
  ],
  3: [
    ['Which array method transforms every item into a new value?', 'map method'],
    ['Which notation reads an object property, as in user.name?', 'dot notation'],
    ['Which array method keeps items that pass a condition?', 'filter method'],
    ['What does a shallow copy retain for nested objects?', 'object references'],
    ['What syntax safely reads a possibly missing nested property?', 'optional chaining'],
    ['Which array method combines items into one accumulated result?', 'reduce method'],
    ['What kind of update creates a new array instead of mutating the old one?', 'immutable update'],
    ['What handles a button click in the DOM?', 'click listener'],
    ['Which keyword declares a reassignable block-scoped variable?', 'let keyword'],
    ['If square(n) returns n * n, what does it calculate?', 'n squared'],
    ['Which function parses JSON text into a JavaScript value?', 'JSON.parse function'],
    ['Which array method transforms each item into a same-length result?', 'map method'],
    ['Which method prevents a form’s default browser action?', 'preventDefault method']
  ],
  4: [
    ['What is a promise called before it settles?', 'pending state'],
    ['Which syntax catches a rejected promise inside async code?', 'try/catch block'],
    ['Which promise method waits for all inputs to fulfill?', 'Promise.all method'],
    ['Which function converts JSON text to a JavaScript value?', 'JSON.parse function'],
    ['Which promise-chain block runs after success or failure?', 'finally block'],
    ['What happens to an async function’s promise when it throws?', 'rejected promise'],
    ['Which runtime mechanism schedules other work while awaiting?', 'event loop']
  ],
  5: [
    ['Which Response property indicates a successful HTTP status?', 'response.ok property'],
    ['What is the URL for an API resource or operation called?', 'API endpoint'],
    ['Which Response method parses a JSON body?', 'response.json() method'],
    ['What does fetch return for an HTTP 404 response?', 'Response object'],
    ['Which browser API can cancel a fetch request?', 'AbortController API'],
    ['Which block can reset loading state after success or failure?', 'finally block'],
    ['Which request header lists acceptable response media types?', 'Accept header']
  ],
  6: [
    ['Which runtime provides APIs such as process and filesystem?', 'Node.js runtime APIs'],
    ['Which object exposes environment variables in Node.js?', 'process.env object']
  ],
  7: [
    ['Which file lists project metadata, dependencies, and scripts?', 'package.json file'],
    ['What code units help separate server responsibilities for reuse?', 'reusable modules']
  ],
  8: [
    ['Which Express function passes control to the next middleware?', 'next() function'],
    ['Which HTTP route method commonly returns a list of items?', 'GET route']
  ],
  9: [
    ['What database rule does a foreign key help enforce?', 'referential integrity'],
    ['Which SQL operation combines rows from related tables?', 'JOIN query']
  ],
  10: [
    ['What is a MongoDB record called?', 'BSON document'],
    ['What data structure can speed up MongoDB lookups?', 'database index']
  ],
  11: [
    ['What are values passed from a parent React component called?', 'props values'],
    ['What helps React identify the same item between list renders?', 'stable key'],
    ['What are parent-provided component inputs called?', 'props values'],
    ['Which event updates a controlled input’s state?', 'onChange event'],
    ['What rule requires Hooks to be called consistently?', 'Rules of Hooks'],
    ['What kind of key identifies the same list item across renders?', 'stable key'],
    ['Where should code for a direct user action usually go?', 'event handler']
  ],
  12: [
    ['What lists the reactive values an effect depends on?', 'dependency array'],
    ['What supplies the value of a controlled React input?', 'React state'],
    ['What function stops an effect’s subscription?', 'cleanup function'],
    ['What outdated value can an effect keep using when a dependency is missing?', 'stale value'],
    ['Which API can cancel an outdated fetch response?', 'AbortController API'],
    ['Where does logic for a button click belong?', 'event handler'],
    ['Which Hook caches a computed value between renders?', 'useMemo Hook']
  ]
};

for (const week of window.WEB_QUIZ || []) {
  const rewritten = WEB_SHORT_REWRITE[week.week];
  if (!rewritten) continue;
  if (rewritten.length !== week.short.length) {
    console.error(`Short-answer mapping mismatch in week ${week.week}: expected ${week.short.length}, got ${rewritten.length}`);
    continue;
  }
  week.short = rewritten.map(([q, a]) => ({ q, a }));
}
