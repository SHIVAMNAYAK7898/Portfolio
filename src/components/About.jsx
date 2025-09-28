import { motion } from 'framer-motion';
import { BookOpen, Calendar, MapPin, Award } from 'lucide-react';

const About = () => {
  const education = [
    {
      degree: "Bachelor of Technology in Information Technology",
      institution: "Lakshmi Narain College of Technology, Bhopal",
      period: "Oct 2022 - May 2025",
      cgpa: "6.66",
      location: "Madhya Pradesh, India",
      icon: BookOpen
    },
    {
      degree: "Diploma in Civil Engineering",
      institution: "Govt Polytechnic College, Nowgong",
      period: "Aug 2019 - Jul 2022",
      cgpa: "7.46",
      location: "Madhya Pradesh, India",
      icon: Award
    }
  ];

  const highlights = [
    "50+ Enterprise Components Built",
    "React 18 & Modern Frameworks",
    "Redux-Saga State Management",
    "Agile Development Practices"
  ];

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Frontend Developer & Technology Enthusiast
            </h3>

            <div className="prose prose-lg text-gray-600 dark:text-gray-300 mb-8">
              <p className="mb-4">
                I'm a passionate Frontend Developer currently pursuing my Bachelor's in Information Technology
                with hands-on experience in building enterprise-grade applications. My journey began with a
                foundation in Civil Engineering, which taught me systematic problem-solving and attention to detail.
              </p>

              <p className="mb-4">
                At Pulse Business Solutions, I work with cutting-edge technologies like React 18, Redux-Saga,
                and React Query to build scalable inspection management systems. I've contributed to building
                a component library with 50+ reusable components and implemented robust authentication systems.
              </p>

              <p>
                I'm passionate about creating user-friendly interfaces, writing clean code, and staying
                updated with the latest frontend development trends. My goal is to build applications
                that not only function perfectly but also provide exceptional user experiences.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center text-sm text-gray-600 dark:text-gray-300"
                >
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                  {highlight}
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
                <span className="text-sm text-gray-500 dark:text-gray-400">Location</span>
                <div className="flex items-center text-gray-900 dark:text-white font-medium">
                  <MapPin size={16} className="mr-1" />
                  Nowgong, MP
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
                <span className="text-sm text-gray-500 dark:text-gray-400">Experience</span>
                <div className="text-gray-900 dark:text-white font-medium">
                  1+ Years
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Education
            </h3>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="card hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center">
                        <edu.icon className="w-6 h-6 text-primary-600" />
                      </div>
                    </div>

                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {edu.degree}
                      </h4>
                      <p className="text-primary-600 font-medium mb-2">
                        {edu.institution}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
                        <div className="flex items-center">
                          <Calendar size={14} className="mr-1" />
                          {edu.period}
                        </div>
                        <div className="flex items-center">
                          <MapPin size={14} className="mr-1" />
                          {edu.location}
                        </div>
                        <div className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 px-2 py-1 rounded">
                          CGPA: {edu.cgpa}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;