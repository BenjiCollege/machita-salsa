import { useEffect } from 'react'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

// A small TipTap "simple editor": bold, italic, bullet/numbered lists.
// Emits HTML via onChange. Bilingual fields render two of these side by side.

function ToolButton({ active, onClick, label, title }) {
  return (
    <button
      type="button"
      title={title}
      onMouseDown={(e) => e.preventDefault()} // keep selection
      onClick={onClick}
      className={`flex h-7 min-w-7 items-center justify-center rounded px-2 text-xs font-semibold transition ${
        active
          ? 'bg-gold text-charcoal-900'
          : 'text-cream-dim hover:bg-gold/10 hover:text-gold'
      }`}
    >
      {label}
    </button>
  )
}

export default function RichTextEditor({ value, onChange, placeholder }) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false,
        codeBlock: false,
        blockquote: false,
        horizontalRule: false,
      }),
    ],
    content: value || '',
    editorProps: {
      attributes: { class: 'tiptap', 'data-placeholder': placeholder || '' },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML()
      onChange(html === '<p></p>' ? '' : html)
    },
  })

  // Keep the editor in sync if the value changes from outside (e.g. switching
  // drafts) without clobbering the cursor during normal typing.
  useEffect(() => {
    if (!editor) return
    const current = editor.getHTML()
    const incoming = value || ''
    if (incoming !== current && incoming !== (current === '<p></p>' ? '' : current)) {
      editor.commands.setContent(incoming, false)
    }
  }, [value, editor])

  if (!editor) return null

  return (
    <div className="overflow-hidden rounded-xl border border-gold/20 bg-charcoal-900/60 focus-within:border-gold">
      <div className="flex items-center gap-1 border-b border-gold/10 px-2 py-1">
        <ToolButton
          title="Bold"
          label="B"
          active={editor.isActive('bold')}
          onClick={() => editor.chain().focus().toggleBold().run()}
        />
        <ToolButton
          title="Italic"
          label={<span className="italic">I</span>}
          active={editor.isActive('italic')}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        />
        <span className="mx-1 h-4 w-px bg-gold/15" />
        <ToolButton
          title="Bullet list"
          label="• —"
          active={editor.isActive('bulletList')}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        />
        <ToolButton
          title="Numbered list"
          label="1."
          active={editor.isActive('orderedList')}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        />
      </div>
      <EditorContent editor={editor} className="text-sm text-cream" />
    </div>
  )
}
