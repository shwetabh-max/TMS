import { useState } from 'react'
import { agent, reviews, faqs, cityAgents, otherCities } from '../data.js'
import { Card, Chip, Stars, Avatar, BtnPrimary } from '../ui.jsx'
import { Phone, Wa, Chevron, Check, Pin, Play, Mic, Star, Gicon } from '../icons.jsx'

function SiteHeader() {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-line sticky top-0 z-20">
      <img src="/brand/pbpartners-logo.svg" alt="PBPartners" className="h-7" />
      <Chip tone="blue">Advisor page</Chip>
    </div>
  )
}

const CarIc = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0065ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11"/><path d="M3 16v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3"/><circle cx="7" cy="16" r="1.6"/><circle cx="17" cy="16" r="1.6"/></svg>
const BikeIc = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0065ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="5.5" cy="17" r="3.2"/><circle cx="18.5" cy="17" r="3.2"/><path d="M8 17l3-7h4l3.5 7M11 10L9.5 7H7"/></svg>
const TruckIc = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0065ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="1" y="6" width="13" height="10" rx="1"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="6" cy="18.5" r="1.8"/><circle cx="17.5" cy="18.5" r="1.8"/></svg>
const HeartIc = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0065ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21C7 16.5 3 13.3 3 9.3A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 9 2.7c0 4-4 7.2-9 11.7z"/></svg>
const UmbIc = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0065ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2a9.5 9.5 0 0 1 9.5 9.5H2.5A9.5 9.5 0 0 1 12 2zM12 11.5V19a2 2 0 0 0 4 0"/></svg>

const products = [
  { label: 'Car', I: CarIc }, { label: 'Two Wheeler', I: BikeIc }, { label: 'Commercial', I: TruckIc }, { label: 'Health', I: HeartIc }, { label: 'Life', I: UmbIc },
]

