import { motion } from 'framer-motion'


const skills = [
  {
    icon: () => <span>💻</span>,
    name: "Languages",
    description: "Strong foundation in object-oriented programming, backend scripting, and web technologies.",
    tags: ["Java", "Python", "JavaScript", "C++", "SQL", "OOP"]
  },
  {
    icon: () => <span>🌱</span>,
    name: "Backend Development",
    description: "Developing secure REST APIs and scalable backend systems with clean, maintainable architecture.",
    tags: ["Spring Boot", "Spring Security", "Spring Data JPA", "Flask", "Node.js", "Express.js", "REST APIs"]
  },
  {
    icon: () => <span>🗄️</span>,
    name: "Databases",
    description: "Designing and managing relational and NoSQL databases for data-driven and multi-user applications.",
    tags: ["PostgreSQL", "MongoDB", "SQLite", "SQL", "Hibernate", "JPA"]
  },
  {
    icon: () => <span>⚛️</span>,
    name: "Frontend Development",
    description: "Building responsive user interfaces and connecting them cleanly with backend REST services.",
    tags: ["React", "HTML5", "CSS3", "Tailwind CSS", "Thymeleaf", "JavaScript"]
  },
  {
    icon: () => <span>⚙️</span>,
    name: "Tools & Cloud",
    description: "Using modern version control, containerization, and cloud tools to build and deploy applications.",
    tags: ["Git", "GitHub", "Maven", "Docker", "Linux", "AWS EC2", "Postman"]
  },
  {
    icon: () => <span>🔐</span>,
    name: "Security, AI & DSA",
    description: "Integrating static security analysis, LLM APIs, and algorithmic problem solving into real-world apps.",
    tags: ["DSA (300+ LeetCode)", "Judge0", "Semgrep", "SpotBugs", "Groq API", "PDFBox"]
  }
];



const Skills = () => {
  return (

    <div id='skills' className='py-14 md:py-20 bg-dark-100 scroll-mt-1'>
      <div className='container mx-auto px-5 sm:px-6'>

        <h2 className='text-3xl font-bold text-center mb-3'>
          My
          <span className='text-purple'> Skills</span>
        </h2>
        <p className='text-gray-400 text-center max-w-2xl 
        mx-auto mb-10 md:mb-14'>Technologies and concepts I use to build, understand, and improve software.</p>


        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.1 }}
          className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 max-w-5xl mx-auto'
        >
      
          {
            skills.map((skill, index) => (
              <div key={index} className='bg-dark-300 rounded-2xl 
                        p-6 hover:-translate-y-2 transition duration-300 
                        cursor-pointer'>
                <div className='flex items-center mb-4'>
                  <div className='w-12 h-12 text-purple 
                  mr-4 flex items-center justify-center text-3xl bg-dark-100 rounded-xl'>
                    <skill.icon />
                  </div>
                  <h3 className='text-xl font-semibold text-gray-100'>{skill.name}</h3>
                </div>
                <p className='text-gray-400 mb-4'>{skill.description}

                </p>
                <div className='flex flex-wrap gap-2'>
                  {skill.tags.map((tech) => (
                    <span key={tech} className='px-3 py-1 bg-dark-400 
                                    rounded-full text-sm'>{tech}</span>
                  ))}
                </div>
              </div>
            ))
          }
        </motion.div>
      </div>
    </div>
  )
}


export default Skills

