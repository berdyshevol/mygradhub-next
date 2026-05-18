export interface Inquiry {
  id: string;
  vendorId: string | null;
  vendorName: string;
  senderName: string;
  senderEmail: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

export interface SubmitInquiryInput {
  vendorId: string;
  vendorName: string;
  senderName: string;
  senderEmail: string;
  message: string;
}

export interface InquiryRepository {
  list(): Promise<Inquiry[]>;
  findById(id: string): Promise<Inquiry | null>;
  create(input: SubmitInquiryInput): Promise<Inquiry>;
  markRead(id: string): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface EmailService {
  sendInquiryNotification(inquiry: Inquiry): Promise<void>;
}
