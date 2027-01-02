'use client'

import { useLazyImage } from '~/hooks/useLazyImage'
import Image from '~/components/Image.component'

interface GoPokemonImageProps {
  src: string
  alt: string
  imageSize: { width: number; height: number }
  sizeClassName: string
  isHighPriority?: boolean
}

const GoPokemonImage = ({
  src,
  alt,
  imageSize,
  sizeClassName,
  isHighPriority = false,
}: GoPokemonImageProps) => {
  const { imgRef, isVisible, isLoaded, handleImageLoad, handleImageError } =
    useLazyImage({ rootMargin: '200px', threshold: 0.1 })

  if (isHighPriority) {
    return (
      <div className={`shrink-0 ${sizeClassName}`}>
        <Image
          src={src}
          alt={alt}
          width="100%"
          height="100%"
          imageSize={imageSize}
          fetchPriority="high"
          className="h-full w-full object-contain"
        />
      </div>
    )
  }

  return (
    <div ref={imgRef} className={`shrink-0 ${sizeClassName}`}>
      {isVisible ? (
        <Image
          src={src}
          alt={alt}
          width="100%"
          height="100%"
          imageSize={imageSize}
          loading="lazy"
          onLoad={handleImageLoad}
          onError={handleImageError}
          className="h-full w-full object-contain"
          style={{
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.3s ease-in-out',
          }}
        />
      ) : (
        <div className="h-full w-full animate-pulse rounded-lg bg-gray-300" />
      )}
    </div>
  )
}

export default GoPokemonImage
