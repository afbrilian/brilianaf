import { motion } from 'framer-motion'

const Education = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  }

  return (
    <section id="education" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">
              Education & Languages
            </h2>
            <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-primary-500 to-primary-600" />
          </motion.div>

          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            {/* Education */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl bg-gray-50 p-6 transition-all duration-300 hover:bg-white hover:shadow-lg"
            >
              <div className="mb-6 flex items-center">
                <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-2xl">
                  🎓
                </div>
                <h3 className="text-xl font-bold text-gray-900">Education</h3>
              </div>

              <div className="space-y-4">
                <div className="rounded-lg bg-white p-4">
                  <h4 className="mb-2 text-lg font-semibold text-gray-800">
                    Brawijaya University
                  </h4>
                  <p className="mb-1 text-gray-600">
                    Bachelor's Degree in Computer Science
                  </p>
                  <p className="text-sm text-gray-500">📍 Indonesia</p>
                </div>
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl bg-gray-50 p-6 transition-all duration-300 hover:bg-white hover:shadow-lg"
            >
              <div className="mb-6 flex items-center">
                <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-2xl">
                  🌐
                </div>
                <h3 className="text-xl font-bold text-gray-900">Languages</h3>
              </div>

              <div className="space-y-4">
                {/* Indonesian */}
                <div className="rounded-lg bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🇮🇩</span>
                      <h4 className="text-lg font-semibold text-gray-800">
                        Indonesian
                      </h4>
                    </div>
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                      Native
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-2 rounded-full bg-gradient-to-r from-green-400 to-green-500"
                    />
                  </div>
                </div>

                {/* English */}
                <div className="rounded-lg bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🇺🇸</span>
                      <h4 className="text-lg font-semibold text-gray-800">
                        English
                      </h4>
                    </div>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                      Professional
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '85%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.7 }}
                      className="h-2 rounded-full bg-gradient-to-r from-blue-400 to-blue-500"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
