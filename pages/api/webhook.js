// This is the webhook that Twilio/WhatsApp will call
// It is currently a placeholder waiting for API Keys

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Only POST requests allowed' });
  }

  console.log("📨 Incoming WhatsApp Message:", req.body);

  // TODO: Add keys to process the message
  // 1. Validate it's from Twilio
  // 2. Extract Image URL
  // 3. Send to OpenAI Vision
  // 4. Save to Google Sheets

  // Simulate a success response to keep Twilio happy
  return res.status(200).send('<?xml version="1.0" encoding="UTF-8"?><Response></Response>');
}
