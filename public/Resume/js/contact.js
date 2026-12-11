export function decodeEmail(b64) {
  return atob(b64);
}

export function revealEmail(button, doc = document) {
  const email = decodeEmail(button.dataset.e);
  const link = doc.createElement('a');
  link.href = `mailto:${email}`;
  link.textContent = email;
  link.className = button.className;
  button.replaceWith(link);
  link.focus();
}

export function whatsappLink(b64) {
  const text = atob(b64);
  return { text, href: `https://wa.me/${text.replace(/\D/g, '')}` };
}

export function revealWhatsApp(button, doc = document) {
  const { text, href } = whatsappLink(button.dataset.p);
  const link = doc.createElement('a');
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = text;
  link.className = button.className;
  button.replaceWith(link);
  link.focus();
}
