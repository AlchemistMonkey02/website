"use client";

import { useState, useEffect, ReactNode } from 'react';
import { X } from 'lucide-react';

export interface FormField {
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
}

export interface StartupModalProps {
  /** Delay in milliseconds before modal opens */
  delayMs?: number;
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
  <div className="text-center w-full">
    <div className="text-[15px] font-bold text-[#1f2937] tracking-tight uppercase">
      EXPERT SUPPORT FOR
    </div>
    <div className="text-[22px] font-bold text-[#1a56db] leading-snug mt-1">
      GOVERNMENT GRANTS <br/> &
    </div>
    <div className="text-[34px] font-serif italic font-extrabold text-[#111827] mt-1 tracking-tight leading-tight">
      Startup Advisory
    </div>
    <div className="text-[15px] font-bold text-[#1f2937] mt-1">
      ACROSS INDIA
    </div>
    
    <div className="inline-block mt-8 px-6 py-3 bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] border border-gray-50 text-[13px] text-gray-600 mx-auto w-[85%]">
      Let our experts help you navigate the path to <br/>
      <span className="text-[#1a56db] font-bold">Business Growth</span>
    </div>
    
    <div className="mt-10 mb-2 inline-block bg-[#e50000] text-white px-6 py-2 text-sm font-bold transform -skew-x-12">
      <span className="block transform skew-x-12">Share your goals</span>
    </div>
    <div className="text-[12px] font-bold text-gray-500 uppercase tracking-wider">
      WITH OUR TEAM <span className="text-[#e50000]">TODAY!</span>
    </div>
  </div>
);

export function StartupModal({
  delayMs = 10000,
  leftPanel,
  title = "Have a question? Need expert support?",
  subtitle = "Just drop us a message, we're here to help you bloom",
  fields = [
    { name: 'name', type: 'text', placeholder: 'Full Name', required: true },
    { name: 'email', type: 'email', placeholder: 'Email', required: true },
    { name: 'phone', type: 'tel', placeholder: 'Phone no.', required: true },
    { name: 'message', type: 'textarea', placeholder: 'Tell us about your business activity...', required: true }
  ],
  submitUrl = '/process.php',
  submitSource = 'Startup Modal (10s)',
  footerText = 'Already a customer ? Get support for your service',
  footerLink = '/contact',
  successTitle = 'Thank you!',
  successMessage = "Your details have been submitted successfully. We'll be in touch soon."
}: StartupModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (delayMs < 0) return; // Allow disabling auto-open by passing negative delay

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [delayMs]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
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
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsOpen(false);
        }, 3000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity animate-in fade-in duration-300">
      <div className="relative w-full max-w-[900px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-500 min-h-[500px]">
        
        {/* Close Button */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 z-10 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4 text-gray-500" />
        </button>

        {/* Left Side - Image/Graphic */}
        <div className="hidden md:flex flex-col items-center justify-center w-[45%] py-12 px-8 bg-[#F4F7FB]">
          {leftPanel || defaultLeftPanel}
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-[55%] p-8 md:p-12 flex flex-col justify-center">
          {!isSubmitted ? (
            <div className="max-w-[400px] w-full mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-[22px] font-bold text-gray-900 mb-1 tracking-tight">
                  {title}
                </h2>
                {subtitle && (
                  <p className="text-gray-500 text-[15px]">
                    {subtitle}
                  </p>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {fields.map((field, index) => (
                  <div key={index}>
                    {field.type === 'textarea' ? (
                      <textarea
                        name={field.name}
                        required={field.required}
                        placeholder={field.placeholder}
                        rows={3}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all placeholder:text-gray-400 text-[15px] resize-none"
                      ></textarea>
                    ) : (
                      <input
                        type={field.type}
                        name={field.name}
                        required={field.required}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all placeholder:text-gray-400 text-[15px]"
                      />
                    )}
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 mt-2 bg-black hover:bg-gray-900 text-white font-medium rounded-xl transition-colors disabled:opacity-70 disabled:cursor-not-allowed text-[15px]"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              </form>

              {footerText && (
                <div className="mt-8 text-center">
                  <a href={footerLink} className="text-[13px] text-gray-500 hover:text-gray-900 transition-colors">
                    {footerText}
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-2 border border-green-100">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{successTitle}</h2>
              <p className="text-gray-500">{successMessage}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
