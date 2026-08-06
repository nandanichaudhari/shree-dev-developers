import React, { useState } from 'react';
import { Project, Plot, PlotStatus, PlotFacing } from '../types';
import { MapPin, Compass, DollarSign, CheckCircle2, Lock, ShieldCheck, Sparkles, Filter, RefreshCw, PhoneCall, Calendar, Eye, Grid } from 'lucide-react';

interface InteractiveMasterplanProps {
  projects: Project[];
  onReservePlot: (project: Project, plot: Plot) => void;
  onBookSiteVisit: (projectName: string) => void;
}

export const InteractiveMasterplan: React.FC<InteractiveMasterplanProps> = ({
  projects,
  onReservePlot,
  onBookSiteVisit
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  const [facingFilter, setFacingFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('available'); // default show available
  const [sizeFilter, setSizeFilter] = useState<string>('All');
  const [selectedPlot, setSelectedPlot] = useState<Plot | null>(null);
  const [hoveredPlot, setHoveredPlot] = useState<Plot | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [mapMode, setMapMode] = useState<'2d' | 'grid'>('2d');

  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  if (!currentProject) return null;

  // Filter plots
  const filteredPlots = currentProject.plots.filter((plot) => {
    if (facingFilter !== 'All' && !plot.facing.includes(facingFilter)) return false;
    if (statusFilter !== 'All' && plot.status !== statusFilter) return false;
    if (sizeFilter === 'small' && plot.sizeSqFt > 1400) return false;
    if (sizeFilter === 'medium' && (plot.sizeSqFt < 1400 || plot.sizeSqFt > 2000)) return false;
    if (sizeFilter === 'large' && plot.sizeSqFt < 2000) return false;
    return true;
  });

  const activePlot = selectedPlot || filteredPlots[0] || currentProject.plots[0];

  const calculateEmi = (principal: number) => {
    // 80% loan at 8.5% p.a. for 15 years
    const loanAmount = principal * 0.8;
    const monthlyRate = 0.085 / 12;
    const months = 180;
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emi);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section id="masterplan" className="py-20 md:py-28 bg-[#F8F5EF] relative border-t border-[#C8A96A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1E4D3A]/10 text-[#1E4D3A] text-xs font-bold uppercase tracking-widest mb-3 border border-[#1E4D3A]/20">
            <Compass className="w-3.5 h-3.5 text-[#C8A96A]" />
            <span>Interactive Masterplan & 2D Map Explorer</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#202020] tracking-tight mb-4">
            Explore Layout Map & Hover For Plot Specs
          </h2>
          <p className="text-sm sm:text-base text-[#202020]/75">
            Hover over any plot on our stylized 2D layout map below to view real-time square footage, pricing, Vastu orientation, and availability status.
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 no-scrollbar mb-8">
          {projects.map((proj) => (
            <button
              key={proj.id}
              onClick={() => {
                setSelectedProjectId(proj.id);
                setSelectedPlot(null);
                setHoveredPlot(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                selectedProjectId === proj.id
                  ? 'bg-[#1E4D3A] text-[#F8F5EF] shadow-md border border-[#C8A96A]/40'
                  : 'bg-white text-[#202020]/80 hover:bg-[#1E4D3A]/5 border border-black/10'
              }`}
            >
              {proj.title}
            </button>
          ))}
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 rounded-xl border border-[#C8A96A]/30 shadow-sm mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E4D3A] uppercase tracking-wider pr-2 border-r border-black/10">
              <Filter className="w-3.5 h-3.5 text-[#C8A96A]" />
              <span>Filter Layout</span>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-[#F8F5EF] p-1 rounded-lg border border-black/10 mr-2">
              <button
                onClick={() => setMapMode('2d')}
                className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  mapMode === '2d' ? 'bg-[#1E4D3A] text-[#F8F5EF] shadow-2xs' : 'text-gray-600 hover:text-black'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>Stylized 2D Map</span>
              </button>
              <button
                onClick={() => setMapMode('grid')}
                className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  mapMode === 'grid' ? 'bg-[#1E4D3A] text-[#F8F5EF] shadow-2xs' : 'text-gray-600 hover:text-black'
                }`}
              >
                <Grid className="w-3 h-3" />
                <span>Grid View</span>
              </button>
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#F8F5EF] text-xs font-semibold text-[#202020] px-3 py-1.5 rounded-md border border-black/10 focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="available">Available Plots Only</option>
              <option value="reserved">Reserved Plots</option>
              <option value="sold">Sold Plots</option>
            </select>

            {/* Facing Filter */}
            <select
              value={facingFilter}
              onChange={(e) => setFacingFilter(e.target.value)}
              className="bg-[#F8F5EF] text-xs font-semibold text-[#202020] px-3 py-1.5 rounded-md border border-black/10 focus:outline-none"
            >
              <option value="All">All Facing Orientations</option>
              <option value="East">East Facing (Vastu)</option>
              <option value="North">North Facing (Vastu)</option>
              <option value="West">West Facing</option>
              <option value="South">South Facing</option>
            </select>

            {/* Size Filter */}
            <select
              value={sizeFilter}
              onChange={(e) => setSizeFilter(e.target.value)}
              className="bg-[#F8F5EF] text-xs font-semibold text-[#202020] px-3 py-1.5 rounded-md border border-black/10 focus:outline-none"
            >
              <option value="All">All Plot Dimensions</option>
              <option value="small">Standard (1,200 Sq. Ft / 30x40)</option>
              <option value="medium">Executive (1,500–1,800 Sq. Ft)</option>
              <option value="large">Villa Plot (2,400–4,000 Sq. Ft)</option>
            </select>
          </div>

          <div className="text-xs text-[#7B8B69] font-medium">
            Showing <strong className="text-[#1E4D3A]">{filteredPlots.length}</strong> of {currentProject.plots.length} Layout Plots
          </div>
        </div>

        {/* Interactive Workspace Grid & Inspector Panel */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Plot Grid / 2D Map Stage Area (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#C8A96A]/30 shadow-md relative">
            
            {/* Legend & Layout Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-black/10 text-xs">
              <div className="font-serif font-bold text-lg text-[#1E4D3A] flex items-center gap-2">
                <span>{currentProject.title}</span>
                <span className="text-xs font-normal text-gray-500 font-sans">({mapMode === '2d' ? '2D Architectural Map' : 'Grid Inspector'})</span>
              </div>

              <div className="flex items-center gap-4 text-[11px] font-semibold">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-[#1E4D3A]" /> Available
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-[#C8A96A]" /> Reserved
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-gray-400" /> Sold
                </span>
              </div>
            </div>

            {/* STAGE: Stylized 2D Map Canvas or Grid */}
            {mapMode === '2d' ? (
              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setHoveredPlot(null)}
                className="relative bg-[#EBE7DF] rounded-xl p-4 border border-[#C8A96A]/30 overflow-hidden min-h-[420px] select-none"
              >
                {/* Entrance Arch Landmark */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-[#143528] text-[#E5D2A8] text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-b-md shadow-md z-10 border border-[#C8A96A]/40">
                  🏛️ Grand Entrance Arch (60 Ft Avenue Road)
                </div>

                {/* Central Park Area Landmark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-20 bg-emerald-800/15 border-2 border-emerald-600/30 rounded-2xl flex flex-col items-center justify-center text-[10px] text-emerald-900 font-bold z-0 pointer-events-none">
                  <span>🌳 Central Park & Clubhouse</span>
                  <span className="text-[9px] font-normal opacity-75">Jogging Track & Gazebo</span>
                </div>

                {/* Compass Rose */}
                <div className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-xs p-2 rounded-full shadow-sm border border-black/10 flex items-center justify-center text-xs font-bold text-[#1E4D3A] z-10" title="Compass Orientation">
                  <Compass className="w-5 h-5 text-[#C8A96A] animate-spin-slow" />
                </div>

                {/* Plot Blocks Rendered as Stylized Map Tiles */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 relative z-10 pt-10 pb-6">
                  {filteredPlots.map((plot, index) => {
                    const isSelected = activePlot?.id === plot.id;
                    const isHovered = hoveredPlot?.id === plot.id;

                    let tileBg = 'bg-[#1E4D3A] text-white hover:bg-[#143528] border-[#1E4D3A]';
                    if (plot.status === 'reserved') tileBg = 'bg-[#C8A96A] text-[#143528] hover:bg-[#A48446] border-[#C8A96A]';
                    if (plot.status === 'sold') tileBg = 'bg-gray-300 text-gray-600 cursor-not-allowed border-gray-400';

                    return (
                      <div
                        key={plot.id}
                        onMouseEnter={() => setHoveredPlot(plot)}
                        onClick={() => setSelectedPlot(plot)}
                        className={`p-2.5 rounded-lg border-2 transition-all cursor-pointer relative flex flex-col justify-between h-24 ${tileBg} ${
                          isSelected ? 'ring-4 ring-[#C8A96A] shadow-xl scale-105 z-20' : ''
                        } ${isHovered ? 'scale-102 shadow-lg z-20' : ''}`}
                      >
                        <div className="flex justify-between items-center text-[10px] font-mono font-bold">
                          <span>#{plot.plotNumber}</span>
                          <span className="text-[8px] uppercase tracking-wider opacity-80">{plot.facing.split(' ')[0]}</span>
                        </div>

                        <div className="text-center my-auto">
                          <div className="text-xs font-extrabold">{plot.sizeSqFt.toLocaleString()} sq.ft</div>
                          <div className="text-[9px] opacity-85 font-medium">{plot.dimensions}</div>
                        </div>

                        <div className="flex justify-between items-center text-[9px] pt-1 border-t border-white/20">
                          <span className="font-bold">₹{(plot.totalPrice / 100000).toFixed(1)}L</span>
                          <span className="capitalize font-extrabold text-[8px]">{plot.status}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* CLEAN HOVER TOOLTIP */}
                {hoveredPlot && tooltipPos && (
                  <div
                    style={{
                      left: Math.min(tooltipPos.x + 10, 260),
                      top: Math.max(tooltipPos.y - 120, 10),
                    }}
                    className="absolute z-30 pointer-events-none bg-[#143528] text-[#F8F5EF] p-3.5 rounded-xl border-2 border-[#C8A96A] shadow-2xl w-60 text-xs animate-in fade-in duration-150"
                  >
                    <div className="flex justify-between items-center pb-1.5 mb-1.5 border-b border-[#C8A96A]/30">
                      <span className="font-serif font-bold text-sm text-[#E5D2A8]">Plot {hoveredPlot.plotNumber}</span>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                        hoveredPlot.status === 'available' ? 'bg-[#25D366] text-black' : 'bg-[#C8A96A] text-black'
                      }`}>
                        {hoveredPlot.status}
                      </span>
                    </div>

                    <div className="space-y-1 text-[11px]">
                      <div className="flex justify-between text-[#F8F5EF]/80">
                        <span>Plot Area:</span>
                        <strong className="text-white font-bold">{hoveredPlot.sizeSqFt.toLocaleString()} Sq. Ft</strong>
                      </div>
                      <div className="flex justify-between text-[#F8F5EF]/80">
                        <span>Dimensions:</span>
                        <strong className="text-white">{hoveredPlot.dimensions} Ft</strong>
                      </div>
                      <div className="flex justify-between text-[#F8F5EF]/80">
                        <span>Facing:</span>
                        <strong className="text-[#E5D2A8] font-bold">{hoveredPlot.facing}</strong>
                      </div>
                      <div className="flex justify-between text-[#F8F5EF]/80 pt-1 border-t border-white/10">
                        <span>Total Price:</span>
                        <strong className="text-[#C8A96A] font-extrabold text-xs">₹{hoveredPlot.totalPrice.toLocaleString()}</strong>
                      </div>
                    </div>

                    <div className="mt-2 text-[9px] text-[#E5D2A8] font-semibold text-center bg-white/10 py-1 rounded border border-[#C8A96A]/30">
                      Click plot to view complete specs & reserve
                    </div>
                  </div>
                )}

              </div>
            ) : (
              /* Grid Map representation */
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredPlots.map((plot) => {
                  const isSelected = activePlot?.id === plot.id;
                  
                  let bgClass = 'bg-[#1E4D3A] text-white hover:bg-[#143528]';
                  if (plot.status === 'reserved') bgClass = 'bg-[#C8A96A] text-[#143528] hover:bg-[#A48446]';
                  if (plot.status === 'sold') bgClass = 'bg-gray-200 text-gray-500 cursor-not-allowed';

                  return (
                    <button
                      key={plot.id}
                      onClick={() => setSelectedPlot(plot)}
                      onMouseEnter={() => setHoveredPlot(plot)}
                      onMouseLeave={() => setHoveredPlot(null)}
                      className={`p-3 rounded-lg text-left transition-all relative flex flex-col justify-between h-28 border cursor-pointer ${
                        isSelected 
                          ? 'ring-4 ring-[#C8A96A] shadow-xl scale-[1.03] z-10' 
                          : 'border-transparent shadow-sm'
                      } ${bgClass}`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-mono text-xs font-extrabold uppercase">
                          {plot.plotNumber}
                        </span>
                        {plot.isVastuCompliant && (
                          <span className="text-[9px] bg-white/20 px-1 rounded font-sans">
                            Vastu
                          </span>
                        )}
                      </div>

                      <div>
                        <div className="text-xs font-bold leading-none mb-1">
                          {plot.sizeSqFt.toLocaleString()} Sq Ft
                        </div>
                        <div className="text-[10px] opacity-80">
                          {plot.dimensions} • {plot.facing}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[10px] pt-1 border-t border-white/20">
                        <span className="font-semibold">
                          ₹{(plot.totalPrice / 100000).toFixed(1)} L
                        </span>
                        <span className="capitalize font-bold text-[9px]">
                          {plot.status}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {filteredPlots.length === 0 && (
              <div className="text-center py-12 text-[#202020]/60">
                <p className="text-sm mb-2">No plots match your selected filters.</p>
                <button
                  onClick={() => {
                    setFacingFilter('All');
                    setStatusFilter('All');
                    setSizeFilter('All');
                  }}
                  className="text-xs text-[#1E4D3A] font-bold underline cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between text-xs text-[#7B8B69]">
              <span>60-ft Avenue Road Frontage</span>
              <span>Underground Utilities Included</span>
            </div>

          </div>

          {/* Plot Inspector Panel (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border-2 border-[#C8A96A]/40 shadow-xl relative">
            
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">
                Selected Plot Details
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                activePlot.status === 'available' 
                  ? 'bg-[#1E4D3A] text-[#F8F5EF]' 
                  : activePlot.status === 'reserved'
                  ? 'bg-[#C8A96A] text-[#143528]'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {activePlot.status}
              </span>
            </div>

            <div className="font-serif text-3xl font-bold text-[#1E4D3A] mb-1">
              Plot {activePlot.plotNumber}
            </div>
            <div className="text-xs text-[#7B8B69] mb-6">
              {currentProject.title} • {currentProject.location}
            </div>

            {/* Price Card */}
            <div className="bg-[#F8F5EF] p-4 rounded-xl border border-[#C8A96A]/30 mb-6">
              <div className="text-xs text-[#202020]/70 mb-1">Total Plot Investment (Inclusive)</div>
              <div className="font-serif text-3xl font-bold text-[#1E4D3A]">
                ₹{activePlot.totalPrice.toLocaleString()}
                <span className="text-xs font-sans text-[#202020]/70 font-normal ml-2">
                  (₹{(activePlot.totalPrice / 100000).toFixed(2)} Lakhs)
                </span>
              </div>
              <div className="text-xs text-[#C8A96A] font-bold mt-1">
                Rate: ₹{activePlot.pricePerSqFt} / Sq. Ft.
              </div>
            </div>

            {/* Key Specifications Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6 text-xs">
              <div className="bg-gray-50 p-2.5 rounded-lg">
                <span className="text-[10px] text-gray-500 block uppercase font-bold">Dimensions</span>
                <strong className="text-[#202020] text-sm">{activePlot.dimensions} Feet</strong>
              </div>
              <div className="bg-gray-50 p-2.5 rounded-lg">
                <span className="text-[10px] text-gray-500 block uppercase font-bold">Total Area</span>
                <strong className="text-[#202020] text-sm">{activePlot.sizeSqFt.toLocaleString()} Sq. Ft</strong>
              </div>
              <div className="bg-gray-50 p-2.5 rounded-lg">
                <span className="text-[10px] text-gray-500 block uppercase font-bold">Facing</span>
                <strong className="text-[#202020] text-sm">{activePlot.facing} Facing</strong>
              </div>
              <div className="bg-gray-50 p-2.5 rounded-lg">
                <span className="text-[10px] text-gray-500 block uppercase font-bold">Estimated Monthly EMI</span>
                <strong className="text-[#1E4D3A] text-sm">~₹{calculateEmi(activePlot.totalPrice).toLocaleString()} / mo</strong>
              </div>
            </div>

            {/* Vastu & Special Tags */}
            <div className="flex flex-wrap items-center gap-2 mb-6 text-[11px] font-semibold text-[#1E4D3A]">
              {activePlot.isVastuCompliant && (
                <span className="px-2.5 py-1 rounded bg-[#1E4D3A]/10 border border-[#1E4D3A]/20 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#C8A96A]" /> 100% Vastu Compliant
                </span>
              )}
              {activePlot.isCornerPlot && (
                <span className="px-2.5 py-1 rounded bg-[#C8A96A]/20 text-[#143528] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Premium Corner Plot
                </span>
              )}
              {activePlot.isParkFacing && (
                <span className="px-2.5 py-1 rounded bg-[#1E4D3A]/10 border border-[#1E4D3A]/20">
                  Central Park Facing View
                </span>
              )}
            </div>

            {/* Action Buttons */}
            {activePlot.status === 'available' ? (
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => onReservePlot(currentProject, activePlot)}
                  className="w-full py-3.5 rounded-md bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider hover:bg-[#143528] transition-colors shadow-md flex items-center justify-center gap-2 border border-[#C8A96A]/40 cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-[#C8A96A]" />
                  <span>Reserve Plot {activePlot.plotNumber} (48-Hr Hold)</span>
                </button>

                <button
                  onClick={() => onBookSiteVisit(currentProject.title)}
                  className="w-full py-3 rounded-md border border-[#1E4D3A] text-[#1E4D3A] text-xs font-semibold uppercase tracking-wider hover:bg-[#1E4D3A]/5 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Free On-Site Inspection</span>
                </button>
              </div>
            ) : (
              <div className="p-4 rounded-lg bg-gray-100 text-center text-xs text-gray-600">
                This plot is currently <strong>{activePlot.status}</strong>.
                <button
                  onClick={() => onBookSiteVisit(currentProject.title)}
                  className="block mx-auto mt-2 text-[#1E4D3A] font-bold underline cursor-pointer"
                >
                  Inquire for upcoming adjacent plot releases
                </button>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-black/10 text-[11px] text-[#7B8B69] flex items-center gap-1.5 justify-center">
              <ShieldCheck className="w-4 h-4 text-[#C8A96A]" />
              <span>Includes 100% Legal Title Report & Bank Loan Assistance</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

