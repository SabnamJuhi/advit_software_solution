const transporter = require("../config/mail.config")
// const path = require("path")

exports.applyForCareer = async (req, res) => {
  try {
    const { name, email, mobile, role } = req.body
    const resume = req.file

    //  Validation
    if (!name || !email || !mobile || !role || !resume) {
      return res.status(400).json({
        message: "All fields including resume are required"
      })
    }

    
    // Mail to Admin (Receiver)
   
    const adminMailOptions = {
      from: `"Career Portal" <${process.env.MAIL_FROM}>`,
      to: process.env.ADMIN_EMAIL,
      replyTo: email,
      subject: `New Job Application Received – ${role}`,
      text: `
A new application has been submitted via the Career portal.

Applicant Profile:

Candidate Name: ${name}
Position: ${role}
Email: ${email}
Mobile: ${mobile}

Attached Files:
Resume_${name}.pdf
      `,
      attachments: [
        {
          filename: `Resume_${name}.pdf`,
          content: resume.buffer // 🔥 KEY LINE
        }
      ]
    }

    await transporter.sendMail(adminMailOptions)

   
    // Auto-Reply to Candidate
  
    const autoReplyOptions = {
      from: `"Advit Software Solutions HR" <${process.env.MAIL_FROM}>`,
      to: email,
      subject: `Application Received: ${role} - Advit Software Solutions`,
      text: `
Dear ${name},

Thank you for applying for the ${role} position at Advit Software Solutions. We appreciate your interest in joining our team.

Our HR department is currently reviewing all applications. If your qualifications match our current needs, we will reach out to you to schedule an initial interview.

Due to the high volume of applications, we are unable to provide individual status updates, but we will keep your resume on file for future opportunities.

Wishing you the best in your career search.

Best regards,
HR Team
Advit Software Solutions
      `
    }

    await transporter.sendMail(autoReplyOptions)

    return res.status(200).json({
      message: "Application submitted successfully"
    })
  } catch (error) {
    console.error("Career Mail Error:", error)
    return res.status(500).json({
      message: "Failed to submit application"
    })
  }
}
