import { FloatingMenu } from "@tiptap/react/menus";

const EditorFloatingMenu = ({ editor }) => {
  if (!editor) return null;

  const actions = [
    { label: "H1",  title: "Heading 1",   onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run() },
    { label: "H2",  title: "Heading 2",   onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
    { label: "H3",  title: "Heading 3",   onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run() },
    { label: "❝",   title: "Blockquote",  onClick: () => editor.chain().focus().toggleBlockquote().run() },
    { label: "•—",  title: "Bullet List", onClick: () => editor.chain().focus().toggleBulletList().run() },
    { label: "1.—", title: "Ordered List",onClick: () => editor.chain().focus().toggleOrderedList().run() },
    { label: "{ }", title: "Code Block",  onClick: () => editor.chain().focus().toggleCodeBlock().run(), style: { fontFamily: "monospace", fontSize: 10 } },
    { label: "—",   title: "Divider",     onClick: () => editor.chain().focus().setHorizontalRule().run() },
  ];

  return (
    <FloatingMenu
      editor={editor}
      options={{ placement: "left", offset: 6 }}
      className="
        flex items-center gap-1 px-2 py-1
        rounded-lg border border-border
        bg-background shadow-md shadow-black/10
        animate-fadeIn
      "
    >
      <span className="text-[10px] text-muted-foreground mr-1 select-none">+</span>
      {actions.map((action) => (
        <button
          key={action.label}
          title={action.title}
          onClick={action.onClick}
          style={action.style}
          className="
            px-2 py-0.5 rounded text-xs text-muted-foreground
            hover:text-foreground hover:bg-muted
            transition-colors duration-100
          "
        >
          {action.label}
        </button>
      ))}
    </FloatingMenu>
  );
};

export default EditorFloatingMenu;