const ProjectCard = ({
  title,
  description,
  tech,
  demo,
  code
}) => {
  return (
    <div
      className='bg-dark-300 rounded-2xl p-6 flex flex-col border border-dark-400/70
      hover:border-purple/60 hover:-translate-y-2 transition duration-300'
    >
      <div className='w-10 h-1 bg-gradient-to-r from-purple to-pink rounded-full mb-4'></div>

      <h3 className='text-xl font-semibold mb-3'>
        {title}
      </h3>

      <p className='text-gray-400 mb-5 flex-1 text-sm sm:text-base leading-relaxed'>
        {description}
      </p>

      <div className='flex flex-wrap gap-2 mb-6'>
        {tech.map((item, index) => (
          <span
            key={index}
            className='px-3 py-1 bg-dark-400 rounded-full text-xs sm:text-sm'
          >
            {item}
          </span>
        ))}
      </div>

      <div className='flex gap-2 mt-auto'>
        {demo && demo !== '#' && (
          <a
            href={demo}
            target='_blank'
            rel='noopener noreferrer'
            className='flex-1 text-center px-4 py-2
            bg-purple rounded-lg font-medium
            hover:bg-purple/85 transition duration-300'
          >
            View Demo
          </a>
        )}

        {code && code !== '#' && (
          <a
            href={code}
            target='_blank'
            rel='noopener noreferrer'
            className='flex-1 text-center px-4 py-2
            border border-purple rounded-lg font-medium
            hover:bg-purple/20 transition duration-300'
          >
            View Code
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
