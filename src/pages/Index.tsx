
import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import InteractiveDemo from '@/components/InteractiveDemo';
import TestimonialsSection from '@/components/TestimonialsSection';
import InvestmentMetrics from '@/components/InvestmentMetrics';
import TechStackShowcase from '@/components/TechStackShowcase';
import EnhancedRoadmap from '@/components/EnhancedRoadmap';
import PreviewSection from '@/components/PreviewSection';
import ContributorsSection from '@/components/ContributorsSection';
import DownloadSection from '@/components/DownloadSection';
import Footer from '@/components/Footer';
import StarField from '@/components/StarField';

const Index = () => {
  return (
    <div className="bg-space-deeper-purple min-h-screen overflow-hidden">
      <StarField />
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <InteractiveDemo />
      <TestimonialsSection />
      <PreviewSection />
      <InvestmentMetrics />
      <TechStackShowcase />
      <EnhancedRoadmap />
      <ContributorsSection />
      <DownloadSection />
      <Footer />
    </div>
  );
};

export default Index;
