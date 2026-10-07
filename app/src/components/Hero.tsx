import { motion } from 'framer-motion'
import { FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  }

  const profileVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut' as const,
      },
    },
  }

  return (
    <section id="home" className="flex min-h-screen items-center bg-white">
      <div className="container-max section-padding">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-12 lg:grid-cols-2"
        >
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.h1
                variants={itemVariants}
                className="text-5xl font-bold leading-tight text-gray-900 md:text-7xl"
              >
                AFIF FAHMI
                <br />
                <span className="text-orange-500">BRILIAN</span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="text-2xl font-semibold leading-tight text-orange-600 md:text-3xl"
              >
                <span className="block">Fully Product. Fully Engineer.</span>
                Leading{' '}
                <span className="relative">
                  Both
                  <motion.span
                    className="absolute -bottom-1.5 left-0 h-1 rounded-full bg-gradient-to-r from-orange-500 to-orange-600"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 1, duration: 0.8 }}
                  />
                </span>
                .
              </motion.p>
            </motion.div>

            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-600">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="text-orange-500"
                >
                  <FaEnvelope size={20} />
                </motion.div>
                <a
                  href="mailto:hello@brilian.af"
                  className="text-lg transition-colors hover:text-orange-600"
                >
                  hello@brilian.af
                </a>
              </div>

              <div className="flex items-center space-x-3 text-gray-600">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="text-orange-500"
                >
                  <FaMapMarkerAlt size={20} />
                </motion.div>
                <span className="text-lg">Indonesia</span>
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div variants={itemVariants} className="pt-4">
              <motion.a
                href="mailto:hello@brilian.af"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary inline-block px-8 py-4 text-center text-lg"
              >
                Get In Touch
              </motion.a>
            </motion.div>
          </div>

          {/* Right Content - Decorative Elements */}
          <motion.div
            variants={profileVariants}
            className="flex justify-center lg:justify-end"
          >
            <motion.div
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                rotateX: 5,
              }}
              className="relative"
            >
              <div className="flex h-80 w-80 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-orange-100 to-orange-200 shadow-airbnb-lg lg:h-96 lg:w-96">
                <div className="text-6xl lg:text-8xl">🚀</div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -right-4 -top-4 h-8 w-8 rounded-full bg-orange-500"
              />
              <motion.div
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1.5,
                }}
                className="absolute -bottom-4 -left-4 h-6 w-6 rounded-full bg-orange-400"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 transform"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex h-10 w-6 justify-center rounded-full border-2 border-orange-500"
          >
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-2 h-3 w-1 rounded-full bg-orange-500"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
