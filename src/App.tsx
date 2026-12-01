/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LeadershipAndVision } from './components/LeadershipAndVision';
import { EducationalPillarsSection } from './components/EducationalPillarsSection';
import { ScheduleAndPortalSection } from './components/ScheduleAndPortalSection';
import { NewsAndContactSection } from './components/NewsAndContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9] text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <LeadershipAndVision />
        <EducationalPillarsSection />
        <ScheduleAndPortalSection />
        <NewsAndContactSection />
      </main>
      <Footer />
    </div>
  );
}
