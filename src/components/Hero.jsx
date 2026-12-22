import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaCode , FaDownload} from 'react-icons/fa';
import myphoto from '../assets/myphoto.jpg';

function Hero() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            id='home'
            className='min-h-screen flex items-center pt-24 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]'
        >
            <div className='container mx-auto px-16 md:px-10 lg:px-20 flex flex-col-reverse md:flex-row items-center justify-between gap-20'>
                {/* leftside */}
                <div className='w-full md:w-3/5 text-center md:text-left'>
                    <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple/10 border border-purple/30 text-xs sm:text-sm uppercase tracking-wider text-purple font-medium mb-4'>
                        <span className='w-1.5 h-1.5 rounded-full bg-purple'></span>
                        <span>Software Engineer</span>
                    </div>

                    <h1 className='text-4xl md:text-6xl font-bold mb-4'>
                        Hi, I&apos;m <span className='text-purple'>Harsh Jain</span>
                    </h1>

                    <h2 className='text-[1.1rem] sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-5 typewriter mx-auto md:mx-0'>
                        Java Developer &amp; Problem Solver
                    </h2>

                    <p className='text-base sm:text-lg text-gray-300 mb-6 leading-relaxed'>
                        I&apos;m a Computer Engineering student passionate about Java Backend Development and building real-world software solutions. I enjoy solving challenging problems and continuously improving as a software engineer.
                    </p>

                    {/* Quick Highlight: Problem Solving */}
                    <div className='mb-6 max-w-sm mx-auto md:mx-0 text-left'>
                        <a
                            href='https://leetcode.com/jainharsh24'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='block bg-dark-300/80 border border-dark-400 hover:border-purple hover:-translate-y-0.5 rounded-xl p-3.5 transition duration-300'
                        >
                            <div className='flex items-center justify-between gap-2 mb-1'>
                                <div className='flex items-center gap-2'>
                                    <span className='text-lg'>🧠</span>
                                    <h3 className='font-semibold text-white text-sm sm:text-base'>300+ LeetCode Solved</h3>
                                </div>
                                <span className='text-xs text-purple font-medium'>Profile &rarr;</span>
                            </div>
                            <p className='text-xs sm:text-sm text-gray-400'>
                                Data Structures, Algorithms &amp; strong problem-solving skills
                            </p>
                        </a>
                    </div>

                    <div className='flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 mb-6'>
                        <a href='#projects' className='px-5 sm:px-6 py-2.5 sm:py-3 bg-purple rounded-lg font-medium hover:bg-purple/85 shadow-lg shadow-purple/25 transition duration-300'>View Work</a>
                        <a href='#contact' className='px-5 sm:px-6 py-2.5 sm:py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300'>Contact Me</a>
                    </div>

                    <div className='flex flex-wrap items-center justify-center md:justify-start gap-4 text-gray-400'>
                        <a
                            href='https://github.com/jainharsh24'
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='GitHub'
                            className='hover:text-purple transition duration-300 text-2xl'
                        >
                            <FaGithub />
                        </a>
                        <a
                            href='https://www.linkedin.com/in/Harsh-jain24'
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='LinkedIn'
                            className='hover:text-purple transition duration-300 text-2xl'
                        >
                            <FaLinkedin />
                        </a>
                        <a
                            href='https://leetcode.com/jainharsh24'
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='LeetCode'
                            className='hover:text-purple transition duration-300 text-2xl'
                        >
                            <FaCode />
                        </a>

                        <a
                            href='/HarshjainResume.pdf'
                            download='Harsh_Jain_Resume.pdf'
                            className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-dark-300/80 border border-dark-400 hover:border-purple text-sm font-medium text-gray-200 hover:text-purple transition duration-300'
                        >
                            <span>Resume</span>
                            <FaDownload className='text-xs text-purple' />
                        </a>
                    </div>
                </div>

                {/* rightside */}
                <div className='w-full md:w-2/5 flex justify-center'>
                    <div className='relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96'>
                        <div className='absolute -inset-3 rounded-full bg-gradient-to-r from-purple/25 to-pink/25 blur-2xl opacity-75'></div>
                        <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink p-1 shadow-xl shadow-purple/20'>
                            <motion.img
                                animate={{ y: [0, -12, 0] }}
                                transition={{ duration: 4, repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }}
                                className='relative rounded-full w-full h-full object-cover z-10'
                                src={myphoto} alt="Harsh Jain" />
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default Hero;
