import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Coffee, Shield, Cpu, Cloud, Briefcase, Brain } from 'lucide-react';

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      title: "Programming in JAVA",
      issuer: "Sheryians Coding School",
      period: "Mar 2023 - July 2023",
      icon: Coffee,
      color: "from-orange-500 to-red-600",
      skills: ["Java Programming", "Object-Oriented Programming", "Data Structures"],
      certificateUrl: "https://drive.google.com/file/d/1W-Z-hZlmU01nByeK9I4nbZXljEnHrl-z/view?usp=drivesdk"
    },
    {
      id: 2,
      title: "AI-ML Virtual Internship",
      issuer: "AWS Supported Program",
      period: "May 2023 - July 2023",
      icon: Brain,
      color: "from-purple-500 to-indigo-600",
      skills: ["Machine Learning", "Artificial Intelligence", "AWS"],
      certificateUrl: "https://drive.google.com/file/d/1VriC-Dac5ZeGWWSoP_HGmgIyhJTc-F_E/view?usp=drivesdk"
    },
    {
      id: 3,
      title: "CyberSecurity Virtual Internship",
      issuer: "Palo Alto Networks",
      period: "Sep 2023 - Nov 2023",
      icon: Shield,
      color: "from-green-500 to-teal-600",
      skills: ["Cybersecurity", "Network Security", "Palo Alto"],
      certificateUrl: "https://drive.google.com/file/d/1V8kTrwvX3wJ-0EOsewxloMFTA9L8-isA/view?usp=drivesdk"
    },
    {
      id: 4,
      title: "CyberSecurity by Cisco",
      issuer: "Cisco Systems",
      period: "Dec 2023 - Feb 2024",
      icon: Shield,
      color: "from-blue-500 to-cyan-600",
      skills: ["Network Security", "Cisco Security", "Threat Detection"],
      certificateUrl: "https://drive.google.com/file/d/1VjY1ZJzgf1n779vBjMimUjfcHS3zzToM/view?usp=drivesdk"
    },
    {
      id: 5,
      title: "AI-ML Virtual Internship",
      issuer: "Google Supported Program",
      period: "Jan 2024 - Mar 2024",
      icon: Brain,
      color: "from-yellow-500 to-orange-600",
      skills: ["TensorFlow", "Machine Learning", "Google AI Tools"],
      certificateUrl: "https://drive.google.com/file/d/1VTfYS6AtLX18LzqV_z_ryPJucsrWIwMT/view?usp=drivesdk"
    },
    {
      id: 6,
      title: "Salesforce Developer Virtual Internship",
      issuer: "Salesforce",
      period: "Jul 2024 - Aug 2024",
      icon: Cloud,
      color: "from-indigo-500 to-purple-600",
      skills: ["Salesforce Development", "Apex", "Lightning Platform"],
      certificateUrl: "https://drive.google.com/file/d/18p7kCZT_tVoAp-YmmiyMoOvNbxRRJQxM/view?usp=drivesdk"
    }
  ];

  const stats = [
    { number: "6+", label: "Certificates Earned" },
    { number: "18+", label: "Months of Learning" },
    { number: "5+", label: "Technology Domains" },
    { number: "100%", label: "Completion Rate" }
  ];

  return (
    <section id="certificates" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Certificates & Achievements
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Continuous learning through industry-recognized certifications and virtual internships from leading technology companies.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-300 text-sm">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${cert.color} rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200`}>
                  <cert.icon className="w-6 h-6 text-white" />
                </div>
                <Award className="w-6 h-6 text-primary-600" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {cert.title}
              </h3>

              <p className="text-primary-600 font-semibold mb-2">
                {cert.issuer}
              </p>

              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                <Calendar size={14} className="mr-2" />
                {cert.period}
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  Key Skills Learned:
                </h4>
                <div className="flex flex-wrap gap-1">
                  {cert.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-800 dark:text-gray-200 py-2 px-4 rounded-lg hover:shadow-md transition-shadow duration-200 flex items-center justify-center cursor-pointer"
              >
                <ExternalLink size={16} className="mr-2" />
                View Certificate
              </a>
            </motion.div>
          ))}
        </div>

        {/* Learning Journey */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="card max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Continuous Learning Journey
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              My commitment to continuous learning has led me through diverse technology domains including
              Java programming, AI/ML, cybersecurity, networking, and cloud platforms. Each certification
              represents not just knowledge gained, but practical skills that I apply in my development work.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-primary-100 dark:bg-primary-900/20 text-primary-800 dark:text-primary-400 px-4 py-2 rounded-full text-sm font-medium">
                🎯 Goal-Oriented Learning
              </div>
              <div className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 px-4 py-2 rounded-full text-sm font-medium">
                💡 Practical Application
              </div>
              <div className="bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-400 px-4 py-2 rounded-full text-sm font-medium">
                🚀 Industry Standards
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;