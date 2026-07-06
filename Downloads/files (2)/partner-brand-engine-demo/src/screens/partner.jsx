import { useState } from 'react'
import { agent, todayStats, viewsSpark, callsSpark, queryClasses, leads, eligibleAsks, reviews, updates, hqDraft, tones, toneDrafts, aiStaff, botChat, gmbPhotos } from '../data.js'
import { AppHeader, BottomNav, Section, Card, Chip, Stars, Ring, Bars, Avatar, BtnPrimary, BtnWa, BtnGhost } from '../ui.jsx'
import { Phone, Wa, Eye, Chevron, Share, Copy, Qr, Check, Clockic, Xic, Camera, Play, Mic, Send, Zap, Bot, Refresh, Gicon, Star, Pin, Trend } from '../icons.jsx'

const statusTone = { New: 'blue', Contacted: 'gray', Quoted: 'gold', Won: 'green' }

/* ---------- 1. BRAND HUB ---------- */
export function BrandHub({ go }) {
  return (
    <>
      <AppHeader title="My Brand" />
      <div className="bg-tint px-4 pt-4 pb-5">
        <div className="flex items-center gap-4">
          <Ring value={agent.pulse} delta={agent.pulseDelta} />
          <div className="min-w-0">
            <p className="font-display font-semibold text-[16px] text-navy leading-tight">Brand Pulse</p>
            <p className="text-[12px] text-sub mt-0.5 leading-snug">Suresh ji’s ★★★★★ review added 4 points this week</p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <Chip tone="green"><Gicon size={11} /> Live on Google</Chip>
              <Chip tone="blue">#1 for “{agent.name}”</Chip>
            </div>
          </div>
        </div>
      </div>

      <Section title="Today" right={<button className="cursor-pointer text-[12px] font-semibold text-brand">This week ▾</button>}>
        <div className="grid grid-cols-4 gap-2">
          {todayStats.map((s) => (
            <Card key={s.label} className="p-2.5 text-center">
              <p className="font-display font-bold text-[18px] text-navy leading-none">{s.value}</p>
              <p className="text-[9.5px] text-sub mt-1 leading-tight">{s.label}</p>
              {s.delta && <p className="text-[9.5px] font-semibold text-wa">{s.delta}</p>}
            </Card>
          ))}
        </div>
        <Card className="p-3 mt-2">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-semibold text-sub">Page views · last 14 days</span>
            <Chip tone="green"><Trend size={11} /> +64%</Chip>
          </div>
          <Bars data={viewsSpark} h={56} />
        </Card>
      </Section>

      <Section title="Do these today" right={<Chip tone="gold"><Zap size={11} /> 5-day streak</Chip>}>
        <Card className="divide-y divide-line">
          {[
            { t: 'Send 3 review requests', s: 'Vaibhav, Saket & Pooja are eligible', pts: '+30 pts', to: 'reviews' },
            { t: 'Approve your Diwali post', s: 'Drafted by PB — goes live 29 Oct', pts: '+10 pts', to: 'updates' },
            { t: 'Add “you at your desk” photo', s: 'Unlocks Google verification', pts: '+50 pts', to: 'gmb' },
          ].map((a) => (
            <button key={a.t} onClick={() => go(a.to)} className="cursor-pointer w-full flex items-center gap-3 p-3 text-left active:bg-tint transition-colors first:rounded-t-2xl last:rounded-b-2xl">
              <div className="w-8 h-8 rounded-full bg-tint flex items-center justify-center shrink-0"><Check size={15} className="text-brand" /></div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-ink leading-tight">{a.t}</p>
                <p className="text-[11px] text-sub mt-0.5">{a.s}</p>
              </div>
              <Chip tone="gold">{a.pts}</Chip>
              <Chevron size={15} className="text-sub shrink-0" />
            </button>
          ))}
        </Card>
      </Section>

      <Section title="New leads" right={<button onClick={() => go('analytics')} className="cursor-pointer text-[12px] font-semibold text-brand">View all</button>}>
        {leads.slice(0, 2).map((l, i) => (
          <Card key={l.name} className="p-3 mb-2 flex items-center gap-3">
            <Avatar name={l.name} size={38} i={i} />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-ink">{l.name} <Chip tone={statusTone[l.status]} className="ml-1">{l.status}</Chip></p>
              <p className="text-[11px] text-sub truncate mt-0.5">{l.product}</p>
            </div>
            {l.kind === 'call' ? <Phone size={16} className="text-brand shrink-0" /> : <Wa size={16} className="text-wa shrink-0" />}
          </Card>
        ))}
      </Section>

      <Section title="Share your page">
        <div className="grid grid-cols-3 gap-2 pb-4">
          <BtnWa small className="!py-2.5"><Wa size={14} /> WhatsApp</BtnWa>
          <BtnGhost className="flex items-center justify-center gap-1.5 !py-2.5"><Qr size={14} /> QR card</BtnGhost>
          <BtnGhost className="flex items-center justify-center gap-1.5 !py-2.5"><Copy size={14} /> Link</BtnGhost>
        </div>
      </Section>
      <BottomNav active="Home" />
    </>
  )
}

