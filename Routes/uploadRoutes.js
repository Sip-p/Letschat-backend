const express = require("express");
const { uploadFile } = require("../Controllers/upload_controller");

const router = express.Router();

// POST /upload
router.post("/", uploadFile);

module.exports = router;
