/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Space {
  id: string;
  name: string;
  description: string;
  image: string;
  features: string[];
}

export interface Modality {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  benefits: string[];
  schedule: string;
}

export interface Plan {
  id: string;
  name: string;
  priceMonthly: number;
  priceSemiannual: number;
  priceAnnual: number;
  badge?: string;
  description: string;
  benefits: string[];
  notIncluded?: string[];
  popular?: boolean;
}

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  likes: number;
  commentsCount: number;
  comments: { user: string; text: string }[];
  date: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  achievement: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  image: string;
  certification: string;
  bio: string;
}

