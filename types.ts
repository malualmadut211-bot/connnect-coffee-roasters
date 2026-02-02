import React from 'react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'coffee' | 'tea' | 'bakery' | 'specialty';
  image?: string;
  isPopular?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface ServiceFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}