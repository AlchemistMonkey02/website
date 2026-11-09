"use client";

import { useState, useEffect } from 'react';

declare global {
  interface Window {
    __VENTURES_CMS__?: {
      pageSlug?: string;
      settings?: Record<string, any>;
      pageContent?: any;
      serviceData?: any;
    };
  }
}

/**
 * React hook to read live CMS data injected by PHP router (window.__VENTURES_CMS__)
 * Falls back seamlessly to the initial build-time data.
 */
export function useCms<T = any>(initialData: T): T {
  const [data, setData] = useState<T>(initialData);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.__VENTURES_CMS__) {
      const cms = window.__VENTURES_CMS__;
      if (cms.pageContent) {
        setData((prev: any) => ({
          ...prev,
          ...cms.pageContent
        }));
      }
    }
  }, []);

  return data;
}

export function useCmsSettings(initialSettings: any = null) {
  const [settings, setSettings] = useState(initialSettings);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.__VENTURES_CMS__?.settings) {
      setSettings(window.__VENTURES_CMS__.settings);
    }
  }, []);

  return settings;
}

