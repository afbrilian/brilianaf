import { motion } from 'framer-motion'

interface ExperienceItem {
  id: string
  title: string
  company: string
  type?: 'Freelance'
  period: string
  description: string
  achievements: string[]
  icon?: string
  location?: string
  companyIcon: string
}

const Experience = () => {
  const currentExperiences: ExperienceItem[] = [
    {
      id: 'exp-1',
      title: 'DEV LEAD',
      company: 'Get Aboard',
      period: 'May 2021 – Present',
      location: 'Canada (Remote)',
      description: 'Workflow automation platform for healthcare HR operations.',
      companyIcon: '/assets/aboard.jpg',
      achievements: [
        'Delivered 100% uptime by planning and executing a production-grade migration across applications and databases.',
        'Cut deployment time by 90% via CI/CD pipeline optimization, automated quality gates, and repeatable release workflows.',
        'Led cross-functional initiatives to integrate AI features into onboarding workflows, enhancing efficiency and engagement.',
        'Aligned engineering roadmaps with product strategy, ensuring scalable, reliable, cloud-ready releases.',
      ],
    },
    {
      id: 'exp-8',
      title: 'FRACTIONAL ENGINEERING LEAD',
      company: 'FansFirst Tickets Inc.',
      type: 'Freelance',
      period: 'Feb 2026 – Present',
      location: 'Canada (Remote)',
      description: 'Canadian ticketing marketplace.',
      companyIcon: '/assets/fansfirst.png',
      achievements: [
        'Lead technical strategy, architecture, and engineering execution for the platform.',
        'Improve engineering workflows, ownership, QA, and release processes.',
        'Lead anonymous ticket transfer, inventory centralization, third-party integrations, platform security, AWS infrastructure, and incident response.',
        'Partner with founders on product decisions, technical tradeoffs, and engineering priorities.',
      ],
    },
  ]

  const pastExperiences: ExperienceItem[] = [
    {
      id: 'exp-2',
      title: 'DEV LEAD',
      company: 'AdaKerja',
      period: 'Sep 2019 – April 2021',
      location: 'Indonesia (Remote)',
      description:
        'Employment platform connecting blue-collar workers to local opportunities.',
      companyIcon: '/assets/asksteve.png',
      achievements: [
        'Led engineering for a digital job-matching platform connecting blue-collar workers to relevant local jobs through Messenger and WhatsApp chatbots.',
        'Directed a team at the top of the business funnel, leveraging conversational bots to acquire job seekers.',
        'Built and scaled applications using Node.js, React, AWS serverless, and contributed to React Native across companion products.',
        'Designed and led the development of a job-matching engine leveraging Elasticsearch and advanced MongoDB indexing, improving onboarding speed by 70% and enabling faster, more accurate matches.',
        'Scaled 90% of applications to ensure speed, robustness, and maintainability.',
        'Reduced engineering time by 50% by creating internal developer tools that streamlined local environments.',
      ],
    },
    {
      id: 'exp-3',
      title: 'FULL STACK SOFTWARE ENGINEER',
      company: 'HUUBAP PTE. LTD',
      period: 'Feb 2018 – Sep 2019',
      location: 'Singapore (Remote)',
      description: 'Japanese HRIS software as a service provider.',
      companyIcon: '/assets/huubap.png',
      achievements: [
        'Built features in the Japan localization team using Grails, enabling country-specific HR workflows for enterprise clients.',
        'Developed and enhanced Angular + Redux front-end apps to improve usability and performance for HRIS modules.',
        'Partnered with distributed teams (Singapore/Japan) to deliver localization-compliant features and quality releases.',
      ],
    },
    {
      id: 'exp-4',
      title: 'SOFTWARE ENGINEER',
      company: 'Freelance & Startup Project',
      period: 'Jun 2016 – Jan 2018',
      location: 'Indonesia',
      description: 'Freelance & Startup Project.',
      companyIcon: '/assets/freelance.png',
      achievements: [
        'Developed custom web applications for freelance clients using Laravel and MySQL.',
        'Founded and built a startup application with Java (Spring Boot) and a microservices architecture, gaining hands-on experience in system scalability and product development.',
        'Strengthened adaptability, product-driven engineering, and problem-solving through entrepreneurial experience.',
      ],
    },
    {
      id: 'exp-5',
      title: 'SOFTWARE ENGINEER',
      company: 'Blibli.com',
      period: 'Jul 2015 – Jul 2016',
      location: 'Indonesia',
      description:
        'Major Indonesian e-commerce platform, building and scaling the merchant web application.',
      companyIcon: '/assets/blibli.jpg',
      achievements: [
        'Streamlined merchant workflows by building features for product sync, stock management, and order tracking.',
        'Developed backend services with Java microservices and front-end components with Angular.',
        "Contributed to the initial design of Blibli's Open API, enabling customers to integrate their own systems with the platform.",
      ],
    },
    {
      id: 'exp-6',
      title: 'SOFTWARE ENGINEER',
      company: 'Bukalapak',
      period: 'March 2015 – Jun 2015',
      location: 'Indonesia',
      description: "One of Indonesia's largest e-commerce platforms.",
      companyIcon: '/assets/bukalapak.png',
      achievements: [
        'Completed internal service using Ruby on Rails for the Policy team to facilitate search and action on content that does not comply with the rules and agreement.',
      ],
    },
    {
      id: 'exp-7',
      title: 'SOFTWARE ENGINEER',
      company: 'Brawijaya University',
      period: 'Oct 2013 – Dec 2014',
      location: 'Indonesia',
      description:
        "Interned at the faculty, developing software systems to digitize campus activities and drive the university's paperless initiative.",
      companyIcon: '/assets/ub.png',
      achievements: [
        "Designed and implemented modules using PHP to digitize administrative processes, reducing paperwork by 60% and aligning with the institution's digital transformation goals.",
        'Built features that streamlined campus operations and accelerated management workflows by 90%, enabling faster decision-making and improved efficiency across departments.',
      ],
    },
  ]

  const renderCard = (exp: ExperienceItem, delay: number) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-lg transition-all duration-300 hover:border-primary-200 hover:shadow-xl md:p-6"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md">
            <img
              src={exp.companyIcon}
              alt={`${exp.company} logo`}
              className="h-full w-full object-contain p-1"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-bold text-gray-900 sm:text-lg">
              {exp.title}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-semibold text-primary-600 sm:text-base">
                {exp.company}
              </h4>
              {exp.type && (
                <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-700">
                  {exp.type}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-3 flex flex-col gap-2 text-sm text-gray-500 sm:flex-row sm:items-center sm:gap-4">
        <span className="flex items-center gap-1">📅 {exp.period}</span>
        {exp.location && (
          <span className="flex items-center gap-1">📍 {exp.location}</span>
        )}
      </div>

      <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
        {exp.description}
      </p>

      {exp.achievements.length > 0 && (
        <div className="mt-4 border-t border-gray-100 pt-4">
          <p className="mb-2 text-xs font-medium text-gray-800 sm:text-sm">
            Key Achievements:
          </p>
          <ul className="space-y-2">
            {exp.achievements.map(achievement => (
              <li
                key={achievement}
                className="flex items-start text-xs text-gray-600 sm:text-sm"
              >
                <span className="mr-2 mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-500" />
                <span className="leading-relaxed">{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  )

  return (
    <section id="experience" className="section-padding bg-white">
      <div className="container-max">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="mb-6 flex items-center justify-center">
            <h2 className="text-4xl font-bold text-gray-900 md:text-5xl">
              Experience
            </h2>
          </div>
          <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-primary-500 to-primary-600" />
        </div>

        {/* Timeline Content */}
        <div className="relative mx-auto max-w-6xl">
          <div className="space-y-8">
            <div className="relative flex items-start">
              <motion.div
                initial={{ scaleY: 0.8 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                className="absolute left-4 top-9 h-[calc(100%+2rem)] w-1 origin-top rounded-full bg-gradient-to-b from-primary-500 to-primary-600 md:left-1/2 md:-translate-x-1/2"
              />

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="timeline-dot absolute z-20 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-white bg-gradient-to-r from-primary-500 to-primary-600 shadow-xl"
                style={{ top: '36px' }}
              />

              <div className="flex w-full flex-col gap-8 pl-16 md:flex-row md:justify-between md:pl-0">
                {currentExperiences.map((exp, index) => (
                  <div
                    key={exp.id}
                    className={`w-full md:w-5/12 ${
                      index === 0 ? 'md:pr-8' : 'md:pl-8'
                    }`}
                  >
                    {renderCard(exp, 0)}
                  </div>
                ))}
              </div>
            </div>

            {pastExperiences.map((exp, index) => (
              <div
                key={exp.id}
                className="relative flex items-start md:items-center md:justify-center"
              >
                {index < pastExperiences.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0.8 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    className="absolute left-4 top-9 h-[calc(100%+2rem)] w-1 origin-top rounded-full bg-gradient-to-b from-primary-500 to-primary-600 md:left-1/2 md:-translate-x-1/2"
                  />
                )}

                {/* Timeline Dot - Positioned on the timeline line */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (index + 1) * 0.1 + 0.3 }}
                  className="timeline-dot absolute z-20 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-white bg-gradient-to-r from-primary-500 to-primary-600 shadow-xl"
                  style={{
                    top: '36px',
                  }}
                />

                {/* Content Card */}
                <div
                  className={`w-full pl-16 md:w-5/12 md:pl-0 ${
                    index % 2 === 0
                      ? 'md:ml-auto md:pl-8'
                      : 'md:mr-auto md:pr-8'
                  }`}
                >
                  {renderCard(exp, (index + 1) * 0.1)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fun Stats */}
        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 md:mt-20 md:grid-cols-4">
          {[
            {
              number: '8',
              label: 'Companies',
              icon: '🏢',
              color: 'bg-blue-50 hover:bg-blue-100',
            },
            {
              number: '10+',
              label: 'Years',
              icon: '📅',
              color: 'bg-green-50 hover:bg-green-100',
            },
            {
              number: '4',
              label: 'Countries',
              icon: '🌍',
              color: 'bg-orange-50 hover:bg-orange-100',
            },
            {
              number: '10+',
              label: 'Languages',
              icon: '💻',
              color: 'bg-purple-50 hover:bg-purple-100',
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                y: -4,
                transition: { duration: 0.2 },
              }}
              className={`group relative rounded-xl ${stat.color} p-3 text-center transition-all duration-300 sm:p-4`}
            >
              <div className="mb-1 text-xl sm:mb-2 sm:text-2xl">
                {stat.icon}
              </div>
              <div className="mb-1 text-lg font-bold text-gray-900 sm:text-xl">
                {stat.number}
              </div>
              <p className="text-xs font-medium text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
