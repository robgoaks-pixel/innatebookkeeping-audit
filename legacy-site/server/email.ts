import nodemailer from "nodemailer";
import type { ContactFormData } from "@shared/schema";

function createEmailTransporter() {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailPassword) {
    throw new Error(
      "Email configuration missing: GMAIL_USER and GMAIL_APP_PASSWORD environment variables must be set"
    );
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailPassword,
    },
  });
}

export async function sendContactEmail(data: ContactFormData): Promise<void> {
  const transporter = createEmailTransporter();
  const { name, email, phone, message } = data;

  const mailOptions = {
    from: process.env.GMAIL_USER,
    to: process.env.GMAIL_USER,
    replyTo: email,
    subject: `New Contact Enquiry from ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #4A6660;">New Contact Form Submission</h2>
        
        <div style="background-color: #F5F1E8; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
          <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          ${phone ? `<p style="margin: 10px 0;"><strong>Phone:</strong> ${phone}</p>` : ''}
        </div>
        
        <div style="margin: 20px 0;">
          <h3 style="color: #4A6660;">Message:</h3>
          <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
        </div>
        
        <hr style="border: none; border-top: 1px solid #B8A882; margin: 20px 0;" />
        
        <p style="color: #666; font-size: 12px;">
          This enquiry was submitted via the Innate Bookkeeping contact form on ${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short' })}.
        </p>
      </div>
    `,
    text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
${phone ? `Phone: ${phone}` : ''}

Message:
${message}

---
Submitted on ${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short' })}
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`Contact email sent successfully: ${info.messageId}`);
  } catch (error) {
    console.error("Failed to send contact email:", error);
    throw new Error("Failed to send email. Please try again later.");
  }
}
