const transporter = require("../config/mail.config")

exports.sendMail = async (req, res) => {
  try {
    const { name, email, mobile, country, message } = req.body

    // Validation
    if (!name || !email || !mobile || !country || !message) {
      return res.status(400).json({
        message: "All fields are required"
      })
    }

    //Send email to Admin 
    const adminMailOptions = {
      from: `"Advit Software Solutions" <${process.env.MAIL_FROM}>`,
      to: process.env.ADMIN_EMAIL,
      replyTo: email,
      subject: "New Business Inquiry: Get a Quote",
      text: `
${message}

Details:

Name: ${name}
Email: ${email}
Phone: ${mobile}
Country: ${country}
      `
    }

    await transporter.sendMail(adminMailOptions)

    //Send Auto-Reply to Sender
    const senderMailOptions = {
      from: `"Advit Software Solutions" <${process.env.MAIL_FROM}>`,
      to: email,
      subject: `We've received your message, ${name}!`,
      text: `
Hello ${name},

Thank you for reaching out to us. We have received your message.

Our team is currently reviewing your inquiry and will get back to you within 24 business hours. 
Best regards,
The Advit Software Solutions Team
      `
    }

    await transporter.sendMail(senderMailOptions)

    return res.status(200).json({
      message: "Email sent to admin and auto-reply sent to sender successfully"
    })
  } catch (error) {
    console.error("Mail Error:", error)
    return res.status(500).json({
      message: "Failed to send email"
    })
  }
}
