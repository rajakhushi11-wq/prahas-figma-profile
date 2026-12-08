
const RECIPIENT_EMAIL = 'amit@prahasgroup.in';

function clean(value, maxLength = 1000) {
  return typeof value === 'string'
    ? value.trim().slice(0, maxLength)
    : '';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed.',
    });
  }

  try {
    const {
      fullName,
      email,
      phone,
      insuranceType,
      message,
      website,
    } = req.body || {};

    // Honeypot: silently accept automated bot submissions.
    if (website) {
      return res.status(200).json({ success: true });
    }

    const name = clean(fullName, 100);
    const customerEmail = clean(email, 254);
    const phoneNumber = clean(phone, 30);
    const insurance = clean(insuranceType, 100);
    const enquiryMessage = clean(message, 3000);

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !name ||
      !emailPattern.test(customerEmail) ||
      !phoneNumber ||
      !insurance ||
      !enquiryMessage
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please complete all fields with valid details.',
      });
    }

    if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM) {
      return res.status(500).json({
        success: false,
        message: 'Email service is not configured yet.',
      });
    }

    const emailText = [
      'A new enquiry has been submitted through the Prahas Insurance website.',
      '',
      `Full Name: ${name}`,
      `Email Address: ${customerEmail}`,
      `Phone Number: ${phoneNumber}`,
      `Insurance Type: ${insurance}`,
      '',
      'Message:',
      enquiryMessage,
    ].join('\n');

    const resendResponse = await fetch(
      'https://api.resend.com/emails',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM,
          to: [RECIPIENT_EMAIL],
          reply_to: customerEmail,
          subject: `New Website Enquiry - ${insurance}`,
          text: emailText,
        }),
      }
    );

    const result = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error('Resend error:', result);

      return res.status(502).json({
        success: false,
        message: 'Unable to send your enquiry right now. Please try again.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Your enquiry has been submitted successfully.',
    });
  } catch (error) {
    console.error('Enquiry API error:', error);

    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.',
    });
  }
}
