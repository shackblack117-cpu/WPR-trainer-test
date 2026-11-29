// Supplementary practice bank. Tuple format: [question, A, B, C, D, answerIndex, explanation]
window.WEB_EXTRA_MCQ = [
{week:1,items:[
['Which declaration tells the browser to parse an HTML5 document?','<HTML5>','<!doctype html>','<meta html5>','<version>5</version>',1,'The doctype declaration selects standards mode for HTML.'],
['Which element should contain the page title shown in the browser tab?','<body>','<main>','<title>','<caption>',2,'The title element belongs inside head and names the document.'],
['Which attribute provides alternative text for an image?','href','alt','srcset','title-only',1,'alt describes the image for assistive technology and fallback contexts.'],
['Which element groups navigation links semantically?','<nav>','<aside>','<figure>','<summary>',0,'nav identifies a major block of navigation links.'],
['Which input type asks the browser to validate an email-like value?','text','mail','email','address',2,'type=email provides email-oriented input semantics and basic browser validation.'],
['Which element creates a hyperlink to another page?','<link>','<a>','<route>','<url>',1,'An anchor with href creates a navigable hyperlink.'],
['What is the purpose of the viewport meta tag on mobile pages?','Load a font','Set the layout viewport for device width and scale','Enable JavaScript','Choose the page language',1,'The viewport declaration helps the layout use the device width.'],
['Which element is intended for a self-contained composition such as a blog post?','<article>','<span>','<label>','<meta>',0,'article represents a standalone, reusable piece of content.']
]},
{week:2,items:[
['Which selector has the highest specificity among these?','p',' .note','#main','*',2,'An ID selector has higher specificity than class and element selectors.'],
['What does box-sizing: border-box do to a declared width?','Includes content, padding, and border','Includes margin only','Makes width relative to the parent','Removes padding',0,'With border-box the declared width includes content, padding, and border.'],
['Which CSS property controls the space inside an element border?','margin','padding','gap-only','outline',1,'Padding is the space between content and border.'],
['Which declaration centers flex children along the main axis?','align-items:center','justify-content:center','text-align:flex','vertical-align:center',1,'justify-content aligns items along the main axis.'],
['Which declaration creates a two-column CSS Grid?','grid-template-columns: 1fr 1fr','columns: 2','display: columns','grid: 2px',0,'Grid columns are defined using grid-template-columns.'],
['What is the usual purpose of a media query?','Change styles based on device or viewport conditions','Import JavaScript','Create HTML elements','Validate a form',0,'Media queries apply CSS when conditions such as viewport width match.'],
['Which CSS unit is relative to the root element font size?','em','rem','px','vh',1,'rem is based on the root element font size.'],
['Which JavaScript method selects the first element matching a CSS selector?','getElementsByClass','querySelector','selectFirst','findElement',1,'querySelector returns the first matching element or null.']
]},
{week:3,items:[
['What does Array.filter() return?','A new array containing items that pass a test','A single index','Always the original array','A promise',0,'filter keeps elements whose callback result is truthy.'],
['What is the result of typeof [] in JavaScript?','"array"','"list"','"object"','"undefined"',2,'Arrays are objects in JavaScript, so typeof [] is object.'],
['Which operator compares both value and type without coercion?','==','===','=','!=',1,'Strict equality does not coerce operand types.'],
['What does the spread syntax [...items] do for an array?','Creates a shallow copy with the array elements','Deep clones nested objects','Sorts the array','Freezes the array',0,'Array spread copies element references into a new array.'],
['Which value is falsy?','[]','{}','"0"','0',3,'Numeric zero is falsy; empty arrays and objects are truthy.'],
['What does destructuring do in `const {name} = user`?','Deletes the name property','Extracts a property into a variable','Converts object to JSON','Creates a class',1,'Object destructuring reads a property into a local binding.'],
['What does `arr.find(test)` return when a match exists?','A new array of matches','The first matching element','The number of matches','A boolean only',1,'find returns the first element satisfying the predicate.'],
['Which syntax supplies a fallback only when a value is null or undefined?','||','??','&&','?.',1,'Nullish coalescing uses the right side only for null or undefined.']
]},
{week:4,items:[
['What does Promise.all() do if one input promise rejects?','Waits forever','Rejects with the first rejection while other work may continue','Converts rejection to null','Retries every promise',1,'Promise.all rejects when an input rejects; it does not cancel the other work.'],
['Which keyword declares a function that can use await?','async','defer','promise','yield-only',0,'An async function returns a promise and can use await.'],
['What does JSON.stringify(value) produce?','A JSON text representation','A parsed object','A DOM node','A promise',0,'stringify serializes a JavaScript value into JSON text.'],
['What happens if JSON.parse receives invalid JSON text?','It returns undefined','It throws a SyntaxError','It returns an empty object','It silently repairs it',1,'Invalid JSON causes JSON.parse to throw SyntaxError.'],
['In a promise chain, what does returning a value from then callback do?','Passes it as fulfillment value to the next then','Stops the chain','Rejects automatically','Runs callback synchronously only',0,'The next promise in the chain fulfills with the returned value.'],
['How should an async function signal an error to its caller?','Throw an error or return a rejected promise','Use console.log only','Return false in every case','Call JSON.parse',0,'Throwing inside async causes its returned promise to reject.'],
['Which Promise method handles a rejection branch?','then only','catch','finally only','resolve',1,'catch registers a rejection handler.'],
['What is a common benefit of async/await?','It makes asynchronous work synchronous','It makes promise-based flow easier to read','It removes all errors','It speeds up network requests',1,'async/await provides readable syntax over promises; it remains asynchronous.']
]},
{week:5,items:[
['Which fetch response property is false for HTTP 404?','response.url','response.ok','response.headers','response.type',1,'ok is true for successful 2xx status codes and false for 404.'],
['What does `await response.json()` do?','Reads and parses the response body as JSON','Sends JSON to the server','Checks CORS','Closes the server',0,'json asynchronously consumes the body and parses JSON.'],
['Which HTTP method is conventionally used to retrieve a resource?','GET','DELETE','PATCH','CONNECT',0,'GET requests a representation of a resource.'],
['Where should a request body normally be supplied for a JSON POST?','In the options object body property','In the URL fragment only','In response.json()','In the HTML title',0,'fetch accepts method, headers, and body in its options argument.'],
['Why set `Content-Type: application/json` on a JSON request?','It tells the server how to interpret the request body','It enables JavaScript','It encrypts the request','It sets the HTTP method',0,'The header identifies the media type of the submitted body.'],
['What is CORS primarily about?','Browser rules for cross-origin requests','CSS layout','Database indexing','Compressing JSON',0,'CORS controls whether browser scripts may access cross-origin responses.'],
['Can fetch normally be used with async/await?','Yes, await fetch(url) returns a Response','No, fetch is synchronous','Only for local files','Only with POST',0,'fetch returns a promise and can be awaited in an async function.'],
['Why should code check response.ok before using response data?','HTTP error statuses usually still resolve fetch','response.json always throws on 404','The browser hides all headers otherwise','It enables HTTPS',0,'fetch rejects for network errors, not for ordinary HTTP error statuses.']
]},
{week:6,items:[
['Which Node.js module provides file-system operations?','fs','path-html','dom','style',0,'The built-in fs module provides file-system APIs.'],
['What does `require("./util")` commonly do in CommonJS?','Loads a local module','Installs a package','Starts a browser','Creates an HTTP response',0,'require loads and returns a module export.'],
['What does `process.argv` contain?','Command-line arguments','HTTP headers','Database rows','DOM elements',0,'process.argv exposes the arguments passed to the Node process.'],
['Which module helps build paths safely across operating systems?','path','screen','css','querySelector',0,'The path module provides platform-aware path utilities.'],
['What is npm install used for in a project?','Install declared package dependencies','Compile HTML tags','Start MongoDB','Open a browser tab',0,'npm install installs dependencies declared by the project.'],
['What is a package-lock file for?','Recording a reproducible dependency tree','Storing passwords','Writing CSS variables','Caching browser DOM',0,'The lock file records exact dependency resolutions.'],
['Which global is available in Node.js but not normally in browser scripts?','process','Array','Promise','JSON',0,'process is a Node runtime global.'],
['What should a server avoid committing to source control?','Public route names','Secret credentials and API keys','Function names','HTML tags',1,'Secrets belong in protected configuration such as environment variables.']
]},
{week:7,items:[
['In CommonJS, how can a module expose a function?','module.exports = functionName','window.export(functionName)','document.module(functionName)','public functionName',0,'module.exports assigns the value callers receive from require.'],
['Why use `const` for a binding that will not be reassigned?','It prevents reassignment of the binding','It freezes nested objects','It makes the variable global','It converts it to JSON',0,'const prevents rebinding, but objects assigned to it can still be mutated.'],
['What does `npm run start` do?','Runs the start script defined in package.json','Installs Node.js','Deletes node_modules','Starts every script',0,'npm run invokes a named package script.'],
['What is a runtime dependency?','A package needed while the application runs','A comment in source code','A browser extension only','A CSS selector',0,'Runtime dependencies are required by the running application.'],
['What is the purpose of an environment variable?','Provide configuration outside the source code','Add a CSS class','Create a database table','Define an HTML element',0,'Environment variables separate deployment configuration from code.'],
['What does `exports.name = value` do in CommonJS?','Adds a named export to the module export object','Imports a browser API','Changes the package name','Runs a shell command',0,'exports is initially a reference to module.exports.'],
['Why split code into modules?','To separate responsibilities and make code reusable','To avoid all function calls','To make files execute in random order','To replace package.json',0,'Modules help structure responsibilities and reuse code.'],
['What is the role of `package.json` scripts?','Provide named commands for common project tasks','Store rendered HTML','Define database schema only','Replace JavaScript files',0,'Scripts give repeatable command aliases such as start or test.']
]},
{week:8,items:[
['Which Express method registers a route for HTTP POST?','app.get()','app.post()','app.routeGet()','app.send()',1,'app.post registers a handler for POST requests.'],
['What does express.json() middleware do?','Parses JSON request bodies','Serializes every response','Connects MongoDB','Serves CSS only',0,'It parses incoming JSON bodies and populates req.body.'],
['What does `res.status(201).json(item)` do?','Sends JSON with status 201','Parses a JSON request','Redirects to status page','Starts the server',0,'It sets the response status and sends a JSON representation.'],
['Where is a URL path parameter such as /users/:id read?','req.params.id','req.body.id only','res.params.id','process.argv.id',0,'Express places named route parameters on req.params.'],
['What does `next(err)` do in Express middleware?','Passes an error to error-handling middleware','Sends a 200 response','Parses query strings','Restarts the server',0,'Passing an error to next skips normal middleware and enters error handling.'],
['Which response status generally means a resource was not found?','201','301','404','500',2,'404 indicates that the requested resource was not found.'],
['Why should a server validate incoming request data?','Client input can be missing, malformed, or untrusted','Browsers always send correct data','Express validates every domain rule automatically','It reduces HTML size',0,'Server-side validation is necessary because clients are not trusted.'],
['What is middleware order in Express?','Handlers run in registration order when a request matches','Order is random','Errors run first always','Only the last middleware runs',0,'Middleware is called in the order it is registered.']
]},
{week:9,items:[
['What does SQL SELECT retrieve?','Rows/columns from one or more tables','A CSS style','A Node package','An HTML element',0,'SELECT queries data from database tables or views.'],
['Which SQL clause filters rows before grouping?','WHERE','ORDER BY','LIMIT','CREATE',0,'WHERE filters rows that satisfy a condition.'],
['What does a database transaction help provide?','An all-or-nothing group of changes','A CSS layout','A browser route','A JSON parser',0,'Transactions group operations so they commit together or roll back.'],
['What does a unique constraint prevent?','Duplicate values in the constrained key/columns','All updates','Nulls in every column','Database reads',0,'Unique constraints enforce uniqueness across rows.'],
['What is a prepared statement useful for?','Executing parameterized SQL safely','Styling query results','Creating an HTML form','Caching images',0,'Parameters separate values from SQL syntax and reduce injection risk.'],
['Why normalize relational data?','Reduce unwanted duplication and update anomalies','Make every table have one row','Remove all keys','Avoid all joins',0,'Normalization organizes dependencies to reduce redundancy and anomalies.'],
['What does ORDER BY name DESC do?','Sorts results by name in descending order','Deletes duplicate names','Groups by name','Filters null names',0,'DESC requests descending sort order.'],
['What is a database connection pool?','A reusable set of database connections','A table of passwords','A JSON array of rows','An HTML element',0,'Pooling reuses connections instead of opening a new one per request.']
]},
{week:10,items:[
['What format does MongoDB store documents in internally?','BSON','CSV only','HTML','CSSOM',0,'MongoDB uses BSON, a binary serialization format similar to JSON.'],
['Which MongoDB operation inserts one document?','insertOne()','addRow()','putSQL()','appendHTML()',0,'insertOne inserts a single document into a collection.'],
['What does a MongoDB filter `{active: true}` select?','Documents whose active field is true','Only documents with no active field','Every collection','The active database only',0,'The filter matches documents with the specified field value.'],
['Which operator matches values greater than a threshold?','$gt','$eq','$in','$set',0,'$gt means greater than.'],
['What does updateOne() do?','Updates the first document matching a filter','Updates every collection','Creates a database','Returns an HTML response',0,'updateOne targets one matching document.'],
['Why should an application validate MongoDB input even with flexible schemas?','Flexible storage does not enforce all application rules','MongoDB rejects all invalid business values automatically','Validation is only for CSS','Documents cannot contain user input',0,'The application still needs domain and type validation.'],
['What is an embedded document?','A document nested inside another document','A PDF attachment only','A SQL foreign key','A browser iframe',0,'MongoDB documents can contain nested subdocuments.'],
['When might a reference be preferable to embedding?','When related data is large, shared, or independently updated','Whenever a field is a string','When no relationship exists','Only for CSS settings',0,'References can suit large/shared data or separately managed entities.']
]},
{week:11,items:[
['Which syntax embeds JavaScript expressions inside JSX?','{expression}','<% expression %>','$(expression)','[[expression]]',0,'JSX uses curly braces for JavaScript expressions.'],
['How does a parent normally pass data to a child component?','Props','Global CSS','DOM attributes only','process.env',0,'Props are component inputs passed from parents.'],
['What should a React component key be among sibling list items?','Stable and unique','The same constant for all','A random value on every render','A CSS class only',0,'Stable unique keys help React match list items between renders.'],
['Which event prop handles a click in JSX?','onclick','onClick','click-event','handle.click',1,'React event props use camelCase, such as onClick.'],
['What does a state setter trigger?','A React update/render with the new state','A full server restart','A CSS build','A database migration',0,'State setters schedule a component update.'],
['Why should a component avoid changing props?','Props are inputs owned by the parent','Props are always strings','React cannot render props','Props are database connections',0,'A component treats props as read-only inputs.'],
['What does conditional rendering mean?','Choose which UI to render based on a condition','Compile JSX only once','Create a CSS media query','Change npm package versions',0,'JavaScript conditions can select which React elements are returned.'],
['What does a fragment let you do?','Group elements without adding an extra DOM wrapper','Fetch data from an API','Create component state','Style a database',0,'Fragments group children without an extra DOM node.']
]},
{week:12,items:[
['When does an effect cleanup function run?','Before the effect re-runs and when the component unmounts','Only when the page first loads','Before every render, even without re-run','Never',0,'React runs cleanup before a changed effect runs again and on unmount.'],
['What does an empty dependency array commonly mean for useEffect?','Run after mount, then not for changing reactive dependencies','Run on every render','Never run','Run only on server errors',0,'With no reactive dependencies the effect is not re-synchronized on updates.'],
['Why should useEffect dependencies include values used by the effect?','To keep the effect synchronized with current values','To improve CSS specificity','To disable re-rendering','To make fetch synchronous',0,'Dependencies let React re-run the effect when referenced reactive values change.'],
['How should a controlled input update its value?','Use state as value and update it in onChange','Change the DOM directly only','Use a CSS pseudo-class','Read process.argv',0,'React state is the source of truth for a controlled input.'],
['What is a common pattern for loading data in an effect?','Start async work, track loading/error, and clean up stale work if needed','Call setState forever in a loop','Fetch during JSX parsing','Ignore response errors',0,'Async effects should handle loading, failure, and stale responses.'],
['Why can an effect run twice in development Strict Mode?','To help reveal effects that are not safe to repeat/clean up','Because the browser duplicates the DOM','It always means production bug','Because JSX requires two scripts',0,'Strict Mode may repeat setup/cleanup checks in development.'],
['What is a custom Hook?','A function using React hooks to reuse stateful logic','A class selector','An HTML custom element only','A database trigger',0,'Custom hooks share reusable logic and conventionally start with use.'],
['Where should a user-triggered form submission usually be handled?','In the form onSubmit event handler','In CSS','Inside a key prop','In package-lock.json',0,'Event handlers are the direct place for user-triggered actions.']
]}
];

// Refresh simulation sizes after the supplementary bank is available.
const examCountSelect = document.querySelector('#exam-count');
if (examCountSelect) {
  const totalExamQuestions = (window.WEB_QUIZ || []).reduce((n, week) => n + week.mcq.length, 0) +
    (window.WEB_EXTRA_MCQ || []).reduce((n, week) => n + week.items.length, 0);
  const totalOption = [...examCountSelect.options].find(option => option.textContent.startsWith('Toàn bộ ngân hàng'));
  if (totalOption) { totalOption.value = String(totalExamQuestions); totalOption.textContent = `Toàn bộ ngân hàng · ${totalExamQuestions} câu`; }
  else { const option = document.createElement('option'); option.value = String(totalExamQuestions); option.textContent = `Toàn bộ ngân hàng · ${totalExamQuestions} câu`; examCountSelect.append(option); }
  if (totalExamQuestions >= 200 && ![...examCountSelect.options].some(option => option.value === '200')) {
    const option = document.createElement('option'); option.value = '200'; option.textContent = '200 câu · khoảng 140 phút'; examCountSelect.append(option);
  }
}
