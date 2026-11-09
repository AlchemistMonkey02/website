"use client";

import React from "react";
import { openServiceKnowMoreModal, ServiceKnowMoreModalData } from "./ServiceKnowMoreModal";

interface ServiceKnowMoreTriggerProps {
  serviceData: ServiceKnowMoreModalData;
  className?: string;
  children: React.ReactNode;
}

export const ServiceKnowMoreTrigger = ({ serviceData, className, children }: ServiceKnowMoreTriggerProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    let currentData = { ...serviceData };

    // Seamless connection to live PHP/SQLite CMS data on window
    if (typeof window !== "undefined" && (window as any).__VENTURES_CMS__?.serviceData) {
      const cms = (window as any).__VENTURES_CMS__.serviceData;
      if (!serviceData.slug || cms.slug === serviceData.slug) {
        if (cms.title) currentData.title = cms.title;
        if (cms.subtitle) currentData.subtitle = cms.subtitle;
        if (cms.description) currentData.description = cms.description;
        if (cms.pricing) currentData.pricing = cms.pricing;
        if (cms.brochure_pdf_url) currentData.pdfUrl = cms.brochure_pdf_url;
        if (cms.brochure_pdf_name) currentData.pdfName = cms.brochure_pdf_name;
        if (cms.documents && Array.isArray(cms.documents) && cms.documents.length > 0) {
          currentData.documents = cms.documents;
        }
      }
    }

    openServiceKnowMoreModal(currentData);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      data-know-more-trigger
    >
      {children}
    </button>
  );
};
