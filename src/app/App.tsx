import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
  Code2,
  Database,
  Palette,
  Users,
  Moon,
  Sun,
  Calendar,
  Award,
  GraduationCap,
  Briefcase,
  Send,
  MapPin,
  Phone
} from 'lucide-react';
import * as Progress from '@radix-ui/react-progress';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const skills = {
    frontend: [
      { name: 'HTML5', level: 95, color: '#E34F26' },
      { name: 'CSS3', level: 90, color: '#1572B6' },
      { name: 'JavaScript', level: 85, color: '#F7DF1E' },
      { name: 'React.js', level: 80, color: '#61DAFB' },
      { name: 'Bootstrap', level: 85, color: '#7952B3' },
    ],
    programming: [
      { name: 'Python', level: 85, color: '#3776AB' },
      { name: 'SQL', level: 80, color: '#4479A1' },
      { name: 'GitHub', level: 90, color: '#181717' },
      { name: 'APIs', level: 75, color: '#FF6C37' },
      { name: 'Excel', level: 80, color: '#217346' },
    ],
    design: [
      { name: 'UI/UX Design', level: 85, color: '#FF61F6' },
      { name: 'Figma', level: 90, color: '#F24E1E' },
      { name: 'Canva', level: 88, color: '#00C4CC' },
      { name: 'Responsive Design', level: 92, color: '#8B5CF6' },
    ],
    soft: [
      { name: 'Communication', level: 90, color: '#10B981' },
      { name: 'Problem Solving', level: 88, color: '#3B82F6' },
      { name: 'Team Collaboration', level: 92, color: '#F59E0B' },
      { name: 'Adaptability', level: 87, color: '#EF4444' },
    ],
  };

  const projects = [
    {
      title: 'Responsive Music Application',
      description: 'A modern music streaming application with responsive design, featuring playlist management and audio controls.',
      tech: ['React', 'CSS3', 'JavaScript', 'API'],
    },
    {
      title: 'NexQR – Smart QR Code Management System',
      description: 'Advanced QR code generation and management platform with analytics and tracking capabilities.',
      tech: ['React', 'Node.js', 'MongoDB', 'QR API'],
      demo: 'http://localhost:5173/',
    },
    {
      title: 'UI/UX Responsive Webpages',
      description: 'Collection of modern, responsive web pages with focus on user experience and accessibility.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Figma'],
    },
    {
      title: 'Loan Approval Prediction System',
      description: 'Machine learning model to predict loan approval status based on applicant data.',
      tech: ['Python', 'ML', 'Pandas', 'Scikit-learn'],
    },
    {
      title: 'Android Application Features',
      description: 'Native Android app with modern UI components and real-time data synchronization.',
      tech: ['Java', 'Android SDK', 'Firebase', 'XML'],
    },
  ];

  const internships = [
    {
      title: 'Front-End Developer Intern',
      company: 'QSpiders',
      description: 'Developed responsive web interfaces using React and modern CSS frameworks.',
      icon: Code2,
    },
    {
      title: 'UI/UX Intern',
      company: 'InternPe',
      description: 'Designed user-centric interfaces and conducted usability testing.',
      icon: Palette,
    },
    {
      title: 'Android Developer Intern',
      company: 'Cognifyz',
      description: 'Built native Android applications with modern architecture patterns.',
      icon: Code2,
    },
    {
      title: 'Machine Learning Intern',
      company: 'VirtualTech',
      description: 'Implemented ML models for data analysis and prediction tasks.',
      icon: Database,
    },
    {
      title: 'Graphic Foundation Intern',
      company: 'InAmigos',
      description: 'Created visual designs and brand materials for digital platforms.',
      icon: Palette,
    },
  ];

  const certifications = [
    'Data Science Bootcamp – NASSCOM',
    'Cyber Security – NASSCOM',
    'Data Science Foundation Course – NASSCOM',
    'Programming in Java – NPTEL',
    'Database Management System – NPTEL',
    'Data Science Course – Udemy',
    'Arduino 101 Crash Course',
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-bold text-xl text-blue-600 dark:text-blue-400"
              >
                ANISHA J
              </motion.div>

              <div className="hidden md:flex space-x-8">
                {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`capitalize hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
                      activeSection === item ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
                  ANISHA J
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                  Pre-Final Year Computer Science and Business Systems Engineering Student
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                  Passionate about creating beautiful, responsive web applications that deliver
                  exceptional user experiences. Specializing in front-end development with a keen
                  eye for modern design principles and user-centric solutions.
                </p>

                <div className="flex flex-wrap gap-4 mb-8">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-blue-600 text-white rounded-full flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg"
                  >
                    <Download className="w-5 h-5" />
                    Download Resume
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollToSection('contact')}
                    className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full border-2 border-gray-300 dark:border-gray-600 hover:border-blue-600 dark:hover:border-blue-400 transition-colors shadow-lg"
                  >
                    Contact Me
                  </motion.button>
                </div>

                <div className="flex gap-4">
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href="#"
                    className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-shadow"
                  >
                    <Linkedin className="w-6 h-6 text-blue-600" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href="#"
                    className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-shadow"
                  >
                    <Github className="w-6 h-6 text-gray-900 dark:text-white" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href="#"
                    className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-shadow"
                  >
                    <Mail className="w-6 h-6 text-red-500" />
                  </motion.a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="relative w-full max-w-md mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-3xl opacity-30"></div>
                  <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-full aspect-square flex items-center justify-center shadow-2xl">
                    <div className="w-64 h-64 bg-gradient-to-br from-blue-300 to-purple-300 dark:from-blue-500 dark:to-purple-500 rounded-full flex items-center justify-center text-white text-6xl font-bold">
                      AJ
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                About Me
              </h2>
              <div className="max-w-4xl mx-auto">
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 md:p-12">
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    I'm a passionate pre-final year student specializing in Computer Science and Business Systems,
                    with a strong focus on <span className="text-blue-600 dark:text-blue-400 font-semibold">front-end development</span> and
                    {' '}<span className="text-purple-600 dark:text-purple-400 font-semibold">UI/UX design</span>.
                    I love creating responsive, user-friendly applications that solve real-world problems.
                  </p>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    As a <span className="font-semibold">quick learner</span> and <span className="font-semibold">problem solver</span>,
                    I thrive in collaborative environments where I can contribute creative solutions and learn from others.
                    My goal is to build digital experiences that are not only functional but also delightful to use.
                  </p>
                  <div className="grid md:grid-cols-3 gap-6 mt-8">
                    <div className="text-center p-6 bg-blue-50 dark:bg-gray-700 rounded-2xl">
                      <Code2 className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
                      <h3 className="font-bold text-gray-900 dark:text-white mb-2">Clean Code</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Writing maintainable and efficient code</p>
                    </div>
                    <div className="text-center p-6 bg-purple-50 dark:bg-gray-700 rounded-2xl">
                      <Users className="w-12 h-12 mx-auto mb-4 text-purple-600 dark:text-purple-400" />
                      <h3 className="font-bold text-gray-900 dark:text-white mb-2">Team Player</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Collaborative and communicative</p>
                    </div>
                    <div className="text-center p-6 bg-pink-50 dark:bg-gray-700 rounded-2xl">
                      <Palette className="w-12 h-12 mx-auto mb-4 text-pink-600 dark:text-pink-400" />
                      <h3 className="font-bold text-gray-900 dark:text-white mb-2">Design Focus</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">User-centric approach to development</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Skills & Expertise
              </h2>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Frontend Skills */}
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Code2 className="w-8 h-8 text-blue-600" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Frontend Development</h3>
                  </div>
                  <div className="space-y-6">
                    {skills.frontend.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex justify-between mb-2">
                          <span className="font-semibold text-gray-900 dark:text-white">{skill.name}</span>
                          <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
                        </div>
                        <Progress.Root
                          className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded-full h-3"
                          value={skill.level}
                        >
                          <Progress.Indicator
                            className="h-full rounded-full transition-all duration-1000 ease-out"
                            style={{
                              width: `${skill.level}%`,
                              backgroundColor: skill.color,
                            }}
                          />
                        </Progress.Root>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Programming & Tools */}
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Database className="w-8 h-8 text-purple-600" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Programming & Tools</h3>
                  </div>
                  <div className="space-y-6">
                    {skills.programming.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex justify-between mb-2">
                          <span className="font-semibold text-gray-900 dark:text-white">{skill.name}</span>
                          <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
                        </div>
                        <Progress.Root
                          className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded-full h-3"
                          value={skill.level}
                        >
                          <Progress.Indicator
                            className="h-full rounded-full transition-all duration-1000 ease-out"
                            style={{
                              width: `${skill.level}%`,
                              backgroundColor: skill.color,
                            }}
                          />
                        </Progress.Root>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Design Skills */}
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Palette className="w-8 h-8 text-pink-600" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Design Skills</h3>
                  </div>
                  <div className="space-y-6">
                    {skills.design.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex justify-between mb-2">
                          <span className="font-semibold text-gray-900 dark:text-white">{skill.name}</span>
                          <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
                        </div>
                        <Progress.Root
                          className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded-full h-3"
                          value={skill.level}
                        >
                          <Progress.Indicator
                            className="h-full rounded-full transition-all duration-1000 ease-out"
                            style={{
                              width: `${skill.level}%`,
                              backgroundColor: skill.color,
                            }}
                          />
                        </Progress.Root>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Soft Skills */}
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Users className="w-8 h-8 text-green-600" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Soft Skills</h3>
                  </div>
                  <div className="space-y-6">
                    {skills.soft.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex justify-between mb-2">
                          <span className="font-semibold text-gray-900 dark:text-white">{skill.name}</span>
                          <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
                        </div>
                        <Progress.Root
                          className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded-full h-3"
                          value={skill.level}
                        >
                          <Progress.Indicator
                            className="h-full rounded-full transition-all duration-1000 ease-out"
                            style={{
                              width: `${skill.level}%`,
                              backgroundColor: skill.color,
                            }}
                          />
                        </Progress.Root>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Featured Projects
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden group cursor-pointer"
                  >
                    <div className="h-48 bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Code2 className="w-16 h-16 text-white opacity-80" />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-xs font-semibold"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {project.demo && (
                        <div className="flex gap-3">
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </a>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Internships Section */}
        <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Internship Experience
              </h2>
              <div className="max-w-4xl mx-auto">
                <div className="relative">
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400"></div>
                  {internships.map((internship, index) => (
                    <motion.div
                      key={internship.title}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative pl-20 pb-12 last:pb-0"
                    >
                      <div className="absolute left-5 top-0 w-8 h-8 bg-white dark:bg-gray-800 border-4 border-blue-600 rounded-full flex items-center justify-center">
                        <internship.icon className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {internship.title}
                        </h3>
                        <p className="text-blue-600 dark:text-blue-400 font-semibold mb-3">
                          {internship.company}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400">
                          {internship.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Certifications
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 flex items-center gap-4 cursor-pointer"
                  >
                    <div className="flex-shrink-0">
                      <Award className="w-10 h-10 text-yellow-500" />
                    </div>
                    <p className="text-gray-800 dark:text-gray-200 font-semibold">
                      {cert}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Education Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Education
              </h2>
              <div className="max-w-2xl mx-auto">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl shadow-2xl p-8 text-white"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
                      <GraduationCap className="w-12 h-12" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">B.Tech Computer Science and Business Systems</h3>
                      <p className="text-blue-100">Panimalar Engineering College</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <Calendar className="w-6 h-6 mb-2" />
                      <p className="text-sm text-blue-100 mb-1">Duration</p>
                      <p className="font-semibold">2022 - 2026</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <Award className="w-6 h-6 mb-2" />
                      <p className="text-sm text-blue-100 mb-1">CGPA</p>
                      <p className="text-3xl font-bold">9.08</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Get In Touch
              </h2>
              <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Let's work together!
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-8">
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                        <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                        <p className="font-semibold text-gray-900 dark:text-white">anisha.j@example.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                        <Linkedin className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">LinkedIn</p>
                        <p className="font-semibold text-gray-900 dark:text-white">linkedin.com/in/anisha-j</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-pink-100 dark:bg-pink-900/30 rounded-full">
                        <MapPin className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                        <p className="font-semibold text-gray-900 dark:text-white">Chennai, India</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all text-gray-900 dark:text-white"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all text-gray-900 dark:text-white"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Message
                      </label>
                      <textarea
                        rows={5}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none text-gray-900 dark:text-white"
                        placeholder="Your message..."
                      ></textarea>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </motion.button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <p className="text-2xl font-bold mb-2">ANISHA J</p>
                <p className="text-gray-400">Building the future, one line of code at a time.</p>
              </div>
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="#"
                  className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="#"
                  className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="#"
                  className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
              <p>&copy; 2026 Anisha J. All rights reserved. Made with ❤️ and React</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