/* ---------- 2. ANALYTICS / LEAD INBOX ---------- */
export function Analytics({ go }) {
  const [tab, setTab] = useState('Leads')
  return (
    <>
      <AppHeader title="Page Analytics" onBack={() => go('hub')} />
      <div className="px-4 pt-3">
        <div className="flex bg-tint rounded-full p-1">
          {['Overview', 'Leads', 'Calls'].map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`cursor-pointer flex-1 text-[12.5px] font-semibold py-1.5 rounded-full transition-colors ${tab === t ? 'bg-white text-brand shadow-sm' : 'text-sub'}`}>{t}</button>
          ))}
        </div>
      </div>

      <Section>
        <Card className="p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-semibold text-sub">Views (blue) & calls (gold) · 14 days</span>
            <Chip tone="blue">46 today</Chip>
          </div>
          <Bars data={viewsSpark} data2={callsSpark} h={70} />
        </Card>
      </Section>

      <Section title="What people searched to find you">
        <div className="flex flex-wrap gap-1.5">
          {queryClasses.map((q) => (
            <span key={q.q} className="text-[11px] font-medium bg-white border border-line rounded-full px-2.5 py-1 text-ink">“{q.q}” <span className="text-brand font-bold">{q.n}</span></span>
          ))}
        </div>
      </Section>

      <Section title="Lead inbox" right={<Chip tone="blue">3 this week</Chip>} className="pb-4">
        {leads.map((l, i) => (
          <Card key={l.name} className="p-3 mb-2">
            <div className="flex items-center gap-3">
              <Avatar name={l.name} size={38} i={i} />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-ink">{l.name} <Chip tone={statusTone[l.status]} className="ml-1">{l.status}</Chip></p>
                <p className="text-[11px] text-sub truncate mt-0.5">{l.product}</p>
              </div>
              <span className="text-[10px] text-sub shrink-0">{l.time}</span>
            </div>
            <p className="text-[10.5px] text-sub mt-2">Found you via <span className="font-semibold text-ink">“{l.src}”</span></p>
            {l.kind === 'call' ? (
              <div className="mt-2 flex items-center gap-2 bg-tint rounded-xl px-3 py-2">
                <button className="cursor-pointer w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center" aria-label="Play recording"><Play size={11} /></button>
                <div className="flex items-end gap-[2px] h-4 flex-1" aria-hidden="true">
                  {[5,9,14,7,11,16,8,12,6,10,15,7,9,13,5,8,11,14,6,9].map((h, j) => <div key={j} className="w-[3px] rounded-full bg-brand/50" style={{ height: h }} />)}
                </div>
                <span className="text-[10.5px] font-semibold text-sub">{l.dur}</span>
              </div>
            ) : (
              <div className="mt-2 flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2">
                <Wa size={13} className="text-wa" /><span className="text-[11px] text-ink">WhatsApp chat · 6 messages</span>
              </div>
            )}
            <p className="text-[9.5px] text-sub mt-1.5 flex items-center gap-1"><span className="rec-dot w-1.5 h-1.5 rounded-full bg-danger inline-block" /> Recorded on PB telephony · customer number masked</p>
          </Card>
        ))}
      </Section>
      <BottomNav active="Leads" />
    </>
  )
}

