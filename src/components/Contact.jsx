import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id='contact' className='py-14 md:py-16 bg-dark-200 scroll-mt-16'>
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.2 }}
                className='container mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-8'
            >
                <div>
                    <p className='text-xs sm:text-sm uppercase tracking-[0.2em] text-purple font-semibold mb-2'>
                        Get In Touch
                    </p>
                    <h2 className='text-3xl sm:text-4xl font-bold text-white mb-3'>
                        Contact
                    </h2>
                    <p className='text-gray-400 text-sm sm:text-base max-w-xl'>
                        Open to Java backend internships, entry-level software engineering roles, and collaborations.
                    </p>
                </div>

                <div className='flex flex-wrap items-center gap-3'>
                    <a
                        href='mailto:harsh.142jain2415@gmail.com'
                        className='px-6 py-2.5 rounded-full bg-purple text-white text-sm sm:text-base font-semibold shadow-lg shadow-purple/30 hover:bg-purple/85 transition duration-300'
                    >
                        Email
                    </a>
                    <a
                        href='https://www.linkedin.com/in/Harsh-jain24'
                        target='_blank'
                        rel='noopener noreferrer'
                        className='px-6 py-2.5 rounded-full border border-dark-400 bg-dark-300/60 text-gray-200 text-sm sm:text-base font-medium hover:border-purple hover:text-purple transition duration-300'
                    >
                        LinkedIn
                    </a>
                    <a
                        href='https://github.com/jainharsh24'
                        target='_blank'
                        rel='noopener noreferrer'
                        className='px-6 py-2.5 rounded-full border border-dark-400 bg-dark-300/60 text-gray-200 text-sm sm:text-base font-medium hover:border-purple hover:text-purple transition duration-300'
                    >
                        GitHub
                    </a>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
