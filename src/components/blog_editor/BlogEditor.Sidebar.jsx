import { useEditor } from "../../hooks/blog/useEditor";

const WORD_GOAL = 1000;

const CATEGORIES = [
  "Tech", "Science", "Health", "Business",
  "Culture", "Travel", "Food", "Education", "Other",
];

const SHORTCUTS = [
  ["Ctrl+B",       "Bold"],
  ["Ctrl+I",       "Italic"],
  ["Ctrl+Z",       "Undo"],
  ["Ctrl+Y",       "Redo"],
  ["Ctrl+Shift+H", "Heading"],
  ["Ctrl+Shift+B", "Blockquote"],
  ["Ctrl+Shift+7", "Ordered List"],
  ["Ctrl+Shift+8", "Bullet List"],
  ["Ctrl+E",       "Inline Code"],
  ["---  +Enter",  "Divider"],
];

const StatRow = ({ label, value }) => (
  <div className="flex items-center justify-between py-1.5 border-b border-border/50 last:border-0">
    <span className="text-xs text-muted-foreground">{label}</span>
    <span className="text-xs font-mono font-medium text-foreground">{value}</span>
  </div>
);

const Sidebar = () => {
  const {
    wordCount, readingTime,
    summary, setSummary,
    category, setCategory,
  } = useEditor();

  const progress      = Math.min(100, Math.round((wordCount / WORD_GOAL) * 100));
  const progressColor =
    progress >= 100 ? "bg-sage-green" : progress >= 50 ? "bg-muted-gold" : "bg-accent";

  return (
    <aside className="
      w-60 shrink-0 border-l border-border
      bg-sidebar text-sidebar-foreground
      overflow-y-auto flex flex-col
    ">

      {/* ── Publish Settings ──────────────────────────────── */}
      <section className="p-5 border-b border-border">
        <h3 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Publish Settings
        </h3>

        {/* Category */}
        <div className="mb-3">
          <label className="block text-[10px] text-muted-foreground mb-1.5">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="
              w-full text-xs rounded-md px-2.5 py-1.5
              bg-muted border border-border
              text-foreground
              focus:outline-none focus:ring-1 focus:ring-accent/50
              transition-colors
            "
          >
            <option value="">Select category…</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Summary */}
        <div>
          <label className="block text-[10px] text-muted-foreground mb-1.5">
            Summary
            <span className="ml-1 text-muted-foreground/50">
              ({summary.length}/200)
            </span>
          </label>
          <textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value.slice(0, 200))}
            placeholder="Brief description of your post…"
            rows={4}
            className="
              w-full text-xs rounded-md px-2.5 py-1.5
              bg-muted border border-border
              text-foreground placeholder:text-muted-foreground/40
              focus:outline-none focus:ring-1 focus:ring-accent/50
              resize-none leading-relaxed
              transition-colors
            "
          />
        </div>
      </section>

      <section className="p-5 border-b border-border">
        <h3 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Document Stats
        </h3>
        <StatRow label="Words"     value={wordCount.toLocaleString()} />
        <StatRow label="Read time" value={`~${readingTime} min`} />
      </section>

      <section className="p-5 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Writing Goal
          </h3>
          <span className="text-[10px] font-mono text-muted-foreground">
            {wordCount} / {WORD_GOAL.toLocaleString()}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-[10px] text-muted-foreground mt-2">
          {progress >= 100 ? "🎉 Goal reached!" : `${WORD_GOAL - wordCount} words to go`}
        </p>
      </section>

      <section className="p-5 border-b border-border">
        <h3 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Pro Tips
        </h3>
        <ul className="flex flex-col gap-2 text-[11px] text-muted-foreground">
          <li>✦ Select text to see formatting options</li>
          <li>✦ Click an empty line for block options</li>
          <li>✦ Draft saves automatically every 1.5s</li>
          <li>✦ Preview shows final rendered HTML</li>
        </ul>
      </section>

      <section className="p-5">
        <h3 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Keyboard Shortcuts
        </h3>
        <div className="flex flex-col gap-2">
          {SHORTCUTS.map(([keys, desc]) => (
            <div key={keys} className="flex items-center gap-2">
              <code className="
                text-[9px] font-mono px-1.5 py-0.5 rounded
                bg-muted text-accent border border-border/50
                whitespace-nowrap shrink-0
              ">
                {keys}
              </code>
              <span className="text-[11px] text-muted-foreground truncate">{desc}</span>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
};

export default Sidebar;