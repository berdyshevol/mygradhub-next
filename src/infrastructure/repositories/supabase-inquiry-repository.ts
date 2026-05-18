import type { SupabaseClient } from '@supabase/supabase-js';
import type { Inquiry, InquiryRepository, SubmitInquiryInput } from '@/domain/inquiry';

type Row = {
  id: string;
  vendor_id: string | null;
  vendor_name: string;
  sender_name: string;
  sender_email: string;
  message: string;
  read: boolean;
  created_at: string;
};

function toModel(row: Row): Inquiry {
  return {
    id: row.id,
    vendorId: row.vendor_id,
    vendorName: row.vendor_name,
    senderName: row.sender_name,
    senderEmail: row.sender_email,
    message: row.message,
    read: row.read,
    createdAt: new Date(row.created_at),
  };
}

export class SupabaseInquiryRepository implements InquiryRepository {
  constructor(private readonly supabase: SupabaseClient) {}

  async list() {
    const { data, error } = await this.supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data as Row[]).map(toModel);
  }

  async findById(id: string) {
    const { data } = await this.supabase
      .from('inquiries')
      .select('*')
      .eq('id', id)
      .single();
    return data ? toModel(data as Row) : null;
  }

  async create(input: SubmitInquiryInput) {
    const { data, error } = await this.supabase
      .from('inquiries')
      .insert({
        vendor_id: input.vendorId,
        vendor_name: input.vendorName,
        sender_name: input.senderName,
        sender_email: input.senderEmail,
        message: input.message,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return toModel(data as Row);
  }

  async markRead(id: string) {
    await this.supabase.from('inquiries').update({ read: true }).eq('id', id);
  }

  async delete(id: string) {
    const { error } = await this.supabase.from('inquiries').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }
}