/* ---------- 3. REVIEWS & DRIP ---------- */
export function Reviews({ go }) {
  const [sent, setSent] = useState({})
  return (
    <>
      <AppHeader title="Reviews" onBack={() => go('hub')} />
      <div className="bg-tint px-4 py-4">
        <div className="flex items-center justify-between mb-1.5">
          <p className="font-display font-semibold text-[14px] text-navy">7 of 10 reviews to your Gold badge</p>
          <Star size={16} />
        </div>
        <div className="h-2 bg-white rounded-full overflow-hidden"><div className="h-full w-[70%] bg-gold rounded-full" /></div>
        <p className="text-[11px] text-sub mt-1.5">Pages with 10+ reviews get up to 3× more calls</p>
      </div>

      <Section title="Ready to ask" right={<Chip tone="blue">3 eligible</Chip>}>
        <Card className="divide-y divide-line">
          {eligibleAsks.map((c, i) => {
            const isSent = c.state === 'sent' || sent[c.name]
            return (
              <div key={c.name} className="flex items-center gap-3 p-3">
                <Avatar name={c.name} size={36} i={i + 1} />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-ink">{c.name}</p>
                  <p className="text-[11px] text-sub mt-0.5">{c.policy}</p>
                </div>
                {isSent ? (
                  <Chip tone="gray"><Clockic size={11} /> Sent · awaiting</Chip>
                ) : (
                  <BtnWa small onClick={() => {}} className="!rounded-full" >
                    <span className="flex items-center gap-1.5 cursor-pointer" onClick={() => setSent((s) => ({ ...s, [c.name]: true }))}><Send size={12} /> Ask now</span>
                  </BtnWa>
                )}
              </div>
            )
          })}
        </Card>
        <div className="bg-tint rounded-xl px-3 py-2.5 mt-2 flex gap-2">
          <Refresh size={14} className="text-brand shrink-0 mt-0.5" />
          <p className="text-[11px] text-sub leading-snug">PB auto-reminds unanswered customers on day 10 and stops. Max 2 asks per policy — no spam, ever.</p>
        </div>
      </Section>

      <Section title="Your reviews" right={<span className="flex items-center gap-1 text-[12px] font-bold text-ink"><Star size={13} /> {`4.9 (23)`}</span>} className="pb-4">
        {reviews.map((r, i) => (
          <Card key={r.name} className="p-3 mb-2">
            <div className="flex items-center gap-2.5">
              <Avatar name={r.name} size={32} i={i} />
              <div className="flex-1 min-w-0">
                <p className="text-[12.5px] font-semibold text-ink">{r.name}</p>
                <div className="flex items-center gap-1.5"><Stars n={r.stars} size={11} /><span className="text-[10px] text-sub">{r.when}</span></div>
              </div>
              {r.lang && <Chip tone="gray">{r.lang}</Chip>}
            </div>
            {r.voice ? (
              <div className="mt-2 flex items-center gap-2 bg-tint rounded-xl px-3 py-2">
                <button className="cursor-pointer w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center" aria-label="Play voice review"><Play size={11} /></button>
                <Mic size={13} className="text-brand" />
                <p className="text-[11.5px] text-ink italic truncate">“{r.text}”</p>
                <span className="text-[10px] font-semibold text-sub ml-auto shrink-0">{r.dur}</span>
              </div>
            ) : (
              <p className="text-[12px] text-ink mt-2 leading-snug">“{r.text}”</p>
            )}
            {i === 0 && (
              <button className="cursor-pointer mt-2 w-full flex items-center gap-2 bg-tint active:bg-tint-2 rounded-xl px-3 py-2 transition-colors">
                <Bot size={14} className="text-brand shrink-0" />
                <span className="text-[11px] text-ink text-left flex-1">Reply drafted in your friendly tone — <span className="font-semibold text-brand">tap to approve</span></span>
              </button>
            )}
          </Card>
        ))}
      </Section>
      <BottomNav active="Home" />
    </>
  )
}

