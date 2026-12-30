function Card({ number, color, title, description, image, action, onAction }) {
  return (
    <div className="journey-card">
      <span className={`badge ${color}`}>{number}</span>

      {image && <img src={image} alt={title} />}

      <h3>{title}</h3>
      <p>{description}</p>

      {action && (
        <button onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  )
}

export default Card