type EmailInput = {to: string; subject: string; html: string};

export async function sendEmail({to, subject, html}: EmailInput): Promise<boolean> {
  const apiKey = process.env.ALMAS_RESEND_API_KEY;
  const from = process.env.ALMAS_RESEND_FROM;
  if (!apiKey || !from) return false;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({from, to, subject, html}),
    });
    if (!response.ok) {
      console.error('Resend respondió', response.status);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
