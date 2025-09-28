import { motion } from 'framer-motion';
import { Code, Database, Wrench, Palette } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: Code,
      color: "from-blue-500 to-purple-600",
      skills: [
        { name: "JavaScript", level: 90 },
        { name: "Java", level: 85 },
        { name: "HTML/CSS", level: 95 },
        { name: "TypeScript", level: 75 }
      ]
    },
    {
      title: "Frontend Technologies",
      icon: Palette,
      color: "from-purple-500 to-pink-600",
      skills: [
        { name: "React.js", level: 90 },
        { name: "Redux/Redux-Saga", level: 85 },
        { name: "React Query", level: 80 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Bootstrap", level: 85 },
        { name: "SCSS", level: 80 },
        { name: "Formik", level: 85 }
      ]
    },
    {
      title: "Database & Backend",
      icon: Database,
      color: "from-green-500 to-teal-600",
      skills: [
        { name: "SQL", level: 75 },
        { name: "REST APIs", level: 80 },
        { name: "Server State Management", level: 85 }
      ]
    },
    {
      title: "Tools & Others",
      icon: Wrench,
      color: "from-orange-500 to-red-600",
      skills: [
        { name: "Git/GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "Figma", level: 80 },
        { name: "Jira", level: 75 },
        { name: "Canva", level: 70 },
        { name: "Vercel", level: 85 },
        { name: "ESLint/Prettier", level: 80 },
        { name: "CI/CD", level: 70 }
      ]
    }
  ];

  const additionalSkills = [
    "Agile Development",
    "Code Reviews",
    "Component Libraries",
    "Role-based Authentication",
    "Data Visualization (ApexCharts)",
    "Complex Data Tables (AG Grid)",
    "Form Validation (Yup)",
    "Responsive Design",
    "Cross-browser Compatibility",
    "Performance Optimization"
  ];

  return (
    <section id="skills" className="section-padding bg-white dark:bg-gray-800">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and the tools I use to build modern web applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="card hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center mr-4`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        viewport={{ once: true }}
                        className={`h-2 bg-gradient-to-r ${category.color} rounded-full`}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="card"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Additional Expertise
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {additionalSkills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg p-3 text-center hover:scale-105 transition-transform duration-200"
              >
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  {skill}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Always learning and adapting to new technologies in the ever-evolving world of web development.
          </p>
          <div className="inline-flex items-center bg-primary-100 dark:bg-primary-900/20 text-primary-800 dark:text-primary-400 px-4 py-2 rounded-full">
            <Code size={20} className="mr-2" />
            1+ Years of Professional Experience
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;