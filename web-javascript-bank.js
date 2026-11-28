// Additional JavaScript practice by lecture. MCQ tuple: question, A-D, answer index, explanation.
window.WEB_JS_BANK = [
{week:2,mcq:[
['What is the value of `Number("12") + 3`?','"123"','15','NaN','"12"',1,'Number converts the numeric string to 12 before addition.'],
['Which declaration is block-scoped and cannot be reassigned?','var','let','const','static',2,'const is block-scoped and prevents rebinding.'],
['What does `Boolean("")` evaluate to?','true','false','undefined','""',1,'An empty string is falsy.'],
['Which event fires when a user submits a form?','change','submit','load','input-only',1,'The form submit event fires on submission.'],
['How do you prevent a form’s default navigation during a submit handler?','event.stop()','event.preventDefault()','form.cancel()','return await',1,'preventDefault cancels the browser’s default action.'],
['What does `document.querySelectorAll(".item")` return?','The first matching element','A static NodeList of matches','An HTML string','A Promise',1,'querySelectorAll returns a static NodeList.'],
['What does `===` check?','Value after coercion','Value and type without coercion','Whether objects have equal properties','Only the type',1,'Strict equality does not perform type coercion.'],
['What does `items.length` return for an empty array?','-1','0','undefined','null',1,'An empty array has length zero.'],
['Which is the correct way to add a CSS class to an element?','element.classList.add("active")','element.css.add("active")','element.class("active")','element.styleClass = "active"',0,'classList.add adds a class token to an element.'],
['What is the result of `[1,2,3].slice(1)`?','[1]','[2,3]','[1,2]','[3]',1,'slice starts at index 1 and returns through the end without mutating the original.']
],short:[
['Explain the difference between `let`, `const`, and `var`.','let and const are block-scoped; let can be reassigned while const cannot be rebound. var is function-scoped and has older hoisting behavior.'],
['Write a click handler that changes the text of an element with id `status` to `Saved`.','document.querySelector("button").addEventListener("click", () => {\n  document.querySelector("#status").textContent = "Saved";\n});'],
['What is event bubbling? Give one situation where event delegation is useful.','An event usually propagates from its target up through ancestor elements. Delegation lets one parent handler process clicks on many child buttons, including children added later.'],
['Compare `textContent` and `innerHTML` when displaying user-provided text.','textContent inserts text without parsing it as markup. innerHTML parses markup, so untrusted input can create injection vulnerabilities.'],
['What does `addEventListener` provide over assigning `element.onclick`?','It allows multiple listeners for the same event and supports options such as once, capture, and passive.']
]},
{week:3,mcq:[
['What does `[2,4,6].map(n => n / 2)` return?','[1,2,3]','[2,4,6]','[1,2,3,4,5,6]','3',0,'map transforms each item and returns a new array.'],
['Which method returns the first array element matching a condition?','filter','find','map','reduce',1,'find returns the first matching item or undefined.'],
['What does `[1,2,3].filter(n => n > 1)` return?','[1]','[2,3]','[true,true]','2',1,'filter retains elements for which the callback returns a truthy value.'],
['What is the result of `const {id} = {id: 7, name: "A"}`?','id is 7','id is the whole object','id is undefined','SyntaxError',0,'Object destructuring extracts the id property.'],
['What does the rest parameter `(...values)` collect?','A single object','Remaining arguments in an array','Only named arguments','A Promise',1,'Rest parameters gather remaining arguments into an array.'],
['What does `const copy = [...original]` create?','A shallow array copy','A deep clone of nested values','A sorted array','A frozen array',0,'Spread copies the array container, not nested objects.'],
['Which method changes the original array by sorting it?','toSorted()','sort()','map()','filter()',1,'sort mutates the array; toSorted returns a sorted copy in modern JavaScript.'],
['What does optional chaining `user?.profile?.name` do if `profile` is null?','Throws immediately','Evaluates to undefined','Evaluates to false','Creates profile',1,'Optional chaining short-circuits to undefined for a nullish receiver.'],
['What is the value of `0 || 10`?','0','10','false','undefined',1,'Logical OR returns the right operand when the left operand is falsy.'],
['What is the value of `0 ?? 10`?','0','10','null','false',0,'Nullish coalescing falls back only for null or undefined, not zero.']
],short:[
['Explain the difference between `map`, `filter`, and `find`.','map transforms every item and returns an array; filter returns all items passing a test; find returns only the first matching item.'],
['What is the difference between a shallow copy and a deep copy of an array containing objects?','A shallow copy duplicates the outer array but keeps references to the same nested objects. A deep copy also duplicates nested values.'],
['Describe optional chaining and give a short example.','Optional chaining safely reads through a possibly nullish value, e.g. `const city = user?.address?.city;`; it returns undefined when a step is null or undefined.'],
['When would you use `reduce` instead of `map`?','Use reduce when combining array items into one accumulated result, such as a sum, grouped object, or lookup map. Use map when producing one transformed output per input.'],
['What does immutability mean when updating an array in a UI?','Create a new array representing the update instead of changing the existing array in place; this makes state changes easier for the UI framework to detect.']
]},
{week:4,mcq:[
['What does `await` do inside an async function?','Waits for a promise to settle before continuing that function','Blocks the entire browser thread','Converts a promise to a callback','Catches every error automatically',0,'await pauses the async function’s continuation, not the whole JavaScript thread.'],
['What does `Promise.resolve(5)` produce?','A fulfilled promise with value 5','The number 5 only','A rejected promise','A callback',0,'Promise.resolve wraps a value as a fulfilled promise.'],
['Which method runs whether a promise fulfills or rejects, without receiving its result?','then','catch','finally','all',2,'finally is intended for cleanup independent of settlement outcome.'],
['What does `Promise.all([p1,p2])` return on success?','An array of fulfillment values in input order','The fastest value only','An array sorted by completion time','A boolean',0,'Promise.all preserves input order in its result array.'],
['What does `Promise.race` settle with?','The result of the first promise to settle','The result of every promise','Only the first input','The last promise to settle',0,'race adopts the first settled promise’s outcome.'],
['How can a rejected promise be handled with async/await?','Use try/catch around the await','Use JSON.stringify','Use setTimeout only','Add a CSS class',0,'A rejection thrown by await can be caught with try/catch.'],
['What does JSON.parse("{\\"ok\\":true}") return?','A JavaScript object','A JSON string','A Promise','A DOM element',0,'JSON.parse converts valid JSON text to a JavaScript object.'],
['What does JSON.stringify omit from a plain object by default?','Enumerable string-keyed properties','Properties whose value is undefined','Numbers','Boolean values',1,'Object properties with undefined values are omitted during serialization.'],
['Why does this `async function f(){ return 4; }` return a Promise?','Every async function returns a Promise','Because 4 is an object','Because return is asynchronous syntax','It does not return a Promise',0,'An async function wraps its returned value in a fulfilled Promise.'],
['What happens if code after `await p` throws inside an async function?','The function’s returned promise rejects','The error is ignored','The promise stays pending forever','The page reloads',0,'An uncaught throw in an async function rejects its returned promise.']
],short:[
['Compare `Promise.all` and `Promise.race`.','Promise.all fulfills when all inputs fulfill and returns values in input order, or rejects when one rejects. Promise.race settles with the first input promise to settle.'],
['Write async/await code that parses a JSON string and handles invalid JSON.','try {\n  const value = JSON.parse(text);\n} catch (error) {\n  console.error("Invalid JSON", error);\n}'],
['Why should cleanup be placed in a `finally` block in a promise chain?','finally runs after either fulfillment or rejection, making it suitable for cleanup such as hiding a loading indicator.'],
['What is the difference between returning a value and throwing inside an async function?','Returning a value fulfills the returned promise with that value. Throwing causes the returned promise to reject with the error.'],
['Why does `await` not freeze the whole browser while a network request is pending?','The async function yields control while the promise is pending; the event loop can process other work, then resumes the function when the promise settles.']
]},
{week:5,mcq:[
['Which fetch option sets a request method to POST?','{method:"POST"}','{type:"POST"}','{http:"POST"}','{verb:"POST"}',0,'fetch uses the method property in its options object.'],
['Which header commonly describes a JSON request body?','Accept-Language: JSON','Content-Type: application/json','Cache-Control: JSON','Origin: application/json',1,'Content-Type describes the media type of the request body.'],
['What does `response.status` contain?','The numeric HTTP status code','The parsed body','The request method','The server hostname only',0,'Response.status is the numeric HTTP status code.'],
['How should a client detect HTTP 500 after fetch resolves?','Check `response.ok` or `response.status`','Assume fetch rejects','Check `response.json` function','Read `window.status`',0,'HTTP error responses still resolve fetch, so inspect the response status.'],
['What should you do before reading a response body as JSON?','Call and await response.json()','Call JSON.stringify(response)','Read response.body as HTML only','Call fetch again',0,'response.json asynchronously reads and parses the body.'],
['What is one reason to use `AbortController` with fetch?','Cancel an in-flight request when it is no longer needed','Automatically retry every error','Convert GET to POST','Parse JSON faster',0,'AbortController can cancel fetch, such as when a view is discarded.'],
['What does a 204 HTTP response usually indicate?','Request succeeded with no response body','Resource permanently moved','Authentication required','Server error',0,'204 No Content indicates success without a response body.'],
['What does CORS preflight commonly use?','OPTIONS request','TRACE request','CONNECT request','PATCH response',0,'Browsers use OPTIONS preflight for certain cross-origin requests.'],
['Why can calling `response.json()` twice fail?','The response body stream is normally consumed once','JSON is unsupported in fetch','The first call deletes the server','A response can contain only text',0,'The body stream is consumed after reading; clone before reading if needed twice.'],
['Which request body is appropriate when sending a JavaScript object as JSON?','JSON.stringify(data)','data.toHTML()','String(data)','JSON.parse(data)',0,'Serialize the object to JSON text for the request body.']
],short:[
['Outline the steps for a robust JSON fetch request.','Call fetch; check response.ok/status; await response.json(); handle network, HTTP, and parsing errors; then update the UI.'],
['Explain the difference between a network failure and an HTTP error response in fetch.','A network failure rejects fetch. An HTTP error such as 404 or 500 still normally resolves to a Response, so code must inspect ok/status.'],
['Show how to cancel a fetch request with AbortController.','const controller = new AbortController();\nfetch(url, { signal: controller.signal });\ncontroller.abort();'],
['Why should a loading indicator be reset in a `finally` block after fetch?','The indicator should stop on both success and failure; finally handles either outcome.'],
['What is the role of the `Accept` request header?','It tells the server which response media types the client can process, for example `Accept: application/json`.']
]},
{week:11,mcq:[
['How do you render a JavaScript variable inside JSX text?','{value}','{{value}}','$(value)','<value>',0,'JSX embeds JavaScript expressions with braces.'],
['What does a React component need to return to render nothing intentionally?','null','undefined only','false string','<empty>',0,'Returning null renders no content.'],
['How do you attach a click handler in JSX?','onClick={handleClick}','onclick="handleClick"','click={handleClick}','on-click={handleClick}',0,'React event prop names use camelCase and receive a function.'],
['What does a controlled input use as its displayed value?','React state','A CSS variable','The component filename','A random key',0,'The value prop is driven by state and updated through onChange.'],
['Why should a state update use the previous-state callback form sometimes?','To compute from the latest queued state','To disable rendering','To mutate props','To avoid JSX',0,'Functional updates avoid stale values when updates are queued.'],
['What does `items.map(item => <li key={item.id}>)` use key for?','Help React identify list children between renders','Show an id attribute to users','Sort items','Create a database index',0,'Keys help React match sibling elements across updates.'],
['Can a React component call Hooks conditionally?','No, call Hooks at the top level in a consistent order','Yes, if the condition is true','Only inside loops','Only in event handlers',0,'Hooks must be called in the same order on every render.'],
['What is the purpose of a fragment in React?','Group sibling elements without adding a wrapper DOM node','Fetch data','Store component state','Attach an event listener',0,'Fragments group elements without an extra DOM element.'],
['What is a prop?','Input passed from a parent component','A mutable global state','A database query','A CSS selector',0,'Props are values supplied to a component by its parent.'],
['How should a component update an array in state?','Create a new array and pass it to the setter','Push into the existing array only','Change props directly','Use document.write',0,'State updates should produce a new array reference.']
],short:[
['Explain props versus state in a React component.','Props are inputs provided by a parent; state is component-managed data that can change and trigger rendering.'],
['Write a controlled text input that stores its value in state.','const [name, setName] = useState("");\n<input value={name} onChange={e => setName(e.target.value)} />'],
['Why must Hooks be called in the same order on every render?','React associates Hook state by call order; conditional or looped calls can shift that mapping and attach state to the wrong Hook.'],
['What is a stable key for a rendered list, and why avoid array indexes when order can change?','A stable key identifies the same logical item across renders, typically a database id. Index keys can cause state or DOM to follow the wrong item when rows are inserted, removed, or reordered.'],
['What is the difference between an event handler and an effect in React?','An event handler responds to a specific user action. An effect synchronizes with an external system after rendering, such as a subscription or network lifecycle.']
]},
{week:12,mcq:[
['When should an effect cleanup function unsubscribe?','Before re-running the effect with changed dependencies and on unmount','Only when the browser closes','Before every JSX expression','Never',0,'Cleanup runs before effect resynchronization and on unmount.'],
['What can cause an effect to run after every render?','No dependency array','An empty dependency array','A stable primitive dependency','A return statement',0,'Without a dependency array, the effect runs after each render.'],
['What is a stale closure in an effect?','An effect callback using values captured from an earlier render','A cached image','An invalid HTML tag','A rejected promise only',0,'Closures capture values from the render in which they were created.'],
['What should an effect dependency list include?','Reactive values from the component that the effect reads','Every function in the application','Only strings','No values ever',0,'Dependencies should include reactive values referenced by the effect.'],
['How can a component avoid showing an outdated fetch result after a query changes?','Abort the previous request or ignore its result during cleanup','Use a random key for the page','Call JSON.stringify twice','Remove the dependency array',0,'Cleanup can abort or mark stale work so older results are ignored.'],
['What does a custom Hook typically do?','Extract and reuse stateful logic between components','Render a DOM tag by itself','Replace all components','Define CSS variables',0,'Custom Hooks reuse logic involving React Hooks.'],
['Why should a state update in an effect avoid unconditional self-triggering?','It can cause an infinite render/effect loop','Effects cannot update state','State setters are synchronous only','It removes event handlers',0,'Updating a dependency every run can repeatedly trigger the effect.'],
['What does `useMemo` primarily cache?','A computed value between renders when dependencies are unchanged','An HTTP response forever','A DOM event','A component prop globally',0,'useMemo caches the result of a calculation based on dependencies.'],
['What is the main purpose of `useCallback`?','Memoize a function reference between renders','Run a callback after every network response','Replace useEffect cleanup','Convert a function to a promise',0,'useCallback returns a memoized function reference.'],
['Which is the best place for logic triggered by clicking Submit?','The form onSubmit handler','An effect with no dependencies','The component key','A CSS pseudo-class',0,'User-event logic belongs in the corresponding event handler.']
],short:[
['Explain effect setup and cleanup using a subscription example.','The effect subscribes when active and returns a cleanup function that unsubscribes before resubscription or when the component unmounts.'],
['Why can omitting a dependency cause a bug in useEffect?','The effect may keep using an old value captured by its closure instead of synchronizing when that reactive value changes.'],
['Give one way to prevent a stale API response from replacing newer results.','Abort the earlier fetch with AbortController or set an active flag in cleanup and ignore results from the obsolete request.'],
['When should logic go in an event handler rather than useEffect?','When it is directly caused by a user action, such as submitting a form or clicking a button; effects are for synchronization caused by rendering/state changes.'],
['What problem does useMemo solve, and when should it be used?','It can avoid recalculating an expensive derived value when dependencies have not changed. Use it when profiling or calculation cost justifies the added complexity.']
]}
];

for (const extra of window.WEB_JS_BANK) {
  const week = (window.WEB_QUIZ || []).find(item => item.week === extra.week);
  if (!week) continue;
  week.mcq.push(...extra.mcq.map(q => ({ q: q[0], o: q.slice(1, 5), a: q[5], e: q[6] })));
  week.short.push(...extra.short.map(q => ({ q: q[0], a: q[1] })));
}
const stats = document.querySelectorAll('.web-stats .web-chip');
if (stats[1]) stats[1].textContent = `${(window.WEB_QUIZ || []).reduce((n, w) => n + w.mcq.length, 0)} câu trắc nghiệm`;
if (stats[2]) stats[2].textContent = `${(window.WEB_QUIZ || []).reduce((n, w) => n + w.short.length, 0)} câu short answer`;
const examCount = document.querySelector('#exam-count');
if (examCount) {
  const lastOption = examCount.querySelector('option:last-child');
  if (lastOption) { lastOption.value = '180'; lastOption.textContent = 'Toàn bộ ngân hàng · 180 câu'; }
  const longRound = document.createElement('option');
  longRound.value = '150'; longRound.textContent = '150 câu · khoảng 100 phút';
  examCount.insertBefore(longRound, lastOption || null);
}
