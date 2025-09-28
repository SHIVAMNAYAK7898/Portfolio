import { motion } from 'framer-motion';
import { Building, Calendar, MapPin, Code, Users, Cog, CheckCircle } from 'lucide-react';

const Experience = () => {
  const experience = {
    company: "Pulse Business Solutions",
    role: "Frontend Developer",
    period: "May 2024 – Present",
    location: "Remote",
    technologies: [
      "React 18", "Redux-Saga", "React Query", "Bootstrap 5",
      "SCSS", "Formik", "AG Grid", "ApexCharts", "GitHub"
    ],
    achievements: [
      {
        icon: Code,
        title: "Enterprise Application Development",
        description: "Worked on an enterprise-grade inspection management system with over 50+ feature modules, using React 18 for the UI, Redux-Saga for side effects, and React Query for efficient server-state management and caching."
      },
      {
        icon: Cog,
        title: "Component Library & UI Development",
        description: "Built responsive, component-based interfaces using Bootstrap 5, Reactstrap, and SCSS, and integrated advanced data visualization with ApexCharts and complex data tables using AG Grid."
      },
      {
        icon: CheckCircle,
        title: "Form Handling & Validation",
        description: "Implemented robust form handling with Formik and Yup validation, and contributed to building a scalable component library with 50+ reusable components."
      },
      {
        icon: Users,
        title: "Authentication & Security",
        description: "Helped integrate role-based authentication and authorization, ensuring secure access control throughout the application."
      },
      {
        icon: Building,
        title: "Collaboration & Development Practices",
        description: "Worked extensively with Git and GitHub for version control — managed feature branches, handled pull requests, code reviews, and collaborated with team members using GitHub Issues and Projects."
      },
      {
        icon: Cog,
        title: "Agile Development",
        description: "Followed agile development practices, regularly attending sprint planning, daily stand-ups, and contributing to CI/CD workflows and code quality standards via ESLint and Prettier."
      }
    ]
  };

  return (
    <section id="experience" className="section-padding bg-white dark:bg-gray-800">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Building enterprise-grade applications with modern React ecosystem and contributing to scalable frontend architectures.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card mb-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {experience.role}
                </h3>
                <p className="text-xl text-primary-600 font-semibold mb-2">
                  {experience.company}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-2" />
                    {experience.period}
                  </div>
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-2" />
                    {experience.location}
                  </div>
                </div>
              </div>
              <div className="mt-4 md:mt-0">
                <div className="bg-primary-100 dark:bg-primary-900/20 p-3 rounded-lg">
                  <Building className="w-8 h-8 text-primary-600" />
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6">
            {experience.achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center">
                      <achievement.icon className="w-6 h-6 text-primary-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {achievement.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {achievement.description}
                    </p>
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
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 px-4 py-2 rounded-full">
              <CheckCircle size={20} className="mr-2" />
              Currently Contributing to Enterprise Solutions
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;