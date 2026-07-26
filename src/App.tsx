/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import HowItWorks from './components/HowItWorks';
import Security from './components/Security';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation />
      <main>
        <Hero />
        <Benefits />
        <HowItWorks />
        <Security />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

