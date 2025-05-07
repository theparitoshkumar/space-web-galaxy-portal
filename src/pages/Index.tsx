
import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import PreviewSection from '@/components/PreviewSection';
import ContributorsSection from '@/components/ContributorsSection';
import RoadmapSection from '@/components/RoadmapSection';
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
      <PreviewSection />
      <ContributorsSection />
      <RoadmapSection />
      <DownloadSection />
      <Footer />
    </div>
  );
};

export default Index;
