export default function Tile({ title, image, description, onClick }) {
  const handleKeyDown = (e) => {
    if (!onClick) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <article
      className="tile"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {image && (
        <img src={image} alt={title} className="tile-image" loading="lazy" />
      )}
      <div className="tile-body">
        <h3 className="tile-title">{title}</h3>
        {description && <p className="tile-desc">{description}</p>}
      </div>
    </article>
  );
}
