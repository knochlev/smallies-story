type CollectionItem = { src: string; alt: string; label: string }

export function CollectionRail({ items }: { items: CollectionItem[] }) {
  return (
    <div className="collection-rail" aria-label="Smallies product collection">
      {items.map((item) => (
        <div className="collection-item" key={item.label}>
          <img src={item.src} alt={item.alt} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  )
}
