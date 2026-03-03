import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  image: string;
  link?: string;
  content?: {
    mainText: string;
    sections: {
      title: string;
      text: string;
    }[];
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
}