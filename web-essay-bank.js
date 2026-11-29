// Practical written-response tasks modeled on the course midterm format,
// extended across all twelve final-exam lecture weeks.
const WEB_ESSAY_BANK = [
  { week: 1, items: [
    { q: 'Write a semantic HTML5 page skeleton with a header, navigation links, main content, and footer.', model: '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>Course page</title></head>\n<body>\n  <header>Course</header>\n  <nav><a href="index.html">Home</a></nav>\n  <main><h1>Welcome</h1></main>\n  <footer>Copyright</footer>\n</body>\n</html>', rubric: ['Uses the HTML5 doctype and document structure.', 'Uses semantic header, nav, main, and footer elements.', 'Places the page title in head and content in body.'] },
    { q: 'Create an HTML snippet that displays `images/logo.png` with useful alternative text and links it to `index.html`.', model: '<a href="index.html"><img src="images/logo.png" alt="Course logo"></a>', rubric: ['Uses href on the anchor for the destination.', 'Uses src on img for the image path.', 'Provides meaningful alt text.'] }
  ]},
  { week: 2, items: [
    { q: 'Write the Flexbox CSS for a card row that spaces four images evenly and centers them vertically. Assume the parent has a defined height.', model: '.card {\n  display: flex;\n  justify-content: space-evenly;\n  align-items: center;\n}\n.card img { height: 70%; }', rubric: ['Makes the parent a flex container.', 'Uses space-evenly along the row and center on the cross axis.', 'Sizes the images relative to a defined card height.'] },
    { q: 'Write a responsive layout with main content and a sidebar side by side on desktop, then stacked on screens 600px wide or narrower.', model: '.layout { display: flex; flex-direction: row; }\n@media (max-width: 600px) {\n  .layout { flex-direction: column; }\n}', rubric: ['Uses a shared flex parent.', 'Uses row direction for desktop.', 'Uses a max-width media query to switch to column on mobile.'] }
  ]},
  { week: 3, items: [
    { q: 'Write JavaScript that selects the button and `#status`, then changes the status text to `Saved` when the button is clicked.', model: 'const button = document.querySelector("button");\nconst status = document.querySelector("#status");\nbutton.addEventListener("click", () => {\n  status.textContent = "Saved";\n});', rubric: ['Selects the correct DOM elements.', 'Registers a click listener with addEventListener.', 'Updates textContent in the handler.'] },
    { q: 'Write a function `addItem(text)` that creates an li containing text and appends it to the ul with id `items`.', model: 'function addItem(text) {\n  const item = document.createElement("li");\n  item.textContent = text;\n  document.querySelector("#items").append(item);\n}', rubric: ['Creates an li element.', 'Sets its textContent.', 'Appends it to the selected list.'] }
  ]},
  { week: 4, items: [
    { q: 'Given a JSON string `text`, parse it and handle invalid JSON without stopping the rest of the program.', model: 'let value;\ntry {\n  value = JSON.parse(text);\n} catch (error) {\n  console.error("Invalid JSON", error);\n}', rubric: ['Uses JSON.parse for the conversion.', 'Wraps parsing in try/catch.', 'Handles the parsing error in catch.'] },
    { q: 'Write an async function that awaits `loadData()`, returns its result, and logs an error if the promise rejects.', model: 'async function getData() {\n  try {\n    return await loadData();\n  } catch (error) {\n    console.error(error);\n  }\n}', rubric: ['Declares an async function.', 'Awaits the promise.', 'Catches and handles rejection.'] }
  ]},
  { week: 5, items: [
    { q: 'Write an async Fetch request that gets JSON from `/api/products`, checks for an HTTP error, and parses the response.', model: 'async function getProducts() {\n  const response = await fetch("/api/products");\n  if (!response.ok) throw new Error(`HTTP ${response.status}`);\n  return await response.json();\n}', rubric: ['Calls fetch and awaits the response.', 'Checks response.ok because HTTP errors do not automatically reject fetch.', 'Parses the body with response.json().'] },
    { q: 'Write client-side code that sends a form with id `profile-form` as a POST request using Fetch and FormData.', model: 'const form = document.querySelector("#profile-form");\nform.addEventListener("submit", async event => {\n  event.preventDefault();\n  const data = new FormData(form);\n  const response = await fetch("/api/profile", { method: "POST", body: data });\n});', rubric: ['Handles the form submit event and prevents navigation.', 'Creates FormData from the form.', 'Uses method POST and passes the data as body.'] }
  ]},
  { week: 6, items: [
    { q: 'Write an Express GET endpoint `/math/cylinder/:r/:height` that returns the cylinder volume as JSON.', model: 'app.get("/math/cylinder/:r/:height", (req, res) => {\n  const r = Number(req.params.r);\n  const height = Number(req.params.height);\n  const volume = Math.PI * r ** 2 * height;\n  res.json({ volume });\n});', rubric: ['Defines a GET route with both path parameters.', 'Reads parameters from req.params and converts them to numbers.', 'Uses πr²h and returns JSON.'] },
    { q: 'Write an Express route for `GET /api/items` that returns a JSON array and forwards an error to error middleware.', model: 'app.get("/api/items", async (req, res, next) => {\n  try {\n    const items = await getItems();\n    res.json(items);\n  } catch (error) {\n    next(error);\n  }\n});', rubric: ['Registers the GET route.', 'Returns the items as JSON.', 'Passes failures to next(error).'] }
  ]},
  { week: 7, items: [
    { q: 'Write an Express POST route that accepts one uploaded `avatar` file with Multer and returns its original filename as JSON.', model: 'const upload = multer({ dest: "tmp/" });\napp.post("/upload", upload.single("avatar"), (req, res) => {\n  res.json({ filename: req.file.originalname });\n});', rubric: ['Configures Multer with a destination.', 'Uses upload.single("avatar") on the POST route.', 'Reads the uploaded file from req.file and responds with JSON.'] },
    { q: 'Write asynchronous Node.js code that reads `data.json`, parses its contents, and handles file or JSON errors.', model: 'const fs = require("node:fs/promises");\nasync function readData() {\n  try {\n    const text = await fs.readFile("data.json", "utf8");\n    return JSON.parse(text);\n  } catch (error) {\n    console.error(error);\n  }\n}', rubric: ['Reads the file asynchronously as UTF-8 text.', 'Parses JSON text with JSON.parse.', 'Handles errors with try/catch.'] }
  ]},
  { week: 8, items: [
    { q: 'Write an Express route that renders the `home` view and passes a `user` object to the template.', model: 'app.get("/", (req, res) => {\n  const user = { name: "An" };\n  res.render("home", { user });\n});', rubric: ['Registers the route.', 'Creates or obtains the view data.', 'Passes data with res.render.'] },
    { q: 'For an MVC app that lists products, describe one responsibility for Model, View, and Controller.', model: 'Model: retrieves or updates product data.\nView: displays the products in a template.\nController: handles the request, calls the model, and selects the view/response.', rubric: ['Model handles data.', 'View handles presentation.', 'Controller coordinates the request and response.'] }
  ]},
  { week: 9, items: [
    { q: 'Write a parameterized SQL query that returns `name` and `platform` for games released after a given year, newest first, limited to 10 rows.', model: 'SELECT name, platform\nFROM games\nWHERE release_year > ?\nORDER BY release_year DESC\nLIMIT 10;', rubric: ['Selects the requested columns and table.', 'Filters by release year with WHERE and a parameter.', 'Sorts descending and limits results to 10.'] },
    { q: 'Write a Node.js MySQL query that selects a user by email using a placeholder rather than string concatenation.', model: 'const [rows] = await connection.promise().query(\n  "SELECT id, name FROM users WHERE email = ?",\n  [email]\n);', rubric: ['Uses a WHERE condition on email.', 'Uses a placeholder in SQL.', 'Passes the email separately as a parameter.'] }
  ]},
  { week: 10, items: [
    { q: 'Write MongoDB code to find all game documents whose platform is `PC`.', model: 'const games = await db.collection("games")\n  .find({ platform: "PC" })\n  .toArray();', rubric: ['Selects the games collection.', 'Uses find with the platform filter.', 'Converts the cursor to an array.'] },
    { q: 'Write MongoDB code to change the name to `Updated` for one document with `_id` equal to `id`.', model: 'await db.collection("games").updateOne(\n  { _id: id },\n  { $set: { name: "Updated" } }\n);', rubric: ['Uses updateOne with a matching filter.', 'Uses $set to change the name field.', 'Does not insert a new document.'] }
  ]},
  { week: 11, items: [
    { q: 'Create a React function component `Welcome` that receives a `name` prop and displays `Hello, name` in an h1.', model: 'function Welcome({ name }) {\n  return <h1>Hello, {name}</h1>;\n}', rubric: ['Defines a function component.', 'Reads the name prop.', 'Returns the heading as JSX.'] },
    { q: 'Show how to render `<Welcome name="An" />` into the DOM element whose id is `root`.', model: 'const root = ReactDOM.createRoot(document.getElementById("root"));\nroot.render(<Welcome name="An" />);', rubric: ['Selects the root DOM node.', 'Creates a React root.', 'Renders the component with its prop.'] }
  ]},
  { week: 12, items: [
    { q: 'Write a counter component using useState. Clicking the button should increase the displayed count by one.', model: 'function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}', rubric: ['Initializes state with useState.', 'Uses the setter instead of mutating the value.', 'Updates the count from the click handler.'] },
    { q: 'Write a useEffect that listens for window resize and removes the listener during cleanup.', model: 'useEffect(() => {\n  const onResize = () => console.log(window.innerWidth);\n  window.addEventListener("resize", onResize);\n  return () => window.removeEventListener("resize", onResize);\n}, []);', rubric: ['Registers the listener inside the effect.', 'Returns a cleanup function.', 'Removes the same event and handler.'] }
  ]}
];

for (const extra of WEB_ESSAY_BANK) {
  const week = (window.WEB_QUIZ || []).find(item => item.week === extra.week);
  if (week) week.essay = extra.items;
}

const essayStats = document.querySelectorAll('.web-stats .web-chip');
if (essayStats[3]) essayStats[3].textContent = `${WEB_ESSAY_BANK.reduce((n, week) => n + week.items.length, 0)} câu tự luận`;
