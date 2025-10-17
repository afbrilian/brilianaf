import { motion } from 'framer-motion'
import {
  FaNodeJs,
  FaReact,
  FaJava,
  FaAws,
  FaDocker,
  FaGitAlt,
  FaDatabase,
} from 'react-icons/fa'
import {
  SiTypescript,
  SiMongodb,
  SiRedis,
  SiElasticsearch,
} from 'react-icons/si'

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const techStack = [
    { Icon: FaNodeJs, name: 'Node.js', emoji: '🟢' },
    { Icon: FaReact, name: 'React', emoji: '⚛️' },
    { Icon: SiTypescript, name: 'TypeScript', emoji: '🔷' },
    { Icon: FaJava, name: 'Java', emoji: '☕' },
    { Icon: FaAws, name: 'AWS', emoji: '☁️' },
    { Icon: FaDocker, name: 'Docker', emoji: '🐳' },
    { Icon: SiMongodb, name: 'MongoDB', emoji: '🍃' },
    { Icon: SiRedis, name: 'Redis', emoji: '🔴' },
    { Icon: SiElasticsearch, name: 'Elasticsearch', emoji: '🔍' },
    { Icon: FaGitAlt, name: 'Git', emoji: '📝' },
    { Icon: FaDatabase, name: 'SQL', emoji: '🗄️' },
  ]

  const skillCategories = [
    {
      title: 'Leadership & Product',
      emoji: '👥',
      skills: [
        'Team Leadership',
        'Product Strategy',
        'Agile/Scrum',
        'AI Product Development',
        'Stakeholder Management',
      ],
      description: 'Leading teams and driving product vision',
    },
    {
      title: 'Technical',
      emoji: '💻',
      skills: [
        'Node.js',
        'JavaScript/TypeScript',
        'Java',
        'React',
        'SQL/NoSQL',
        'Elasticsearch',
        'Redux',
        'LangGraph',
      ],
      description: 'Full-stack development expertise',
    },
    {
      title: 'Cloud & DevOps',
      emoji: '☁️',
      skills: [
        'AWS',
        'CI/CD Automation',
        'Docker',
        'Serverless',
        'Infrastructure as Code',
      ],
      description: 'Scalable infrastructure and automation',
    },
    {
      title: 'Soft Skills',
      emoji: '🤝',
      skills: [
        'Cross-cultural Communication',
        'Mentorship',
        'Problem Solving',
        'Rapid Learning',
        'Collaboration',
        'Adaptability',
      ],
      description: 'Essential interpersonal abilities',
    },
  ]

  return (
    <section id="skills" className="section-padding bg-white">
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
              Key Skills
            </h2>
            <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-primary-500 to-primary-600" />
          </motion.div>

          {/* Tech Stack */}
          <motion.div variants={itemVariants} className="mb-20">
            <h3 className="mb-8 text-center text-2xl font-semibold text-gray-800">
              🛠️ Tech Stack
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{
                    scale: 1,
                    opacity: 1,
                    transition: { delay: index * 0.05, duration: 0.4 },
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.1,
                    y: -5,
                    transition: { duration: 0.2 },
                  }}
                  className="group relative"
                >
                  <div className="flex items-center gap-2 rounded-full bg-gray-50 px-4 py-2 shadow-sm transition-all duration-300 hover:bg-gray-100 hover:shadow-md">
                    <span className="text-xl">{tech.emoji}</span>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                      {tech.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skill Categories */}
          <motion.div
            variants={containerVariants}
            className="grid gap-6 md:grid-cols-2"
          >
            {skillCategories.map(category => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.2 },
                }}
                className="group relative rounded-xl bg-gray-50 p-6 transition-all duration-300 hover:bg-white hover:shadow-lg"
              >
                {/* Header */}
                <div className="mb-6 flex items-center">
                  <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl shadow-sm">
                    {category.emoji}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {category.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{
                        opacity: 1,
                        x: 0,
                        transition: {
                          delay: skillIndex * 0.05,
                          duration: 0.3,
                        },
                      }}
                      viewport={{ once: true }}
                      whileHover={{
                        x: 4,
                        transition: { duration: 0.2 },
                      }}
                      className="flex items-center rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-100"
                    >
                      <span className="mr-2 text-xs">•</span>
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
