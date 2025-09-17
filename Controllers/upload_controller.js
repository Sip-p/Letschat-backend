const multer = require("multer");
const imageUpload = require("../config/imageupload"); // import your helper

// Multer memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage }).single("file");

exports.uploadFile = (req, res) => {
  upload(req, res, async (err) => {
    try {
      if (err) return res.status(400).json({ error: err.message });
      if (!req.file) return res.status(400).json({ error: "No file uploaded" });

      // Use your Cloudinary helper to upload
      const avatarUrl = await imageUpload(req.file);

      if (!avatarUrl) return res.status(500).json({ error: "Upload failed" });

      res.json({ url: avatarUrl });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Upload failed" });
    }
  });
};
