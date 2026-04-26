import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Helper function to generate the styled HTML template
const generateEmailTemplate = (fullName, email, projectType, mobile, description) => `
<div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333333; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
  
  <div style="padding: 24px;">
    <h2 style="color: #2c3e50; margin-top: 0;">New Inquiry Received</h2>
    <p style="font-size: 16px; line-height: 1.5;">You have received a new contact request from <strong>${fullName}</strong>.</p>
    
    <table width="100%" style="border-collapse: collapse; margin-top: 20px;">
      <tr><td style="padding: 8px 0; border-bottom: 1px solid #eeeeee;"><strong>Name:</strong> ${fullName}</td></tr>
      <tr><td style="padding: 8px 0; border-bottom: 1px solid #eeeeee;"><strong>Email:</strong> ${email}</td></tr>
      <tr><td style="padding: 8px 0; border-bottom: 1px solid #eeeeee;"><strong>Mobile:</strong> ${mobile}</td></tr>
      <tr><td style="padding: 8px 0; border-bottom: 1px solid #eeeeee;"><strong>Project:</strong> ${projectType}</td></tr>
    </table>

    <h3 style="margin-top: 25px; color: #2c3e50;">Message:</h3>
    <p style="background: #f9f9f9; padding: 15px; border-radius: 5px; line-height: 1.6; color: #555;">
      ${description.replace(/\n/g, '<br/>')}
    </p>
  </div>

  <div style="padding: 0 24px 24px 24px;">
  <p style="margin: 0; font-size: 14px; color: #777;">Best regards,</p>
  <p style="margin: 5px 0 0 0; font-weight: bold; color: #333;">A2 Labz Team</p>
  <a href="https://a2labz.com" style="color: #0070f3; text-decoration: none; font-size: 14px;">www.a2labz.com</a>
  </div>

  <div style="background-color: #1a1a1a; padding: 20px; text-align: center;">
    <img src="https://a2labz.com/images/a2lg_footer.png" alt="a2labz Logo" width="150" style="display: block; margin: 0 auto 10px auto;" />
    <p style="font-size: 12px; color: #ffffff; margin: 0;">© ${new Date().getFullYear()} A2 Labz. All rights reserved.</p>
    <p style="font-size: 12px; color: #eeeeee; margin-top: 5px;">166/16, Elvitigala Mw, Colombo - 8, Sri Lanka</p>
  </div>
</div>
`;

export async function POST(request) {
  try {
    const { fullName, email, projectType, mobile, description } = await request.json();

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      subject: `New Contact Form Submission: ${projectType} from ${fullName}`,
      text: `Name: ${fullName}\nEmail: ${email}\nMobile: ${mobile}\nProject: ${projectType}\nMessage: ${description}`,
      html: generateEmailTemplate(fullName, email, projectType, mobile, description),
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}