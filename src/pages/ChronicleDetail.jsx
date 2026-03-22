import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import PageTransition from '../components/shared/PageTransition'
import ParallaxImage from '../components/shared/ParallaxImage'
import OptimizedImage from '../components/ui/OptimizedImage'
import { fetchBySlug } from '../utils/api'

function ChronicleDetail() {
  const { slug } = useParams()
  const [chronicle, setChronicle] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchBySlug('chronicles', slug)
      .then(setChronicle)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 py-16">
          <div className="animate-pulse space-y-4">
            <div className="h-6 w-32 bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-12 w-full bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-96 bg-zinc-200 dark:bg-zinc-700" />
            <div className="space-y-2">
              <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-700" />
              <div className="h-4 w-3/4 bg-zinc-200 dark:bg-zinc-700" />
            </div>
          </div>
        </div>
      </PageTransition>
    )
  }

  if (!chronicle) {
    return (
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="font-serif text-2xl">Chronicle not found</h1>
          <Link to="/chronicles" className="text-macha-red mt-4 inline-block">
            Back to Chronicles
          </Link>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      {/* Editorial Header */}
      <header className="max-w-4xl mx-auto px-4 pt-8 pb-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to="/chronicles"
            className="inline-flex items-center text-sm text-zinc-500 hover:text-macha-red transition-colors mb-6"
          >
            <ArrowLeft size={16} className="mr-1" /> Back to Chronicles
          </Link>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-zinc-900 dark:text-zinc-50 leading-tight"
        >
          {chronicle.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-zinc-500 dark:text-zinc-400 mt-4 italic"
        >
          {chronicle.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-between mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800"
        >
          <span className="text-zinc-600 dark:text-zinc-400">By {chronicle.author}</span>
          <div className="flex gap-4 text-sm text-zinc-500">
            <span>{chronicle.publishDate}</span>
            <span>{chronicle.readingTime}</span>
          </div>
        </motion.div>
      </header>

      {/* Full Bleed Cover Image with Parallax */}
      <div className="w-full overflow-hidden mb-12" style={{ height: '60vh' }}>
        <ParallaxImage
          src={chronicle.coverImage}
          alt={chronicle.title}
          className="w-full h-[120%]"
          speed={0.3}
        />
      </div>

      {/* Content Blocks */}
      <article className="max-w-prose mx-auto px-4 pb-16">
        {chronicle.content.map((block, index) => {
          if (block.type === 'paragraph') {
            return (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 mb-6 ${
                  index === 0 ? 'first-letter:text-5xl first-letter:font-serif first-letter:float-left first-letter:mr-3 first-letter:text-macha-red first-letter:font-bold' : ''
                }`}
              >
                {block.text}
              </motion.p>
            )
          }

          if (block.type === 'pull-quote') {
            return (
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="border-l-4 border-cempasuchil pl-6 py-2 my-8"
              >
                <p className="font-serif text-xl italic text-zinc-800 dark:text-zinc-200">
                  "{block.text}"
                </p>
                {block.author && (
                  <cite className="block mt-2 text-sm text-zinc-500 not-italic">
                    — {block.author}
                  </cite>
                )}
              </motion.blockquote>
            )
          }

          if (block.type === 'parallax-image') {
            return (
              <motion.figure
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="my-12 -mx-4 md:-mx-8 lg:-mx-16"
              >
                <OptimizedImage
                  src={block.src}
                  alt={block.alt}
                  className="w-full"
                />
                {block.alt && (
                  <figcaption className="text-sm text-zinc-500 mt-2 text-center">
                    {block.alt}
                  </figcaption>
                )}
              </motion.figure>
            )
          }

          return null
        })}
      </article>
    </PageTransition>
  )
}

export default ChronicleDetail
