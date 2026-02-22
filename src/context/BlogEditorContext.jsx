import { createContext, useEffect, useState } from "react";
import { useBlogEditor } from "../hooks/blog/useBlogEditor";
import { useAutoSave } from "../hooks/blog/useAutoSave";

export const BlogEditorContext = createContext(null);

export const BlogEditorProvider = ({ children }) => {
  const editor = useBlogEditor();

  const [htmlContent, setHtmlContent] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("blog-draft");
      if (!saved) return;
      const draft = JSON.parse(saved);
      if (draft.title)    editor.setTitle(draft.title);
      if (draft.tags)     editor.setTags(draft.tags);
      if (draft.summary)  editor.setSummary(draft.summary);
      if (draft.category) editor.setCategory(draft.category);
    } catch (_) {
      //ignore
    }
  }, []);

  useAutoSave(
    {
      title:       editor.title,
      htmlContent,
      tags:        editor.tags,
      summary:     editor.summary,
      category:    editor.category,
    },
    (time) => { editor.setSaved(true); editor.setLastSaved(time); },
    ()     => { editor.setSaved(false); }
  );

  return (
    <BlogEditorContext.Provider
      value={{ ...editor, htmlContent, setHtmlContent }}
    >
      {children}
    </BlogEditorContext.Provider>
  );
};