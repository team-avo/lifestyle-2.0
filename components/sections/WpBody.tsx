/** Body HTML from the client's own WordPress, rendered as it comes. */
export function WpBody({ html, className }: { html: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
