import { PROFILE } from '@/data/profile';
export function notify(message: string) { window.dispatchEvent(new CustomEvent('portfolio-toast', { detail: message })); }
export function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch { /* Theme still works without storage. */ }
  window.dispatchEvent(new Event('theme-change'));
}
export async function copyEmail() {
  try { await navigator.clipboard.writeText(PROFILE.email); }
  catch {
    const previous = document.activeElement as HTMLElement | null;
    const field = document.createElement('textarea'); field.value = PROFILE.email;
    field.style.cssText = 'position:fixed;left:-9999px'; document.body.append(field); field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Show manual fallback. */ }
    field.remove(); previous?.focus();
    if (!copied) { notify(`Please copy this email: ${PROFILE.email}`); return; }
  }
  notify('Email copied to clipboard ✓');
}
