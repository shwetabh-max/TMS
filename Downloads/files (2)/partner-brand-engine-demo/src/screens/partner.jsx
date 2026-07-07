import { useState } from 'react'
import { agent, todayStats, viewsSpark, callsSpark, queryClasses, leads, eligibleAsks, reviews, updates, hqDraft, tones, toneDrafts, aiStaff, botChat, gmbPhotos, launchSteps, weeklyRhythm } from '../data.js'
import { AppHeader, BottomNav, Section, Card, Chip, Stars, Ring, Bars, Avatar, BtnPrimary, BtnWa, BtnGhost, Icon, IconWell, Eyebrow, TrendChip } from '../ui.jsx'
import { Wa, Gicon } from '../icons.jsx'

const statusTone = { New: 'blue', Contacted: 'gray', Quoted: 'gold', Won: 'green' }

/* ---------- 0. LAUNCH JOURNEY (guided onboarding) ---------- */
export function LaunchJourney({ go }) {
  const stepStyles = {
    done: { well: '#04693f', icon: 'check' },
    active: { well: '#0065ff', icon: 'radio_button_checked' },
    locked: { well: '#8a93a6', icon: 'lock' },
  }
  return (
    <>
      <AppHeader title="Launch My Page" />
      <div className="px-4 pt-3">
        <div className="rounded-2xl p-4 text-white" style={{ background: 'linear-gradient(120deg, #0d2d55, #0065ff)' }}>
          <div className="flex items-center justify-between">
            <div>
              <Eyebrow className="!text-blue-200">Launch progress</Eyebrow>
              <p className="font-display font-extrabold text-[24px] tracking-tight leading-none mt-1.5">1 step to go</p>
              <p className="text-[11.5px] text-blue-100 mt-1.5">Your first review unlocks Google. 2 asks already out.</p>
            </div>
            <div className="relative shrink-0" style={{ width: 64, height: 64 }}>
              <svg width="64" height="64" className="-rotate-90">
                <circle cx="32" cy="32" r="27" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="6" />
                <circle cx="32" cy="32" r="27" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeDasharray={2 * Math.PI * 27} strokeDashoffset={2 * Math.PI * 27 * (1 - 5 / 6)} />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-display font-extrabold text-[15px]">5/6</span>
            </div>
          </div>
          <button className="cursor-pointer mt-3 w-full bg-white text-navy font-bold rounded-full text-[13px] py-2.5 flex items-center justify-center gap-1.5 active:scale-95 transition-transform">
            <Icon name="visibility" size={15} /> Preview my page
          </button>
        </div>
      </div>

      <Section title="Six steps to launch">
        <Card className="p-2">
          {launchSteps.map((s, i) => {
            const st = stepStyles[s.state]
            const active = s.state === 'active'
            return (
              <div key={s.t} className={`flex items-start gap-3 p-2.5 ${active ? 'bg-brand/8 rounded-2xl' : ''}`}>
                <div className="flex flex-col items-center self-stretch">
                  <IconWell name={st.icon} color={st.well} size={32} fill={s.state === 'done'} />
                  {i < launchSteps.length - 1 && <div className={`w-0.5 flex-1 mt-1 rounded-full ${s.state === 'done' ? 'bg-grow/40' : 'bg-cont'}`} />}
                </div>
                <div className="min-w-0 flex-1 pb-1">
                  <p className={`text-[13px] font-semibold ${s.state === 'locked' ? 'text-sub' : 'text-ink'}`}>{s.t}</p>
                  <p className="text-[11px] text-sub mt-0.5 leading-snug">{s.s}</p>
                  {active && (
                    <button onClick={() => go('reviews')} className="cursor-pointer mt-2 bg-brand active:bg-brand-press text-white text-[11.5px] font-bold px-4 py-2 rounded-full flex items-center gap-1.5 active:scale-95 transition-all">
                      <Icon name="send" size={13} /> Send 1 more review ask
                    </button>
                  )}
                </div>
                {s.state === 'done' && <Chip tone="green">Done</Chip>}
              </div>
            )
          })}
        </Card>
      </Section>

      <Section title="After launch — your weekly rhythm" right={<Chip tone="gray">~10 min/week</Chip>} className="pb-5">
        <div className="flex flex-col gap-2">
          {weeklyRhythm.map((r) => (
            <Card key={r.t} tone="low" className="p-3.5 flex items-start gap-3">
              <IconWell name={r.icon} size={36} />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold text-ink leading-snug">{r.t}</p>
                <p className="text-[11px] text-sub mt-0.5 leading-snug">{r.s}</p>
              </div>
              <Chip tone="blue" className="shrink-0">{r.time}</Chip>
            </Card>
          ))}
        </div>
        <div className="bg-cont-low rounded-2xl px-3.5 py-2.5 mt-3 flex gap-2.5 items-start">
          <IconWell name="support_agent" size={32} />
          <p className="text-[11.5px] text-body leading-snug mt-1"><span className="font-bold text-ink">You're not alone:</span> your RM gets a copy of this checklist and calls if you're stuck for 3 days.</p>
        </div>
      </Section>
      <BottomNav active="Home" />
    </>
  )
}

