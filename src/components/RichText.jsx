// Renders rich text authored in the /admin TipTap editor. The content is
// authored by the site owner (not end users), so injecting it as HTML is safe.
// Plain strings (the bundled defaults) render fine too — they just have no tags.
export default function RichText({ html = '', className = '', ...rest }) {
  return (
    <div
      {...rest}
      className={`rich ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
