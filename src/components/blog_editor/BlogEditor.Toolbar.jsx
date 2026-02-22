import { useCreatePostApi } from "../../hooks/api/posts/usePostMutation";
import { useEditor } from "../../hooks/blog/useEditor";
import toast from "react-hot-toast";

const Toolbar = () => {
  const {
    preview, setPreview,
    saved, lastSaved,
    title, tags,
    summary, category,
    htmlContent,
  } = useEditor();

  const { mutate: createPost, isPending } = useCreatePostApi();

  const formattedTime = lastSaved
    ? lastSaved.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : null;

  const handlePublish = () => {
    if (!title.trim()) {
      toast.error("Please add a title before publishing.");
      return;
    }
    if (!htmlContent || htmlContent === "<p></p>") {
      toast.error("Your post has no content yet.");
      return;
    }
    if (!summary.trim()) {
      toast.error("Please add a summary in the sidebar.");
      return;
    }
    if (!category) {
      toast.error("Please select a category in the sidebar.");
      return;
    }

    const payload = {
      title:   title.trim(),
      content: htmlContent,
      summary: summary.trim(),
      tags,
      category,
      status: "PUBLISHED",
    };

    createPost(payload);
  };

  return (
    <header className="
      sticky top-0 z-1 flex items-center justify-end
      px-6 h-14 shrink-0
      bg-background/95 backdrop-blur-sm
      border-b border-border
    ">

      {/* Save status */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
        {saved ? (
          <>
            <span className="w-1.5 h-1.5 rounded-full bg-sage-green inline-block" />
            <span className="text-xs text-muted-foreground">
              {formattedTime ? `Saved at ${formattedTime}` : "All changes saved"}
            </span>
          </>
        ) : (
          <>
            <span className="w-1.5 h-1.5 rounded-full bg-muted-gold inline-block animate-pulse" />
            <span className="text-xs text-muted-foreground">Saving…</span>
          </>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setPreview(!preview)}
          disabled={isPending}
          className={`
            px-3 py-1.5 rounded-md text-sm transition-all duration-150 border
            disabled:opacity-40 disabled:cursor-not-allowed
            ${preview
              ? "bg-accent/10 border-accent/30 text-accent"
              : "bg-transparent border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
            }
          `}
        >
          {preview ? "✏ Edit" : "◉ Preview"}
        </button>

        <button
          onClick={handlePublish}
          disabled={isPending}
          className="
            px-4 py-1.5 rounded-md text-sm font-medium
            bg-primary text-primary-foreground
            hover:opacity-90 active:scale-[0.98]
            disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100
            transition-all duration-150 shadow-sm
            flex items-center gap-1.5
          "
        >
          {isPending ? (
            <>
              <span className="w-3 h-3 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
              Publishing…
            </>
          ) : (
            "Publish →"
          )}
        </button>
      </div>
    </header>
  );
};

export default Toolbar;