/* ---------- 1. BRAND HUB ---------- */
export function BrandHub({ go }) {
  return (
    <>
      <AppHeader title="My Brand" />

      {/* Hero — the one thing that matters: your pulse, and proof you're live */}
      <div className="px-4 pt-3">
        <Card tone="hero" className="p-4">
          <div className="flex items-center gap-4">
            <Ring value={agent.pulse} delta={agent.pulseDelta} />
            <div className="min-w-0">
              <Eyebrow>Brand Pulse</Eyebrow>
              <p className="text-[12.5px] text-body mt-1 leading-snug">Suresh ji's 5-star review added 4 points this week</p>
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                <Chip tone="green"><Gicon size={11} /> Live on Google</Chip>
                <Chip tone="blue">#1 for "{agent.name}"</Chip>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Next best action — ONE primary ask, gradient reserved for exactly this */}
      <div className="px-4 mt-3">
        <button onClick={() => go('reviews')} className="cursor-pointer w-full text-left rounded-2xl p-4 text-white active:scale-[0.98] transition-transform"
          style={{ background: 'linear-gradient(120deg, #0065ff, #0d2d55)' }}>
          <Eyebrow className="!text-blue-200">Next best action</Eyebrow>
          <div className="flex items-center gap-3 mt-1.5">
            <p className="font-display font-bold text-[16px] leading-snug flex-1">Ask 3 customers for a review</p>
            <span className="bg-white/15 rounded-full px-2.5 py-1 text-[11px] font-bold shrink-0">+30 pts</span>
            <Icon name="chevron_right" size={20} />
          </div>
          <p className="text-[11.5px] text-blue-100 mt-1">Vaibhav, Saket & Pooja just got their policies — perfect timing</p>
        </button>
        <div className="flex gap-2 mt-2">
          {[
            { t: 'Approve Diwali post', to: 'updates', icon: 'campaign' },
            { t: 'Add desk photo', to: 'gmb', icon: 'photo_camera' },
          ].map((a) => (
            <button key={a.t} onClick={() => go(a.to)} className="cursor-pointer flex-1 bg-cont-low active:bg-cont rounded-full px-3 py-2 flex items-center justify-center gap-1.5 transition-colors">
              <Icon name={a.icon} size={15} className="text-brand" />
              <span className="text-[11.5px] font-semibold text-navy">{a.t}</span>
            </button>
          ))}
        </div>
      </div>

      <Section title="Today" right={<Chip tone="gold"><Icon name="bolt" size={12} fill /> 5-day streak</Chip>}>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Page views', value: 46, extra: <TrendChip>best day this month</TrendChip>, icon: 'visibility', c: '#0065ff' },
            { label: 'Calls', value: 3, extra: <TrendChip>+1</TrendChip>, icon: 'call', c: '#04693f' },
            { label: 'WhatsApp', value: 5, extra: <TrendChip>+2</TrendChip>, icon: 'chat', c: '#7c5cd4' },
            { label: 'New reviews', value: 1, extra: <Stars n={5} size={11} />, icon: 'star', c: '#b07508' },
          ].map((s) => (
            <Card key={s.label} tone="low" className="p-3">
              <div className="flex items-center gap-2.5">
                <IconWell name={s.icon} color={s.c} size={34} />
                <div>
                  <p className="font-display font-extrabold text-[22px] text-ink leading-none tracking-tight">{s.value}</p>
                  <Eyebrow className="mt-1">{s.label}</Eyebrow>
                </div>
              </div>
              <div className="mt-2">{s.extra}</div>
            </Card>
          ))}
        </div>
        <Card className="p-3.5 mt-2">
          <div className="flex items-center justify-between mb-2">
            <Eyebrow>Views · last 14 days</Eyebrow>
            <TrendChip>+64%</TrendChip>
          </div>
          <Bars data={viewsSpark} h={54} />
        </Card>
      </Section>

      <Section title="New leads" right={<button onClick={() => go('analytics')} className="cursor-pointer text-[12px] font-bold text-brand">View all</button>}>
        <div className="flex flex-col gap-2">
          {leads.slice(0, 2).map((l) => (
            <Card key={l.name} className="p-3 flex items-center gap-3">
              <Avatar name={l.name} size={38} />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-ink">{l.name} <Chip tone={statusTone[l.status]} className="ml-1">{l.status}</Chip></p>
                <p className="text-[11.5px] text-sub truncate mt-0.5">{l.product}</p>
              </div>
              {l.kind === 'call' ? <IconWell name="call" size={30} /> : <span className="text-wa"><Wa size={18} /></span>}
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Share your page" className="pb-5">
        <div className="grid grid-cols-3 gap-2">
          <BtnWa small className="!py-2.5"><Wa size={14} /> WhatsApp</BtnWa>
          <BtnGhost className="flex items-center justify-center gap-1.5 !py-2.5"><Icon name="qr_code_2" size={15} /> QR card</BtnGhost>
          <BtnGhost className="flex items-center justify-center gap-1.5 !py-2.5"><Icon name="content_copy" size={14} /> Link</BtnGhost>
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
      <div className="px-4 pt-2">
        <div className="flex bg-cont-low rounded-full p-1">
          {['Overview', 'Leads', 'Calls'].map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`cursor-pointer flex-1 text-[12.5px] font-semibold py-1.5 rounded-full transition-colors ${tab === t ? 'bg-brand text-white' : 'text-sub'}`}>{t}</button>
          ))}
        </div>
      </div>

      <Section>
        <Card tone="hero" className="p-4">
          <div className="flex items-end justify-between">
            <div>
              <Eyebrow>Page views today</Eyebrow>
              <p className="font-display font-extrabold text-[32px] text-ink tracking-tight leading-none mt-1.5">46</p>
            </div>
            <TrendChip>best day this month</TrendChip>
          </div>
          <div className="mt-3">
            <Bars data={viewsSpark} data2={callsSpark} h={64} />
            <p className="text-[10px] text-sub mt-1.5">Views in blue · calls in gold · 14 days</p>
          </div>
        </Card>
      </Section>

      <Section title="What people searched to find you">
        <div className="flex flex-wrap gap-1.5">
          {queryClasses.map((q) => (
            <span key={q.q} className="text-[11.5px] font-medium bg-cont-low rounded-full px-3 py-1.5 text-body">"{q.q}" <span className="text-brand font-bold">{q.n}</span></span>
          ))}
        </div>
      </Section>

      <Section title="Lead inbox" right={<Chip tone="blue">3 this week</Chip>} className="pb-5">
        <div className="flex flex-col gap-2">
          {leads.map((l) => (
            <Card key={l.name} className="p-3.5">
              <div className="flex items-center gap-3">
                <Avatar name={l.name} size={38} />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-ink">{l.name} <Chip tone={statusTone[l.status]} className="ml-1">{l.status}</Chip></p>
                  <p className="text-[11.5px] text-sub truncate mt-0.5">{l.product}</p>
                </div>
                <span className="text-[10px] text-sub shrink-0">{l.time}</span>
              </div>
              <p className="text-[11px] text-sub mt-2.5">Found you via <span className="font-semibold text-ink">"{l.src}"</span></p>
              {l.kind === 'call' ? (
                <div className="mt-2 flex items-center gap-2.5 bg-cont-low rounded-full px-3 py-2">
                  <button className="cursor-pointer w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center active:scale-95 transition-transform shrink-0" aria-label="Play recording"><Icon name="play_arrow" size={16} fill /></button>
                  <div className="flex items-end gap-[2px] h-4 flex-1" aria-hidden="true">
                    {[5,9,14,7,11,16,8,12,6,10,15,7,9,13,5,8,11,14,6,9].map((h, j) => <div key={j} className="w-[3px] rounded-full bg-brand/40" style={{ height: h }} />)}
                  </div>
                  <span className="text-[10.5px] font-bold text-sub shrink-0">{l.dur}</span>
                </div>
              ) : (
                <div className="mt-2 flex items-center gap-2 bg-grow-chip/60 rounded-full px-3.5 py-2">
                  <span className="text-wa"><Wa size={13} /></span><span className="text-[11.5px] text-body font-medium">WhatsApp chat · 6 messages</span>
                </div>
              )}
              <p className="text-[10px] text-sub mt-2 flex items-center gap-1.5"><span className="rec-dot w-1.5 h-1.5 rounded-full bg-fall inline-block" /> Recorded on PB telephony · customer number masked</p>
            </Card>
          ))}
        </div>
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
      <div className="px-4 pt-3">
        <Card tone="hero" className="p-4">
          <div className="flex items-center justify-between">
            <p className="font-display font-bold text-[15px] text-ink tracking-tight">7 of 10 reviews to your Gold badge</p>
            <IconWell name="workspace_premium" color="#b07508" size={34} fill />
          </div>
          <div className="h-2 bg-cont rounded-full overflow-hidden mt-2.5"><div className="h-full w-[70%] bg-gold rounded-full" style={{ background: '#f5a623' }} /></div>
          <p className="text-[11.5px] text-sub mt-2">Pages with 10+ reviews get up to 3× more calls</p>
        </Card>
      </div>

      <Section title="Ready to ask" right={<Chip tone="blue">3 eligible</Chip>}>
        <Card className="p-1.5">
          {eligibleAsks.map((c) => {
            const isSent = c.state === 'sent' || sent[c.name]
            return (
              <div key={c.name} className="flex items-center gap-3 p-2.5">
                <Avatar name={c.name} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-ink">{c.name}</p>
                  <p className="text-[11px] text-sub mt-0.5">{c.policy}</p>
                </div>
                {isSent ? (
                  <Chip tone="gray"><Icon name="schedule" size={12} /> Sent · awaiting</Chip>
                ) : (
                  <BtnWa small onClick={() => setSent((s) => ({ ...s, [c.name]: true }))}><Icon name="send" size={13} /> Ask now</BtnWa>
                )}
              </div>
            )
          })}
        </Card>
        <div className="bg-cont-low rounded-2xl px-3.5 py-2.5 mt-2 flex gap-2">
          <Icon name="autorenew" size={15} className="text-brand shrink-0 mt-0.5" />
          <p className="text-[11px] text-sub leading-snug">PB auto-reminds unanswered customers on day 10 and stops. Max 2 asks per policy — no spam, ever.</p>
        </div>
      </Section>

      <Section title="Your reviews" right={<span className="flex items-center gap-1 text-[12.5px] font-bold text-ink"><Icon name="star" size={14} fill style={{ color: '#f5a623' }} /> 4.9 (23)</span>} className="pb-5">
        <div className="flex flex-col gap-2">
          {reviews.map((r, i) => (
            <Card key={r.name} className="p-3.5">
              <div className="flex items-center gap-2.5">
                <Avatar name={r.name} size={32} />
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-semibold text-ink">{r.name}</p>
                  <div className="flex items-center gap-1.5"><Stars n={r.stars} size={11} /><span className="text-[10px] text-sub">{r.when}</span></div>
                </div>
                {r.lang && <Chip tone="gray">{r.lang}</Chip>}
              </div>
              {r.voice ? (
                <div className="mt-2.5 flex items-center gap-2.5 bg-cont-low rounded-full px-3 py-2">
                  <button className="cursor-pointer w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center shrink-0 active:scale-95 transition-transform" aria-label="Play voice review"><Icon name="play_arrow" size={16} fill /></button>
                  <Icon name="mic" size={14} className="text-brand shrink-0" />
                  <p className="text-[11.5px] text-body italic truncate">"{r.text}"</p>
                  <span className="text-[10px] font-bold text-sub ml-auto shrink-0">{r.dur}</span>
                </div>
              ) : (
                <p className="text-[12.5px] text-body mt-2 leading-relaxed">"{r.text}"</p>
              )}
              {i === 0 && (
                <button className="cursor-pointer mt-2.5 w-full flex items-center gap-2.5 bg-brand/8 active:bg-brand/15 rounded-full px-3.5 py-2.5 transition-colors">
                  <Icon name="smart_toy" size={15} className="text-brand shrink-0" />
                  <span className="text-[11.5px] text-body text-left flex-1">Reply drafted in your friendly tone — <span className="font-bold text-brand">tap to approve</span></span>
                </button>
              )}
            </Card>
          ))}
        </div>
      </Section>
      <BottomNav active="Home" />
    </>
  )
}

