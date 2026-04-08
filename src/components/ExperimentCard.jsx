import React from 'react';
import { Link } from 'react-router-dom';

const ExperimentCard = ({ index, title, id }) => {
  return (
    <Link to={`/experiment/${id}`} className="group block h-full">
      <article className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-[20px] p-6 h-full flex flex-col justify-between min-h-[140px] transition-all duration-[250ms] ease-out hover:scale-[1.02] hover:border-[#2a2a2a] hover:shadow-[0_0_24px_rgba(255,255,255,0.03)] outline-none">
        <span className="text-[13px] font-mono text-[#5a5a5a] group-hover:text-[#7a7a7a] transition-colors duration-[250ms]">
          {index.toString().padStart(2, '0')}
        </span>
        <h2 className="text-[15px] font-normal tracking-[0.02em] text-[#7a7a7a] group-hover:text-white transition-colors duration-[250ms] leading-snug">
          {title}
        </h2>
      </article>
    </Link>
  );
};

export default ExperimentCard;
