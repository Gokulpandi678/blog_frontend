import { useState, useRef, useMemo } from "react";

export const useBlogEditor = () => {
  const [title, setTitle]         = useState("");
  const [preview, setPreview]     = useState(false);
  const [saved, setSaved]         = useState(true);
  const [lastSaved, setLastSaved] = useState(null);
  const [tags, setTags]           = useState([]);
  const [tagInput, setTagInput]   = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [summary, setSummary]     = useState("");
  const [category, setCategory]   = useState("");

  const tiptapRef = useRef(null);

  const readingTime = useMemo(
    () => Math.max(1, Math.ceil(wordCount / 200)),
    [wordCount]
  );

  return {
    title, setTitle,
    preview, setPreview,
    saved, setSaved,
    lastSaved, setLastSaved,
    tags, setTags,
    tagInput, setTagInput,
    wordCount, setWordCount,
    readingTime,
    summary, setSummary,
    category, setCategory,
    tiptapRef,
  };
};