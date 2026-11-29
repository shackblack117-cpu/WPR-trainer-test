// Replace two generic starter questions in each week with concrete,
// Moodle-style syntax/scenario questions covering the full final syllabus.
// Tuple: [prompt, choices, correctIndex, explanation]
const WEB_FINAL_STYLE_REPLACEMENTS = {
  1: [
    ['Which HTML element sets the document title shown in the browser tab?', ['<h1>', '<title>', '<header>', '<caption>'], 1, 'The title element belongs inside head and sets the browser-tab title.'],
    ['Which HTML code adds a linked image with alternative text?', ['<img href="logo.png">', '<img src="logo.png" alt="Course logo">', '<a src="logo.png">Course logo</a>', '<image link="logo.png">'], 1, 'Use img with src for the image path and alt for its text alternative.']
  ],
  2: [
    ['A card must place four images evenly across a row and center them vertically. Which CSS rule fits the tutorial?', ['.card { display:flex; justify-content:space-evenly; align-items:center; }', '.card { display:block; text-align:space-evenly; }', '.card { align-items:space-evenly; order:center; }', '.card { flex-direction:center; vertical-align:evenly; }'], 0, 'Tutorial 2 uses Flexbox, space-evenly along the row, and align-items:center vertically.'],
    ['On mobile, a sidebar should move below the main content at 600px or narrower. Which rule does that?', ['@media (max-width:600px) { .layout { flex-direction:column; } }', '@media (min-width:600px) { .layout { order:below; } }', '.layout { display:column; }', '@media (max-width:600px) { .layout { text-align:bottom; } }'], 0, 'The tutorial switches the shared flex parent to column layout at a small-screen breakpoint.']
  ],
  3: [
    ['When a button is clicked, which code changes the text of the element with id="status" to "Saved"?', ['document.querySelector("#status").addEventListener("Saved");', 'document.querySelector("button").addEventListener("click", () => { document.querySelector("#status").textContent = "Saved"; });', 'document.status.text("Saved");', 'document.querySelector("#status").click = "Saved";'], 1, 'Select the button, listen for click, then set the status element’s textContent.'],
    ['Which call correctly removes the click handler stored in handleClick from button?', ['button.removeEventListener("click", handleClick);', 'button.deleteEvent("click", handleClick);', 'removeEvent(button, handleClick);', 'button.removeClick(handleClick);'], 0, 'removeEventListener takes the same event name and handler reference used during registration.']
  ],
  4: [
    ['Given the JSON text `{"count":3}`, which expression converts it to a JavaScript object?', ['JSON.stringify(text)', 'JSON.parse(text)', 'Promise.resolve(text)', 'Object.toJSON(text)'], 1, 'JSON.parse converts JSON text into a JavaScript value.'],
    ['Which async code catches a rejected promise from loadData()?', ['const data = loadData().catch();', 'try { const data = await loadData(); } catch (error) { console.error(error); }', 'await try(loadData());', 'loadData().resolve(error);'], 1, 'An awaited promise can be handled with try/catch inside an async function.']
  ],
  5: [
    ['After `const response = await fetch(url)`, how do you detect an HTTP 404 or 500 response?', ['if (!response.ok) throw new Error("Request failed");', 'if (response.json) throw new Error("Request failed");', 'if (fetch.error) throw new Error("Request failed");', 'if (response === null) throw new Error("Request failed");'], 0, 'Fetch resolves for HTTP error statuses, so check response.ok or response.status.'],
    ['Which Fetch call sends a POST request with a FormData object named data?', ['fetch(url, { method:"POST", body:data });', 'fetch(url, { type:"POST", form:data });', 'fetch.post(url, data);', 'fetch(url, { response:data, method:"GET" });'], 0, 'The lecture uses method:"POST" and passes FormData through the body option.']
  ],
  6: [
    ['Which Express route returns a product as JSON when the request path is `/products/42`?', ['app.get("/products/:id", (req,res) => res.json({ id:req.params.id }));', 'app.post("/products", (req,res) => res.render(req.params.id));', 'app.get("/products", (req,res) => res.params.json());', 'express.json("/products/:id");'], 0, 'Express route parameters use :id and are read from req.params; res.json sends JSON.'],
    ['Which statement starts an Express app listening on port 3000?', ['app.listen(3000);', 'app.start(3000);', 'express.run(3000);', 'server.open(3000);'], 0, 'An Express application starts its HTTP server with app.listen().']
  ],
  7: [
    ['Which middleware setup accepts one uploaded file from the form field named avatar?', ['upload.single("avatar")', 'upload.one("avatar")', 'app.file("avatar")', 'multer.avatar()'], 0, 'The lecture uses multer’s single(fieldName) middleware for one uploaded file.'],
    ['Which Express middleware parses URL-encoded form fields into req.body?', ['express.urlencoded({ extended:true })', 'express.files()', 'express.cookieParser()', 'express.querystring()'], 0, 'express.urlencoded parses URL-encoded request bodies for form submissions.']
  ],
  8: [
    ['Which Express call renders the home template and passes it a user value?', ['res.render("home", { user });', 'res.template("home", user);', 'res.json("home", { user });', 'app.view("home", user);'], 0, 'res.render renders the configured view and passes data for dynamic template output.'],
    ['In MVC, which part handles the interaction between the model and the view?', ['Model', 'View', 'Controller', 'Database'], 2, 'The controller coordinates requests and interactions between model and view.']
  ],
  9: [
    ['Which SQL query selects game names for a chosen platform and sorts them by release year?', ['SELECT name FROM games WHERE platform = ? ORDER BY release_year;', 'SELECT name ORDER games WHERE platform = ?;', 'GET games WHERE platform ORDER release_year;', 'SELECT platform FROM games LIMIT release_year;'], 0, 'WHERE filters rows; ORDER BY sorts the selected results.'],
    ['Which SQL clause limits a result to the first 10 rows?', ['WHERE 10', 'LIMIT 10', 'ORDER 10', 'TOP BY 10'], 1, 'The lecture covers LIMIT for restricting the number of returned rows.']
  ],
  10: [
    ['Which MongoDB command finds documents where `platform` is "PC"?', ['collection.find({ platform:"PC" })', 'collection.select("PC")', 'collection.where(platform="PC")', 'collection.getMany("PC")'], 0, 'find(filter) returns documents matching the filter object.'],
    ['Which update changes one matching MongoDB document’s `name` field to "New"?', ['collection.updateOne({ _id:id }, { $set:{ name:"New" } })', 'collection.findOne({ name:"New" })', 'collection.insertOne({ $set:name })', 'collection.replaceField("name", "New")'], 0, 'updateOne applies an update document; $set changes the selected field.']
  ],
  11: [
    ['Which function component correctly returns a heading in JSX?', ['function Welcome() { return <h1>Hello</h1>; }', 'function Welcome() { document.write(<h1>Hello</h1>); }', 'const Welcome = <h1>Hello</h1>();', 'React.component("Welcome", "Hello");'], 0, 'A function component returns JSX that describes its UI.'],
    ['Which call renders an App component into the DOM element with id="root"?', ['createRoot(document.getElementById("root")).render(<App />);', 'document.renderRoot(<App />);', 'React.mount("root", App);', 'createRoot(<App />).getElementById("root");'], 0, 'React createRoot receives the root DOM element, then render displays the component.']
  ],
  12: [
    ['Which useState code updates a count by one when a button is clicked?', ['const [count, setCount] = useState(0); <button onClick={() => setCount(count + 1)}>+</button>', 'const count = useState(0); <button onClick={count++}>+</button>', 'useState.set("count", 1);', '<button onClick="setCount(count + 1)">+</button>'], 0, 'useState returns the current value and setter; the click handler calls the setter.'],
    ['Which effect pattern removes an event listener when the component is cleaned up?', ['useEffect(() => { window.addEventListener("resize", onResize); return () => window.removeEventListener("resize", onResize); }, []);', 'useEffect(() => window.addEventListener("resize", onResize), []);', 'useState(() => window.removeEventListener("resize", onResize));', 'return useEffect.remove("resize");'], 0, 'An effect returns a cleanup function to remove the listener when it no longer applies.']
  ]
};

for (const week of window.WEB_QUIZ || []) {
  const replacements = WEB_FINAL_STYLE_REPLACEMENTS[week.week];
  if (!replacements) continue;
  replacements.forEach(([q, o, a, e], index) => { week.mcq[index] = { q, o, a, e }; });
}
