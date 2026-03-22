import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MapPin, Clock, ChefHat, ArrowLeft } from 'lucide-react'
import PageTransition from '../components/shared/PageTransition'
import { fetchBySlug } from '../utils/api'

function SpotDetail() {
  const { slug } = useParams()
  const [spot, setSpot] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchBySlug('spots', slug)
      .then(setSpot)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-32 bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-12 w-64 bg-zinc-200 dark:bg-zinc-700" />
            <div className="aspect-video bg-zinc-200 dark:bg-zinc-700" />
          </div>
        </div>
      </PageTransition>
    )
  }

  if (!spot) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="font-serif text-2xl">Spot not found</h1>
          <Link to="/guide" className="text-macha-red mt-4 inline-block">
            Back to Guide
          </Link>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Link */}
        <Link
          to="/guide"
          className="inline-flex items-center text-sm text-zinc-500 hover:text-macha-red transition-colors mb-6"
        >
          <ArrowLeft size={16} className="mr-1" /> Back to Guide
        </Link>

        {/* Hero Image */}
        <div className="relative aspect-video overflow-hidden mb-8">
          <img
            src={spot.heroImage}
            alt={spot.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <span className="px-3 py-1 bg-macha-red text-white text-xs uppercase tracking-widest">
              {spot.category}
            </span>
          </div>
        </div>

        {/* Title & Meta */}
        <h1 className="font-serif text-4xl md:text-5xl text-zinc-900 dark:text-zinc-50">
          {spot.name}
        </h1>

        <div className="flex flex-wrap gap-6 mt-4 text-zinc-600 dark:text-zinc-400">
          <div className="flex items-center">
            <MapPin size={16} className="mr-2 text-macha-red" />
            {spot.city}, {spot.neighborhood}
          </div>
          <div className="flex items-center">
            <Clock size={16} className="mr-2 text-cempasuchil" />
            {spot.hours}
          </div>
          <div className="flex items-center">
            <ChefHat size={16} className="mr-2 text-cilantro" />
            {spot.chefName}
          </div>
        </div>

        {/* Signature Dish */}
        <div className="mt-8 p-6 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h2 className="text-sm uppercase tracking-widest text-zinc-500 mb-2">Signature Dish</h2>
          <p className="font-serif text-2xl text-macha-red">{spot.signatureDish}</p>
        </div>

        {/* The Secret */}
        <div className="mt-8">
          <h2 className="text-sm uppercase tracking-widest text-zinc-500 mb-4">The Secret</h2>
          <blockquote className="border-l-4 border-cempasuchil pl-6 py-2">
            <p className="font-serif text-xl text-zinc-700 dark:text-zinc-300 italic">
              "{spot.theSecret}"
            </p>
          </blockquote>
        </div>

        {/* Coordinates */}
        <div className="mt-8 p-4 bg-zinc-100 dark:bg-zinc-900 rounded">
          <p className="text-sm text-zinc-500">
            Coordinates: {spot.coordinates.lat}, {spot.coordinates.lng}
          </p>
        </div>
      </div>
    </PageTransition>
  )
}

export default SpotDetail
