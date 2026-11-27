/** Smooth-scroll so the element with `id` sits `offset` px below the viewport top. No-op if missing. */
export function scrollToId(id: string, offset: number): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - offset,
    behavior: 'smooth',
  });
  return true;
}
