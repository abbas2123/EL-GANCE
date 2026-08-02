export interface SendEmailOptions {
  to: string;

  subject: string;

  otp: string;
}

export interface IEmailService {
  sendEmail(options: SendEmailOptions): Promise<void>;
}
