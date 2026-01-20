const multer = require("multer")
const path = require("path")

module.exports = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (path.extname(file.originalname).toLowerCase() === ".pdf") {
      cb(null, true)
    } else {
      cb(new Error("Only PDF files allowed"))
    }
  }
})
