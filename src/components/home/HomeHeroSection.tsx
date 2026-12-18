'use client';

import React, { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import HeroCircuit from './HeroCircuit';

import {
  Headset,
  Download,
  Play
} from 'lucide-react';

// Import BrochureDownloadModal
const BrochureDownloadModal = dynamic(() => import('./BrochureDownloadModal'), { ssr: false });

const EnquireModal = dynamic(() => import('@/components/layout/EnquireModal'), { ssr: false });

// Import YouTubeVideoModal
const YouTubeVideoModal = dynamic(() => import('./YouTubeVideoModal'), { ssr: false });

const HeroHeadline = (
  <>
    <h1
      id="home-heading"
      className="py-1 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:py-0 lg:text-4xl lg:leading-tight xl:text-5xl"
    >
      Software Testing, <span className="whitespace-nowrap">Data Science</span> & AI <span className="text-brand">Courses</span>
    </h1>

    <p className="mx-auto mt-3 max-w-2xl text-[15px] sm:text-base leading-7 text-slate-600 lg:mt-5 lg:text-lg">
      Learn from industry mentors in live classes, build real projects, and get guidance when you start applying.
    </p>
  </>
);

const ACCREDITATIONS = [
  { src: '/images/ISO-9001.png', alt: 'ISO 9001 Certified', width: 153, height: 77 },
  { src: '/images/ISO-27001.png', alt: 'ISO 27001 Certified', width: 153, height: 77 },
  { src: '/images/Skill-India-Color.svg', alt: 'Skill India', width: 158, height: 130 },
  { src: '/images/msme.png', alt: 'MSME Registered', width: 140, height: 160 },
];

// Shared shape for the hero buttons. Only the first one is orange.
const CTA = 'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm sm:text-base font-semibold shadow-lg ring-1 ring-inset transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer';

interface HeroDetailsProps {
  onOpenDemo: () => void;
  onOpenBrochure: () => void;
  onOpenVideo: () => void;
}

const HeroDetails: React.FC<HeroDetailsProps> = ({ onOpenDemo, onOpenBrochure, onOpenVideo }) => (
  <div className="mt-7">
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
      <button type="button" onClick={onOpenDemo} className={`${CTA} bg-brand text-white ring-white/15`}>
        <Headset className="h-5 w-5" />
        Talk to Expert
      </button>

      <button type="button" onClick={onOpenBrochure} className={`${CTA} bg-white text-navy ring-navy/25`}>
        <Download className="h-5 w-5" />
        Download Brochure
      </button>

      <button type="button" onClick={onOpenVideo} className={`${CTA} bg-white text-navy ring-navy/25`}>
        <Play className="h-5 w-5 fill-navy" />
        Watch CDPL
      </button>
    </div>

    <ul className="mt-9 flex items-center justify-center gap-6 sm:gap-10" aria-label="Accreditations">
      {ACCREDITATIONS.map((logo) => (
        <li key={logo.src}>
          <Image {...logo} alt={logo.alt} className="h-11 w-auto object-contain sm:h-14" />
        </li>
      ))}
    </ul>
  </div>
);

const HomeHeroSection: React.FC = () => {
  // Brochure modal state
  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);

  const [isDemoOpen, setIsDemoOpen] = useState(false);

  // Video modal state
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // YouTube video URL - UPDATE THIS WITH YOUR VIDEO URL
  const videoUrl = 'https://www.youtube.com/watch?v=8kB2wESj1n8'; // Replace YOUR_VIDEO_ID with actual video ID

  const openBrochure = useCallback(() => setIsBrochureModalOpen(true), []);
  const openDemo = useCallback(() => setIsDemoOpen(true), []);
  const openVideo = useCallback(() => setIsVideoModalOpen(true), []);

  return (
    <>
      <section className="relative bg-white py-10 sm:py-14 lg:py-20 overflow-hidden" aria-labelledby="home-heading">
        {/* Soft blue and orange glows at the edges of a white background, with a faint grid */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none opacity-70 sm:opacity-100">
          <div className="absolute -left-56 -top-64 h-[48rem] w-[48rem] rounded-full bg-[radial-gradient(circle,rgba(64,132,220,0.2),rgba(64,132,220,0.07)_42%,transparent_70%)] [animation:cdpl-glow_16s_ease-in-out_infinite]" />
          <div className="absolute -bottom-72 -right-48 h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,rgba(255,140,0,0.3),rgba(255,140,0,0.1)_42%,transparent_70%)] [animation:cdpl-glow_20s_ease-in-out_infinite_reverse]" />
          <div className="absolute -right-40 -top-80 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(64,132,220,0.13),rgba(64,132,220,0.05)_42%,transparent_70%)] [animation:cdpl-glow_24s_ease-in-out_infinite]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(25,61,109,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(25,61,109,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <HeroCircuit />
        </div>

        {/* Main Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            {HeroHeadline}
            <HeroDetails onOpenDemo={openDemo} onOpenBrochure={openBrochure} onOpenVideo={openVideo} />
          </div>
        </div>
      </section>

      {isDemoOpen && (
        <EnquireModal isOpen onClose={() => setIsDemoOpen(false)} source="Book Free Demo - Homepage Button" title="Talk to Expert" description="Fill the form below and our team will contact you." />
      )}

      {/* Brochure Download Modal */}
      <BrochureDownloadModal
        isOpen={isBrochureModalOpen}
        onClose={() => setIsBrochureModalOpen(false)}
        source="Home Page - Hero Section - Download Brochure Button"
      />

      {/* YouTube Video Modal */}
      <YouTubeVideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        videoUrl={videoUrl}
      />
    </>
  );
};

export default HomeHeroSection;