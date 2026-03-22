import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import PageTransition from '../components/shared/PageTransition'
import OptimizedImage from '../components/ui/OptimizedImage'
import { fetchBySlug } from '../utils/api'

const typeColors = {
  Base: 'text-cempasuchil',
  Protein: 'text-macha-red',
  Salsa: 'text-macha-red',
  Topping: 'text-cilantro',
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

function DishDetail() {
  const { slug } = useParams()
  const [dish, setDish] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchBySlug('dishes', slug)
      .then(setDish)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <PageTransition>
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="animate-pulse space-y-4">
            <div className="h-6 w-32 bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-12 w-64 bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-96 bg-zinc-200 dark:bg-zinc-700" />
          </div>
        </div>
      </PageTransition>
    )
  }

  if (!dish) {
    return (
      <PageTransition>
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="font-serif text-2xl">Dish not found</h1>
          <Link to="/anatomy" className="text-macha-red mt-4 inline-block">
            Back to Anatomy
          </Link>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      {/* Split Screen Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left: Sticky Hero Image */}
        <div className="sticky top-0 h-screen lg:sticky lg:top-0 lg:h-screen">
          <OptimizedImage
            src={dish.heroImage}
            alt={dish.name}
            className="w-full h-full"
          />
        </div>

        {/* Right: Content */}
        <div className="px-6 py-12 lg:px-12 lg:py-16">
          {/* Back Link */}
          <Link
            to="/anatomy"
            className="inline-flex items-center text-sm text-zinc-500 hover:text-macha-red transition-colors mb-8"
          >
            <ArrowLeft size={16} className="mr-1" /> Back to Anatomy
          </Link>

          {/* Header */}
          <div className="mb-12">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sm uppercase tracking-widest text-zinc-500"
            >
              {dish.regionOfOrigin}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-zinc-900 dark:text-zinc-50 mt-2"
            >
              {dish.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-zinc-500 dark:text-zinc-400 mt-2 italic"
            >
              "{dish.translation}"
            </motion.p>
          </div>

          {/* Anatomy Deconstruction */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-8"
          >
            <h2 className="font-street text-2xl uppercase tracking-wide">
              The Anatomy
            </h2>
            {dish.anatomy.map((component, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="border-l-2 border-zinc-200 dark:border-zinc-700 pl-6"
              >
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
              </motion.div>
            ))}
          </motion.div>

          {/* Evolution Timeline */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16"
          >
            <h2 className="font-street text-2xl uppercase tracking-wide mb-8">
              The Evolution
            </h2>
            <div className="border-l-2 border-zinc-200 dark:border-zinc-700 space-y-8">
              {dish.history.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative pl-8"
                >
                  <div className="absolute left-0 top-1 w-3 h-3 bg-macha-red rounded-full -translate-x-1/2" />
                  <span className="text-sm font-bold text-macha-red">{event.year}</span>
                  <p className="text-zinc-600 dark:text-zinc-400 mt-1">{event.event}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}

export default DishDetail
