// backend/models/Note.js
const mongoose = require('mongoose');

const GraphPositionSchema = new mongoose.Schema({
  x: { type: Number, default: 0 },
  y: { type: Number, default: 0 },
  z: { type: Number, default: 0 }
}, { _id: false });

const NoteSchema = new mongoose.Schema({
  title: { type: String, default: "Untitled" },
  content: { type: String, default: "" },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  // NEW graph fields
  links: [{ type: mongoose.Schema.Types.ObjectId, ref: "Note" }],
  graphPosition: { type: GraphPositionSchema, default: () => ({}) },

}, { timestamps: true });

module.exports = mongoose.model("Note", NoteSchema);
