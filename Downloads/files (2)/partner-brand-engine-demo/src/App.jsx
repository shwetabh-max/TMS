import { useState } from 'react'
import { StatusBar } from './ui.jsx'
import { LaunchJourney, BrandHub, Analytics, Reviews, Updates, IntroStudio, AiOffice, GmbManager } from './screens/partner.jsx'
import { PublicPage, CityHub } from './screens/customer.jsx'

const SCREENS = [
  { id: 'launch', label: 'Launch Journey', group: 'Partner app', C: LaunchJourney, note: 'Guided onboarding — 6 steps to go live on Google, then the weekly follow-up rhythm.' },
  { id: 'hub', label: 'Brand Hub', group: 'Partner app', C: BrandHub, note: 'My Brand v2 — Brand Pulse score, one next-best-action, daily stats. The DAU driver.' },
  { id: 'analytics', label: 'Analytics & Leads', group: 'Partner app', C: Analytics, note: 'Lead inbox with masked-call recordings and the search queries that found you.' },
  { id: 'reviews', label: 'Reviews & Drip', group: 'Partner app', C: Reviews, note: 'One-tap review asks with auto-reminders, caps, and milestone gamification.' },
  { id: 'updates', label: 'Updates Feed', group: 'Partner app', C: Updates, note: 'HQ tiles auto-drafted + own posts, with AI moderation states (incl. address safety).' },
  { id: 'intro', label: 'AI Intro Studio', group: 'Partner app', C: IntroStudio, note: 'Tone picker — 6 voices, grounded facts only, Hindi auto-variant.' },
  { id: 'office', label: 'AI Office', group: 'Partner app', C: AiOffice, note: '“A free 3-person call center”: sourcing, advisory, service executives.' },
  { id: 'gmb', label: 'Google Business', group: 'Partner app', C: GmbManager, note: 'Phase 2 preview — photo checklist, video verification, RM calling campaign.' },
  { id: 'page', label: 'Advisor Page', group: 'Customer view', C: PublicPage, note: 'The public SEO page — plans by product line, city pulse, claim stories, guides widget, call-first CTAs, locality only (no door address).' },
  { id: 'cityhub', label: 'City Hub', group: 'Customer view', C: CityHub, note: 'The lattice page that ranks for “insurance agent in <city>” queries.' },
]

export default function App() {
  const [active, setActive] = useState('launch')
  const screen = SCREENS.find((s) => s.id === active)
  const Comp = screen.C
  const groups = ['Partner app', 'Customer view']

  return (
    <div className="min-h-screen bg-[#0d2d55] flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-6 lg:gap-10 px-4 py-6 lg:py-10">
      <div className="w-full lg:w-80 flex flex-col gap-4 lg:justify-center shrink-0">
        <div>
          <img src="/brand/pbpartners-logo.svg" alt="PBPartners" className="h-10 bg-white rounded-lg px-2.5 py-1.5 w-fit" />
          <h1 className="font-display font-bold text-white text-[22px] leading-tight mt-4">Partner Brand Engine</h1>
          <p className="text-blue-200 text-[13px] mt-1.5 leading-relaxed">Interactive demo · v2 of the My Brand surface. Pick a screen — everything inside the phone is tappable.</p>
        </div>
        {groups.map((g) => (
          <div key={g}>
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-300 mb-1.5">{g}</p>
            <div className="flex flex-wrap gap-1.5">
              {SCREENS.filter((s) => s.group === g).map((s) => (
                <button key={s.id} onClick={() => setActive(s.id)}
                  className={`cursor-pointer text-[12.5px] font-semibold px-3 py-1.5 rounded-full transition-colors ${active === s.id ? 'bg-[#0065ff] text-white' : 'bg-white/10 text-blue-100 hover:bg-white/20'}`}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="bg-white/10 rounded-2xl p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-blue-300">This screen</p>
          <p className="text-[12.5px] text-white leading-relaxed mt-1">{screen.note}</p>
        </div>
      </div>

      <div className="shrink-0 self-center">
        <div className="bg-[#081a33] rounded-[52px] p-[10px] shadow-2xl" style={{ width: 392 }}>
          <div className="bg-canvas rounded-[42px] overflow-hidden relative">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#081a33] rounded-full z-30" aria-hidden="true" />
            <StatusBar />
            <div className="h-[708px] overflow-y-auto no-scrollbar flex flex-col bg-canvas" key={active}>
              <div className="flex-1 flex flex-col"><Comp go={setActive} /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
