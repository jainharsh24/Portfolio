const Footer = () => {
    return (
        <footer className='bg-dark-200 border-t border-dark-400/70 py-6'>
            <div className='container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm'>
                <p className='text-gray-400'>
                    &copy; 2026 Harsh Jain. All rights reserved.
                </p>
                <a
                    href='mailto:harsh.142jain2415@gmail.com'
                    className='text-gray-300 hover:text-purple transition duration-300'
                >
                    harsh.142jain2415@gmail.com
                </a>
            </div>
        </footer>
    );
};

export default Footer;
