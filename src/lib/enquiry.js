const WHATSAPP_NUMBER = '919003296999';
const TIMEOUT_MS = 15000;

export function validateEnquiry(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Full name is required';
  if (!form.phone.trim()) errors.phone = 'Phone number is required';
  else if (form.phone.replace(/\D/g, '').length < 10) errors.phone = 'Please enter a valid phone number';
  if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Please check the email address';
  if (!form.service) errors.service = 'Please select a service';
  if (!form.location.trim()) errors.location = 'Location is required';
  return errors;
}

// Resolves only when the Google Sheet script replies without an error, and throws otherwise.
// text/plain keeps this a simple request, because Apps Script cannot answer a CORS preflight.
export async function sendEnquiry(url, form) {
  if (!url) throw new Error('No enquiry address configured');
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(form),
      signal: abort.signal,
    });
    const reply = await response.text();
    // Google's own error and sign-in pages are HTML; the script replies with plain text or JSON
    if (!response.ok || /^\s*</.test(reply) || /error/i.test(reply)) throw new Error('Enquiry not confirmed');
  } finally {
    clearTimeout(timer);
  }
}

export function whatsAppLink(form) {
  const lines = [
    'Hello, I would like to book a consultation.',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.email && `Email: ${form.email}`,
    `Service: ${form.service}`,
    `Location: ${form.location}`,
    form.message && `Message: ${form.message}`,
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
