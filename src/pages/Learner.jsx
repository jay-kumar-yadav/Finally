import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ResourceCard from '../components/ResourceCard'
import { learnerResources } from '../data'

const Learner = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 dark:text-white">
          Learning Resources
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Deepen your knowledge with specialized courses, tutorials, and skill development programs.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {learnerResources.map((resource, index) => (
          <ResourceCard
            key={index}
            title={resource.title}
            description={resource.description}
            icon={resource.icon}
            count={resource.count}
            index={index}
          />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-purple-500 to-green-600 rounded-2xl p-8 text-white mb-12"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Next Step: Gaining Practical Experience</h2>
        <p className="text-lg mb-6">Ready to apply your knowledge in real-world settings? Explore internship opportunities to gain valuable experience.</p>
        <Link to="/intern">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-purple-600 px-6 py-3 rounded-lg font-medium hover:bg-purple-50 transition-colors"
          >
            Find Internships
          </motion.button>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 dark:text-white">Popular Learning Paths</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: "Web Development", progress: 78, color: "from-blue-500 to-blue-600" },
            { title: "Data Science", progress: 65, color: "from-purple-500 to-purple-600" },
            { title: "Digital Marketing", progress: 42, color: "from-green-500 to-green-600" },
            { title: "UX/UI Design", progress: 90, color: "from-orange-500 to-orange-600" }
          ].map((path, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold text-gray-800 dark:text-white">{path.title}</h4>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{path.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                <div 
                  className={`bg-gradient-to-r ${path.color} h-2.5 rounded-full`} 
                  style={{ width: `${path.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Learner