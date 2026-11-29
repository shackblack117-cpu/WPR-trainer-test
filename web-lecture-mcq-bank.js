// 18 concrete LMS-style questions based on the user's screenshots and Web lectures.
// These replace broader additions and keep the week-based bank at 200 questions.
const WEB_LECTURE_MCQ_BANK = [
  { week: 1, items: [
    ['What is the HTML attribute used to reference the location of an image inside an <img> tag?', 'href', 'src', 'link', 'location', 1, 'The src attribute contains the image resource URL.'],
    ['Which attribute points an anchor element to another page?', 'src', 'href', 'alt', 'target-url', 1, 'An anchor uses href as its destination; src is used by embedded resources such as images.']
  ]},
  { week: 2, items: [
    ['How do you make an image responsive so it does not exceed its container width?', 'max-height: 100%;', 'width: 100%;', 'max-width: 100%;', 'height: auto;', 2, 'max-width:100% caps the image at its container width while letting it shrink.'],
    ['Which CSS property controls the size of a background image?', 'background-sizing', 'background-image-size', 'background-scale', 'background-size', 3, 'background-size controls how a background image is scaled.'],
    ['Which CSS property controls the visual order of flex items?', 'flex-order', 'order', 'item-order', 'flex-item-order', 1, 'The order property changes the visual order of flex items, as practiced in Tutorial 2.'],
    ['How do you select elements that have a specific attribute, such as type?', '.attribute', '*[attribute]', '[attribute]', '#attribute', 2, 'The attribute selector uses square brackets, for example input[type].'],
    ['Which selector targets every paragraph inside a div?', 'div + p', 'div#p', 'div p', 'div.paragraph', 2, 'A space is the descendant combinator, so div p matches paragraphs inside div elements.']
  ]},
  { week: 3, items: [
    ['In JavaScript, how do you display an alert box with the text "Hello World"?', 'msg("Hello World");', 'alert("Hello World");', 'msgBox("Hello World");', 'alertBox("Hello World");', 1, 'The browser alert function is called as alert(message).'],
    ['How do you call a function named myFunction?', 'myFunction.run()', 'call function myFunction()', 'myFunction()', 'call myFunction()', 2, 'A JavaScript function is invoked by writing its name followed by parentheses.'],
    ['In the DOM, a web page document is represented as which kind of value?', 'attribute', 'object', 'property', 'method', 1, 'The Document Object Model represents the page through document and other node objects.'],
    ['Which call registers a click handler on a button element stored in btn?', 'btn.addEventListener("click", handleClick);', 'btn.addClick(handleClick);', 'addEvent("click", btn);', 'btn.listen("click", handleClick);', 0, 'Lecture 2 demonstrates addEventListener("click", handler) for event-driven behavior.']
  ]},
  { week: 5, items: [
    ['In an e-commerce application, a POST request is typically used for which action?', 'Fetching product details', 'Placing an order', 'Deleting an account', 'Loading a product list', 1, 'POST commonly submits data to create a resource or perform an action such as placing an order.'],
    ['By default, which HTTP method does fetch() use when no method is specified?', 'POST', 'PUT', 'GET', 'DELETE', 2, 'The Fetch API uses GET by default.']
  ]},
  { week: 6, items: [
    ['Which method writes text content to a file using Node.js fs?', 'fs.write()', 'fs.writeOut()', 'fs.output()', 'fs.writeFile()', 3, 'The Node.js file system module provides writeFile() for writing file contents.'],
    ['Which package is used in the course examples to create HTTP server routes?', 'multer', 'nodemon', 'express', 'fs', 2, 'Lecture 6 uses Express to define routes and handle HTTP requests.'],
    ['Node.js runs JavaScript programs outside which environment?', 'database', 'server', 'operating system', 'browser', 3, 'Node.js is a JavaScript runtime outside the browser.'],
    ['Which Express handler correctly reads route parameters r and height from /math/cylinder/:r/:height and returns JSON?', 'app.get("/math/cylinder/:r/:height", (req,res) => res.json({ volume: Math.PI * req.params.r ** 2 * req.params.height }));', 'app.get("/math/cylinder", (req,res) => res.send(req.body));', 'app.post("/math/cylinder/:r/:height", (req,res) => res.render("volume"));', 'app.route("/math/cylinder", req.params, res.json);', 0, 'Express places named path parameters in req.params; res.json() sends the calculated result as JSON.'],
    ['In an Express route for /users/:id, where is the value of id stored?', 'req.body.id', 'req.query.id', 'req.params.id', 'res.params.id', 2, 'Named path segments such as :id are available through req.params.id.']
  ]}
];

for (const extra of WEB_LECTURE_MCQ_BANK) {
  const week = (window.WEB_QUIZ || []).find(item => item.week === extra.week);
  if (!week) continue;
  week.mcq.push(...extra.items.map(q => ({ q: q[0], o: q.slice(1, 5), a: q[5], e: q[6] })));
}

const lectureStats = document.querySelectorAll('.web-stats .web-chip');
if (lectureStats[1]) lectureStats[1].textContent = `${(window.WEB_QUIZ || []).reduce((n, w) => n + w.mcq.length, 0)} câu trắc nghiệm`;
