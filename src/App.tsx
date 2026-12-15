import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { VisionMission } from './sections/VisionMission'
import { CompanyOverview } from './sections/CompanyOverview'
import { CompanyHistory } from './sections/CompanyHistory'
import { BusinessAreas } from './sections/BusinessAreas'
import { CoreCompetencies } from './sections/CoreCompetencies'
import { Achievements } from './sections/Achievements'
import { GlobalNetwork } from './sections/GlobalNetwork'
import { QualityCertification } from './sections/QualityCertification'
import { Closing } from './sections/Closing'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>

      <Navbar />

      <main id="main-content" className="stacked-stack">
        <Hero />
        <VisionMission />
        <CompanyOverview />
        <CompanyHistory />
        <BusinessAreas />
        <CoreCompetencies />
        <Achievements />
        <GlobalNetwork />
        <QualityCertification />
        <Closing />
      </main>
    </div>
  )
}
