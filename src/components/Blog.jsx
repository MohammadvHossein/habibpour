import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Clock, ArrowRight } from 'lucide-react'

const Blog = ({ isDarkMode }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const blogPosts = [
    {
      title: 'Building Real-Time Object Detection with YOLO',
      excerpt: 'Learn how to implement multi-object tracking and heatmap visualization using Ultralytics YOLO for crowd analysis.',
      date: '2024-09-15',
      readTime: '8 min read',
      category: 'Computer Vision',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop',
    },
    {
      title: 'Face Recognition with Deep Learning',
      excerpt: 'Explore techniques for building robust face recognition systems using PyTorch and cosine similarity matching.',
      date: '2024-08-20',
      readTime: '10 min read',
      category: 'Deep Learning',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
    },
    {
      title: 'Creating Voice Assistants with Ollama',
      excerpt: 'A practical guide to building offline voice assistants using Whisper, pyttsx3, and Ollama for local AI processing.',
      date: '2024-07-10',
      readTime: '12 min read',
      category: 'NLP',
      image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&h=600&fit=crop',
    },
  ]

  return (
    <section id="blog" className={`py-20 transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-950' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Latest <span className="text-gradient">Blog Posts</span>
          </h2>
          <p className={`text-lg ${
            isDarkMode ? 'text-gray-400' : 'text-blue-600'
          }`}>Sharing insights and knowledge about Data Science</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`rounded-xl overflow-hidden border transition-all group cursor-pointer ${
                isDarkMode 
                  ? 'bg-gray-900 border-gray-800 hover:border-primary-500' 
                  : 'bg-white border-blue-100 hover:border-blue-300 shadow-lg hover:shadow-2xl'
              }`}
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    isDarkMode ? 'bg-primary-600 text-white' : 'bg-blue-600 text-white'
                  }`}>
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-gray-500 text-sm mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className={`text-xl font-bold mb-3 transition-colors ${
                  isDarkMode 
                    ? 'text-white group-hover:text-primary-400' 
                    : 'text-gray-900 group-hover:text-blue-600'
                }`}>
                  {post.title}
                </h3>
                <p className={`text-sm mb-4 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>{post.excerpt}</p>

                <motion.div
                  className={`flex items-center gap-2 font-medium ${
                    isDarkMode ? 'text-primary-400' : 'text-blue-600'
                  }`}
                  whileHover={{ x: 5 }}
                >
                  <span>Read More</span>
                  <ArrowRight size={18} />
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-3 rounded-lg font-medium transition-colors ${
              isDarkMode 
                ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                : 'bg-white hover:bg-blue-50 text-gray-900 border border-blue-200 hover:border-blue-300'
            }`}
          >
            View All Posts
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Blog