/* ---------- 4. UPDATES FEED MANAGER ---------- */
const updState = {
  published: (u) => <Chip tone="green"><Icon name="check" size={12} /> Published{u.views ? ` · ${u.views} views` : ''}</Chip>,
  review: (u) => <Chip tone="warn"><Icon name="schedule" size={12} /> In review · {u.eta}</Chip>,
  rejected: () => <Chip tone="red"><Icon name="close" size={12} /> Needs a fix</Chip>,
}

export function Updates({ go }) {
  return (
    <>
      <AppHeader title="Page Updates" onBack={() => go('hub')} />
      <div className="px-4 pt-2">
        <div className="bg-grow-chip/60 rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5">
          <Icon name="bolt" size={16} fill className="text-grow shrink-0" />
          <p className="text-[11.5px] text-body">This week: <span className="font-bold text-ink">2 updates live</span> — weekly target met. Google loves an active page.</p>
        </div>
      </div>

      <Section title="Ready to publish" right={<Chip tone="blue">From PB</Chip>}>
        <Card tone="hero" className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg, #f5a623, #e2571f)' }}>
              <Icon name="celebration" size={22} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-bold text-ink font-display tracking-tight">{hqDraft.title}</p>
              <p className="text-[11.5px] text-body mt-0.5 leading-snug">{hqDraft.body}</p>
              <Eyebrow className="!text-brand mt-1.5">{hqDraft.goesLive}</Eyebrow>
            </div>
          </div>
          <div className="flex gap-2 mt-3.5">
            <BtnPrimary small className="flex-1">Approve</BtnPrimary>
            <BtnGhost className="flex-1 !py-2">Edit first</BtnGhost>
          </div>
        </Card>
      </Section>

      <Section title="Your feed" right={<BtnPrimary small>+ New post</BtnPrimary>} className="pb-5">
        <div className="flex flex-col gap-2">
          {updates.map((u) => (
            <Card key={u.title} className="p-3.5">
              <div className="flex items-center justify-between gap-2">
                <Eyebrow className="flex items-center gap-1">{u.kind === 'pinned' && <Icon name="keep" size={12} className="text-brand" />}{u.tag}</Eyebrow>
                {updState[u.state](u)}
              </div>
              <p className="text-[13px] font-semibold text-ink mt-2">{u.title}</p>
              <p className="text-[12px] text-body mt-0.5 leading-snug">{u.body}</p>
              {u.state === 'rejected' && (
                <div className="mt-2 bg-fall-chip/60 rounded-2xl px-3.5 py-2.5">
                  <p className="text-[11px] text-fall leading-snug"><span className="font-bold">Safety rule:</span> {u.reason}</p>
                </div>
              )}
              {u.state === 'review' && <p className="text-[10.5px] text-sub mt-1.5">AI is checking: {u.reason}</p>}
              <p className="text-[10px] text-sub mt-2">{u.when}</p>
            </Card>
          ))}
        </div>
      </Section>
      <BottomNav active="Home" />
    </>
  )
}

