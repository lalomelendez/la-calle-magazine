import { Link } from 'react-router-dom'
import OptimizedImage from './OptimizedImage'

function SpotCard({ spot }) {
  return (
    <Link
      to={`/guide/${spot.slug}`}
      className="group block overflow-hidden"
    >
      <div className="relative aspect-video overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <OptimizedImage
          src={spot.heroImage}
          alt={spot.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="px-2 py-1 bg-black/70 text-white text-xs uppercase tracking-widest">
            {spot.category}
          </span>
        </div>
      </div>
      <div className="pt-4">
        <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50 group-hover:text-macha-red transition-colors">
          {spot.name}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {spot.city} · {spot.neighborhood}
        </p>
        <p className="text-sm text-macha-red mt-2 font-medium">{spot.signatureDish}</p>
      </div>
    </Link>
  )
}

export default SpotCard
