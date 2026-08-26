const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export async function submitToWeb3Forms(formData, formType = 'general') {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
    console.warn('Web3Forms access key not configured. Form submission will not work.');
    return { success: false, message: 'Form service not configured. Please contact administrator.' };
  }

  const payload = {
    access_key: accessKey,
    ...formData,
    form_type: formType,
    timestamp: new Date().toISOString(),
  };

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      return { success: true, message: result.message || 'Form submitted successfully!' };
    } else {
      return { success: false, message: result.message || 'Submission failed. Please try again.' };
    }
  } catch (error) {
    console.error('Web3Forms submission error:', error);
    return { success: false, message: 'Network error. Please check your connection and try again.' };
  }
}

export function getFormTypeFromPath(pathname) {
  if (pathname === '/contact') return 'contact';
  if (pathname.includes('/blog') && pathname.includes('comment')) return 'blog_comment';
  if (pathname.includes('/case') && pathname.includes('quote')) return 'quote_request';
  if (pathname.includes('newsletter') || pathname.includes('subscribe')) return 'newsletter';
  if (pathname.includes('insights')) return 'insights_newsletter';
  if (pathname.includes('welcome')) return 'welcome_consultation';
  if (pathname.includes('cta')) return 'cta_consultation';
  return 'general';
}