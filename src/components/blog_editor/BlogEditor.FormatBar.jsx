import { useEditor } from "../../hooks/blog/useEditor";

const FormatBar = () => {
  const { tiptapRef } = useEditor();

  const cmd = (fn) => {
    const editor = tiptapRef.current;
    if (!editor) return;
    fn(editor.chain().focus());
  };

  const isActive = (type, attrs) => {
    const editor = tiptapRef.current;
    if (!editor) return false;
    return editor.isActive(type, attrs);
  };

  const btnClass = (active) => `
    px-2.5 py-1 rounded-md text-xs transition-all duration-100 active:scale-95
    ${active
      ? "bg-accent/15 text-accent"
      : "text-muted-foreground hover:text-foreground hover:bg-muted"
    }
  `;

  const Divider = () => <span className="w-px h-4 bg-border mx-1 shrink-0" />;

  return (
    <div className="
      flex items-center gap-0.5 px-8 py-2 shrink-0
      bg-background border-b border-border overflow-x-auto
    ">
      {/* Text style */}
      <button title="Bold (Ctrl+B)"    onClick={() => cmd((c) => c.toggleBold().run())}   className={btnClass(isActive("bold"))}   style={{ fontWeight: 700 }}>B</button>
      <button title="Italic (Ctrl+I)"  onClick={() => cmd((c) => c.toggleItalic().run())} className={btnClass(isActive("italic"))} style={{ fontStyle: "italic" }}>I</button>
      <button title="Strikethrough"    onClick={() => cmd((c) => c.toggleStrike().run())} className={btnClass(isActive("strike"))} style={{ textDecoration: "line-through" }}>S</button>
      <button title="Inline Code"      onClick={() => cmd((c) => c.toggleCode().run())}   className={btnClass(isActive("code"))}   style={{ fontFamily: "monospace", fontSize: 11 }}>{"</>"}</button>

      <Divider />

      {/* Headings */}
      {[1, 2, 3].map((level) => (
        <button
          key={level}
          title={`Heading ${level}`}
          onClick={() => cmd((c) => c.toggleHeading({ level }).run())}
          className={btnClass(isActive("heading", { level }))}
        >
          H{level}
        </button>
      ))}

      <Divider />

      {/* Blocks */}
      <button title="Blockquote"       onClick={() => cmd((c) => c.toggleBlockquote().run())}    className={btnClass(isActive("blockquote"))}>❝</button>
      <button title="Code Block"       onClick={() => cmd((c) => c.toggleCodeBlock().run())}     className={btnClass(isActive("codeBlock"))}  style={{ fontFamily: "monospace", fontSize: 10 }}>{"{ }"}</button>
      <button title="Horizontal Rule"  onClick={() => cmd((c) => c.setHorizontalRule().run())}   className={btnClass(false)}>—</button>

      <Divider />

      {/* Lists */}
      <button title="Bullet List"      onClick={() => cmd((c) => c.toggleBulletList().run())}   className={btnClass(isActive("bulletList"))}>•—</button>
      <button title="Ordered List"     onClick={() => cmd((c) => c.toggleOrderedList().run())}  className={btnClass(isActive("orderedList"))}>1.—</button>

      <Divider />

      {/* History */}
      <button title="Undo (Ctrl+Z)"    onClick={() => cmd((c) => c.undo().run())} className={btnClass(false)}>↩</button>
      <button title="Redo (Ctrl+Y)"    onClick={() => cmd((c) => c.redo().run())} className={btnClass(false)}>↪</button>
    </div>
  );
};

export default FormatBar;