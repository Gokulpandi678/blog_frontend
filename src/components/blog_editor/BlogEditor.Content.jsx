import { useEffect } from "react";
import { useEditor as useTiptapEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useEditor } from "../../hooks/blog/useEditor";
import EditorBubbleMenu from "./BlogEditor.BubbleMenu";
import EditorFloatingMenu from "./BlogEditor.FloatingMenu";
import "../../styles/tiptap.css";

const Content = () => {
  const {
    preview,
    setWordCount,
    setHtmlContent,
    tiptapRef
  } = useEditor();

  const editor = useTiptapEditor({
    extensions: [
      StarterKit.configure({
        heading:   { levels: [1, 2, 3] },
        codeBlock: { languageClassPrefix: "language-" },
      }),
      Placeholder.configure({
        placeholder:
          "Start writing… Select text for formatting, or click an empty line for block options.",
      }),
    ],
    editorProps: {
      attributes: { class: "tiptap-prose" },
    },
    onUpdate({ editor }) {
      tiptapRef.current = editor;

      const text  = editor.getText();
      const count = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
      setWordCount(count);

      setHtmlContent(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor) tiptapRef.current = editor;
  }, [editor]);

  useEffect(() => {
    if (!editor) return;
    try {
      const saved = localStorage.getItem("blog-draft");
      if (!saved) return;
      const { htmlContent } = JSON.parse(saved);
      if (htmlContent) {
        editor.commands.setContent(htmlContent, false);
        const text  = editor.getText();
        const count = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
        setWordCount(count);
        setHtmlContent(htmlContent);
      }
    } catch (_) {
      // ignore
    }
  }, [editor]);

  if (preview) {
    const html = editor?.getHTML() ?? "";
    return (
      <div
        className="tiptap-prose animate-fadeIn pointer-events-none"
        dangerouslySetInnerHTML={{
          __html: html || "<p class='text-muted-foreground italic'>Nothing to preview yet.</p>",
        }}
      />
    );
  }

  return (
    <div className="relative">
      <EditorBubbleMenu editor={editor} />
      <EditorFloatingMenu editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
};

export default Content;