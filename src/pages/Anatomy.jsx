import { useState, useEffect } from 'react'
import PageTransition from '../components/shared/PageTransition'
import DishCard from '../components/ui/DishCard'
import { fetchData } from '../utils/api'

function Anatomy() {
  const [dishes, setDishes] = useState([])

  useEffect(() => {
    fetchData('dishes').then(setDishes)
  }, [])

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl md:text-5xl text-zinc-900 dark:text-zinc-50">
            The Anatomy
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">
            Deconstructed street food — every component, every secret
          </p>
        </div>

        {/* Dish Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </div>
    </PageTransition>
  )
}

export default Anatomy
