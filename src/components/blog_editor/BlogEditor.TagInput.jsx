import { useEditor } from "../../hooks/blog/useEditor";

const TagInput = () => {
  const { tags, setTags, tagInput, setTagInput } = useEditor();

  const addTag = (e) => {
    if ((e.key === "Enter" || e.key === ",") && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().replace(/,/g, "").toLowerCase();
      if (!tags.includes(newTag) && tags.length < 5) {
        setTags([...tags, newTag]);
      }
      setTagInput("");
    }
    if (e.key === "Backspace" && !tagInput && tags.length > 0) {
      setTags(tags.slice(0, -1));
    }
  };

  const removeTag = (tag) => setTags(tags.filter((t) => t !== tag));

  return (
    <div className="flex flex-wrap items-center gap-2 mb-8 min-h-7">
      {tags.map((tag) => (
        <span
          key={tag}
          className="
            inline-flex items-center gap-1.5
            px-2.5 py-0.5 rounded-full
            bg-muted text-muted-foreground
            text-xs font-medium border border-border
            animate-fadeIn
          "
        >
          <span className="text-accent">#</span>{tag}
          <button
            onClick={() => removeTag(tag)}
            className="
              ml-0.5 w-3.5 h-3.5 rounded-full
              flex items-center justify-center
              hover:bg-muted-foreground/20
              text-muted-foreground/60 hover:text-foreground
              transition-colors text-[10px] leading-none
            "
          >
            ×
          </button>
        </span>
      ))}

      {tags.length < 5 && (
        <input
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={addTag}
          placeholder={tags.length === 0 ? "Add up to 5 tags(press Enter)" : "+ tag"}
          className="
            bg-transparent border-none outline-none
            text-xs text-muted-foreground placeholder:text-muted-foreground/40
            min-w-[140px]
          "
        />
      )}
    </div>
  );
};

export default TagInput;