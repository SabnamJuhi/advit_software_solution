const express = require("express")
const router = express.Router()
const { sendMail } = require("../controllers/mail.getQuote.controller")
const {sendQuoteInquiry} = require("../controllers/mail.contactUs.controller")
const {applyForCareer} = require("../controllers/mail.career.controller")
const uploadResume = require("../middlewares/uploadResume")

router.post("/getQuote-mail", sendMail)
router.post("/contactUs-mail",sendQuoteInquiry)
router.post("/career-mail",uploadResume.single("resume"), applyForCareer)

module.exports = router
