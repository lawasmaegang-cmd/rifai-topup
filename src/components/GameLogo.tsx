'use client'

type Props = {
  src: string
  alt: string
  size?: 'small' | 'large'
}

export default function GameLogo({ src, alt, size = 'large' }: Props) {
  const sizeClass = size === 'small' ? 'text-4xl' : 'text-5xl'
  const boxClass = size === 'small' ? 'w-20 h-20' : 'h-24'

  return (
    <div className={`${boxClass} flex items-center justify-center overflow-hidden rounded-lg bg-black/30 p-2`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-contain transition-transform hover:scale-110"
        onError={(e) => {
          const img = e.target as HTMLImageElement
          img.style.display = 'none'
          if (img.parentElement) {
            img.parentElement.innerHTML = `<span class="${sizeClass}">🎮</span>`
          }
        }}
      />
    </div>
  )
}