import React from 'react';
import Hero from '../components/Hero';
import ValuePromise from '../components/ValuePromise';
import Features from '../components/Features';
import Proof from '../components/Proof';
import CTA from '../components/CTA';

interface HomeProps {
  onStartProject: () => void;
}

const Home: React.FC<HomeProps> = ({ onStartProject }) => {
  return (
    <>
      <Hero onStartProject={onStartProject} />
      <ValuePromise />
      <Features />
      <Proof />
      <CTA onStartAssessment={onStartProject} />
    </>
  );
};

export default Home;