import React, { useState } from 'react';
import { Project } from '../types';
import { X, MapPin, ShieldCheck, Download, Calendar, CheckCircle2, Navigation, Phone, Sparkles, Building, Trees, Waypoints, Zap, Compass, ArrowUpRight } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onBookSiteVisit: (projectName: string) => void;
  onDownloadBrochure: (project: Project) => void;
  onNavigateToMasterplan?: (projectId: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onBookSiteVisit,
  onDownloadBrochure,
  onNavigateToMasterplan
}) => {
  if (!project) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const allImages = [project.heroImage, ...project.galleryImages];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto">
      
      <div className="relative w-full max-w-4xl bg-[#FCFBF8] rounded-2xl border border-[#C8A96A]/40 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95">
        
        {/* Sticky Modal Header */}
        <div className="bg-[#143528] text-[#F8F5EF] p-4 sm:p-6 border-b border-[#C8A96A]/30 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#E5D2A8] font-bold uppercase tracking-widest mb-1">
              <ShieldCheck className="w-4 h-4 text-[#C8A96A]" />
              <span>DTCP & RERA Approved Plot Project</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              {project.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Close Project Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          
          {/* Gallery View */}
          <div>
            <div className="relative h-72 sm:h-96 rounded-xl overflow-hidden bg-[#143528] mb-3">
              <img
                src={allImages[activeImageIndex]}
                alt={project.title}
                className="w-full h-full object-cover transition-all duration-300"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Gallery Thumbnails */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    activeImageIndex === idx ? 'border-[#C8A96A] scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-[#F8F5EF] border border-[#C8A96A]/30 text-center">
            <div>
              <span className="text-[10px] text-[#7B8B69] uppercase font-bold tracking-wider block">
                Total Land Area
              </span>
              <strong className="font-serif text-xl text-[#1E4D3A]">{project.totalLandArea}</strong>
            </div>
            <div>
              <span className="text-[10px] text-[#7B8B69] uppercase font-bold tracking-wider block">
                Available Plots
              </span>
              <strong className="font-serif text-xl text-[#1E4D3A]">{project.availablePlotsCount} Plots</strong>
            </div>
            <div>
              <span className="text-[10px] text-[#7B8B69] uppercase font-bold tracking-wider block">
                Starting Price
              </span>
              <strong className="font-serif text-xl text-[#1E4D3A]">₹{project.startingPrice} {project.priceUnit}*</strong>
            </div>
            <div>
              <span className="text-[10px] text-[#7B8B69] uppercase font-bold tracking-wider block">
                Possession
              </span>
              <strong className="font-serif text-base text-[#1E4D3A]">{project.possessionDate}</strong>
            </div>
          </div>

          {/* Project Description & Approvals */}
          <div>
            <h3 className="font-serif text-xl font-bold text-[#202020] mb-3">
              About The Project
            </h3>
            <p className="text-sm text-[#202020]/80 leading-relaxed mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs bg-white p-3 rounded-lg border border-black/10">
              <span className="font-bold text-[#1E4D3A]">Approval Details:</span>
              <span>RERA No: <strong className="text-[#202020]">{project.reraId}</strong></span>
              <span>•</span>
              <span>DTCP Approval: <strong className="text-[#202020]">{project.dtcpApprovalNo}</strong></span>
            </div>
          </div>

          {/* Key Infrastructure Highlights */}
          <div>
            <h3 className="font-serif text-xl font-bold text-[#202020] mb-3">
              Infrastructure & Amenities
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {project.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-black/5 text-xs text-[#202020]/80">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Landmark Distance Matrix */}
          <div>
            <h3 className="font-serif text-xl font-bold text-[#202020] mb-3">
              Location Advantage & Connectivity
            </h3>
            <div className="bg-white rounded-xl border border-black/10 overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#143528] text-[#F8F5EF] font-semibold text-[11px] uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Landmark / Corridor</th>
                    <th className="p-3">Distance</th>
                    <th className="p-3">Driving Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-[#202020]">
                  {project.landmarks.map((landmark, idx) => (
                    <tr key={idx} className="hover:bg-[#F8F5EF]">
                      <td className="p-3 font-medium flex items-center gap-2">
                        <Navigation className="w-3.5 h-3.5 text-[#C8A96A]" />
                        <span>{landmark.name}</span>
                      </td>
                      <td className="p-3 font-semibold text-[#1E4D3A]">{landmark.distance}</td>
                      <td className="p-3 text-[#7B8B69]">{landmark.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Modal Sticky Footer Actions */}
        <div className="bg-[#F8F5EF] p-4 sm:p-6 border-t border-[#C8A96A]/30 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div>
            <div className="text-xs text-[#7B8B69]">Instant Plot Lock Available</div>
            <div className="font-serif text-lg font-bold text-[#1E4D3A]">
              100% Bank Loan Approved
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onNavigateToMasterplan?.(project.id);
              }}
              className="px-5 py-2.5 rounded-md border border-[#1E4D3A] text-[#1E4D3A] text-xs font-semibold uppercase tracking-wider hover:bg-[#1E4D3A]/5 transition-colors flex-1 sm:flex-none flex items-center justify-center gap-1.5"
            >
              <Compass className="w-4 h-4 text-[#C8A96A]" />
              <span>Interactive Plot Map</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onDownloadBrochure(project);
              }}
              className="px-5 py-2.5 rounded-md bg-[#1E4D3A] text-[#F8F5EF] text-xs font-semibold uppercase tracking-wider hover:bg-[#143528] transition-colors flex-1 sm:flex-none flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4 text-[#C8A96A]" />
              <span>Brochure</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onBookSiteVisit(project.title);
              }}
              className="px-6 py-2.5 rounded-md bg-[#C8A96A] text-[#143528] text-xs font-bold uppercase tracking-wider hover:bg-[#E5D2A8] transition-colors flex-1 sm:flex-none flex items-center justify-center gap-1.5 shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Free VIP Visit</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
