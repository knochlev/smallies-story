export function IngredientDetail({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <figure className="ingredient-detail">
      <img src={src} alt={alt} />
      <figcaption>
        <span className="collection-label">FRESH / {label}</span>
        <span>Harvested for the moment of use.</span>
      </figcaption>
    </figure>
  )
}
