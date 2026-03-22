import { Link } from 'react-router-dom'
import OptimizedImage from './OptimizedImage'

function DishCard({ dish }) {
  return (
    <Link
      to={`/anatomy/${dish.slug}`}
      className="group block overflow-hidden"
    >
      <div className="relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <OptimizedImage
          src={dish.heroImage}
          alt={dish.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <span className="text-xs uppercase tracking-widest text-cempasuchil">
            {dish.regionOfOrigin}
          </span>
          <h3 className="font-serif text-2xl text-white mt-1">{dish.name}</h3>
          <p className="text-white/70 text-sm mt-1 italic">{dish.translation}</p>
        </div>
      </div>
    </Link>
  )
}

export default DishCard
