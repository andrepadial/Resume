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
