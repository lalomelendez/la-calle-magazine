import { useState, useEffect } from 'react'
import PageTransition from '../components/shared/PageTransition'
import SpotCard from '../components/ui/SpotCard'
import { fetchData } from '../utils/api'

const categories = ['All', 'Taco Stand', 'Tamal Stand', 'Cevicheria']

function Guide() {
  const [spots, setSpots] = useState([])
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    fetchData('spots').then(setSpots)
  }, [])

  const filteredSpots =
    filter === 'All' ? spots : spots.filter((spot) => spot.category === filter)

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl text-zinc-900 dark:text-zinc-50">
            The Guide
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">
            Street food spots across Latin America
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-sm uppercase tracking-wide whitespace-nowrap rounded-full transition-colors ${
                filter === cat
                  ? 'bg-macha-red text-white'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Spot Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSpots.map((spot) => (
            <SpotCard key={spot.id} spot={spot} />
          ))}
        </div>
      </div>
    </PageTransition>
  )
}

export default Guide
