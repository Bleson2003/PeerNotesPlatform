const express = require("express");
const multer = require("multer");
const Note = require("../models/Note");

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// Upload route
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const note = new Note({
      title: req.body.title,
      subject: req.body.subject,
      unit: req.body.unit,
      uploadedBy: req.body.uploadedBy,
      fileName: req.file.originalname,
      filePath: req.file.filename,
      approved: false
    });

    await note.save();

    res.json({ message: "Note uploaded successfully" });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get approved notes
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find({ approved: true });
    res.json(notes);
  } catch (err) {
    console.error("GET / error:", err);
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

// Get pending notes
router.get("/pending", async (req, res) => {
  try {
    const notes = await Note.find({ approved: false });
    res.json(notes);
  } catch (err) {
    console.error("GET /pending error:", err);
    res.status(500).json({ error: "Failed to fetch pending notes" });
  }
});

// Approve note
router.post("/approve/:id", async (req, res) => {
  try {
    await Note.findByIdAndUpdate(req.params.id, { approved: true });
    res.json({ message: "Approved" });
  } catch (err) {
    console.error("POST /approve error:", err);
    res.status(500).json({ error: "Failed to approve note" });
  }
});

// Decline note (delete)
router.post("/decline/:id", async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Declined" });
  } catch (err) {
    console.error("POST /decline error:", err);
    res.status(500).json({ error: "Failed to decline note" });
  }
});

module.exports = router;
