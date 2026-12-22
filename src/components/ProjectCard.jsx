import { useState } from 'react';
import { FaGithub, FaArrowUpRightFromSquare } from 'react-icons/fa6';

const ProjectCard = ({
  title,
  description,
  tech,
  code
}) => {
  const [showTech, setShowTech] = useState(false);

  const handleCardClick = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
      setShowTech((prev) => !prev);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      onMouseLeave={() => setShowTech(false)}
      className='group relative bg-dark-300 rounded-xl p-5 min-h-[172px] flex flex-col justify-between
      border border-dark-400/70 hover:border-purple/70 hover:-translate-y-1
      transition-all duration-300 overflow-hidden cursor-pointer'
    >
      {/* Default Content */}
      <div>
        <div className='flex items-start justify-between gap-3 mb-2'>
          <div className='flex items-center gap-2.5'>
            <span className='w-2 h-2 rounded-full bg-purple shrink-0'></span>
            <h3 className='text-base sm:text-lg font-semibold text-white leading-snug'>
              {title}
            </h3>
          </div>
          {code && (
            <a
              href={code}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`${title} GitHub repository`}
              onClick={(e) => e.stopPropagation()}
              className='text-gray-400 hover:text-purple transition shrink-0 mt-0.5'
            >
              <FaGithub className='text-lg' />
            </a>
          )}
        </div>

        <p className='text-gray-400 text-xs sm:text-sm leading-relaxed'>
          {description}
        </p>
      </div>

      <div className='mt-4 flex items-center justify-between text-xs text-gray-500'>
        <span className='text-purple/80 font-medium'>Hover for tech stack</span>
        <span>{tech.length} tools</span>
      </div>

      {/* Hover / Touch Tech Stack Overlay */}
      <div
        className={`absolute inset-0 z-20 bg-dark-200/95 backdrop-blur-sm p-5 flex flex-col justify-between
        transition-all duration-300 ${
          showTech
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto'
        }`}
      >
        <div>
          <div className='flex items-center justify-between gap-3 mb-2.5'>
            <span className='text-xs font-semibold uppercase tracking-wider text-purple shrink-0'>
              Tech Stack
            </span>
            <span className='text-xs text-gray-400 truncate'>{title}</span>
          </div>

          <div className='flex flex-wrap gap-1.5'>
            {tech.map((item, index) => (
              <span
                key={index}
                className='px-2.5 py-1 bg-purple/15 border border-purple/35 text-gray-100 rounded-full text-xs font-medium'
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {code && (
          <div className='flex justify-end pt-2'>
            <a
              href={code}
              target='_blank'
              rel='noopener noreferrer'
              onClick={(e) => e.stopPropagation()}
              className='inline-flex items-center gap-1.5 text-xs font-medium text-purple hover:underline'
            >
              <span>View Code</span>
              <FaArrowUpRightFromSquare className='text-[10px]' />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
