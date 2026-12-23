require("dotenv").config();
const express = require("express");
const app = express();
const path = require("path");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const corsOptions = require("./config/corsOptions.js");
const {logger, logEvents} = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const mongoose = require("mongoose");
const connectDB = require("./config/dbConn");
const PORT = process.env.PORT || 3500;

console.log(process.env.NODE_ENV, "mode");

connectDB();

app.use(logger);
app.use(express.json());
app.use(cookieParser());
app.use(cors(corsOptions));
app.use(express.static("public"));
app.use("/", require("./routes/root"));
// 4.1.0 Let's start by adding routing for the "User" & "Note" data models we've just created recently and now both of them need also routing and controllers. We start with the "User" model. We'll find the place at "server.js", where we already have some routing and that is how we display that "index" page. So right underneath this let's create another "app.use" with a path "/users" and that will be the endpoint. If the request goes to this route we'll be importing "userRoutes" from the "routes" folder.
// (Go to [routes/userRoutes.js])
app.use("/users", require("./routes/userRoutes"));
// 4.4.1 So, we'll create here another middleware for the "notesRoutes" at first.
// (Go to [routes/notesRoutes.js])
app.use("/notes", require("./routes/notesRoutes"));

app.all("*", (req, res) => {
  res.status(404);
  if (req.accepts("html")) {
    res.sendFile(path.join(__dirname, "views", "404.html"));
  } else if (req.accepts("json")) {
    res.json({message: "404 Not Found"});
  } else {
    res.type("txt").send("404 Not Found");
  }
});

app.use(errorHandler);

mongoose.connection.once("open", () => {
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});

mongoose.connection.on("error", err => {
  console.error(err.message);
  // todo: logEvents(`${err.errno}: ${err.code}\t${err.syscall}\t${err.hostname}`, "mongo-error-log.log");
  logEvents(`${err.no}: ${err.code}\t${err.syscall}\t${err.hostname}`, "mongo-error-log.log");
});