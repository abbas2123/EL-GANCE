import nodemailer from "nodemailer";
import type {
  IEmailService,
  SendEmailOptions,
} from "../../repositories/IEmailService.js";
import { verificationEmailTemplate } from "./templates/verificationEmail.js";

export class EmailService implements IEmailService {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,

    port: Number(process.env.SMTP_PORT),

    secure: false, // true if using port 465

    auth: {
      user: process.env.SMTP_USER,

      pass: process.env.SMTP_PASS,
    },
  });

  async sendEmail(options: SendEmailOptions): Promise<void> {
    await this.transporter.sendMail({
      from: process.env.SMTP_FROM,

      to: options.to,

      subject: options.subject,

      html: verificationEmailTemplate(options.otp),
    });
  }
}
