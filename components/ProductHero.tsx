type ProductHeroProps = { src: string; alt: string; index: number; total: number; label: string }

export function ProductHero({ src, alt, index, total, label }: ProductHeroProps) {
  return (
    <figure className="product-hero">
      <div className="product-hero-image-wrap">
        <img className="product-hero-image" src={src} alt={alt} />
        <span className="product-hero-index">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
      </div>
      <figcaption className="product-hero-caption">
        <span className="collection-label">SMALLIES / COLLECTION</span>
        <strong>{label}</strong>
      </figcaption>
    </figure>
  )
}
