import express from "express";
import { engine } from "express-handlebars";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { getFunction } from "./lib/fortune.js";

const _dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
app.engine(
  "handlebars",
  engine({
    defaultLayout: "main",
  })
);

app.set("view engine", "handlebars");
app.set("views", "./views");

app.set("port", process.env.PORT || 3000);
app.use(express.static(path.join(_dirname, "public")));

app.get("/", (req, res) => {
  res.render("home");
  //   res.send("Meadowlark Website");
});

app.get("/about", (req, res) => {
  res.render("about", { fortune: getFunction() });
});

//custom 404 error
app.use((req, res, next) => {
  res.render("404");
});

//custom 500 error
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.render("500");
});

app.listen(app.get("port"), () => {
  console.log("server is running");
});

// console.log(path.join(_dirname, "public"));
// const port = 3000;
// app.get("/", (req, res) => res.send("<h1>our first get method</h1>"));
// app.get("/about", (req, res) => res.send("<h1>About</h1>"));
// app.get("/contact", (req, res) => res.send("<h1>Contact</h1>"));
// app.listen(port, () => console.log("the Server is running"));
