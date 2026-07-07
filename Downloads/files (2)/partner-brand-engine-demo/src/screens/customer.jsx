import { useState } from 'react'
import { agent, reviews, faqs, cityAgents, otherCities, planSections, articles, cityPulse, claimStories } from '../data.js'
import { Card, Chip, Stars, Avatar, BtnPrimary, Icon, IconWell, Eyebrow } from '../ui.jsx'
import { Wa } from '../icons.jsx'

function SiteHeader() {
  return (
    <div className="flex items-center justify-between px-4 py-3 glass sticky top-0 z-20">
      <img src="/brand/pbpartners-logo.svg" alt="PBPartners" className="h-7" />
      <Chip tone="blue">Advisor page</Chip>
    </div>
  )
}

function H2({ children, sub }) {
  return (
    <div className="mb-3">
      <h2 className="font-display font-extrabold text-[17px] text-ink tracking-tight leading-snug">{children}</h2>
      {sub && <p className="text-[11.5px] text-sub mt-0.5">{sub}</p>}
    </div>
  )
}

/* ---------- 8. PUBLIC BRAND PAGE ---------- */
export function PublicPage({ go }) {
  const [openFaq, setOpenFaq] = useState(0)
  const [lob, setLob] = useState(0)
  const sec = planSections[lob]
  return (
    <>
      <SiteHeader />
      <div className="text-[10.5px] text-sub px-4 pt-2.5">Advisors › Uttarakhand › <button onClick={() => go('cityhub')} className="cursor-pointer text-brand font-bold">Haldwani</button> › Rohit Sharma</div>

      {/* Hero */}
      <div className="px-4 pt-3">
        <Card tone="hero" className="p-4">
          <div className="flex items-start gap-3.5">
            <div className="relative">
              <Avatar name={agent.name} size={64} />
              <span className="absolute -bottom-1 -right-1 bg-grow rounded-full p-1 border-2 border-white text-white flex"><Icon name="check" size={11} /></span>
            </div>
            <div className="min-w-0">
              <h1 className="font-display font-extrabold text-[21px] text-navy leading-tight tracking-tight">{agent.name}</h1>
              <p className="text-[11px] text-sub mt-0.5">PBPartners Certified Advisor · {agent.posp}</p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <Stars n={5} size={13} />
                <span className="text-[12.5px] font-bold text-ink">{agent.rating}</span>
                <span className="text-[11px] text-sub">({agent.reviewCount} reviews)</span>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2 mt-3.5 bg-cont-low rounded-2xl px-3.5 py-2.5">
            <Icon name="location_on" size={15} className="text-brand shrink-0 mt-0.5" />
            <p className="text-[11.5px] text-body leading-snug">{agent.locality}, {agent.city} · <span className="text-sub">serves all of {agent.city} on call</span></p>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            <Chip tone="gray">{agent.expYears} yrs experience</Chip>
            <Chip tone="gray">{agent.policiesBand} policies</Chip>
            <Chip tone="gold">{agent.clubTier}</Chip>
          </div>
          <div className="mt-4">
            <BtnPrimary className="flex items-center justify-center gap-2"><Icon name="call" size={17} fill /> Call {agent.firstName} — free</BtnPrimary>
            <p className="text-center text-[10.5px] text-sub mt-1.5 flex items-center justify-center gap-1"><Icon name="lock" size={11} /> Your number stays private · replies in ~5 min</p>
            <button className="cursor-pointer w-full mt-2 bg-grow-chip/70 active:bg-grow-chip text-grow font-bold rounded-full text-[13.5px] py-3 flex items-center justify-center gap-2 transition-colors"><Wa size={16} /> WhatsApp {agent.firstName}</button>
          </div>
        </Card>
      </div>

      {/* City pulse — auto-refreshed monthly, unique per city (freshness signal) */}
      <div className="px-4 mt-5">
        <Card tone="low" className="p-4">
          <div className="flex items-center justify-between mb-2.5">
            <Eyebrow>{agent.city} insurance pulse</Eyebrow>
            <Chip tone="blue">{cityPulse.month}</Chip>
          </div>
          <div className="flex flex-col gap-2.5">
            {cityPulse.rows.map((r) => (
              <div key={r.text} className="flex items-start gap-2.5">
                <Icon name={r.icon} size={16} className="text-brand shrink-0 mt-0.5" />
                <p className="text-[12px] text-body leading-snug">{r.text}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Plans — HDFC-grade product depth, personal framing */}
      <div className="px-4 mt-6">
        <H2 sub={`Compared across 51+ insurers · recommended from PB-approved plans`}>What {agent.firstName} can arrange</H2>
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 pb-2">
          {planSections.map((p, i) => (
            <button key={p.lob} onClick={() => setLob(i)}
              className={`cursor-pointer shrink-0 flex items-center gap-1.5 text-[12px] font-semibold px-3.5 py-2 rounded-full transition-colors ${lob === i ? 'bg-navy text-white' : 'bg-cont-low text-body active:bg-cont'}`}>
              <Icon name={p.icon} size={15} /> {p.lob}
            </button>
          ))}
        </div>
        <Card tone="hero" className="p-4 mt-1">
          <div className="flex items-center gap-3">
            <IconWell name={sec.icon} color={sec.color} size={44} />
            <div>
              <p className="font-display font-bold text-[15px] text-ink tracking-tight">{sec.lob} insurance</p>
              <p className="text-[11px] text-sub mt-0.5">{sec.plans.length} plan types via {agent.firstName}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {sec.plans.map((pl) => <Chip key={pl} tone="gray">{pl}</Chip>)}
          </div>
          <div className="mt-3 bg-cont-low rounded-2xl px-3.5 py-2.5 flex gap-2">
            <Icon name="tips_and_updates" size={15} className="text-gold shrink-0 mt-0.5" />
            <p className="text-[11.5px] text-body leading-snug">{sec.hook}</p>
          </div>
          <button className="cursor-pointer mt-3 w-full bg-brand/10 active:bg-brand/20 text-brand font-bold rounded-full text-[13px] py-2.5 flex items-center justify-center gap-1.5 transition-colors">
            <Icon name="call" size={15} /> Ask about {sec.lob.toLowerCase()} plans
          </button>
        </Card>
      </div>

      {/* Claim stories — social proof no competitor page has */}
      <div className="px-4 mt-6">
        <H2 sub="Real claims, verified by PBPartners">Claims {agent.firstName} stood by</H2>
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4">
          {claimStories.map((c) => (
            <Card key={c.amount} tone="low" className="p-3.5 shrink-0 w-56">
              <p className="font-display font-extrabold text-[22px] text-grow tracking-tight leading-none">{c.amount}</p>
              <p className="text-[12px] font-semibold text-ink mt-1.5 leading-snug">{c.type}</p>
              <p className="text-[11px] text-sub mt-0.5">{c.insurer} · {c.when}</p>
              <Chip tone="green" className="mt-2"><Icon name="verified" size={12} /> PB verified</Chip>
            </Card>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-extrabold text-[17px] text-ink tracking-tight">Customer reviews</h2>
          <span className="flex items-center gap-1 text-[12.5px] font-bold text-ink"><Icon name="star" size={14} fill style={{ color: '#f5a623' }} /> {agent.rating} · {agent.reviewCount}</span>
        </div>
        <div className="flex flex-col gap-2">
          {reviews.slice(0, 2).map((r) => (
            <Card key={r.name} className="p-3.5">
              <div className="flex items-center gap-2.5">
                <Avatar name={r.name} size={30} />
                <div className="flex-1"><p className="text-[12px] font-semibold text-ink">{r.name}</p><div className="flex items-center gap-1.5"><Stars n={r.stars} size={10} /><span className="text-[9.5px] text-sub">{r.when}</span></div></div>
                <Chip tone="green"><Icon name="verified" size={11} /> Verified buyer</Chip>
              </div>
              {r.voice ? (
                <div className="mt-2.5 flex items-center gap-2.5 bg-cont-low rounded-full px-3 py-2">
                  <span className="w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center shrink-0"><Icon name="play_arrow" size={14} fill /></span>
                  <Icon name="mic" size={13} className="text-brand shrink-0" />
                  <p className="text-[11.5px] text-body italic truncate">"{r.text}"</p>
                </div>
              ) : <p className="text-[12.5px] text-body mt-2 leading-relaxed">"{r.text}"</p>}
            </Card>
          ))}
        </div>
        <button className="cursor-pointer w-full text-center text-[12.5px] font-bold text-brand py-2.5">See all {agent.reviewCount} reviews</button>
      </div>

      {/* Updates */}
      <div className="px-4 mt-4">
        <H2>Updates from {agent.firstName}</H2>
        <div className="flex flex-col gap-2">
          <Card tone="low" className="p-3.5">
            <Chip tone="gold"><Icon name="workspace_premium" size={12} /> Milestone</Chip>
            <p className="text-[12.5px] text-body mt-2 leading-snug"><span className="font-semibold text-ink">{agent.name}</span> crossed {agent.policiesBand} policies served in {agent.city} — thank you for the trust!</p>
            <p className="text-[10px] text-sub mt-1.5">2 days ago</p>
          </Card>
          <Card tone="low" className="p-3.5">
            <Chip tone="blue"><Icon name="campaign" size={12} /> PB Update</Chip>
            <p className="text-[12.5px] text-body mt-2 leading-snug">Third-party premium rates revised from 1 July — renew early to lock your quote.</p>
            <p className="text-[10px] text-sub mt-1.5">4 days ago</p>
          </Card>
        </div>
      </div>

      {/* Insurance guides widget — auto-syndicated from the PBpartners blog, filtered to this page's LOB mix + city */}
      <div className="px-4 mt-6">
        <H2 sub="From PBPartners Insurance Guides · updates weekly">Reads picked for {agent.city}</H2>
        <Card tone="hero" className="p-1.5">
          {articles.map((a) => (
            <button key={a.title} className="cursor-pointer w-full flex items-center gap-3 p-2.5 text-left active:bg-cont-low rounded-2xl transition-colors">
              <IconWell name="menu_book" color="#7c5cd4" size={38} />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold text-ink leading-snug">{a.title}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <Chip tone="gray" className="!text-[9.5px] !px-2 !py-0.5">{a.cat}</Chip>
                  <span className="text-[10px] text-sub">{a.read} read</span>
                  {a.pick && <Chip tone="blue" className="!text-[9.5px] !px-2 !py-0.5">{agent.firstName}'s pick</Chip>}
                </div>
              </div>
              <Icon name="chevron_right" size={17} className="text-sub shrink-0" />
            </button>
          ))}
        </Card>
      </div>

      {/* FAQs */}
      <div className="px-4 mt-6">
        <H2>Common questions in {agent.city}</H2>
        <div className="flex flex-col gap-2">
          {faqs.map((f, i) => (
            <Card key={f.q} tone="low" className="overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="cursor-pointer w-full flex items-center gap-2 p-3.5 text-left">
                <p className="text-[12.5px] font-semibold text-ink flex-1 leading-snug">{f.q}</p>
                <Icon name="expand_more" size={18} className={`text-sub shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && <p className="text-[12px] text-body px-3.5 pb-3.5 leading-relaxed -mt-1">{f.a}</p>}
            </Card>
          ))}
        </div>
      </div>

      {/* Nearby */}
      <div className="px-4 mt-6 pb-24">
        <H2>More advisors in {agent.city}</H2>
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4">
          {cityAgents.slice(1, 4).map((a) => (
            <button key={a.name} onClick={() => go('cityhub')} className="cursor-pointer shrink-0 w-36 bg-card rounded-2xl p-3.5 text-left active:bg-cont-low transition-colors">
              <Avatar name={a.name} size={34} />
              <p className="text-[12px] font-semibold text-ink mt-2 leading-tight">{a.name}</p>
              <p className="text-[10px] text-sub mt-0.5">{a.area}</p>
              <p className="text-[10.5px] font-bold text-ink mt-1 flex items-center gap-1"><Icon name="star" size={11} fill style={{ color: '#f5a623' }} /> {a.rating} <span className="font-normal text-sub">({a.reviews})</span></p>
            </button>
          ))}
        </div>
      </div>

      {/* Sticky call bar */}
      <div className="sticky bottom-0 z-20 glass shadow-nav px-4 py-2.5 flex gap-2">
        <BtnPrimary className="flex-1 flex items-center justify-center gap-2 !py-3"><Icon name="call" size={16} fill /> Call now — free</BtnPrimary>
        <button className="cursor-pointer w-12 bg-grow-chip text-grow rounded-full flex items-center justify-center active:scale-95 transition-transform" aria-label="WhatsApp"><Wa size={18} /></button>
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
      <div className="px-4 pt-2 pb-1">
        <h1 className="font-display font-extrabold text-[21px] text-navy leading-tight tracking-tight">Insurance Advisors in Haldwani</h1>
        <p className="text-[11.5px] text-sub mt-1.5">12 PBPartners-certified advisors · 4.8 average rating · plans from 51+ insurers</p>
      </div>

      <div className="px-4 pt-2">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 pb-3">
          {['All', 'Car', 'Two Wheeler', 'Health', 'Life', 'Commercial'].map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`cursor-pointer shrink-0 text-[12px] font-semibold px-4 py-2 rounded-full transition-colors ${cat === c ? 'bg-brand text-white' : 'bg-cont-low text-body active:bg-cont'}`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="px-4 pb-2 flex flex-col gap-2">
        {cityAgents.map((a, i) => (
          <Card key={a.name} tone={i === 0 ? 'hero' : 'card'} className="p-3.5">
            <div className="flex items-center gap-3">
              <Avatar name={a.name} size={44} />
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-bold text-ink font-display tracking-tight flex items-center gap-1.5">{a.name} {(a.tier === 'Gold' || a.tier === 'Platinum') && <Chip tone="gold" className="!text-[9.5px] !px-2 !py-0.5">{a.tier}</Chip>}</p>
                <p className="text-[11px] text-sub mt-0.5">{a.area} · {a.lobs}</p>
                <p className="text-[11px] font-bold text-ink mt-1 flex items-center gap-1"><Icon name="star" size={12} fill style={{ color: '#f5a623' }} /> {a.rating} <span className="font-normal text-sub">({a.reviews} reviews)</span></p>
              </div>
              <div className="flex flex-col gap-1.5 shrink-0 items-end">
                <button onClick={() => i === 0 && go('page')} className="cursor-pointer bg-brand active:bg-brand-press active:scale-95 text-white text-[11.5px] font-bold px-4 py-2 rounded-full flex items-center gap-1 transition-all"><Icon name="call" size={12} fill /> Call</button>
                <button onClick={() => i === 0 && go('page')} className="cursor-pointer text-brand text-[11px] font-bold px-2">View page</button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="px-4 py-4">
        <Card tone="low" className="p-4">
          <Eyebrow className="mb-2">Insurance in Haldwani</Eyebrow>
          <p className="text-[12px] text-body leading-relaxed">Haldwani's PBPartners advisors served 2,400+ families last year across motor, health and life insurance. Two wheeler renewals are the most requested service, followed by family health cover. Every advisor compares plans from 51+ insurers and supports you at claim time — on call, in your language.</p>
        </Card>
      </div>

      <div className="px-4 pb-6">
        <h2 className="font-display font-bold text-[14px] text-ink tracking-tight mb-2">Nearby cities</h2>
        <div className="flex flex-wrap gap-1.5">
          {otherCities.map((c) => <span key={c} className="text-[12px] font-semibold text-brand bg-cont-low rounded-full px-3.5 py-2">Advisors in {c}</span>)}
        </div>
      </div>
    </>
  )
}
