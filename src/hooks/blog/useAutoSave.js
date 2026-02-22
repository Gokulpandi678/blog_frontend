import { useEffect } from "react";


export const useAutoSave = (data, onSave, onSaving) => {
  useEffect(() => {
    onSaving?.();

    const timer = setTimeout(() => {
      try {
        localStorage.setItem("blog-draft", JSON.stringify(data));
        onSave?.(new Date());
      } catch (e) {
        console.error("Auto-save failed:", e);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [data.title, data.htmlContent, data.tags, data.summary, data.category]);
};