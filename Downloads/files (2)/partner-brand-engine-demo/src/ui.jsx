import { Back, Bell, Homeic, Tagic, Listic, Shieldic, Docic, Star } from './icons.jsx'

export const AV_COLORS = ['bg-[#3b6fd4]', 'bg-[#7c5cd4]', 'bg-[#0e9488]', 'bg-[#d46a3b]']

export function Avatar({ name, size = 44, i = 0, className = '' }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('')
  return (
    <div className={`${AV_COLORS[i % AV_COLORS.length]} text-white rounded-full flex items-center justify-center font-display font-semibold shrink-0 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {initials}
    </div>
  )
}

export function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[13px] font-semibold text-ink select-none">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true"><rect x="0" y="7" width="3" height="4" rx="0.6" fill="#1c2b3a"/><rect x="4.5" y="5" width="3" height="6" rx="0.6" fill="#1c2b3a"/><rect x="9" y="2.5" width="3" height="8.5" rx="0.6" fill="#1c2b3a"/><rect x="13.5" y="0" width="2.5" height="11" rx="0.6" fill="#c8d2e0"/></svg>
        <span className="text-[11px]">5G</span>
        <svg width="22" height="11" viewBox="0 0 22 11" aria-hidden="true"><rect x="0.5" y="0.5" width="18" height="10" rx="2.5" fill="none" stroke="#1c2b3a"/><rect x="2" y="2" width="12" height="7" rx="1.2" fill="#1c2b3a"/><rect x="19.5" y="3.5" width="2" height="4" rx="1" fill="#1c2b3a"/></svg>
      </div>
    </div>
  )
}

export function AppHeader({ title, onBack }) {
  return (
    <div className="flex items-center gap-2 px-4 py-3 bg-white sticky top-0 z-20 border-b border-line">
      <button onClick={onBack} className="cursor-pointer p-1 -ml-1 rounded-lg active:bg-tint" aria-label="Back"><Back size={20} className="text-ink" /></button>
      <h1 className="font-display font-semibold text-[17px] text-ink">{title}</h1>
      <div className="ml-auto"><Bell size={19} className="text-sub" /></div>
    </div>
  )
}

const NAV = [
  { label: 'Home', I: Homeic },
  { label: 'Sell', I: Tagic },
  { label: 'Leads', I: Listic },
  { label: 'Renewals', I: Shieldic },
  { label: 'Bookings', I: Docic },
]

export function BottomNav({ active = 'Home' }) {
  return (
    <div className="bg-white border-t border-line px-2 pt-2 pb-4 flex justify-around sticky bottom-0 z-20">
      {NAV.map(({ label, I }) => (
        <div key={label} className={`flex flex-col items-center gap-0.5 w-14 ${label === active ? 'text-brand' : 'text-sub'}`}>
          <I size={20} />
          <span className={`text-[10px] ${label === active ? 'font-semibold' : 'font-medium'}`}>{label}</span>
        </div>
      ))}
    </div>
  )
}

export function Section({ title, right, children, className = '' }) {
  return (
    <div className={`px-4 mt-4 ${className}`}>
      {(title || right) && (
        <div className="flex items-center justify-between mb-2">
          {title && <h2 className="font-display font-semibold text-[15px] text-ink">{title}</h2>}
          {right}
        </div>
      )}
      {children}
    </div>
  )
}

export function Card({ children, className = '', tint = false }) {
  return <div className={`${tint ? 'bg-tint' : 'bg-white border border-line'} rounded-2xl ${className}`}>{children}</div>
}

export function Chip({ children, tone = 'blue', className = '' }) {
  const tones = {
    blue: 'bg-tint text-brand',
    green: 'bg-green-50 text-wa',
    gold: 'bg-amber-50 text-[#b07508]',
    warn: 'bg-orange-50 text-warn',
    red: 'bg-red-50 text-danger',
    gray: 'bg-slate-100 text-sub',
    navy: 'bg-navy text-white',
  }
  return <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${tones[tone]} ${className}`}>{children}</span>
}

export function Stars({ n = 5, size = 13 }) {
  return (
    <span className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} dim={i > n} />)}
    </span>
  )
}

export function Ring({ value, size = 92, delta }) {
  const r = (size - 12) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#dbe7fb" strokeWidth="9" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#0065ff" strokeWidth="9" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-bold text-[24px] text-navy leading-none">{value}</span>
        {delta && <span className="text-[10px] font-semibold text-wa">▲ {delta} this wk</span>}
      </div>
    </div>
  )
}

export function Bars({ data, data2, h = 72 }) {
  const max = Math.max(...data)
  return (
    <div className="flex items-end gap-[3px]" style={{ height: h }}>
      {data.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col justify-end gap-[2px]">
          {data2 && <div className="w-full rounded-sm bg-gold/80" style={{ height: Math.max(2, (data2[i] / Math.max(...data2)) * 16) }} />}
          <div className={`w-full rounded-sm ${i === data.length - 1 ? 'bg-brand' : 'bg-brand/25'}`} style={{ height: Math.max(3, (v / max) * (h - 22)) }} />
        </div>
      ))}
    </div>
  )
}

export function BtnPrimary({ children, className = '', small = false }) {
  return <button className={`cursor-pointer bg-brand active:bg-brand-dark text-white font-semibold rounded-xl transition-colors ${small ? 'text-[12px] px-3 py-1.5' : 'text-[14px] px-4 py-3 w-full'} ${className}`}>{children}</button>
}

export function BtnWa({ children, className = '', small = false }) {
  return <button className={`cursor-pointer bg-wa active:bg-green-700 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 ${small ? 'text-[12px] px-3 py-1.5' : 'text-[14px] px-4 py-3 w-full'} ${className}`}>{children}</button>
}

export function BtnGhost({ children, className = '' }) {
  return <button className={`cursor-pointer border border-line bg-white active:bg-tint text-brand font-semibold rounded-xl text-[13px] px-3 py-2 transition-colors ${className}`}>{children}</button>
}
