import DOMPurify from "dompurify";

// Clean HTML written by users before rendering it, so a post can't run scripts
// (e.g. <img onerror=...> or <script>). DOMPurify needs the browser's DOM;
// Pazza only renders in the browser, but return "" just in case it runs elsewhere.
export function sanitizeHtml(html: string) {
  if (typeof window === "undefined") return "";
  return DOMPurify.sanitize(html);
}

// "<p>Hi <b>all</b></p>" -> "Hi all". Used for previews and to check a field isn't empty.
export function htmlToText(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Shared styles for rendered rich text (Tailwind resets lists and spacing by default)
export const richTextClasses =
  "text-sm leading-relaxed text-neutral-800 [&_p]:mb-2 [&_ul]:mb-2 [&_ul]:list-disc [&_ul]:ps-5 [&_ol]:mb-2 [&_ol]:list-decimal [&_ol]:ps-5 [&_code]:rounded [&_code]:bg-neutral-100 [&_code]:px-1 [&_pre]:mb-2 [&_pre]:rounded [&_pre]:bg-neutral-100 [&_pre]:p-2 [&_blockquote]:border-s-4 [&_blockquote]:border-neutral-300 [&_blockquote]:ps-3 [&_h2]:text-lg [&_h2]:font-bold [&_h3]:font-bold";
