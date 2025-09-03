import { motion } from 'framer-motion'
import ResourceCard from '../components/ResourceCard'
import { employeeResources } from '../data'

const Employee = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 dark:text-white">
          Career Resources
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Advance your career, develop leadership skills, and achieve your professional goals.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {employeeResources.map((resource, index) => (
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
        className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 text-white mb-12"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Congratulations on Your Journey!</h2>
        <p className="text-lg mb-6">You've successfully navigated from student to professional. Continue growing with our advanced career development resources.</p>
        <button className="bg-white text-orange-600 px-6 py-3 rounded-lg font-medium hover:bg-orange-50 transition-colors">
          Explore Advanced Resources
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 dark:text-white">Career Development Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              title: "Salary Negotiation Guide", 
              description: "Learn how to negotiate your compensation package effectively",
              icon: "💰"
            },
            { 
              title: "Leadership Training", 
              description: "Develop skills to advance into management positions",
              icon: "👑"
            },
            { 
              title: "Networking Strategies", 
              description: "Build professional relationships that advance your career",
              icon: "🤝"
            }
          ].map((tool, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
              <div className="text-3xl mb-4">{tool.icon}</div>
              <h4 className="font-semibold text-lg mb-2 text-gray-800 dark:text-white">{tool.title}</h4>
              <p className="text-gray-600 dark:text-gray-300">{tool.description}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Employee