/* ---------- 4. UPDATES FEED MANAGER ---------- */
const updState = {
  published: (u) => <Chip tone="green"><Check size={11} /> Published{u.views ? ` · ${u.views} views` : ''}</Chip>,
  review: (u) => <Chip tone="warn"><Clockic size={11} /> In review · {u.eta}</Chip>,
  rejected: () => <Chip tone="red"><Xic size={11} /> Needs a fix</Chip>,
}

export function Updates({ go }) {
  return (
    <>
      <AppHeader title="Page Updates" onBack={() => go('hub')} />
      <div className="px-4 pt-3">
        <div className="bg-tint rounded-xl px-3 py-2.5 flex items-center gap-2">
          <Zap size={14} className="text-gold shrink-0" />
          <p className="text-[11.5px] text-ink">This week: <span className="font-bold">2 updates live</span> — weekly target met. Google loves an active page.</p>
        </div>
      </div>

      <Section title="Ready to publish" right={<Chip tone="blue">From PB</Chip>}>
        <Card tint className="p-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f5a623] to-[#e2571f] shrink-0 flex items-center justify-center"><Spark2 /></div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-ink">{hqDraft.title}</p>
              <p className="text-[11.5px] text-sub mt-0.5 leading-snug">{hqDraft.body}</p>
              <p className="text-[10.5px] font-semibold text-brand mt-1">{hqDraft.goesLive}</p>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <BtnPrimary small className="flex-1 !rounded-full">Approve</BtnPrimary>
            <BtnGhost className="flex-1 !rounded-full !py-1.5">Edit first</BtnGhost>
          </div>
        </Card>
      </Section>

      <Section title="Your feed" right={<BtnPrimary small className="!rounded-full">+ New post</BtnPrimary>} className="pb-4">
        {updates.map((u) => (
          <Card key={u.title} className={`p-3 mb-2 ${u.state === 'rejected' ? 'border-red-200' : ''}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wide text-sub flex items-center gap-1">{u.kind === 'pinned' && <Pin size={11} className="text-brand" />}{u.tag}</span>
              {updState[u.state](u)}
            </div>
            <p className="text-[13px] font-semibold text-ink mt-1.5">{u.title}</p>
            <p className="text-[11.5px] text-sub mt-0.5 leading-snug">{u.body}</p>
            {u.state === 'rejected' && (
              <div className="mt-2 bg-red-50 rounded-xl px-3 py-2">
                <p className="text-[11px] text-danger leading-snug"><span className="font-bold">Safety rule:</span> {u.reason}</p>
              </div>
            )}
            {u.state === 'review' && <p className="text-[10.5px] text-sub mt-1.5">AI is checking: {u.reason}</p>}
            <p className="text-[10px] text-sub mt-1.5">{u.when}</p>
          </Card>
        ))}
      </Section>
      <BottomNav active="Home" />
    </>
  )
}

const Spark2 = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M12 2l1.9 5.8L20 9.7l-5 3.9 1.6 6.2L12 16.4l-4.6 3.4L9 13.6 4 9.7l6.1-1.9z"/></svg>

/* ---------- 5. AI INTRO STUDIO ---------- */
export function IntroStudio({ go }) {
  const [tone, setTone] = useState('Friendly')
  const [lang, setLang] = useState('EN')
  const [pick, setPick] = useState(0)
  const drafts = toneDrafts[tone]
  return (
    <>
      <AppHeader title="AI Intro Studio" onBack={() => go('hub')} />
      <div className="px-4 pt-3">
        <p className="text-[12px] text-sub leading-snug">Built only from your verified facts — pick the voice that sounds like you.</p>
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {['10+ yrs', '300+ policies', 'Haldwani', 'Gold Club', '3 languages'].map((f) => <Chip key={f} tone="gray">{f}</Chip>)}
        </div>
      </div>

      <Section title="Tone">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
          {tones.map((t) => (
            <button key={t} onClick={() => { setTone(t); setPick(0) }}
              className={`cursor-pointer shrink-0 text-[12.5px] font-semibold px-3.5 py-1.5 rounded-full border transition-colors ${tone === t ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-line active:bg-tint'}`}>{t}</button>
          ))}
        </div>
      </Section>

      <Section title="Pick your intro" right={
        <div className="flex bg-tint rounded-full p-0.5">
          {['EN', 'हिंदी'].map((l) => (
            <button key={l} onClick={() => setLang(l)} className={`cursor-pointer text-[11px] font-bold px-2.5 py-1 rounded-full transition-colors ${lang === l ? 'bg-white text-brand shadow-sm' : 'text-sub'}`}>{l}</button>
          ))}
        </div>
      }>
        {lang === 'हिंदी' && (
          <div className="bg-tint rounded-xl px-3 py-2 mb-2">
            <p className="text-[11px] text-sub">Hindi version auto-translates your chosen English intro with PB’s insurance glossary — same tone, same facts.</p>
          </div>
        )}
        {drafts.map((d, i) => (
          <button key={i} onClick={() => setPick(i)} className={`cursor-pointer w-full text-left p-3 rounded-2xl border mb-2 transition-colors ${pick === i ? 'border-brand bg-tint' : 'border-line bg-white active:bg-tint'}`}>
            <div className="flex items-start gap-2.5">
              <div className={`w-4.5 h-4.5 mt-0.5 rounded-full border-2 shrink-0 flex items-center justify-center ${pick === i ? 'border-brand bg-brand' : 'border-line'}`} style={{ width: 18, height: 18 }}>
                {pick === i && <Check size={11} className="text-white" />}
              </div>
              <p className="text-[12.5px] text-ink leading-relaxed">{d}</p>
            </div>
          </button>
        ))}
        <BtnGhost className="w-full flex items-center justify-center gap-1.5"><Refresh size={14} /> Show me 2 more</BtnGhost>
      </Section>

      <Section className="pb-4">
        <div className="bg-tint rounded-xl px-3 py-2.5 mb-3">
          <p className="text-[11px] text-sub leading-snug"><span className="font-bold text-ink">One voice everywhere:</span> your {tone.toLowerCase()} tone will also style your FAQs and review replies.</p>
        </div>
        <BtnPrimary>Publish this intro</BtnPrimary>
      </Section>
      <BottomNav active="Home" />
    </>
  )
}

/* ---------- 6. AI OFFICE ---------- */
export function AiOffice({ go }) {
  return (
    <>
      <AppHeader title="My AI Office" onBack={() => go('hub')} />
      <div className="bg-navy px-4 py-4">
        <p className="font-display font-semibold text-[15px] text-white leading-snug">Your 3-person office worked overnight</p>
        <p className="text-[12px] text-blue-200 mt-1">6 conversations handled while you slept — free with your brand page</p>
      </div>

      <Section title="Your AI staff">
        {aiStaff.map((s, i) => (
          <Card key={s.role} className="p-3 mb-2">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-tint flex items-center justify-center shrink-0"><Bot size={18} className="text-brand" /></div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-ink">{s.role}</p>
                <p className="text-[11px] text-sub mt-0.5 leading-snug">{s.desc}</p>
                <div className="mt-2 bg-green-50 rounded-lg px-2.5 py-1.5">
                  <p className="text-[11px] text-wa font-medium">Tonight: {s.tonight}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </Section>

      <Section title="Live conversation" right={<Chip tone="green">2 min ago</Chip>} className="pb-4">
        <Card className="p-3">
          {botChat.map((m, i) => (
            <div key={i} className={`flex ${m.who === 'c' ? 'justify-start' : 'justify-end'} mb-1.5`}>
              <p className={`max-w-[80%] text-[12px] leading-snug px-3 py-2 rounded-2xl ${m.who === 'c' ? 'bg-slate-100 text-ink rounded-bl-sm' : 'bg-brand text-white rounded-br-sm'}`}>{m.text}</p>
            </div>
          ))}
          <div className="flex gap-2 mt-2">
            <BtnPrimary small className="flex-1 !rounded-full">Take over chat</BtnPrimary>
            <BtnGhost className="flex-1 !rounded-full !py-1.5">View lead</BtnGhost>
          </div>
        </Card>
        <p className="text-[10px] text-sub mt-2 leading-snug">AI replies stay within IRDAI-safe boundaries — no premium promises, no product claims. Every chat lands in your lead inbox.</p>
      </Section>
      <BottomNav active="Home" />
    </>
  )
}

/* ---------- 7. GOOGLE BUSINESS MANAGER ---------- */
export function GmbManager({ go }) {
  const steps = ['Selected', 'Photos', 'Verify', 'Live']
  return (
    <>
      <AppHeader title="Google Business" onBack={() => go('hub')} />
      <div className="bg-tint px-4 py-4">
        <div className="flex items-center gap-2 mb-1"><Gicon size={16} /><p className="font-display font-semibold text-[14px] text-navy">Get on Google Maps</p></div>
        <p className="text-[11.5px] text-sub leading-snug">You’re selected for a verified listing — customers searching “insurance agent near me” will see you first.</p>
        <div className="flex items-center mt-3">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${i === 0 ? 'bg-wa text-white' : i === 1 ? 'bg-brand text-white' : 'bg-white border border-line text-sub'}`}>
                  {i === 0 ? <Check size={12} /> : i + 1}
                </div>
                <span className={`text-[9px] mt-1 font-semibold ${i <= 1 ? 'text-ink' : 'text-sub'}`}>{s}</span>
              </div>
              {i < steps.length - 1 && <div className={`h-0.5 flex-1 mx-1 mb-4 ${i === 0 ? 'bg-wa' : 'bg-line'}`} />}
            </div>
          ))}
        </div>
      </div>

      <Section title="Photos Google needs" right={<Chip tone="blue">2 of 3 done</Chip>}>
        <Card className="divide-y divide-line">
          {gmbPhotos.map((ph) => (
            <div key={ph.label} className="flex items-center gap-3 p-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${ph.state === 'done' ? 'bg-green-50' : 'bg-tint'}`}>
                {ph.state === 'done' ? <Check size={16} className="text-wa" /> : <Camera size={16} className="text-brand" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-ink">{ph.label}</p>
                <p className={`text-[11px] mt-0.5 ${ph.state === 'done' ? 'text-wa' : 'text-sub'}`}>{ph.note}</p>
              </div>
              {ph.state === 'pending' && <BtnPrimary small className="!rounded-full">Upload</BtnPrimary>}
            </div>
          ))}
        </Card>
        <p className="text-[10.5px] text-sub mt-2">Photos are AI-checked instantly for blur & signage visibility — no waiting for approval.</p>
      </Section>

      <Section title="Verification call">
        <Card tint className="p-3">
          <p className="text-[13px] font-semibold text-ink">Google video verification · 5 minutes</p>
          <p className="text-[11.5px] text-sub mt-1 leading-snug">Show your shop board and desk on a video call. We stay on the call with you.</p>
          <div className="flex gap-2 mt-3">
            <BtnPrimary small className="flex-1 !rounded-full">Thu 11:00 AM</BtnPrimary>
            <BtnGhost className="flex-1 !rounded-full !py-1.5">Thu 3:30 PM</BtnGhost>
          </div>
        </Card>
      </Section>

      <Section className="pb-4">
        <div className="bg-white border border-line rounded-2xl p-3 flex gap-3 items-start mb-2">
          <div className="w-9 h-9 rounded-full bg-tint flex items-center justify-center shrink-0"><Phone size={15} className="text-brand" /></div>
          <p className="text-[11.5px] text-ink leading-snug"><span className="font-semibold">Need help?</span> Your RM Priya calls tomorrow 11 AM to finish this together.</p>
        </div>
        <div className="bg-tint rounded-xl px-3 py-2.5">
          <p className="text-[11px] text-sub leading-snug"><span className="font-bold text-ink">Your safety first:</span> your exact address is never published. The listing shows only “{agent.locality.split(', ')[0]}, {agent.city}” as your service area.</p>
        </div>
      </Section>
      <BottomNav active="Home" />
    </>
  )
}
