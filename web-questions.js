window.WEB_QUIZ = [
{week:1,title:'WWW, HTML & CSS',mcq:[
{q:'Which HTML element represents the main heading of a page?',o:['<head>','<h1>','<title>','<header>'],a:1,e:'<h1> is the top-level content heading; <title> belongs in document metadata.'},
{q:'Which CSS selector targets every element with class="card"?',o:['#card','.card','card','*card'],a:1,e:'A dot selects a class; # selects an id.'}],short:[
{q:'Explain the difference between HTML and CSS.',a:'HTML describes document structure and meaning. CSS controls visual presentation such as layout, colors, and typography.'},
{q:'Write a semantic HTML skeleton for a page with a header, main content, and footer.',a:'<header>...</header>\n<main>...</main>\n<footer>...</footer>'}]},
{week:2,title:'CSS & JavaScript 1',mcq:[
{q:'Which declaration uses Flexbox to lay out direct children in a row?',o:['display: grid','display: flex','position: row','float: flex'],a:1,e:'Flexbox defaults to a row direction.'},
{q:'How do you select an element by id using querySelector?',o:['querySelector(".menu")','querySelector("menu")','querySelector("#menu")','querySelector("*menu")'],a:2,e:'CSS id selectors use #.'}],short:[
{q:'What is the CSS box model?',a:'An element is laid out as content surrounded by padding, border, and margin. box-sizing changes how declared width and height include these parts.'},
{q:'Show a JavaScript event listener that responds to a button click.',a:'document.querySelector("button").addEventListener("click", () => { /* handle click */ });'}]},
{week:3,title:'JavaScript 2',mcq:[
{q:'What does Array.map() return?',o:['The first matching element','A new array containing transformed values','A boolean','The original array after sorting'],a:1,e:'map creates a new array by applying a callback to each element.'},
{q:'Which syntax safely reads a nested property when an intermediate value may be null?',o:['obj.user.name!','obj?.user?.name','obj??user.name','obj::user.name'],a:1,e:'Optional chaining short-circuits when a reference is null or undefined.'}],short:[
{q:'Compare map() and filter() for an array.',a:'map transforms each element and returns an array of the same length. filter keeps elements that satisfy a predicate, so the result can be shorter.'},
{q:'What is a JavaScript object, and how can you read its name property?',a:'An object stores values under named keys. Example: const user = { name: "An" }; user.name or user["name"].'}]},
{week:4,title:'Promises & JSON',mcq:[
{q:'What does Promise.then() do?',o:['Immediately converts a promise to JSON','Registers a callback for fulfillment (and can chain a new promise)','Blocks until the promise finishes','Cancels the promise'],a:1,e:'then registers asynchronous continuation and returns a promise for chaining.'},
{q:'Which method parses a JSON string into a JavaScript value?',o:['JSON.stringify()','JSON.parse()','Object.fromJSON()','parse.JSON()'],a:1,e:'JSON.parse converts JSON text to a JavaScript value; stringify does the reverse.'}],short:[
{q:'Describe the pending, fulfilled, and rejected states of a Promise.',a:'Pending means work has not settled. Fulfilled means it completed successfully with a value. Rejected means it failed with a reason.'},
{q:'How do async/await and try/catch work together for a promise?',a:'Await the promise inside an async function and use try/catch to handle a rejection.'}]},
{week:5,title:'Fetch APIs',mcq:[
{q:'What must usually follow fetch(url) before reading a JSON response body?',o:['response.json()','response.stringify()','JSON.fetch()','await fetch.close()'],a:0,e:'fetch resolves to a Response; response.json() reads and parses its body asynchronously.'},
{q:'Does fetch reject its promise for an HTTP 404 response by default?',o:['Yes, every non-2xx status rejects','No; check response.ok or response.status','Only when using JSON','Only with POST'],a:1,e:'Network errors reject fetch; HTTP error statuses still resolve to a Response.'}],short:[
{q:'Write the basic steps for fetching JSON and handling an HTTP error.',a:'const response = await fetch(url); if (!response.ok) throw new Error(`HTTP ${response.status}`); const data = await response.json();'},
{q:'What is the purpose of an API endpoint?',a:'It is a URL that exposes a resource or operation so a client can communicate with a service using an agreed request/response format.'}]},
{week:6,title:'Node.js 1',mcq:[
{q:'What is Node.js primarily used for?',o:['Running JavaScript outside the browser','Styling HTML documents','Replacing the HTTP protocol','Rendering CSS selectors'],a:0,e:'Node.js provides a JavaScript runtime outside the browser, commonly used for servers and tools.'},
{q:'In Node.js, which object commonly provides environment variables?',o:['window.env','process.env','document.env','node.config'],a:1,e:'Environment variables are exposed through process.env.'}],short:[
{q:'Give one difference between browser JavaScript and Node.js JavaScript.',a:'Browser JavaScript has APIs such as DOM and window. Node.js has server/runtime APIs such as process and filesystem modules; neither environment automatically provides the other environment’s globals.'},
{q:'Why should server configuration such as a port be read from an environment variable?',a:'It lets the same code run with different deployment settings and avoids hard-coding environment-specific configuration.'}]},
{week:7,title:'Node.js 2',mcq:[
{q:'What is the common role of npm in a Node.js project?',o:['Compile CSS in the browser','Manage packages and project scripts','Serve as a database','Replace JavaScript modules'],a:1,e:'npm installs/manages dependencies and runs scripts defined by a project.'},
{q:'What does module.exports provide in CommonJS?',o:['A way to expose values from a module','A browser DOM node','A promise scheduler','An HTTP status code'],a:0,e:'CommonJS modules export values using module.exports (or exports).'}],short:[
{q:'What information does package.json commonly hold?',a:'Project metadata, dependency declarations, and scripts such as start or test.'},
{q:'Explain why splitting a server application into modules is useful.',a:'Modules group related responsibilities, make dependencies clearer, and make code easier to reuse, test, and maintain.'}]},
{week:8,title:'Node.js 3',mcq:[
{q:'In Express, what is middleware?',o:['A database row','A function in the request/response processing chain','A CSS framework','A browser event'],a:1,e:'Middleware can inspect or modify request/response and pass control with next().'},
{q:'What does res.status(404).json(data) do in Express?',o:['Sends JSON with HTTP status 404','Redirects to a database','Parses request JSON','Starts a new server'],a:0,e:'It sets the response status and sends a JSON response.'}],short:[
{q:'Describe the purpose of next() in Express middleware.',a:'next() passes control to the next middleware or route handler; next(error) passes an error to error-handling middleware.'},
{q:'Give the basic structure of an Express route that returns a list of items.',a:'app.get("/items", async (req, res, next) => { try { const items = await getItems(); res.json(items); } catch (err) { next(err); } });'}]},
{week:9,title:'Database',mcq:[
{q:'What is the purpose of a primary key in a relational table?',o:['To uniquely identify each row','To store a CSS class','To encrypt every column','To sort the table permanently'],a:0,e:'A primary key uniquely identifies a row and cannot be duplicated.'},
{q:'Why use parameterized queries?',o:['To concatenate user input faster','To reduce SQL injection risk and separate values from SQL text','To avoid database indexes','To convert SQL into JSON'],a:1,e:'Parameters keep user data separate from executable SQL syntax.'}],short:[
{q:'Explain the relationship between a foreign key and referential integrity.',a:'A foreign key references a key in another table. Referential integrity ensures the reference points to a valid row (or follows the configured null/delete rule).'},
{q:'When would you use a JOIN?',a:'Use a JOIN to retrieve related data stored across tables by matching their related key columns.'}]},
{week:10,title:'MongoDB',mcq:[
{q:'Which data model does MongoDB primarily use?',o:['Documents stored in collections','Rows stored only in fixed relational tables','HTML nodes','Keyframes'],a:0,e:'MongoDB stores BSON documents grouped into collections.'},
{q:'Which method is commonly used to find matching documents in a MongoDB collection?',o:['collection.selectRows()','collection.find()','collection.querySQL()','collection.fetchHTML()'],a:1,e:'find(filter) queries documents matching a filter.'}],short:[
{q:'Compare a MongoDB document with a relational row.',a:'Both represent records. A MongoDB document is a BSON object and can contain nested documents/arrays with a flexible schema; a relational row follows a table schema.'},
{q:'What is an index used for in MongoDB?',a:'An index helps MongoDB locate matching documents more efficiently, at the cost of storage and additional work on writes.'}]},
{week:11,title:'Introduction to React',mcq:[
{q:'What does a React component usually return?',o:['A SQL table','A description of UI, commonly JSX','A Node process','A CSS file only'],a:1,e:'A function component returns React elements, commonly written using JSX.'},
{q:'Why should React state be updated with a setter rather than mutated directly?',o:['The setter informs React to schedule a re-render','Direct mutation always deletes the component','The setter changes HTML into CSS','State is read-only from JavaScript'],a:0,e:'State setters let React observe the update and render the UI with the new state.'}],short:[
{q:'What is the difference between props and state?',a:'Props are inputs passed from a parent component. State is data managed by a component (or hook) that can change over time.'},
{q:'Why do list items in React need a stable key?',a:'Keys help React match items between renders so it can update, insert, or remove the correct elements efficiently.'}]},
{week:12,title:'React Final',mcq:[
{q:'What is the purpose of useEffect in a function component?',o:['To perform side effects such as subscriptions or data synchronization','To declare a CSS selector','To create a MongoDB collection','To replace JSX'],a:0,e:'useEffect synchronizes a component with external systems; dependencies control when it re-runs.'},
{q:'What should an effect do when it subscribes to an event source?',o:['Return cleanup that unsubscribes when needed','Mutate props','Call the component recursively','Ignore component unmount'],a:0,e:'Cleanup prevents stale subscriptions and resource leaks.'}],short:[
{q:'What does the dependency array of useEffect control?',a:'It tells React which reactive values the effect depends on, so React can re-run the effect when those values change. An empty array means no reactive dependencies; the effect runs after mount (with development-mode caveats).'},
{q:'Explain controlled input in React.',a:'A controlled input gets its value from React state and updates that state through an onChange handler, keeping the displayed value synchronized with application state.'}]}
];

// Load the additional JavaScript and React questions before quiz/exam page scripts run.
document.write('<script src="web-javascript-bank.js"><\/script>');
document.write('<script src="web-css-bank.js"><\/script>');
document.write('<script src="web-short-rewrite.js"><\/script>');
document.write('<script src="web-lecture-mcq-bank.js"><\/script>');
document.write('<script src="web-final-style-replacements.js"><\/script>');
document.write('<script src="web-essay-bank.js"><\/script>');
