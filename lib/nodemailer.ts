import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export async function sendConfirmationEmail(name: string, email: string) {
  const mailOptions = {
    from: `"HireVar" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Welcome to HireVar - Your AI Interview Assistant",
    html: `
      <div style="font-family:Arial,sans-serif;padding:20px;">
        <h2>Hello ${name} 👋,</h2>
        <p>Thanks for signing up for the <strong>HireVar Open Beta</strong>!</p>
        <p>We’re excited to help you automate your hiring process using AI 🚀</p>
        <p>You’ll receive updates soon. Stay tuned!</p>
        <br/>
        <p>Cheers,<br/>The HireVar Team</p>
      </div>
    `,
  }

  await transporter.sendMail(mailOptions)
}
