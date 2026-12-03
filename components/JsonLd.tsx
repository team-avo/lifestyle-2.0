/** Structured data for search engines, copied from the live page it belongs to. */
export function JsonLd({ data }: { data: object[] }) {
  return data.map((d, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }}
    />
  ));
}
