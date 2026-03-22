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

        {/* Chronicles List */}
        <div className="space-y-16">
          {chronicles.map((chronicle, index) => (
            <motion.article
              key={chronicle.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="max-w-4xl mx-auto"
            >
              <Link to={`/chronicles/${chronicle.slug}`} className="group block">
                {/* Cover Image */}
                <div className="relative aspect-[16/9] overflow-hidden mb-6">
                  <OptimizedImage
                    src={chronicle.coverImage}
                    alt={chronicle.title}
                    className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h2 className="font-serif text-2xl md:text-3xl text-white group-hover:text-cempasuchil transition-colors">
                      {chronicle.title}
                    </h2>
                  </div>
                </div>
              </Link>

              {/* Meta */}
              <div className="flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                <span>By {chronicle.author}</span>
                <div className="flex gap-4">
                  <span>{chronicle.publishDate}</span>
                  <span>{chronicle.readingTime}</span>
                </div>
              </div>

              <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {chronicle.subtitle}
              </p>

              <Link
                to={`/chronicles/${chronicle.slug}`}
                className="inline-block mt-4 text-macha-red hover:text-cempasuchil transition-colors link-underline"
              >
                Read the full story →
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}

export default Chronicles
