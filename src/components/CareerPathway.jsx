import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { GraduationCap, BookOpen, Briefcase, User, ArrowRight } from 'lucide-react'

const CareerPathway = () => {
  const stages = [
    {
      title: 'Student',
      description: 'Lay the foundation with essential knowledge and skills',
      icon: <GraduationCap className="text-blue-600" size={32} />,
      path: '/student',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Learner',
      description: 'Deepen your expertise through specialized courses',
      icon: <BookOpen className="text-purple-600" size={32} />,
      path: '/learner',
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Intern',
      description: 'Gain practical experience in real-world environments',
      icon: <Briefcase className="text-green-600" size={32} />,
      path: '/intern',
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Employee',
      description: 'Launch your career with professional opportunities',
      icon: <User className="text-orange-600" size={32} />,
      path: '/employee',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800 dark:text-white"
        >
          Your Career Pathway
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-center text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          Follow this guided journey from student to professional, with resources tailored to each stage of your development
        </motion.p>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 via-green-500 to-orange-500 transform -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {stages.map((stage, index) => (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <Link to={stage.path}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group cursor-pointer`}
                  >
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${stage.color} flex items-center justify-center mb-4 mx-auto`}>
                      {stage.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-center mb-2 text-gray-800 dark:text-white">
                      {stage.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-center text-sm mb-4">
                      {stage.description}
                    </p>
                    <div className="flex justify-center">
                      <span className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:underline">
                        Explore
                        <ArrowRight size={16} className="ml-1" />
                      </span>
                    </div>
                  </motion.div>
                </Link>
                
                {index < stages.length - 1 && (
                  <div className="md:hidden my-4 flex justify-center">
                    <ArrowRight size={24} className="text-gray-400 rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CareerPathway