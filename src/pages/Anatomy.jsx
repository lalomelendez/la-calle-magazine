import { useState, useEffect } from 'react'
import PageTransition from '../components/shared/PageTransition'
import { fetchData } from '../utils/api'

const typeColors = {
  Base: 'text-cempasuchil',
  Protein: 'text-macha-red',
  Salsa: 'text-macha-red',
  Topping: 'text-cilantro',
}

function Anatomy() {
  const [dishes, setDishes] = useState([])

  useEffect(() => {
    fetchData('dishes').then(setDishes)
  }, [])

  if (dishes.length === 0) {
    return (
      <PageTransition>
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-48 bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-96 bg-zinc-200 dark:bg-zinc-700" />
          </div>
        </div>
      </PageTransition>
    )
  }

  const dish = dishes[0]

  return (
    <PageTransition>
      {/* Split Screen Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left: Sticky Hero Image */}
        <div className="sticky top-0 h-screen lg:sticky lg:top-0 lg:h-screen">
          <img
            src={dish.heroImage}
            alt={dish.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Content */}
        <div className="px-6 py-12 lg:px-12 lg:py-16">
          {/* Header */}
          <div className="mb-12">
            <span className="text-sm uppercase tracking-widest text-zinc-500">
              {dish.regionOfOrigin}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-zinc-900 dark:text-zinc-50 mt-2">
              {dish.name}
            </h1>
            <p className="text-xl text-zinc-500 dark:text-zinc-400 mt-2 italic">
              "{dish.translation}"
            </p>
          </div>

          {/* Anatomy Deconstruction */}
          <div className="space-y-8">
            <h2 className="font-street text-2xl uppercase tracking-wide">
              The Anatomy
            </h2>
            {dish.anatomy.map((component, index) => (
              <div key={index} className="border-l-2 border-zinc-200 dark:border-zinc-700 pl-6">
                <div className="flex items-baseline gap-3">
                  <span className={`font-street text-lg uppercase ${typeColors[component.type] || 'text-zinc-500'}`}>
                    {component.type}
                  </span>
                  <span className="font-serif text-xl text-zinc-900 dark:text-zinc-50">
                    {component.name}
                  </span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                  {component.description}
                </p>
              </div>
            ))}
          </div>

          {/* Evolution Timeline */}
          <div className="mt-16">
            <h2 className="font-street text-2xl uppercase tracking-wide mb-8">
              The Evolution
            </h2>
            <div className="border-l-2 border-zinc-200 dark:border-zinc-700 space-y-8">
              {dish.history.map((event, index) => (
                <div key={index} className="relative pl-8">
                  <div className="absolute left-0 top-1 w-3 h-3 bg-macha-red rounded-full -translate-x-1/2" />
                  <span className="text-sm font-bold text-macha-red">{event.year}</span>
                  <p className="text-zinc-600 dark:text-zinc-400 mt-1">{event.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}

export default Anatomy