/* ---------- 5. AI INTRO STUDIO ---------- */
export function IntroStudio({ go }) {
  const [tone, setTone] = useState('Friendly')
  const [lang, setLang] = useState('EN')
  const [idx, setIdx] = useState(0)
  const drafts = toneDrafts[tone]
  const draft = drafts[idx % drafts.length]
  return (
    <>
      <AppHeader title="AI Intro Studio" onBack={() => go('hub')} />
      <div className="px-4 pt-2">
        <p className="text-[12.5px] text-body leading-snug">Built only from your verified facts — pick the voice that sounds like you.</p>
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {['10+ yrs', '300+ policies', 'Haldwani', 'Gold Club', '3 languages'].map((f) => <Chip key={f} tone="gray">{f}</Chip>)}
        </div>
      </div>

      <Section title="Tone">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
          {tones.map((t) => (
            <button key={t} onClick={() => { setTone(t); setIdx(0) }}
              className={`cursor-pointer shrink-0 text-[12.5px] font-semibold px-4 py-2 rounded-full transition-colors ${tone === t ? 'bg-brand text-white' : 'bg-cont-low text-body active:bg-cont'}`}>{t}</button>
          ))}
        </div>
      </Section>

      <Section title="Your intro" right={
        <div className="flex bg-cont-low rounded-full p-0.5">
          {['EN', 'हिंदी'].map((l) => (
            <button key={l} onClick={() => setLang(l)} className={`cursor-pointer text-[11px] font-bold px-3 py-1 rounded-full transition-colors ${lang === l ? 'bg-brand text-white' : 'text-sub'}`}>{l}</button>
          ))}
        </div>
      }>
        {lang === 'हिंदी' && (
          <div className="bg-cont-low rounded-2xl px-3.5 py-2.5 mb-2 flex gap-2">
            <Icon name="translate" size={14} className="text-brand shrink-0 mt-0.5" />
            <p className="text-[11px] text-sub leading-snug">Hindi auto-translates your chosen intro with PB's insurance glossary — same tone, same facts.</p>
          </div>
        )}
        <Card tone="hero" className="p-4">
          <p className="text-[13.5px] text-body leading-relaxed">{draft}</p>
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-1.5">
              {drafts.map((_, i) => (
                <span key={i} className={`rounded-full transition-all ${i === idx % drafts.length ? 'w-4 h-1.5 bg-brand' : 'w-1.5 h-1.5 bg-cont'}`} />
              ))}
              <span className="text-[10.5px] text-sub ml-1.5 font-medium">Draft {(idx % drafts.length) + 1} of {drafts.length}</span>
            </div>
            <button onClick={() => setIdx(idx + 1)} className="cursor-pointer flex items-center gap-1 text-[12px] font-bold text-brand active:opacity-70">
              <Icon name="refresh" size={14} /> Next draft
            </button>
          </div>
        </Card>
      </Section>

      <Section className="pb-5">
        <div className="bg-cont-low rounded-2xl px-3.5 py-2.5 mb-3">
          <p className="text-[11px] text-sub leading-snug"><span className="font-bold text-ink">One voice everywhere:</span> your {tone.toLowerCase()} tone will also style your FAQs and review replies.</p>
        </div>
        <BtnPrimary>Publish this intro</BtnPrimary>
      </Section>
      <BottomNav active="Home" />
    </>
  )
}

