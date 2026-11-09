"use client";

import { useState, useEffect, ReactNode } from 'react';
import { X, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export interface FormField {
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
}

export interface StartupModalProps {
  settings?: any;
  /** Delay in milliseconds before modal opens */
  delayMs?: number;
  /** Only open on the first visit to the website on this system/browser */
  firstVisitOnly?: boolean;
  /** Storage key to remember if the modal was seen or dismissed */
  storageKey?: string;
  /** Custom content for the left panel. If omitted, shows the default incubation centers design */
  leftPanel?: ReactNode;
  /** Main title above the form */
  title?: string;
  /** Subtitle text below the title */
  subtitle?: string;
  /** Array of form fields to render */
  fields?: FormField[];
  /** URL endpoint to submit the form data to */
  submitUrl?: string;
  /** Source string to include in form submission data */
  submitSource?: string;
  /** Text for the link below the form */
  footerText?: string;
  /** URL for the link below the form */
  footerLink?: string;
  /** Title to show after successful submission */
  successTitle?: string;
  /** Message to show after successful submission */
  successMessage?: string;
}

const defaultLeftPanel = (
  <div className="relative z-10 flex flex-col justify-between h-full p-8 md:p-10 text-white w-full">
    {/* Ambient Glows */}
    <div className="absolute -top-16 -left-16 w-48 h-48 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

    <div>
      {/* Executive Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-6 shadow-sm">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-300 font-heading">
          Executive Advisory Session
        </span>
      </div>

      <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug font-heading">
        Accelerate Your <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-sky-200 to-white">
          Venture & IT Scale
        </span>
      </h3>

      <p className="text-slate-300 text-sm mt-3 leading-relaxed font-body">
        Get direct strategic guidance from senior consultants on enterprise IT, AI automation, and non-dilutive government grants.
      </p>

      {/* Honest Value Highlights */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        <div className="p-3.5 rounded-xl bg-white/[0.07] border border-white/10 backdrop-blur-sm">
          <div className="text-base font-bold text-white font-heading">1-on-1 Guidance</div>
          <div className="text-[11px] text-slate-300">Dedicated Scheme Advisor</div>
        </div>
        <div className="p-3.5 rounded-xl bg-white/[0.07] border border-white/10 backdrop-blur-sm">
          <div className="text-base font-bold text-white font-heading">Zero Jargon</div>
          <div className="text-[11px] text-slate-300">Clear & Transparent Steps</div>
        </div>
      </div>
    </div>

    {/* Trust Footer */}
    <div className="pt-6 border-t border-white/10 mt-6 flex items-center gap-2 text-xs text-slate-300">
      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
      <span>100% Confidential • Direct Consultant Callback</span>
    </div>
  </div>
);

export function StartupModal({
  settings,
  delayMs = 1500,
  firstVisitOnly = true,
  storageKey = 'venturesnodes_startup_modal_shown',
  leftPanel,
  title = "Request Strategic Advisory",
  subtitle = "Discuss your technology roadmap and funding goals with our consultants.",
  fields = [
    { name: 'name', type: 'text', placeholder: 'Full Name', required: true },
    { name: 'email', type: 'email', placeholder: 'Work / Official Email', required: true },
    { name: 'phone', type: 'tel', placeholder: 'Phone / WhatsApp No.', required: true },
    { name: 'message', type: 'textarea', placeholder: 'Briefly describe your venture or IT requirement...', required: true }
  ],
  submitUrl = '/process.php',
  submitSource = 'Startup Modal (Strategic Advisory)',
  footerText = 'Need immediate support? Contact our enterprise desk directly',
  footerLink = '/contact',
  successTitle = 'Consultation Requested!',
  successMessage = "Your briefing has been received. Our senior consultant will review your profile and reach out within 24 business hours."
}: StartupModalProps) {
  const modalTitle = settings?.modal_title || title;
  const modalSubtitle = settings?.modal_subtitle || subtitle;
  const modalDelay = settings?.modal_delay_ms ? parseInt(settings.modal_delay_ms) : delayMs;
  const modalBtn = settings?.modal_cta_text;
  const isModalEnabled = settings?.modal_enabled !== '0';

  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const markAsSeen = () => {
    if (firstVisitOnly && typeof window !== 'undefined') {
      try {
        localStorage.setItem(storageKey, 'true');
      } catch (err) {
        console.error('Error updating localStorage:', err);
      }
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    markAsSeen();
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!isModalEnabled) return;
    if (modalDelay < 0) return;

    if (firstVisitOnly) {
      try {
        const hasSeen = localStorage.getItem(storageKey);
        if (hasSeen === 'true') {
          return;
        }
      } catch (err) {
        console.error('Error reading localStorage:', err);
      }
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, modalDelay);

    return () => clearTimeout(timer);
  }, [modalDelay, isModalEnabled, firstVisitOnly, storageKey]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    const formData = new FormData(e.currentTarget);
    const data: Record<string, any> = {
      source: submitSource
    };

    // Dynamically collect all fields defined in props
    fields.forEach(field => {
      data[field.name] = formData.get(field.name);
    });

    try {
      const response = await fetch(submitUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(data),
      });

      let result: any = null;
      try {
        result = await response.json();
      } catch {
        // Response was not JSON
      }

      if (response.ok && (result === null || result.success !== false)) {
        setIsSubmitted(true);
        markAsSeen();
        setTimeout(() => {
          setIsOpen(false);
        }, 3500);
      } else {
        setError(result?.message || 'Failed to submit details. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md transition-opacity animate-in fade-in duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="relative w-full max-w-[940px] bg-white rounded-3xl shadow-[0_25px_70px_rgba(7,13,30,0.35)] overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-500 min-h-[520px] border border-slate-100">
        
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-slate-100/80 hover:bg-slate-200 text-slate-500 hover:text-slate-800 rounded-full transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Side - Executive Panel */}
        <div className="hidden md:flex flex-col items-center justify-center w-[44%] bg-[linear-gradient(135deg,rgba(4,147,177,0.7)_0%,#0E173C_45%,#252122_100%)] relative overflow-hidden">
          {leftPanel || defaultLeftPanel}
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-[56%] p-8 md:p-10 flex flex-col justify-center bg-white">
          {!isSubmitted ? (
            <div className="max-w-[420px] w-full mx-auto">
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-1.5 w-6 bg-primary rounded-full" />
                  <span className="text-[12px] font-bold uppercase tracking-wider text-primary font-heading">VenturesNodes Advisory</span>
                </div>
                <h2 className="text-[24px] font-bold text-slate-900 tracking-tight font-heading leading-tight">
                  {modalTitle}
                </h2>
                {modalSubtitle && (
                  <p className="text-slate-500 text-[14px] mt-1.5 leading-relaxed font-body">
                    {modalSubtitle}
                  </p>
                )}
              </div>

              {error && (
                <div className="mb-4 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl text-center">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {fields.map((field, index) => (
                  <div key={index}>
                    {field.type === 'textarea' ? (
                      <textarea
                        name={field.name}
                        required={field.required}
                        placeholder={field.placeholder}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-sky-100 outline-none transition-all placeholder:text-slate-400 text-[14px] text-slate-800 resize-none font-body bg-slate-50/50 hover:bg-white focus:bg-white"
                      ></textarea>
                    ) : (
                      <input
                        type={field.type}
                        name={field.name}
                        required={field.required}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-sky-100 outline-none transition-all placeholder:text-slate-400 text-[14px] text-slate-800 font-body bg-slate-50/50 hover:bg-white focus:bg-white"
                      />
                    )}
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 mt-2 btn-primary !rounded-xl !text-[15px] !w-full flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Scheduling Consultation...</span>
                    </>
                  ) : (
                    <>
                      <span>Book Free Advisory Call</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {footerText && (
                <div className="mt-5 text-center">
                  <a href={footerLink} className="text-[12px] text-slate-500 hover:text-primary transition-colors font-body">
                    {footerText} →
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 border border-emerald-100 shadow-sm">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 font-heading">{successTitle}</h2>
              <p className="text-slate-600 text-sm max-w-sm font-body leading-relaxed">{successMessage}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
