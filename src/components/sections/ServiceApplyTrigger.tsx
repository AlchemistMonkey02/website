"use client";

import React from "react";
import { openServiceApplyModal, ServiceApplyModalData } from "./ServiceApplyModal";

interface ServiceApplyTriggerProps {
  serviceData: ServiceApplyModalData;
  className?: string;
  children: React.ReactNode;
}

export const ServiceApplyTrigger = ({ serviceData, className, children }: ServiceApplyTriggerProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    let currentData = { ...serviceData };

    // Connect to live CMS data from PHP server
    if (typeof window !== "undefined" && (window as any).__VENTURES_CMS__?.serviceData) {
      const cms = (window as any).__VENTURES_CMS__.serviceData;
      if (!serviceData.serviceSlug || cms.slug === serviceData.serviceSlug) {
        if (cms.title) currentData.serviceTitle = cms.title;
        if (cms.pricing) currentData.pricing = cms.pricing;
        if (cms.category) currentData.category = cms.category;
      }
    }

    openServiceApplyModal(currentData);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      data-apply-trigger
    >
      {children}
    </button>
  );
};
