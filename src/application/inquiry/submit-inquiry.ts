import type { InquiryRepository, EmailService, SubmitInquiryInput } from '@/domain/inquiry';

export class SubmitInquiryUseCase {
  constructor(
    private readonly inquiries: InquiryRepository,
    private readonly email: EmailService
  ) {}

  async execute(input: SubmitInquiryInput) {
    const inquiry = await this.inquiries.create(input);

    // Fire and forget — email failure must not cause data loss
    this.email.sendInquiryNotification(inquiry).catch(err => {
      console.error('Inquiry email notification failed:', err);
    });

    return inquiry;
  }
}
