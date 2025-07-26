import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { put } from '@vercel/blob';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const formData = await req.formData();

    const name = formData.get('name');
    const email = formData.get('email');
    const idea = formData.get('idea');
    const style = formData.get('style');
    const placement = formData.get('placement');
    const size = formData.get('size');
    const artist = formData.get('artist');
    const preferredDate = formData.get('preferredDate');
    const message = formData.get('message');

    const imageTags = [];

    for (let i = 1; i <= 3; i++) {
      const file = formData.get(`image${i}`);
      if (file && typeof file === 'object' && file.size > 0) {
        const blob = await put(`tattoo-${Date.now()}-${file.name}`, file, {
          access: 'public',
        });
        imageTags.push(`<img src="${blob.url}" alt="Reference Image ${i}" width="300" style="margin-bottom: 10px;" />`);
      }
    }

    const html = `
      <h2>New Tattoo Booking Inquiry</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Idea:</strong> ${idea}</p>
      <p><strong>Style:</strong> ${style}</p>
      <p><strong>Placement:</strong> ${placement}</p>
      <p><strong>Size:</strong> ${size}</p>
      <p><strong>Preferred Artist:</strong> ${artist}</p>
      <p><strong>Preferred Date/Time:</strong> ${preferredDate}</p>
      <p><strong>Additional Message:</strong> ${message}</p>
      ${imageTags.length > 0 ? `<p><strong>Reference Images:</strong><br/>${imageTags.join('<br/>')}</p>` : ''}
    `;

    const data = await resend.emails.send({
      from: process.env.CONTACT_FROM || 'no-reply@your-domain.com',
      to: process.env.CONTACT_TO,
      reply_to: email,
      subject: `Tattoo Inquiry from ${name}`,
      html,
    });
    console.log(data, '📨 Email sent successfully');
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('📨 Email error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to send email.' }, { status: 500 });
  }
}
