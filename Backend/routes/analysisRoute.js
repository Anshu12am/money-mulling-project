const express = require("express")
const multer = require("multer")
const {analyzeFile} = require("../controllers/analysisController")

const router = express.Router();
const upload = multer({dest:"uploads/"});

router.post("/analyze",upload.single("file"),analyzeFile);

module.exports = router