/* ---------- 8. PUBLIC BRAND PAGE ---------- */
export function PublicPage({ go }) {
  const [openFaq, setOpenFaq] = useState(0)
  return (
    <>
      <SiteHeader />
      <div className="text-[10.5px] text-sub px-4 pt-2.5">Advisors › Uttarakhand › <button onClick={() => go('cityhub')} className="cursor-pointer text-brand font-semibold">Haldwani</button> › Rohit Sharma</div>

      <div className="px-4 pt-3 pb-4 bg-white">
        <div className="flex items-start gap-3.5">
          <div className="relative">
            <Avatar name={agent.name} size={64} />
            <span className="absolute -bottom-1 -right-1 bg-wa rounded-full p-1 border-2 border-white"><Check size={10} className="text-white" /></span>
          </div>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-[19px] text-navy leading-tight">{agent.name}</h1>
            <p className="text-[11px] text-sub mt-0.5">PBPartners Certified Advisor · {agent.posp}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star size={13} /><span className="text-[12.5px] font-bold text-ink">{agent.rating}</span>
              <span className="text-[11px] text-sub">({agent.reviewCount} reviews)</span>
            </div>
          </div>
        </div>
        <div className="flex items-start gap-1.5 mt-3 bg-tint rounded-xl px-3 py-2">
          <Pin size={13} className="text-brand shrink-0 mt-0.5" />
          <p className="text-[11.5px] text-ink leading-snug">{agent.locality}, {agent.city} · <span className="text-sub">serves all of {agent.city} on call</span></p>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          <Chip tone="gray">{agent.expYears} yrs experience</Chip>
          <Chip tone="gray">{agent.policiesBand} policies</Chip>
          <Chip tone="gold">{agent.clubTier}</Chip>
          <Chip tone="green">Replies in ~5 min</Chip>
        </div>
        <div className="mt-3.5">
          <BtnPrimary className="flex items-center justify-center gap-2"><Phone size={16} /> Call {agent.firstName} — free</BtnPrimary>
          <p className="text-center text-[10px] text-sub mt-1.5">Free call via PBPartners · your number stays private</p>
          <button className="cursor-pointer w-full mt-2 border-2 border-wa text-wa font-semibold rounded-xl text-[13.5px] py-2.5 flex items-center justify-center gap-2 active:bg-green-50 transition-colors"><Wa size={16} /> WhatsApp</button>
        </div>
      </div>

      <div className="px-4 py-4 bg-tint">
        <h2 className="font-display font-semibold text-[14px] text-ink mb-2.5">I can help you with</h2>
        <div className="grid grid-cols-5 gap-1.5">
          {products.map(({ label, I }) => (
            <div key={label} className="bg-white rounded-xl py-2.5 flex flex-col items-center gap-1.5 border border-line">
              <I />
              <span className="text-[9px] font-semibold text-ink text-center leading-tight px-0.5">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        <h2 className="font-display font-semibold text-[14px] text-ink mb-1.5">About {agent.firstName}</h2>
        <p className="text-[12.5px] text-ink leading-relaxed">Hi, I am Rohit — your insurance friend in {agent.city}! From your first bike to your family’s health cover, I have spent {agent.expYears} years making insurance simple for {agent.policiesBand} neighbours like you. I speak {agent.languages.join(', ')} — talk to me in the language you think in.</p>
      </div>

      <div className="px-4 py-4 bg-tint">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="font-display font-semibold text-[14px] text-ink">Customer reviews</h2>
          <span className="flex items-center gap-1 text-[12px] font-bold text-ink"><Star size={13} /> {agent.rating} · {agent.reviewCount}</span>
        </div>
        {reviews.slice(0, 2).map((r, i) => (
          <Card key={r.name} className="p-3 mb-2">
            <div className="flex items-center gap-2.5">
              <Avatar name={r.name} size={30} i={i} />
              <div className="flex-1"><p className="text-[12px] font-semibold text-ink">{r.name}</p><div className="flex items-center gap-1.5"><Stars n={r.stars} size={10} /><span className="text-[9.5px] text-sub">{r.when}</span></div></div>
              <Chip tone="green"><Check size={10} /> Verified buyer</Chip>
            </div>
            {r.voice ? (
              <div className="mt-2 flex items-center gap-2 bg-tint rounded-xl px-3 py-2">
                <span className="w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center shrink-0"><Play size={9} /></span>
                <Mic size={12} className="text-brand shrink-0" />
                <p className="text-[11.5px] text-ink italic">“{r.text}”</p>
              </div>
            ) : <p className="text-[12px] text-ink mt-2 leading-snug">“{r.text}”</p>}
          </Card>
        ))}
        <button className="cursor-pointer w-full text-center text-[12px] font-semibold text-brand py-1">See all {agent.reviewCount} reviews</button>
      </div>

      <div className="px-4 py-4">
        <h2 className="font-display font-semibold text-[14px] text-ink mb-2.5">Updates from {agent.firstName}</h2>
        <Card className="p-3 mb-2">
          <Chip tone="gold">Milestone</Chip>
          <p className="text-[12.5px] text-ink mt-1.5 leading-snug"><span className="font-semibold">{agent.name}</span> crossed {agent.policiesBand} policies served in {agent.city} — thank you for the trust!</p>
          <p className="text-[10px] text-sub mt-1.5">2 days ago</p>
        </Card>
        <Card className="p-3">
          <Chip tone="blue">PB Update</Chip>
          <p className="text-[12.5px] text-ink mt-1.5 leading-snug">Third-party premium rates revised from 1 July — renew early to lock your quote.</p>
          <p className="text-[10px] text-sub mt-1.5">4 days ago</p>
        </Card>
      </div>

      <div className="px-4 py-4 bg-tint">
        <h2 className="font-display font-semibold text-[14px] text-ink mb-2.5">Common questions in {agent.city}</h2>
        {faqs.map((f, i) => (
          <Card key={f.q} className="mb-2 overflow-hidden">
            <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="cursor-pointer w-full flex items-center gap-2 p-3 text-left">
              <p className="text-[12.5px] font-semibold text-ink flex-1 leading-snug">{f.q}</p>
              <Chevron size={14} className={`text-sub shrink-0 transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
            </button>
            {openFaq === i && <p className="text-[12px] text-sub px-3 pb-3 leading-relaxed -mt-1">{f.a}</p>}
          </Card>
        ))}
      </div>

      <div className="px-4 py-4 pb-20">
        <h2 className="font-display font-semibold text-[14px] text-ink mb-2">More advisors in {agent.city}</h2>
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4">
          {cityAgents.slice(1, 4).map((a, i) => (
            <button key={a.name} onClick={() => go('cityhub')} className="cursor-pointer shrink-0 w-36 bg-white border border-line rounded-2xl p-3 text-left active:bg-tint transition-colors">
              <Avatar name={a.name} size={34} i={i + 1} />
              <p className="text-[12px] font-semibold text-ink mt-2 leading-tight">{a.name}</p>
              <p className="text-[10px] text-sub mt-0.5">{a.area}</p>
              <p className="text-[10.5px] font-bold text-ink mt-1 flex items-center gap-1"><Star size={10} /> {a.rating} <span className="font-normal text-sub">({a.reviews})</span></p>
            </button>
          ))}
        </div>
      </div>

      <div className="sticky bottom-0 z-20 bg-white border-t border-line px-4 py-2.5 flex gap-2">
        <BtnPrimary className="flex-1 flex items-center justify-center gap-2 !py-2.5"><Phone size={15} /> Call now — free</BtnPrimary>
        <button className="cursor-pointer w-12 border-2 border-wa text-wa rounded-xl flex items-center justify-center active:bg-green-50" aria-label="WhatsApp"><Wa size={17} /></button>
      </div>
    </>
  )
}

/* ---------- 9. CITY HUB ---------- */
export function CityHub({ go }) {
  const [cat, setCat] = useState('All')
  return (
    <>
      <SiteHeader />
      <div className="text-[10.5px] text-sub px-4 pt-2.5">Advisors › Uttarakhand › Haldwani</div>
      <div className="px-4 pt-2 pb-3">
        <h1 className="font-display font-bold text-[19px] text-navy leading-tight">Insurance Advisors in Haldwani</h1>
        <p className="text-[11.5px] text-sub mt-1">12 PBPartners-certified advisors · 4.8 average rating · plans from 51+ insurers</p>
      </div>

      <div className="px-4">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 pb-3">
          {['All', 'Car', 'Two Wheeler', 'Health', 'Life', 'Commercial'].map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`cursor-pointer shrink-0 text-[12px] font-semibold px-3.5 py-1.5 rounded-full border transition-colors ${cat === c ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-line active:bg-tint'}`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="px-4 pb-2">
        {cityAgents.map((a, i) => (
          <Card key={a.name} className="p-3 mb-2">
            <div className="flex items-center gap-3">
              <Avatar name={a.name} size={44} i={i} />
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-semibold text-ink flex items-center gap-1.5">{a.name} {a.tier === 'Gold' || a.tier === 'Platinum' ? <Chip tone="gold">{a.tier}</Chip> : null}</p>
                <p className="text-[11px] text-sub mt-0.5">{a.area} · {a.lobs}</p>
                <p className="text-[11px] font-bold text-ink mt-0.5 flex items-center gap-1"><Star size={11} /> {a.rating} <span className="font-normal text-sub">({a.reviews} reviews)</span></p>
              </div>
              <div className="flex flex-col gap-1.5 shrink-0">
                <button onClick={() => i === 0 && go('page')} className="cursor-pointer bg-brand active:bg-brand-dark text-white text-[11.5px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 transition-colors"><Phone size={11} /> Call</button>
                <button onClick={() => i === 0 && go('page')} className="cursor-pointer text-brand text-[11px] font-semibold text-center">View page</button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="px-4 py-3 bg-tint">
        <h2 className="font-display font-semibold text-[13.5px] text-ink mb-1.5">Insurance in Haldwani</h2>
        <p className="text-[11.5px] text-sub leading-relaxed">Haldwani's PBPartners advisors served 2,400+ families last year across motor, health and life insurance. Two wheeler renewals are the most requested service, followed by family health cover. Every advisor compares plans from 51+ insurers and supports you at claim time — on call, in your language.</p>
      </div>

      <div className="px-4 py-4 pb-6">
        <h2 className="font-display font-semibold text-[13.5px] text-ink mb-2">Nearby cities</h2>
        <div className="flex flex-wrap gap-1.5">
          {otherCities.map((c) => <span key={c} className="text-[12px] font-semibold text-brand bg-white border border-line rounded-full px-3 py-1.5">Advisors in {c}</span>)}
        </div>
      </div>
    </>
  )
}
