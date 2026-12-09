export function PackagingCrop({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`packaging-crop ${className}`}>
      <img src={src} alt={alt} />
    </div>
  )
}
