import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';


const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
        window.location.href = `mailto:harsh.142jain2415@gmail.com?subject=${subject}&body=${body}`;
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div id='contact' className='py-14 md:py-20 bg-dark-200 scroll-mt-16'>
            <div className='container mx-auto px-5 sm:px-6'>
                <h2 className='text-3xl font-bold text-center mb-3'>Get In
                    <span className='text-purple'> Touch</span>
                </h2>
                <p className='text-gray-400 text-center max-w-2xl mx-auto 
                mb-10 md:mb-14'>Have a project in mind or want to collaborate?
                    Let&apos;s talk!</p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.1 }}
                    className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 max-w-5xl 
                    mx-auto'
                >
                    {/* contact form */}
                    <div>
                        <form onSubmit={handleSubmit} className='space-y-6'>
                            <div>
                                <label htmlFor="name" className='block 
                                text-gray-300 mb-2'>Your Name</label>
                                <input
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className='w-full bg-dark-300 border 
                                    border-dark-400 rounded-lg px-4 py-3 
                                    outline-none focus:border-purple'
                                    type='text'
                                    placeholder='Enter your name'
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className='block 
                                text-gray-300 mb-2'>Email</label>
                                <input
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className='w-full bg-dark-300 border 
                                    border-dark-400 rounded-lg px-4 py-3 
                                    outline-none focus:border-purple'
                                    type='email'
                                    placeholder='Enter your email'
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className='block 
                                text-gray-300 mb-2'>Your Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className='w-full bg-dark-300 border 
                                    border-dark-400 rounded-lg px-4 py-3 
                                    outline-none focus:border-purple resize-none'
                                    placeholder='Write your message...'
                                />
                            </div>
                            <button type='submit' className='w-full px-6 py-3 
                            bg-purple rounded-lg font-medium hover:bg-purple/85 
                            transition duration-300 cursor-pointer'>Send Message</button>
                            {submitted && (
                                <p className='text-sm text-purple text-center'>
                                    Opening your email client to send the message.
                                </p>
                            )}
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className='space-y-8'>
                        <div className='flex items-start'>
                            <div className='text-purple text-2xl mr-4 mt-1'>
                                <FaMapMarkerAlt />
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold mb-2'>Location</h3>
                                <p className='text-gray-400'>Nerul, Navi Mumbai</p>
                            </div>
                        </div>

                        <div className='flex items-start'>
                            <div className='text-purple text-2xl mr-4 mt-1'>
                                <FaEnvelope />
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold mb-2'>Email</h3>
                                <a href='mailto:harsh.142jain2415@gmail.com' className='text-gray-400 hover:text-purple transition duration-300'>
                                    harsh.142jain2415@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className='flex items-start'>
                            <div className='text-purple text-2xl mr-4 mt-1'>
                                <FaPhone />
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold mb-2'>Phone</h3>
                                <a href='tel:+919699720726' className='text-gray-400 hover:text-purple transition duration-300'>
                                    +91-9699720726
                                </a>
                            </div>
                        </div>

                        <div className='pt-4'>
                            <h3 className='text-lg font-semibold mb-4'>Connect With Me</h3>
                            <div className='flex space-x-4'>
                                <a
                                    href="https://github.com/jainharsh24"
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    aria-label='GitHub'
                                    className='w-12 h-12 rounded-full bg-dark-300 
                                    flex items-center justify-center text-gray-300 hover:bg-purple 
                                    hover:text-white transition duration-300'
                                >
                                    <FaGithub />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/Harsh-jain24"
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    aria-label='LinkedIn'
                                    className='w-12 h-12 rounded-full bg-dark-300 
                                    flex items-center justify-center text-blue-400 hover:bg-blue-500 
                                    hover:text-white transition duration-300'
                                >
                                    <FaLinkedin />
                                </a>

                                <a
                                    href="https://leetcode.com/jainharsh24"
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    aria-label='LeetCode'
                                    className='w-12 h-12 rounded-full bg-dark-300 
                                    flex items-center justify-center text-orange-400 hover:bg-orange-500 
                                    hover:text-white transition duration-300'
                                >
                                    <FaCode />
                                </a>
                            </div>
                        </div>
                    </div>

                </motion.div>


            </div>

        </div>
    )

}

export default Contact
