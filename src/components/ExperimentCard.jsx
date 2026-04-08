import React from 'react';
import { Link } from 'react-router-dom';

const ExperimentCard = ({ index, title, id }) => {
  return (
    <Link to={`/experiment/${id}`} className="group block h-full">
      <article className="bg-card border border-border rounded-2xl p-8 h-full flex flex-col justify-between min-h-[160px] transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-[0_8px_30px_rgba(255,255,255,0.03)] hover:border-white/10 outline-none">
        <span className="text-sm font-mono text-[#888888]/50 group-hover:text-[#888888] transition-colors">
          {index.toString().padStart(2, '0')}
        </span>
        <h2 className="text-base font-normal tracking-wide text-[#888888] group-hover:text-white transition-colors leading-snug">
          {title}
        </h2>
      </article>
    </Link>
  );
};

export default ExperimentCard;
