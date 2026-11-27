declare const trustedHtmlBrand: unique symbol;

/**
 * HTML that the caller vouches for (rendered with `dangerouslySetInnerHTML`).
 * Plain strings are rejected at compile time — wrap them with `trustedHtml()`
 * only after sanitising or when the markup is your own.
 */
export type TrustedHtml = string & { readonly [trustedHtmlBrand]: true };

/** Mark a string as trusted HTML. This is the single, greppable XSS opt-in point. */
export function trustedHtml(html: string): TrustedHtml {
  return html as TrustedHtml;
}

/** Escape text for safe interpolation into HTML. */
export function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
