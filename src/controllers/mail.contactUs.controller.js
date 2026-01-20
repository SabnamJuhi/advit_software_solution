const transporter = require("../config/mail.config")

exports.sendQuoteInquiry = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      serviceInterested,
      projectDetails
    } = req.body

    // Validation
    if (
      !fullName ||
      !email ||
      !phone ||
      !serviceInterested ||
      !projectDetails
    ) {
      return res.status(400).json({
        message: "All fields are required"
      })
    }

 
    // Mail to Admin (Receiver)
   
    const adminMailOptions = {
      from: `"Website Get Quote" <${process.env.MAIL_FROM}>`,
      to: process.env.ADMIN_EMAIL,
      replyTo: email,
      subject: `${serviceInterested}  Inquiry Received via Contact Us`,
      text: `
Project Details:
${projectDetails}

--------------------------------

Full Name: ${fullName}
Email: ${email}
Phone Number: ${phone}
Service Interested: ${serviceInterested}
      `
    }

    await transporter.sendMail(adminMailOptions)

  // mail to auto_reciver
    const autoReplyOptions = {
      from: `"Advit Software Solutions" <${process.env.MAIL_FROM}>`,
      to: email,
      subject: `We've received your message, ${fullName}!`,
      text: `
Hello ${fullName},

Thank you for reaching out to us. We have received your message regarding "${serviceInterested}".

Our team is currently reviewing your inquiry and will get back to you within 24 business hours. 

Best regards,
The Advit Software Solutions Team
      `
    }

    await transporter.sendMail(autoReplyOptions)

    return res.status(200).json({
      message: "Inquiry sent successfully and auto-reply delivered"
    })
  } catch (error) {
    console.error("Quote Mail Error:", error)
    return res.status(500).json({
      message: "Failed to send inquiry"
    })
  }
}
