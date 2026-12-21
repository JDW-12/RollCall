/**
 * Security headers applied to every route (see next.config.ts).
 *
 * Nothing legitimate embeds RollCall pages in a frame (the only iframe
 * handling in the codebase parses league-feed snippets pasted by
 * organisers), so framing is denied outright. That stops clickjacking
 * of the pay and RSVP pages. The CSP is deliberately limited to
 * frame-ancestors so it cannot break scripts, maps or uploads.
 */
export const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
];
