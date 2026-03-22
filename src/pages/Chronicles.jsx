import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/shared/PageTransition'
import OptimizedImage from '../components/ui/OptimizedImage'
import { fetchData } from '../utils/api'

function Chronicles() {
  const [chronicles, setChronicles] = useState([])

  useEffect(() => {
    fetchData('chronicles').then(setChronicles)
  }, [])

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl md:text-5xl text-zinc-900 dark:text-zinc-50">
            Chronicles
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">
            Long-form editorial on Latin American street food culture
          </p>
        </div>

        {/* Chronicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chronicles.map((chronicle, index) => (
            <motion.article
              key={chronicle.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Link to={`/chronicles/${chronicle.slug}`} className="group flex flex-col h-full">
                {/* Cover Image */}
                <div className="relative aspect-[16/10] overflow-hidden mb-4">
                  <OptimizedImage
                    src={chronicle.coverImage}
                    alt={chronicle.title}
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h2 className="font-serif text-xl text-white group-hover:text-cempasuchil transition-colors leading-tight">
                      {chronicle.title}
                    </h2>
                  </div>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                  <span className="font-medium">{chronicle.author}</span>
                  <span>·</span>
                  <span>{chronicle.readingTime}</span>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-2 flex-grow">
                  {chronicle.subtitle}
                </p>

                <span className="mt-3 text-xs text-macha-red hover:text-cempasuchil transition-colors link-underline">
                  Read story →
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}

export default Chronicles
