const express = require("express");
const router = express.Router();
const notesController = require("../controllers/notesController");

// 4.4.2 Here, we also add all the requests/functions we'll use at "notesController" to operate "Notes" section of the database.
// (Go to [controllers/notesController.js])
router.route("/")
  .get(notesController.getAllNotes)
  .post(notesController.createNewNote)
  .patch(notesController.updateNote)
  .delete(notesController.deleteNote);

module.exports = router;