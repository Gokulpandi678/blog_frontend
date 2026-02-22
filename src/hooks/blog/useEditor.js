import { useContext } from "react";
import { BlogEditorContext } from "../../context/BlogEditorContext";

export const useEditor = () => {
  const ctx = useContext(BlogEditorContext);
  if (!ctx) throw new Error("useEditor must be used within BlogEditorProvider");
  return ctx;
};