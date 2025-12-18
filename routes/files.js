const express = require("express");
const router = express.Router();
const cloudinary = require("../config/cloudinary");
const fs = require("fs");
const Files = require("../schema/Files");
const fetchUser = require("../middleware/fetchUser");
const upload = require("../middleware/upload");
const { uploadLimiter } = require("../middleware/rateLimiter");
const { handleError } = require("../middleware/errorHandler");

//Route1:: To upload a single file
// authentication required

router.post("/upload", uploadLimiter, fetchUser, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send({ message: "No files uploaded" });
    }
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: `document-pod/${req.user.id}`,
      resource_type: "auto",
    });
    fs.unlinkSync(req.file.path);

    const fileDoc = await Files.create({
      user: req.user.id,
      filename: req.body.title || req.file.originalname,
      filetype: req.file.mimetype,
      fileUrl: result.secure_url,
      category: req.body.category || "Other",
      publicId: result.public_id,
      fileSize: req.file.size,
    });

    res.status(201).json({
      success: true,
      file: fileDoc,
    });
  } catch (error) {
    const errorMessage = handleError(error, "File upload");
    res.status(500).json({ error: errorMessage });
  }
});

//Route 2:: To get all files
// authentication required
router.get("/getfiles", fetchUser, async (req, res) => {
  try {
    const files = await Files.find({ user: req.user.id });
    res.status(200).json({ files });
  } catch (error) {
    const errorMessage = handleError(error, "Fetch files");
    res.status(500).json({ error: errorMessage });
  }
});
//Route 3:: To delete any file by id
// authentication required
router.delete("/delete/:id", fetchUser, async (req, res) => {
  try {
    const docId = req.params.id;
    const file = await Files.findById(docId);
    if (!file) {
      return res.status(404).send("File not found");
    }
    if (file.user.toString() !== req.user.id) {
      return res.status(401).send("Access not allowed");
    }
    await cloudinary.uploader.destroy(file.publicId);
    await Files.findByIdAndDelete(docId);
    res.status(200).json({
      success: true,
      message: "File deleted successfully",
    });
  } catch (error) {
    const errorMessage = handleError(error, "File deletion");
    res.status(500).json({ error: errorMessage });
  }
});


module.exports = router;
