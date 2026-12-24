const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Note = require("../models/Note");

// @desc Get all notes
// @route GET /notes
// @access Private
const getAllNotes = asyncHandler(async (req, res) => {
  // Get all notes from MongoDB
  const notes = await Note.find().lean();

  // If no notes
  if (!notes?.length) {
    return res.status(400).json({message: "No notes found"});
  }

  // Add username to each note before sending the response
  const notesWithUser = await Promise.all(notes.map(async (note) => {
    const user = await User.findById(note.user).lean().exec();
    return {...note, username: user.username};
  }));

  res.json(notesWithUser);
});

// @desc Create new note
// @route POST /notes
// @access Private
const createNewNote = asyncHandler(async (req, res) => {
  const {user, title, text} = req.body;

  // Confirm data
  if (!user || !title || !text) {
    return res.status(400).json({message: "All fields are required"});
  }

  // Check for duplicate title
  const duplicateTitle = await Note.findOne({title}).lean().exec();

  if (duplicateTitle) {
    return res.status(409).json({message: "Duplicate note title"});
  }
  // Check for duplicate text
  const duplicateText = await Note.findOne({text}).lean().exec();

  if (duplicateText) {
    return res.status(409).json({message: "Duplicate note text"});
  }

  // Create and store the new user
  const note = await Note.create({user, title, text});

  if (note) { // Created
    res.status(201).json({message: `New note with title '${title}' created`});
  } else {
    res.status(400).json({message: "Invalid note data received"});
  }
});

// @desc Update note
// @route PATCH /notes
// @access Private
const updateNote = asyncHandler(async (req, res) => {
  const {id, user, title, text, completed} = req.body;

  // Confirm data
  if (!id || !user || !title || !text || typeof completed !== "boolean") {
    return res.status(400).json({message: "All fields are required"});
  }

  // Confirm note exists to update
  const note = await Note.findById(id).exec();

  if (!note) {
    return res.status(400).json({message: "Note not found"});
  }

  // Check for duplicate title
  const duplicateTitle = await Note.findOne({title}).lean().exec();

  if (duplicateTitle && duplicateTitle?._id.toString() !== id) {
    return res.status(409).json({message: "There is a note with the same title exists"});
  }

  // Check for duplicate text
  const duplicateText = await Note.findOne({text}).lean().exec();

  if (duplicateText && duplicateText?._id.toString() !== id) {
    return res.status(409).json({message: "There is a note with the same text exists"});
  }

  note.user = user;
  note.title = title;
  note.text = text;
  note.completed = completed;

  const updatedNote = await note.save();

  res.json({message: `Note with a title '${updatedNote.title}' is updated`});
});

// @desc Delete note
// @route DELETE /notes
// @access Private
const deleteNote = asyncHandler(async (req, res) => {
  const {id} = req.body;

  // Confirm data
  if (!id) {
    return res.status(400).json({message: "Note ID required"});
  }

  // Confirm note exists to delete
  const note = await Note.findById(id).exec();

  if (!note) {
    return res.status(400).json({message: "Note not found"});
  }

  const result = await note.deleteOne();

  const reply = `Note with title '${result.title}' and with ID '${result._id}' deleted`;

  res.json(reply);
});

module.exports = {
  getAllNotes,
  createNewNote,
  updateNote,
  deleteNote,
};