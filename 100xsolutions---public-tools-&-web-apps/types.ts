import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // Icon name reference
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'E-commerce' | 'PWA' | 'Custom Web';
  description: string;
  imageUrl: string;
  demoComponent: React.ReactNode; // The "live" component to render
}