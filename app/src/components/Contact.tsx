import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  FaPaperPlane,
  FaCheck,
  FaExclamationTriangle,
} from 'react-icons/fa'

interface FormData {
  name: string
  email: string
  message: string
}

interface FormStatus {
  type: 'success' | 'error' | null
  message: string
}

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState<FormStatus>({
    type: null,
    message: '',
  })

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormStatus({ type: null, message: '' })

    try {
      const serviceId = (import.meta as any).env.VITE_EMAILJS_SERVICE_ID
      const templateId = (import.meta as any).env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = (import.meta as any).env.VITE_EMAILJS_PUBLIC_KEY

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS configuration is missing')
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: 'hello@brilian.af',
        },
        publicKey
      )

      setFormStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      })
      setFormData({ name: '', email: '', message: '' })
    } catch {
      // console.error('EmailJS error:', error)
      setFormStatus({
        type: 'error',
        message:
          'Sorry, there was an error sending your message. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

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

  const contactInfo = [
    {
      emoji: '📧',
      label: 'Email',
      value: 'hello@brilian.af',
      href: 'mailto:hello@brilian.af',
    },
    {
      emoji: '📍',
      label: 'Location',
      value: 'Indonesia',
      href: null,
    },
  ]

  return (
    <section id="contact" className="section-padding bg-white">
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
              💬 Get In Touch
            </h2>
            <div className="mx-auto mb-8 h-1 w-24 rounded-full bg-gradient-to-r from-primary-500 to-primary-600" />
            <p className="mx-auto max-w-2xl text-xl text-gray-600">
              Ready to work together? Let's discuss your next project or
              opportunity.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="mb-6 text-2xl font-bold text-gray-900">
                  Let's Connect
                </h3>
                <p className="mb-8 text-lg leading-relaxed text-gray-600">
                  I'm always interested in new opportunities and exciting
                  projects. Whether you're looking for a senior engineer, team
                  lead, or technical consultant, I'd love to hear from you.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      transition: { delay: index * 0.1, duration: 0.6 },
                    }}
                    viewport={{ once: true }}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center rounded-lg bg-gray-50 p-4 transition-all duration-300 hover:bg-white hover:shadow-sm"
                  >
                    <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl">
                      {info.emoji}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {info.label}
                      </h4>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-gray-600 transition-colors hover:text-primary-600"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-600">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-6 rounded-xl bg-gray-50 p-6"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-primary-500"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-primary-500"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-primary-500"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>

                {/* Status Message */}
                {formStatus.type && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-center rounded-lg p-4 ${
                      formStatus.type === 'success'
                        ? 'border border-green-200 bg-green-50 text-green-800'
                        : 'border border-red-200 bg-red-50 text-red-800'
                    }`}
                  >
                    {formStatus.type === 'success' ? (
                      <FaCheck className="mr-3 text-green-600" />
                    ) : (
                      <FaExclamationTriangle className="mr-3 text-red-600" />
                    )}
                    <span className="font-medium">{formStatus.message}</span>
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`btn-primary flex w-full items-center justify-center ${
                    isSubmitting ? 'cursor-not-allowed opacity-75' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="mr-3 h-5 w-5 rounded-full border-2 border-white border-t-transparent"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="mr-3" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
