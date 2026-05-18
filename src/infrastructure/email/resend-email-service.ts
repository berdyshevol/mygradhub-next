import { Resend } from 'resend';
import type { EmailService, Inquiry } from '@/domain/inquiry';

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export class ResendEmailService implements EmailService {
  private readonly resend: Resend | null;
  private readonly adminEmail: string;
  private readonly appUrl: string;

  constructor() {
    this.resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
    this.adminEmail = process.env.ADMIN_EMAIL!;
    this.appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://mygradhub.com';
  }

  async sendInquiryNotification(inquiry: Inquiry) {
    if (!this.resend) return;
    const vendorName = esc(inquiry.vendorName);
    const senderName = esc(inquiry.senderName);
    const senderEmail = esc(inquiry.senderEmail);
    const message = esc(inquiry.message);
    const date = esc(inquiry.createdAt.toLocaleString());
    const adminUrl = `${this.appUrl}/admin/inquiries`;

    await this.resend.emails.send({
      from: 'MyGradHub <notifications@mygradhub.com>',
      to: this.adminEmail,
      subject: `New inquiry for ${inquiry.vendorName}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #B8462A;">New inquiry for ${vendorName}</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold;">From:</td><td>${senderName}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td><a href="mailto:${senderEmail}">${senderEmail}</a></td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Vendor:</td><td>${vendorName}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Date:</td><td>${date}</td></tr>
          </table>
          <h3>Message</h3>
          <p style="background: #f9f9f9; padding: 16px; border-radius: 8px;">${message}</p>
          <p><a href="${adminUrl}" style="color: #B8462A;">View in admin panel →</a></p>
        </div>
      `,
    });
  }
}
