import { motion } from 'framer-motion';
import { ExternalLink, Github, Calendar, Code, Sparkles, BarChart3 } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Brainwave - Modern UI/UX Website",
      description: "A sleek and modern UI/UX website built with React.js and Tailwind CSS, incorporating seamless animations and intuitive user interactions to enhance overall user experience.",
      longDescription: "Designed and developed a contemporary website that serves as a reference for modern applications. Features responsive design, smooth animations, and follows the latest UI/UX principles.",
      period: "Oct 2024 - Dec 2024",
      technologies: ["React.js", "Tailwind CSS", "Vercel"],
      features: [
        "Modern UI/UX design principles",
        "Seamless animations and transitions",
        "Intuitive user interactions",
        "Responsive design for all devices",
        "Contemporary design patterns"
      ],
      icon: Sparkles,
      color: "from-purple-500 to-pink-500",
      liveUrl: "#",
      githubUrl: "https://github.com/SHIVAMNAYAK7898/",
      image: "/api/placeholder/600/400"
    },
    {
      id: 2,
      title: "React Admin Dashboard",
      description: "A comprehensive admin dashboard application featuring dynamic theming, interactive tables, charts, calendar integration, and a Kanban board for efficient task management.",
      longDescription: "Built using React.js, Context API, and Tailwind CSS with focus on scalability and user experience. Deployed on Vercel with continuous deployment practices.",
      period: "Jan 2025 - March 2025",
      technologies: ["React.js", "Context API", "Tailwind CSS", "Vercel"],
      features: [
        "Dynamic light/dark theming",
        "Interactive data tables and charts",
        "Calendar integration",
        "Kanban board for task management",
        "Responsive dashboard layout",
        "Real-time data updates"
      ],
      icon: BarChart3,
      color: "from-blue-500 to-cyan-500",
      liveUrl: "#",
      githubUrl: "https://github.com/SHIVAMNAYAK7898/",
      image: "/api/placeholder/600/400"
    }
  ];

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Showcasing my latest work in modern web development, featuring responsive designs and cutting-edge technologies.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`card hover:shadow-2xl transition-all duration-300 ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } flex flex-col lg:flex`}
            >
              <div className="lg:w-1/2 mb-6 lg:mb-0">
                <div className="relative group overflow-hidden rounded-lg">
                  <div className={`w-full h-64 lg:h-80 bg-gradient-to-br ${project.color} rounded-lg flex items-center justify-center`}>
                    <project.icon className="w-20 h-20 text-white/80" />
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <a
                      href={project.liveUrl}
                      className="bg-white text-gray-900 p-3 rounded-full hover:scale-110 transition-transform duration-200"
                      aria-label="View live project"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      className="bg-white text-gray-900 p-3 rounded-full hover:scale-110 transition-transform duration-200"
                      aria-label="View source code"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>

              <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pl-8' : 'lg:pr-8'}`}>
                <div className="flex items-center mb-4">
                  <div className={`w-10 h-10 bg-gradient-to-br ${project.color} rounded-lg flex items-center justify-center mr-3`}>
                    <project.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {project.title}
                    </h3>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <Calendar size={14} className="mr-1" />
                      {project.period}
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {project.longDescription}
                </p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <Code size={18} className="mr-2" />
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-600 dark:text-gray-300">
                        <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4">
                  <a
                    href={project.liveUrl}
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    <Github size={16} />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Want to see more of my work?
          </p>
          <a
            href="https://github.com/SHIVAMNAYAK7898/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;