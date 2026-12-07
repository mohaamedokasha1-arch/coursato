/**
 * Structured data for search engines.
 *
 * `JSON.stringify` alone is not sufficient inside a <script> tag: a value that
 * contains the literal `</script>` (or a lone `<`) would close the element early
 * and let injected markup run. Escaping `<`, `>` and `&` to their unicode forms
 * keeps the JSON byte-identical after parsing while making that impossible.
 * JSON-LD is always fed from our own content today, but this stays correct if it
 * is ever fed a user-supplied course or post title.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
