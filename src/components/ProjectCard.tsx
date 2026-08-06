import React from 'react';
import { Project } from '../types';
import { MapPin, ArrowRight, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelectProject: (project: Project) => void;
  onBookSiteVisit?: (projectName: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelectProject,
}) => {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden border border-[#C8A96A]/25 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group relative">
      
      {/* Gold Accent Top Line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#C8A96A]/20 via-[#C8A96A] to-[#C8A96A]/20" />

      {/* Image Banner Container */}
      <div className="relative h-60 sm:h-64 overflow-hidden bg-[#143528]">
        <img
          src={project.heroImage}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />

        {/* Gradient Overlay for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* "Premium Plot" Badge */}
        <div className="absolute top-4 left-4 bg-[#143528]/95 backdrop-blur-md text-[#E5D2A8] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-[#C8A96A]/50 shadow-md flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#C8A96A]" />
          <span>Premium Plot</span>
        </div>

        {/* Location Badge */}
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md text-[#1E4D3A] text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#C8A96A]" />
          <span className="truncate max-w-[180px]">{project.location}</span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Project Name */}
          <h3 
            onClick={() => onSelectProject(project)}
            className="font-serif text-2xl font-normal text-[#202020] hover:text-[#1E4D3A] transition-colors cursor-pointer mb-2"
          >
            {project.title}
          </h3>

          {/* Short 1-Line Description */}
          <p className="text-xs text-[#202020]/75 line-clamp-1 leading-relaxed font-normal">
            {project.subtitle || 'DTCP & RERA approved gated plot layout with blacktop roads and greenery.'}
          </p>
        </div>

        {/* View Details Button */}
        <div className="pt-2">
          <button
            onClick={() => onSelectProject(project)}
            className="w-full py-3 rounded-full bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider gold-glow-hover border border-[#C8A96A]/40 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C8A96A] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>

    </div>
  );
};

