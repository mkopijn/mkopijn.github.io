// Browser-visible EmailJS identifiers only.
export function getEmailConfig(env = {}) {
  const serviceId = env.VITE_EMAILJS_SERVICE_ID?.trim() || '';
  const templateId = env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '';
  const publicKey = env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '';
  return { serviceId, templateId, publicKey, configured: Boolean(serviceId && templateId && publicKey) };
}
export function getPublicationFlags(env = {}) {
  return { contact: env.VITE_PUBLISH_CONTACT === 'true', resume: env.VITE_PUBLISH_RESUME === 'true' };
}
