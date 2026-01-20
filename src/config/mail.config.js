// const nodemailer = require("nodemailer")

// const transporter = nodemailer.createTransport({
//   host: process.env.MAIL_HOST,
//   port: process.env.MAIL_PORT,
//   secure: false,
//   auth: {
//     user: process.env.MAIL_USER,
//     pass: process.env.MAIL_PASS
//   }
// })

// module.exports = transporter


const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  }
})

module.exports = transporter


// const nodemailer = require("nodemailer")

// const transporter = nodemailer.createTransport({
//   host: "smtp.office365.com",
//   port: 587,
//   secure: false, // MUST be false for Outlook
//   auth: {
//     user: process.env.MAIL_USER, // info@advitsoftware.com
//     pass: process.env.MAIL_PASS
//   },
//   tls: {
//     ciphers: "TLSv1.2"
//   }
// })

// module.exports = transporter



