import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ResourceCard from '../components/ResourceCard'
import { internResources } from '../data'

const Intern = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 dark:text-white">
          Internship Resources
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Gain practical experience, build your network, and transition from learning to doing.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {internResources.map((resource, index) => (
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
        className="bg-gradient-to-r from-green-500 to-orange-600 rounded-2xl p-8 text-white mb-12"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Next Step: Launching Your Career</h2>
        <p className="text-lg mb-6">Ready to turn your experience into a full-time career? Explore job opportunities and kickstart your professional journey.</p>
        <Link to="/employee">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-green-600 px-6 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors"
          >
            Find Jobs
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
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 dark:text-white">Top Companies Hiring Interns</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "Google", logo: "G", color: "bg-blue-500" },
            { name: "Microsoft", logo: "M", color: "bg-green-500" },
            { name: "Amazon", logo: "A", color: "bg-yellow-500" },
            { name: "Apple", logo: "A", color: "bg-gray-500" },
            { name: "Facebook", logo: "F", color: "bg-blue-600" },
            { name: "Netflix", logo: "N", color: "bg-red-500" },
            { name: "Twitter", logo: "T", color: "bg-blue-400" },
            { name: "Tesla", logo: "T", color: "bg-red-600" }
          ].map((company, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className={`w-16 h-16 ${company.color} rounded-full flex items-center justify-center text-white font-bold text-xl mb-2`}>
                {company.logo}
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{company.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Intern