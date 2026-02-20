const express = require('express');
const app = express();
const port = 8080;
const path = require("path");
const { v4 : uuidv4 } = require ('uuid');
// require method-override safely (user may not have installed it)
let methodOverride;
try {
    methodOverride = require("method-override");
} catch (err) {
    // Print a single-line notice to stdout (with explicit newline) so the
    // start-up message doesn't get concatenated or wrapped across streams.
    console.log("package 'method-override' not found — PATCH/DELETE form overrides will be disabled. Install with: npm install method-override\n");
}

 // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")))

// parse urlencoded form data and JSON body
app.use(express.urlencoded({ extended: true }));
if (methodOverride) {
    app.use(methodOverride("_method"));
} else {
    // Lightweight fallback: if the 'method-override' package isn't installed,
    // allow overriding via body or query param named _method. This avoids
    // crashing and makes edit forms work without an extra dependency.
    app.use((req, res, next) => {
        // ensure body and query are available
        if (req.body && req.body._method) {
            req.method = req.body._method.toUpperCase();
        } else if (req.query && req.query._method) {
            req.method = req.query._method.toUpperCase();
        }
        next();
    });
}
app.use(express.json());

let posts = [
    {
        username: "jhon",
        id: uuidv4(),
        title: "First Post",
        content: "This is the content of the first post."
    },
    {
        username: "jane",
        id: uuidv4(),
        title: "Second Post",
        content: "This is the content of the second post."
    },
];

// implement get method

app.get("/posts", (req, res) => {
    res.render("index.ejs", {  posts });
});

// implement post method

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", (req, res) => {
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({ username, content, id });
    res.redirect("/posts");
});

// implement : GET/ posts/ :id

app.get("/posts/:id", (req, res)=> {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post });
});


// impplement : PATCH/ posts/ :id
  // to update specific post

app.patch("/posts/:id", (req, res) => {
      let {id} = req.params;
      let newContent = req.body.content;
      let post = posts.find((p) => id === p.id);
      post.content = newContent;
      console.log(post);
        // redirect after updating (don't send twice)
        res.redirect("/posts");
});

// edit the post : GET/ posts/ :id/ edit
app.get("/posts/:id/edit", (req, res)=> {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", { post });
}); 

// delete the post : DELETE /posts/:id
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    // remove the post with matching id
    posts = posts.filter((p) => p.id !== id);
    // redirect back to the index after deleting
    res.redirect("/posts");
});

// start the server
app.listen (port, () => {
    console.log(`Server is running on port ${port}`);
});
