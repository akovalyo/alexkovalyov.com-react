// Map all images under src/assets/projects to URLs at build time
const projectImages = import.meta.glob("../assets/projects/**/*", { eager: true, query: "?url", import: "default" });
const projectImageMap = Object.entries(projectImages).reduce((acc, [path, url]) => {
  // path example: "../assets/projects/flutter_app.jpg"
  const afterAssets = path.replace(/^\.\.\/assets/, ""); // "/projects/flutter_app.jpg"
  const key = afterAssets.startsWith("/") ? afterAssets : `/${afterAssets}`;
  acc[key] = url;
  // Also map by filename for convenience
  const file = path.split("/").pop();
  if (file) acc[`/projects/${file}`] = url;
  return acc;
}, {});

function resolveImageSrc(image) {
  if (!image) return "";
  // Use as-is for absolute URLs or data URIs
  if (/^(https?:)?\/\//.test(image) || image.startsWith("data:")) return image;
  // Normalize to "/projects/..." key
  const key = image.startsWith("/") ? image : `/${image}`;
  return projectImageMap[key] ?? projectImageMap[`/projects/${image}`] ?? image;
}

export default function ProjectTile({ project }) {
  const actions = [];
  if (project?.link) actions.push({ href: project.link, title: project.link_title || "Open" });
  if (project?.link_secondary)
    actions.push({ href: project.link_secondary, title: project.link_secondary_title || "More" });

  return (
    <article className="tile">
      {project?.image && (
        <img src={resolveImageSrc(project.image)} alt={project.title} className="tile-image" loading="lazy" />
      )}
      <div className="tile-body">
        <h3 className="tile-title">{project?.title}</h3>
        {project?.description && <p className="tile-desc">{project.description}</p>}

        {actions.length > 0 && (
          <div className="tile-actions">
            {actions.map((a, i) => (
              <a
                key={i}
                className="tile-btn"
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {a.title}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
