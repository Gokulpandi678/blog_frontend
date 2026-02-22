export const searchPosts = async (query, signal) => {
  // Simulated network delay — remove when using real API
  await new Promise((res, rej) => {
    const t = setTimeout(res, 600);
    signal?.addEventListener("abort", () => {
      clearTimeout(t);
      rej(Object.assign(new Error("AbortError"), { name: "AbortError" }));
    });
  });

  const mockPosts = [
    {
      id: 1,
      title: "Getting Started with React Hooks",
      excerpt: "A beginner-friendly guide to useState, useEffect, and more.",
      author: "Alice Johnson",
      date: "Jan 12, 2025",
      readTime: "5 min",
      tag: "React",
    },
    {
      id: 2,
      title: "Understanding useEffect Deeply",
      excerpt: "When to use it, when to avoid it, and common pitfalls.",
      author: "Bob Martinez",
      date: "Feb 3, 2025",
      readTime: "8 min",
      tag: "React",
    },
    {
      id: 3,
      title: "Tailwind CSS Best Practices",
      excerpt: "Keep your utility classes clean and your components readable.",
      author: "Carol White",
      date: "Mar 7, 2025",
      readTime: "6 min",
      tag: "CSS",
    },
    {
      id: 4,
      title: "State Management in 2025",
      excerpt: "Zustand, Jotai, Redux — which one should you pick?",
      author: "David Kim",
      date: "Apr 15, 2025",
      readTime: "10 min",
      tag: "Architecture",
    },
    {
      id: 5,
      title: "Building Reusable Components",
      excerpt: "Patterns and anti-patterns for scalable component design.",
      author: "Eva Brown",
      date: "May 20, 2025",
      readTime: "7 min",
      tag: "Design",
    },
    {
      id: 6,
      title: "JavaScript Async/Await Explained",
      excerpt: "Everything you need to know about async programming.",
      author: "Alice Johnson",
      date: "Jun 1, 2025",
      readTime: "9 min",
      tag: "JavaScript",
    },
  ];

  return mockPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      post.author.toLowerCase().includes(query.toLowerCase()) ||
      post.tag.toLowerCase().includes(query.toLowerCase())
  );
};