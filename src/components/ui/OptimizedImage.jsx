import { useState } from 'react'

function OptimizedImage({ src, alt, className = '', ...props }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {!loaded && (
        <div
          className={`absolute inset-0 bg-zinc-200 dark:bg-zinc-800 animate-pulse ${className}`}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`${className} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
        {...props}
      />
    </>
  )
}

export default OptimizedImage
