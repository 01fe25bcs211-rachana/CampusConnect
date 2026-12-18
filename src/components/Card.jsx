// Reusable Card component using React props
function Card({
  title,
  subtitle,
  description,
  badge,
  tags,
  buttonText,
  onButtonClick,
  isActive = false,
  children,
}) {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">{title}</h3>
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
        {badge && <span className="card-badge">{badge}</span>}
      </div>

      {description && <p className="card-description">{description}</p>}

      {tags && tags.length > 0 && (
        <div className="card-tags">
          {tags.map((tag, index) => (
            <span key={index} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      {children}

      {buttonText && onButtonClick && (
        <div className="card-actions">
          <button
            type="button"
            className={`btn ${isActive ? 'btn-joined' : 'btn-primary'}`}
            onClick={onButtonClick}
          >
            {buttonText}
          </button>
        </div>
      )}
    </div>
  );
}

export default Card;
