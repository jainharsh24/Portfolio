import { motion } from 'framer-motion';

const workData = [
  {
    role: "Python Development Intern",
    company: "ShadowFox",
    duration: "Feb 2026",
    description:
      "Developed Python automation scripts and conducted structured experiments on DistilGPT2 to analyze prompt sensitivity, context retention, and the impact of temperature configurations on LLM reasoning and response consistency."
  }
];

const achievements = [
  {
    title: "SummerHacks 2026 Hackathon",
    detail: "Developed an innovative functional prototype with rapid API integration in a high-pressure 48-hour hackathon."
  },
  {
    title: "ByteShow Project Competition",
    detail: "Awarded Top Performer for presenting scalable backend architectures and AI integration solutions to industry experts."
  },
  {
    title: "300+ DSA Problems & Bootcamp",
    detail: "Solved 300+ DSA problems on LeetCode across core categories and completed an advanced Algorithmic Problem Solving bootcamp."
  },
  {
    title: "Android Studio Development",
    detail: "Earned a certification in Android Studio Development."
  }
];


const Work = () => {
    return (
        
        <div id='experience' className='py-14 md:py-20 bg-dark-100 scroll-mt-16'>
            <div className='container mx-auto px-5 sm:px-6'>
                
                {/* heading */}
                <h2 className='text-3xl font-bold text-center mb-3'>Work 
                    <span className='text-purple'> Experience</span>
                </h2>
                <p className='text-gray-400 text-center max-w-2xl 
                mx-auto mb-10 md:mb-14'>My internship experience and achievements so far</p>

                
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true, amount: 0.1 }}
                  className='max-w-3xl mx-auto'
                >
                    <div className='space-y-8 sm:space-y-12'>
                        {
                            workData.map((data, index) => (
                                <div key={index} className='relative 
                                pl-7 sm:pl-12 before:content-[""] before:absolute 
                                before:left-0 before:top-0 before:w-[2px] 
                                before:h-full before:bg-purple cursor-pointer 
                                hover:-translate-y-2 transition-all duration-300'
                                >
                                    {/* timeline */}
                                    <div className='absolute -left-[9px] sm:-left-[11px] top-0 
                                    w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-purple'></div>

                                    {/* box */}
                                    <div className='bg-dark-300 rounded-2xl p-5 sm:p-6'>
                                        <div className='flex flex-wrap justify-between 
                                        items-start gap-2 mb-2'>
                                            <h3 className='text-xl font-semibold'>{data.role}</h3>
                                            <span className='px-3 py-1 bg-purple/20 
                                            text-purple rounded-full 
                                            text-xs md:text-sm'>{data.duration}</span>
                                        </div>
                                        <p className='text-gray-400 mb-2'>{data.company}</p>
                                        <p className='text-gray-300'>{data.description}</p>
                                    </div>
                                </div>

                            ))

                        }
                    </div>

                    {/* Achievements & Certifications */}
                    <div className='mt-16'>
                        <h3 className='text-2xl font-bold text-center mb-8'>
                            Achievements &amp; <span className='text-purple'>Certifications</span>
                        </h3>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            {achievements.map((item, index) => (
                                <div key={index} className='bg-dark-300 rounded-2xl p-6 hover:-translate-y-1 transition duration-300'>
                                    <h4 className='text-lg font-semibold text-white mb-2'>{item.title}</h4>
                                    <p className='text-gray-400 text-sm'>{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

        </div>
    );
}

export default Work;
