import { useEffect, useState, useTransition } from "react";
import { db } from "../lib/firebase";
import { ref, get } from "firebase/database";
import ProjectTile from "./ProjectTile";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [Motion, setMotion] = useState(null);
  const [isPending, startTransition] = useTransition();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const snap = await get(ref(db, "projects"));
        const val = snap.val() || {};
        const items = Object.entries(val).map(([id, p]) => ({ id, ...p }));
        items.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
        if (!ignore) setProjects(items);
      } catch (e) {
        console.error("Failed to load projects", e);
        if (!ignore) setProjects([]);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  const filteredProjects = projects.filter(p => {
    if (filter === "all") return true;
    // Assuming projects have a 'category' field or similar. 
    // If not, we can simulate or check other fields.
    // For now, let's just check if the title or description contains the filter text
    // to simulate a category filter since I don't know the exact data structure.
    return p.title?.toLowerCase().includes(filter) || p.description?.toLowerCase().includes(filter);
  });

  const visibleProjects = expanded ? filteredProjects : filteredProjects.slice(0, 3);
  const canToggle = filteredProjects.length > 3;

  const enableAnimation = async () => {
    if (!Motion) {
      const m = await import("framer-motion");
      setMotion({ motion: m.motion, AnimatePresence: m.AnimatePresence });
    }
  };

  const handleToggle = async () => {
    // Load framer-motion just-in-time for the first toggle
    await enableAnimation();
    setExpanded((v) => !v);
  };

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  const Grid = ({ children }) => {
    if (Motion) {
      const M = Motion.motion;
      return (
        <M.div className="tiles-grid" layout>
          {children}
        </M.div>
      );
    }
    return <div className="tiles-grid">{children}</div>;
  };

  const Item = ({ id, children }) => {
    if (Motion) {
      const M = Motion.motion;
      const AP = Motion.AnimatePresence;
      return (
        <AP>
          <M.div
            key={id}
            layout
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {children}
          </M.div>
        </AP>
      );
    }
    return <div key={id}>{children}</div>;
  };

  return (
    <section id="projects-section">
      <div className="section-content">
        <h1>Projects</h1>
        <p>Explore my latest work and creative projects</p>

        <div className="filter-controls" style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          {['all', 'web', 'mobile', 'ai'].map(f => (
            <button
              key={f}
              onClick={() => handleFilterChange(f)}
              className={`tile-btn ${filter === f ? 'active' : ''}`}
              style={{
                opacity: filter === f ? 1 : 0.6,
                borderColor: filter === f ? 'var(--link)' : 'var(--card-border)'
              }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <p style={{ opacity: 0.8 }}>Loading projects…</p>
        ) : (
          <div style={{ opacity: isPending ? 0.5 : 1, transition: 'opacity 0.2s' }}>
            <Grid>
              {visibleProjects.map((p) => (
                <Item key={p.id} id={p.id}>
                  <ProjectTile project={p} />
                </Item>
              ))}
            </Grid>
            {canToggle && (
              <div className="tiles-controls">
                <button
                  type="button"
                  className="tile-btn"
                  onClick={handleToggle}
                >
                  {expanded ? "Show less" : `Show all (${filteredProjects.length})`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}