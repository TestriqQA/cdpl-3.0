'use client';

import { useThankYouRedirect } from '@/hooks/useThankYouRedirect';
import React, { useState, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

import {
  Award,
  TrendingUp,
  Users,
  Star,
  CheckCircle2,
  Download,
  Eye,
  Sparkles,
  Play,
  User,
  Mail,
  Home
} from 'lucide-react';

// Import react-phone-number-input for professional phone input
import PhoneInput from '@/components/ui/PhoneNumberInput';

import styles from '../ui/phone-input.module.css';
import CustomFlag from '../ui/CustomFlag';
import { validatePhone, validateFullName as validateFullNameLib } from '@/lib/form-validation';
import { SiteStat } from "@/components/stats/SiteStatsProvider";

// Import BrochureDownloadModal
const BrochureDownloadModal = dynamic(() => import('./BrochureDownloadModal'), { ssr: false });

// Import YouTubeVideoModal
const YouTubeVideoModal = dynamic(() => import('./YouTubeVideoModal'), { ssr: false });

/**
 * Badge + headline + subheadline.
 *
 * The h1 and paragraph copy are unchanged (they carry the page's main
 * keywords). The trailing "with Placement" clause still shows only from `lg`
 * up, as before. The badge is still desktop-only (in the HTML on every
 * breakpoint); its text is the same, minus the trophy emoji that doubled up with
 * its icon.
 */
const HeroHeadline = (
  <>
    <div className="hidden lg:inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 mb-5 shadow-sm">
      <Sparkles className="h-3.5 w-3.5 shrink-0 text-indigo-500" aria-hidden="true" />
      <span className="text-xs sm:text-xs font-semibold text-indigo-700">
        India&apos;s comprehensive Software Testing & Data Science Training Institute
      </span>
    </div>

    <h1
      id="home-heading"
      className="py-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:py-0 lg:text-4xl lg:leading-tight xl:text-5xl"
    >
      Master <span className="text-brand">Software Testing</span> & <span className="text-brand">Data Science</span>
      <span className="hidden lg:inline"> with <span className="text-brand">Placement</span></span>
    </h1>

    <p className="mt-3 text-base sm:text-base leading-7 text-slate-600 lg:mt-5 lg:text-lg">
      Launch your tech career with industry-leading courses, live projects, and job interviews. Join our successful graduates today.
    </p>
  </>
);

// Placed / rating / review figures come from the central site stats.
const STATS = [
  { Icon: Users, value: <SiteStat k="studentsPlaced" />, label: 'Students Placed', tile: 'bg-emerald-600' },
  { Icon: Star, value: <SiteStat k="rating" />, label: 'Student Rating', note: <><SiteStat k="reviews" /> Verified Reviews</>, tile: 'bg-brand', fill: true },
  { Icon: Award, value: 'Industry-Led', label: 'Expert Mentors', tile: 'bg-indigo-600' },
];

// Each tick keeps its own colour, as on the original hero.
const FEATURES = [
  { text: '100% Live Interactive Classes', color: 'text-emerald-600' },
  { text: '90+ Real-World Projects', color: 'text-sky-700' },
  { text: 'ISTQB & Industry Certifications', color: 'text-violet-600' },
  { text: 'Job Support with Interview Prep', color: 'text-indigo-600' },
  { text: 'Flexible Weekend & Weekday Batches', color: 'text-brand' },
  { text: 'Lifetime Access to Course Materials', color: 'text-emerald-600' },
];

// Shared shape for the three hero buttons; each keeps its own colour.
const CTA = 'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-lg ring-1 ring-inset ring-white/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer';

interface HeroDetailsProps {
  onOpenBrochure: () => void;
  onOpenVideo: () => void;
}

/**
 * Stats, features and CTAs. One copy serves both breakpoints (it used to be
 * written twice, once per breakpoint, so all of it was in the HTML twice):
 * below the form on mobile, under the headline from `lg` up. Every phrase the
 * two old copies showed is still here, including the verified-review count.
 */
const HeroDetails: React.FC<HeroDetailsProps> = ({ onOpenBrochure, onOpenVideo }) => (
  <div className="mt-7">
    {/* One stats strip (was three loose cards), with the coloured icon tiles kept */}
    <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-sm shadow-sm">
      {STATS.map(({ Icon, value, label, note, tile, fill }) => (
        <div key={label} className="flex flex-col gap-1.5 px-3 py-3 sm:flex-row sm:items-center sm:gap-3 sm:px-4">
          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tile} text-white shadow-md`} aria-hidden="true">
            <Icon className={`h-5 w-5 ${fill ? 'fill-white' : ''}`} />
          </span>
          <div className="min-w-0">
            <p className="text-base font-bold leading-tight text-slate-900 sm:text-lg">{value}</p>
            <p className="text-xs text-slate-500">{label}</p>
            {note && <p className="text-xs text-slate-400">{note}</p>}
          </div>
        </div>
      ))}
    </div>

    <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
      {FEATURES.map(({ text, color }) => (
        <li key={text} className="flex items-start gap-2 text-sm text-slate-700">
          <CheckCircle2 className={`h-5 w-5 shrink-0 ${color}`} aria-hidden="true" />
          {text}
        </li>
      ))}
    </ul>

    {/* Same three coloured CTAs, now one shape and a lift on hover instead of a scale jump */}
    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <button type="button" onClick={onOpenBrochure} className={`${CTA} bg-brand`}>
        <Download className="h-5 w-5" />
        Download Brochure
      </button>

      <Link
        href="/jobs/placements"
        title="View Placement Success Stories"
        className={`${CTA} bg-sky-600`}
      >
        <Eye className="h-5 w-5" />
        View Placement Stories
      </Link>

      <button type="button" onClick={onOpenVideo} className={`${CTA} bg-violet-600`}>
        <Play className="h-5 w-5 fill-white" />
        Watch CDPL
      </button>
    </div>
  </div>
);

const HomeHeroSection: React.FC = () => {
  // Ref for the form container to handle click-outside
  const formRef = useRef<HTMLDivElement>(null);

  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: ''
  });

  // Error states
  const [fullNameError, setFullNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  // Handle click outside to blur inputs and clear errors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        // If clicking outside the form, blur any active input inside the form
        if (document.activeElement instanceof HTMLElement && formRef.current.contains(document.activeElement)) {
          document.activeElement.blur();
        }
        // Clear all validation errors
        setFullNameError(null);
        setEmailError(null);
        setPhoneError(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Loading and submission states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const goToThankYou = useThankYouRedirect();

  // Brochure modal state
  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);

  // Video modal state
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // YouTube video URL - UPDATE THIS WITH YOUR VIDEO URL
  const videoUrl = 'https://www.youtube.com/watch?v=8kB2wESj1n8'; // Replace YOUR_VIDEO_ID with actual video ID

  // Validation functions
  const validateFullName = (name: string) => {
    const error = validateFullNameLib(name);
    setFullNameError(error);
    return error === null;
  };

  const validateEmail = (email: string) => {
    if (!email) {
      setEmailError('Email Address is required.');
      return false;
    }
    if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      setEmailError('Invalid email format.');
      return false;
    }
    setEmailError(null);
    return true;
  };

  const validatePhoneNumber = (phone: string | undefined) => {
    const error = validatePhone(phone);
    setPhoneError(error);
    return error === null;
  };

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Real-time validation
    if (name === 'fullName') validateFullName(value);
    if (name === 'email') validateEmail(value);
  };

  // Handle phone change
  const handlePhoneChange = (phone: string | undefined) => {
    setFormData(prev => ({
      ...prev,
      phone: phone || ''
    }));
    if (phone) validatePhoneNumber(phone);
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isFullNameValid = validateFullName(formData.fullName);
    const isEmailValid = validateEmail(formData.email);
    const isPhoneValid = validatePhoneNumber(formData.phone);

    if (isFullNameValid && isEmailValid && isPhoneValid) {
      setIsSubmitting(true);
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            source: 'Enquiry Form - Home Hero Section'
          }),
        });

        if (response.ok) {
          console.log('Form submitted successfully');
          setIsSubmitted(true);

          // Reset form
          setFormData({
            fullName: '',
            email: '',
            phone: ''
          });

          // Only once the API has accepted the lead. The failure paths are
          // untouched, so a rejected submit leaves the visitor on the form.
          goToThankYou();
        } else {
          alert('Form submission failed. Please try again.');
        }
      } catch (error) {
        console.error('Network error:', error);
        alert('Network error. Please check your connection and try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const openBrochure = useCallback(() => setIsBrochureModalOpen(true), []);
  const openVideo = useCallback(() => setIsVideoModalOpen(true), []);

  // The original Breadcrumb component
  const Breadcrumb = (
    <nav aria-label="Breadcrumb" className="lg:mb-6 mb-2">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <li className="flex items-center gap-2">
          <Home className="h-4 w-4" />
          <Link href="/" title="Home" className="hover:text-indigo-700 font-semibold text-slate-900 transition-colors">
            Home
          </Link>
        </li>
      </ol>
    </nav>
  );

  // The lead form. Rendered exactly once — the grid below positions it for
  // both breakpoints. It previously appeared in both the mobile and desktop
  // branches, so the whole form (including the phone input and its country
  // metadata) was instantiated twice above the fold, and the shared `formRef`
  // could only ever point at whichever copy mounted last.
  const LeadForm = (
    <div className="sticky top-4 max-w-sm mx-auto lg:ml-auto lg:mr-0">
        <div ref={formRef} className="bg-white/92 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-8">
          {/* Form Header - Catchy and Actionable */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-slate-900">
                Talk to an Advisor
              </h2>
              <div className="flex items-center gap-1 px-3 py-1 bg-emerald-600 rounded-full shadow-sm">
                <span className="text-xs font-bold text-white">FREE</span>
              </div>
            </div>
            <p className="text-sm font-semibold text-brand">
              Get FREE Demo Class Instantly!
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Fill the form below and start learning today
            </p>
          </div>

          {/* Success Message */}
          {isSubmitted && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <div>
                  <div className="text-sm font-semibold text-emerald-900">
                    Thank You!
                  </div>
                  <div className="text-xs text-emerald-700">
                    We&apos;ll contact you within 2 hours.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name Input - TestRiq Style */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  maxLength={35}
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  onBlur={() => validateFullName(formData.fullName)}
                  required
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand focus:outline-none transition-all duration-300 ${fullNameError ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  placeholder="Enter your full name"
                  style={{ color: '#1e293b' }}
                />
              </div>
              {fullNameError && (
                <p className="text-rose-500 text-xs mt-1">{fullNameError}</p>
              )}
            </div>

            {/* Email Input - TestRiq Style */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={() => validateEmail(formData.email)}
                  required
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand focus:outline-none transition-all duration-300 ${emailError ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  placeholder="Enter your email address"
                  style={{ color: '#1e293b' }}
                />
              </div>
              {emailError && (
                <p className="text-rose-500 text-xs mt-1">{emailError}</p>
              )}
            </div>

            {/* Phone Input - TestRiq Style with react-phone-number-input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Mobile Number *
              </label>
              <div className="relative">
                <PhoneInput
                  international
                  limitMaxLength={true}
                  defaultCountry="IN"
                  flagComponent={CustomFlag}
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  onBlur={() => validatePhoneNumber(formData.phone)}
                  className={`${styles['phone-input-container']} ${phoneError ? 'border-rose-500' : ''
                    }`}
                  placeholder="Enter phone number"
                />
              </div>
              {phoneError && (
                <p className="text-rose-500 text-xs mt-1">{phoneError}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-6 bg-brand text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:brightness-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <TrendingUp className="h-5 w-5" />
                  Get Started Now
                </>
              )}
            </button>

            {/* Trust Badges */}
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-center gap-4 text-xs text-slate-600">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Instant Access</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>No Spam</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>100% Secure</span>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
  );

  return (
    <>
      <section className="relative bg-gradient-to-br from-slate-50 via-white to-sky-50 lg:py-4 py-4 overflow-hidden" aria-labelledby="home-heading">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Static gradient orbs (Optimized for Main Thread) */}
          <div
            className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-orange-200 to-orange-100 rounded-full blur-3xl opacity-30 contains-strict"
          />
          <div
            className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-sky-200 to-sky-100 rounded-full blur-3xl opacity-20 contains-strict"
          />
        </div>

        {/* Main Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {Breadcrumb}

          {/*
            One DOM tree serves both breakpoints. Mobile is one column in
            source order: headline, form, details. From `lg` up it is a 7/5
            split: headline and details stacked on the left, the form on the
            right spanning both rows.
          */}
          <div className="grid grid-cols-1 items-start gap-x-10 lg:grid-cols-12">
            <div className="lg:col-span-7 lg:row-start-1">
              {HeroHeadline}
            </div>

            <div className="mt-6 lg:mt-0 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2">
              {LeadForm}
            </div>

            <div className="lg:col-span-7 lg:row-start-2">
              <HeroDetails onOpenBrochure={openBrochure} onOpenVideo={openVideo} />
            </div>
          </div>
        </div>
      </section>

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