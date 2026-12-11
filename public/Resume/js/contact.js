export function decodeEmail(b64) {
  return atob(b64);
}

export function whatsappLink(b64) {
  const text = atob(b64);
  return { text, href: `https://wa.me/${text.replace(/\D/g, '')}` };
}

/* Troca o botão por um link com o mesmo ícone, mostra o contato na legenda e abre o destino. */
function becomeLink(button, href, text, external, doc) {
  const link = doc.createElement('a');
  link.href = href;
  link.className = `${button.className} revealed`;
  if (external) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
  link.append(...button.childNodes);
  const label = link.querySelector('.ci-label');
  if (label) { label.textContent = text; label.removeAttribute('data-i18n'); }
  button.replaceWith(link);
  link.focus();
  return link;
}

export function revealEmail(button, doc = document) {
  const email = decodeEmail(button.dataset.e);
  becomeLink(button, `mailto:${email}`, email, false, doc).click();
}

export function revealWhatsApp(button, doc = document) {
  const { text, href } = whatsappLink(button.dataset.p);
  becomeLink(button, href, text, true, doc).click();
}
