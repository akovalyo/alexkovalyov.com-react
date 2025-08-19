import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBlogPosts,
  selectBlogPosts,
  selectBlogStatus,
  selectBlogError,
} from "../store/blog-slice";
import { useNavigate } from "react-router-dom";
import Tile from "./Tile";

export default function Blog() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const posts = useSelector(selectBlogPosts);
  const status = useSelector(selectBlogStatus);
  const error = useSelector(selectBlogError);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchBlogPosts());
    }
  }, [dispatch, status]);

  const items =
    Array.isArray(posts) &&
    posts
      .slice()
      .sort(
        (a, b) => (Date.parse(b?.date) || 0) - (Date.parse(a?.date) || 0)
      );

  return (
    <section id="blog-section">
      <div className="section-content">
        <h1>Blog</h1>
        {status === "failed" && (
          <p style={{ color: "#f88", fontSize: "1rem" }}>
            Failed to load posts: {error}
          </p>
        )}
        <div className="tiles-grid">
          {items.map((p) => (
            <Tile
              key={p.id}
              title={p.title}
              image={p.image}
              description={p.description}
              onClick={() => navigate(`/blog/${p.id}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
