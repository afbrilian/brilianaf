import { motion } from 'framer-motion'

const About = () => {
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
    <section id="about" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-4xl"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16 text-center">
            <div className="mb-6 flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="mr-4 flex h-40 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-gray-200 bg-white shadow-lg transition-all duration-300 hover:border-primary-300 hover:shadow-xl"
              >
                <img
                  src="/logo.svg"
                  alt="Afif Fahmi Brilian Logo"
                  className="h-full w-full rounded-full object-cover"
                />
              </motion.div>
              <h2 className="text-4xl font-bold text-gray-900 md:text-5xl">
                About
              </h2>
            </div>
            <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-primary-500 to-primary-600" />
          </motion.div>

          {/* Content */}
          <motion.div
            variants={itemVariants}
            className="space-y-8 text-lg leading-relaxed text-gray-700"
          >
            <motion.p
              variants={itemVariants}
              className="text-xl leading-relaxed"
            >
              Hello! With{' '}
              <span className="font-semibold text-primary-600">
                a couple years of experience
              </span>{' '}
              under my belt, I've practically grown up in the world of work.
              I've had the pleasure of navigating the{' '}
              <span className="font-semibold text-primary-600">
                corporate jungles of Indonesia, Japan, Singapore, and Canada
              </span>
              , and I can confidently say I've survived and thrived in them all.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-xl leading-relaxed"
            >
              Once upon a time, I decided to jump into the deep end and{' '}
              <span className="font-semibold text-primary-600">
                started my own venture
              </span>
              , where I wore many hats but primarily focused on product and
              development. This experience was a wild ride that honed my skills
              in juggling everything from{' '}
              <span className="font-semibold text-primary-600">
                front-end and mobile development to back-end systems and cloud
                infrastructure
              </span>
              .
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-xl leading-relaxed"
            >
              I'm always on the hunt for new things to learn and challenges to
              conquer. When I'm not busy being a workaholic, you'll find me
              nerding out over{' '}
              <span className="font-semibold text-primary-600">
                coffee, my other great passion
              </span>
              . There's nothing quite like the perfect brew to fuel innovation{' '}
              <span className="text-primary-500">;)</span>
            </motion.p>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid gap-8 md:grid-cols-3"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="group text-center"
            >
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-2xl font-bold text-gray-600 transition-colors group-hover:bg-gray-100">
                10+
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Years Experience
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Professional software engineering and team leadership
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="group text-center"
            >
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-2xl font-bold text-gray-600 transition-colors group-hover:bg-gray-100">
                4
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Countries
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Global experience delivering scalable solutions
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="group text-center"
            >
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-2xl font-bold text-gray-600 transition-colors group-hover:bg-gray-100">
                ∞
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Full-Stack
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                End-to-end development from frontend to cloud
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
