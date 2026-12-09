import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { FaArrowRight } from 'react-icons/fa';


const projects = [
  {
    title: "SecureCode AI — Secure Coding Learning Platform",
    description:
      "LeetCode-style secure coding platform with 45 Java vulnerability challenges tested by 50+ students. Integrates Judge0, Semgrep & SpotBugs static analysis, Groq LLM feedback, and a learning mastery engine.",
    tech: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Spring Security",
      "Judge0",
      "Semgrep",
      "SpotBugs",
      "Docker",
      "Groq API"
    ],
    code: "https://github.com/jainharsh24/SecureCodingAi"
  },
  {
    title: "SelfEdu — AI Roadmap & Learning Platform",
    description:
      "AI-powered self-learning platform supporting 100+ students across 15+ domains with 2,000+ curated resources, quizzes, analytics, and multi-user Spring Security roadmap isolation.",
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
    title: "ExplainReport — AI Medical Report Explainer",
    description:
      "Stateless Spring Boot medical report analyzer used by 100+ users and deployed on AWS EC2. Extracts lab values across 6+ panels via PDFBox with rule-based checks and Groq AI summaries.",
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
    <div id='projects' className='py-14 md:py-20 bg-dark-200 scroll-mt-16'>
        <div className='container mx-auto px-5 sm:px-6'>
            
            <h2 className='text-3xl font-bold text-center mb-3'>
                Featured <span className='text-purple'>Projects</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-10 md:mb-14'>
              Projects where I turn real-world problems into secure, scalable backend and AI-powered applications.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.1 }}
            >
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto'>
                {
                    projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            title={project.title}
                            description={project.description}
                            tech={project.tech}
                            demo={project.demo}
                            code={project.code}
                        />
                    ))
                }
                </div>
                
                <div className='text-center mt-10 md:mt-12'>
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
  )
}

export default Projects
