import { useEditor } from "../../hooks/blog/useEditor";

export const Title = () => {
  const { title, setTitle } = useEditor();

  return (
    <div className="mb-5">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Your title here…"
        maxLength={120}
        className="
          w-full bg-transparent border-none outline-none
          font-serif text-4xl font-normal tracking-tight
          text-foreground placeholder:text-muted-foreground/40
          leading-tight
        "
      />
      <div className="mt-4 h-px bg-gradient-to-r from-accent/60 via-border to-transparent" />
    </div>
  );
};

export default Title;