/* ---------- 6. AI OFFICE ---------- */
const staffIcons = ['person_search', 'tips_and_updates', 'confirmation_number']

export function AiOffice({ go }) {
  return (
    <>
      <AppHeader title="My AI Office" onBack={() => go('hub')} />
      <div className="px-4 pt-3">
        <div className="rounded-2xl p-4 text-white" style={{ background: 'linear-gradient(120deg, #0d2d55, #0065ff)' }}>
          <Eyebrow className="!text-blue-200">While you slept</Eyebrow>
          <p className="font-display font-bold text-[17px] leading-snug mt-1">Your 3-person office handled 6 conversations</p>
          <p className="text-[11.5px] text-blue-100 mt-1">Free with your brand page</p>
        </div>
      </div>

      <Section title="Your AI staff">
        <div className="flex flex-col gap-2">
          {aiStaff.map((s, i) => (
            <Card key={s.role} className="p-3.5">
              <div className="flex items-start gap-3">
                <IconWell name={staffIcons[i]} size={40} />
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-bold text-ink font-display tracking-tight">{s.role}</p>
                  <p className="text-[11.5px] text-sub mt-0.5 leading-snug">{s.desc}</p>
                  <div className="mt-2 bg-grow-chip/60 rounded-full px-3 py-1.5">
                    <p className="text-[11px] text-grow font-semibold">Tonight: {s.tonight}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Live conversation" right={<Chip tone="green">2 min ago</Chip>} className="pb-5">
        <Card tone="hero" className="p-3.5">
          {botChat.map((m, i) => (
            <div key={i} className={`flex ${m.who === 'c' ? 'justify-start' : 'justify-end'} mb-1.5`}>
              <p className={`max-w-[80%] text-[12px] leading-snug px-3.5 py-2 ${m.who === 'c' ? 'bg-cont-low text-body rounded-2xl rounded-bl-md' : 'bg-brand text-white rounded-2xl rounded-br-md'}`}>{m.text}</p>
            </div>
          ))}
          <div className="flex gap-2 mt-3">
            <BtnPrimary small className="flex-1">Take over chat</BtnPrimary>
            <BtnGhost className="flex-1 !py-2">View lead</BtnGhost>
          </div>
        </Card>
        <p className="text-[10.5px] text-sub mt-2 leading-snug px-1">AI replies stay within IRDAI-safe boundaries — no premium promises, no product claims. Every chat lands in your lead inbox.</p>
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
      <div className="px-4 pt-3">
        <Card tone="hero" className="p-4">
          <div className="flex items-center gap-2 mb-1"><Gicon size={16} /><p className="font-display font-bold text-[15px] text-ink tracking-tight">Get on Google Maps</p></div>
          <p className="text-[11.5px] text-body leading-snug">You're selected for a verified listing — customers searching "insurance agent near me" will see you first.</p>
          <div className="flex items-center mt-4">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${i === 0 ? 'bg-grow text-white' : i === 1 ? 'bg-brand text-white' : 'bg-cont text-sub'}`}>
                    {i === 0 ? <Icon name="check" size={13} /> : i + 1}
                  </div>
                  <span className={`text-[9px] mt-1 font-bold ${i <= 1 ? 'text-ink' : 'text-sub'}`}>{s}</span>
                </div>
                {i < steps.length - 1 && <div className={`h-1 rounded-full flex-1 mx-1 mb-4 ${i === 0 ? 'bg-grow' : 'bg-cont'}`} />}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Section title="Photos Google needs" right={<Chip tone="blue">2 of 3 done</Chip>}>
        <Card className="p-1.5">
          {gmbPhotos.map((ph) => (
            <div key={ph.label} className="flex items-center gap-3 p-2.5">
              <IconWell name={ph.state === 'done' ? 'check' : 'photo_camera'} color={ph.state === 'done' ? '#04693f' : '#0065ff'} size={36} />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-ink">{ph.label}</p>
                <p className={`text-[11px] mt-0.5 ${ph.state === 'done' ? 'text-grow font-medium' : 'text-sub'}`}>{ph.note}</p>
              </div>
              {ph.state === 'pending' && <BtnPrimary small>Upload</BtnPrimary>}
            </div>
          ))}
        </Card>
        <p className="text-[10.5px] text-sub mt-2 px-1">Photos are AI-checked instantly for blur & signage visibility — no waiting for approval.</p>
      </Section>

      <Section title="Verification call">
        <Card tone="hero" className="p-4">
          <p className="text-[13.5px] font-bold text-ink font-display tracking-tight">Google video verification · 5 minutes</p>
          <p className="text-[11.5px] text-body mt-1 leading-snug">Show your shop board and desk on a video call. We stay on the call with you.</p>
          <div className="flex gap-2 mt-3.5">
            <BtnPrimary small className="flex-1">Thu 11:00 AM</BtnPrimary>
            <BtnGhost className="flex-1 !py-2">Thu 3:30 PM</BtnGhost>
          </div>
        </Card>
      </Section>

      <Section className="pb-5">
        <div className="flex flex-col gap-2">
          <Card tone="low" className="p-3.5 flex gap-3 items-start">
            <IconWell name="support_agent" size={36} />
            <p className="text-[11.5px] text-body leading-snug"><span className="font-bold text-ink">Need help?</span> Your RM Priya calls tomorrow 11 AM to finish this together.</p>
          </Card>
          <Card tone="low" className="p-3.5 flex gap-3 items-start">
            <IconWell name="shield_lock" color="#04693f" size={36} />
            <p className="text-[11.5px] text-body leading-snug"><span className="font-bold text-ink">Your safety first:</span> your exact address is never published. The listing shows only "{agent.locality.split(', ')[0]}, {agent.city}" as your service area.</p>
          </Card>
        </div>
      </Section>
      <BottomNav active="Home" />
    </>
  )
}
