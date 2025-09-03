import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import ResourceCard from "../components/ResourceCard"
import { studentResources, successStories } from "../data"

const Student = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 dark:text-white">
          Student Resources
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Essential tools and resources to build a strong foundation for your academic and professional journey.
        </p>
      </motion.div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {studentResources.map((resource, index) => (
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

      {/* Next Step CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white mb-12"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Next Step: Becoming a Learner
        </h2>
        <p className="text-lg mb-6">
          Ready to deepen your knowledge beyond the classroom? Explore specialized learning paths to develop expertise in your field of interest.
        </p>
        <Link to="/learner">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
          >
            Explore Learning Paths
          </motion.button>
        </Link>
      </motion.div>

      {/* Success Stories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 dark:text-white">
          Student Success Stories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {successStories.map((student, index) => (
            <div
              key={student.id}
              className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-800 dark:text-white">
                    {student.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {student.course}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                "{student.story}"
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Student
