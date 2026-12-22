import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import { FaArrowRight } from 'react-icons/fa';


const projects = [
  {
    title: "SecureCode AI",
    description:
      "Hands-on secure coding practice platform with 45 vulnerability challenges and dual-stage functional & static security evaluation.",
    tech: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "Judge0",
      "Semgrep",
      "SpotBugs",
      "Groq API",
      "Docker"
    ],
    code: "https://github.com/jainharsh24/SecureCodingAi"
  },
  {
    title: "Job Application Tracker",
    description:
      "Full-stack MERN dashboard to manage, filter, and analyze job and internship applications with JWT authentication.",
    tech: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "JWT",
      "Tailwind CSS"
    ],
    code: "https://github.com/jainharsh24/Job-Application-Tracker"
  },
  {
    title: "Flask Task Manager",
    description:
      "Multi-user to-do web app with session authentication, personal task dashboards, and status workflow tracking.",
    tech: [
      "Python",
      "Flask",
      "SQLite",
      "HTML5",
      "CSS3",
      "Jinja2"
    ],
    code: "https://github.com/jainharsh24/flask-task-manager"
  },
  {
    title: "DSA prep studio",
    description:
      "Responsive web application to organize, review, and track LeetCode solutions and core interview patterns.",
    tech: [
      "Python",
      "Flask",
      "PostgreSQL",
      "psycopg2",
      "HTML5",
      "CSS3",
      "JavaScript"
    ],
    code: "https://github.com/jainharsh24/DSA-prep-studio"
  },
  {
    title: "SelfEdu",
    description:
      "AI-powered self-learning planner turning syllabi into weekly study roadmaps, MCQ quizzes, and progress analytics.",
    tech: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "Groq API",
      "YouTube Data API"
    ],
    code: "https://github.com/jainharsh24/SelfEdu-Hub"
  },
  {
    title: "ExplainReport",
    description:
      "Privacy-first AI medical report analyzer extracting PDF lab values, flagging risks, and generating plain-language insights.",
    tech: [
      "Java",
      "Spring Boot",
      "PDFBox",
      "Groq API",
      "Thymeleaf",
      "AWS EC2"
    ],
    code: "https://github.com/jainharsh24/AI-ExplainReport"
  }
];


const Projects = () => {
  return (
    <div id='projects' className='py-14 md:py-20 bg-dark-200 scroll-mt-1'>
        <div className='container mx-auto px-5 sm:px-6'>
            
            <h2 className='text-3xl font-bold text-center mb-3'>
                Featured <span className='text-purple'>Projects</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-10 md:mb-12'>
              Practical software across Java, Python, MERN, databases, and AI — hover over any project to inspect its tech stack.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.1 }}
            >
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-6xl mx-auto'>
                {
                    projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            title={project.title}
                            description={project.description}
                            tech={project.tech}
                            code={project.code}
                        />
                    ))
                }
                </div>
                
                <div className='text-center mt-10'>
                    <a
                      href="https://github.com/jainharsh24"
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex items-center px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300'
                    >
                        <span>View More Projects on GitHub</span>
                        <FaArrowRight className='ml-2'/>
                    </a>
                </div>
            </motion.div>

        </div>
    </div>
  );
};

export default Projects;
