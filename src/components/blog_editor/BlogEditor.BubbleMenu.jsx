import { BubbleMenu } from "@tiptap/react/menus";

const EditorBubbleMenu = ({ editor }) => {
  if (!editor) return null;

  const btn = (label, active, onClick, title, extraStyle = {}) => (
    <button
      key={label}
      title={title}
      onClick={onClick}
      style={extraStyle}
      className={`
        px-2.5 py-1 text-xs font-medium transition-colors duration-100
        ${active
          ? "bg-accent text-accent-foreground"
          : "text-foreground hover:bg-muted"
        }
      `}
    >
      {label}
    </button>
  );

  return (
    <BubbleMenu
      editor={editor}
      options={{ placement: "top", offset: 6 }}
      className="
        flex items-center overflow-hidden
        rounded-lg border border-border
        bg-background shadow-lg shadow-black/10
        divide-x divide-border
        animate-scale-in
      "
    >
      {btn("B",   editor.isActive("bold"),                     () => editor.chain().focus().toggleBold().run(),              "Bold",          { fontWeight: 700 })}
      {btn("I",   editor.isActive("italic"),                   () => editor.chain().focus().toggleItalic().run(),            "Italic",        { fontStyle: "italic" })}
      {btn("S",   editor.isActive("strike"),                   () => editor.chain().focus().toggleStrike().run(),            "Strikethrough", { textDecoration: "line-through" })}
      {btn("</>", editor.isActive("code"),                     () => editor.chain().focus().toggleCode().run(),              "Inline Code",   { fontFamily: "monospace", fontSize: 10 })}
      {btn("H1",  editor.isActive("heading", { level: 1 }),   () => editor.chain().focus().toggleHeading({ level: 1 }).run(), "Heading 1")}
      {btn("H2",  editor.isActive("heading", { level: 2 }),   () => editor.chain().focus().toggleHeading({ level: 2 }).run(), "Heading 2")}
      {btn("❝",   editor.isActive("blockquote"),               () => editor.chain().focus().toggleBlockquote().run(),        "Blockquote")}
    </BubbleMenu>
  );
};

export default EditorBubbleMenu;