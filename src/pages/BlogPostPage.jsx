import { useParams } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { ref, get } from "firebase/database";
import { db } from "../lib/firebase";
import NavigationBar from "../components/NavigationBar";
import LoadingIndicator from "../components/LoadingIndicator";

// Lazy-load markdown renderer and plugins to reduce main chunk size
let MarkdownRuntimePromise;
function loadMarkdownRuntime() {
  if (!MarkdownRuntimePromise) {
    MarkdownRuntimePromise = Promise.all([
      import("react-markdown"),
      import("remark-gfm"),
      import("remark-breaks"),
      import("rehype-raw"),
    ]).then(([rm, gfm, br, raw]) => ({
      ReactMarkdown: rm.default,
      remarkGfm: gfm.default,
      remarkBreaks: br.default,
      rehypeRaw: raw.default,
    }));
  }
  return MarkdownRuntimePromise;
}

// Decode strings that contain literal escape sequences like \n into real newlines
function decodeEscapes(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/\\r\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, "\r")
    .replace(/\\t/g, "\t");
}

export default function BlogPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [showTop, setShowTop] = useState(false);
  const [md, setMd] = useState(null);

  useEffect(() => {
    // Preload the markdown runtime when entering the route
    loadMarkdownRuntime().then(setMd);
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setStatus("loading");
        // Load content and metadata in parallel
        const contentRef = ref(db, `content/${id}`);
        const metaRef = ref(db, `posts/${id}`);
        const [contentSnap, metaSnap] = await Promise.all([
          get(contentRef),
          get(metaRef),
        ]);

        if (!active) return;

        const contentVal = contentSnap.val();
        let metaVal = metaSnap.val();

        // Fallback: if metadata isn't keyed by id but stored as array
        if (!metaVal) {
          const allPostsSnap = await get(ref(db, "posts"));
          const allVal = allPostsSnap.val();
          if (Array.isArray(allVal)) {
            metaVal =
              allVal.filter(Boolean).find((p) => (p?.id ?? "") === id) || null;
          }
        }

        if (!contentVal && !metaVal) {
          setError("Post not found");
          setStatus("failed");
          return;
        }

        const rawBody =
          typeof contentVal === "string"
            ? contentVal
            : contentVal?.body || "";

        const resolved = {
          id,
          ...(metaVal || {}),
          body: decodeEscapes(rawBody),
        };

        setPost(resolved);
        setStatus("succeeded");
      } catch (e) {
        if (!active) return;
        setError(e.message || "Failed to load");
        setStatus("failed");
      }
    }
    if (id) load();
    return () => {
      active = false;
    };
  }, [id]);

  const formattedDate = useMemo(() => {
    if (!post?.date) return null;
    try {
      const d = new Date(post.date);
      return d.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return null;
    }
  }, [post?.date]);

  // Show scroll-to-top button after scrolling down a bit
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (status === "loading") {
    return <LoadingIndicator label="" />;
  }
  if (status === "failed") {
    return <div className="page-message error">Error: {error}</div>;
  }

  const ReactMarkdown = md?.ReactMarkdown;
  const remarkGfm = md?.remarkGfm;
  const remarkBreaks = md?.remarkBreaks;
  const rehypeRaw = md?.rehypeRaw;

  return (
    <>
      <NavigationBar />
      {post.image && (
        <div className="post-hero">
          <img src={post.image} alt={post.title} />
        </div>
      )}

      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        {formattedDate && <time className="post-date">{formattedDate}</time>}
      </header>

      <main className="post-content">
        {!ReactMarkdown ? (
          <LoadingIndicator label="" />
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkBreaks]}
            rehypePlugins={[rehypeRaw]}
            components={{
              a: ({ href, children, ...props }) => {
                const isExternal =
                  typeof href === "string" && /^(?:https?:)?\/\//i.test(href);
                return (
                  <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    {...props}
                  >
                    {children}
                  </a>
                );
              },
            }}
          >
            {post.body}
          </ReactMarkdown>
        )}
      </main>

      {/* Scroll to top button */}
      <button
        className="scroll-top-btn"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{
          opacity: showTop ? 1 : 0,
          pointerEvents: showTop ? "auto" : "none",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </button>
    </>
  );
}
