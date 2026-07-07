/* Partner Brand Engine — primitives on the Editorial Finance DLS
   (no-line tonal layering, Manrope/Inter, pills, Material Symbols)
   with PBpartners brand hues (#0065FF / #0D2D55). */

export function Icon({ name, size = 20, fill = false, className = '', style }) {
  return (
    <span className={`msi ${fill ? 'msi-fill' : ''} ${className}`} style={{ fontSize: size, ...style }} aria-hidden="true">
      {name}
    </span>
  )
}

export function Avatar({ name, size = 44, className = '' }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('')
  return (
    <div className={`text-white rounded-full flex items-center justify-center font-display font-bold shrink-0 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.34, background: 'linear-gradient(135deg, #0065ff, #0d2d55)' }}>
      {initials}
    </div>
  )
}

export function Eyebrow({ children, className = '' }) {
  return <p className={`text-[10px] font-bold uppercase tracking-[0.08em] text-sub ${className}`}>{children}</p>
}

export function TrendChip({ dir = 'up', children }) {
  const up = dir === 'up'
  return (
    <span className={`inline-flex items-center gap-0.5 text-[10.5px] font-bold px-1.5 py-0.5 rounded-full ${up ? 'bg-grow-chip text-grow' : 'bg-fall-chip text-fall'}`}>
      <Icon name={up ? 'arrow_upward' : 'arrow_downward'} size={11} />{children}
    </span>
  )
}

export function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[13px] font-semibold text-ink select-none">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true"><rect x="0" y="7" width="3" height="4" rx="0.6" fill="#191c1e"/><rect x="4.5" y="5" width="3" height="6" rx="0.6" fill="#191c1e"/><rect x="9" y="2.5" width="3" height="8.5" rx="0.6" fill="#191c1e"/><rect x="13.5" y="0" width="2.5" height="11" rx="0.6" fill="#c8d2e0"/></svg>
        <span className="text-[11px]">5G</span>
        <svg width="22" height="11" viewBox="0 0 22 11" aria-hidden="true"><rect x="0.5" y="0.5" width="18" height="10" rx="2.5" fill="none" stroke="#191c1e"/><rect x="2" y="2" width="12" height="7" rx="1.2" fill="#191c1e"/><rect x="19.5" y="3.5" width="2" height="4" rx="1" fill="#191c1e"/></svg>
      </div>
    </div>
  )
}

export function AppHeader({ title, onBack }) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-2.5 glass sticky top-0 z-20">
      <button onClick={onBack} className="cursor-pointer p-1.5 rounded-full active:bg-cont-low transition-colors" aria-label="Back">
        <Icon name="arrow_back" size={20} className="text-ink" />
      </button>
      <h1 className="font-display font-bold text-[17px] text-ink tracking-tight">{title}</h1>
      <button className="ml-auto cursor-pointer p-1.5 rounded-full active:bg-cont-low" aria-label="Notifications">
        <Icon name="notifications" size={20} className="text-sub" />
      </button>
    </div>
  )
}

const NAV = [
  { label: 'Home', icon: 'home' },
  { label: 'Sell', icon: 'sell' },
  { label: 'Leads', icon: 'list_alt' },
  { label: 'Renewals', icon: 'autorenew' },
  { label: 'Bookings', icon: 'receipt_long' },
]

export function BottomNav({ active = 'Home' }) {
  return (
    <div className="glass shadow-nav px-2 pt-1.5 pb-4 flex justify-around sticky bottom-0 z-20 mt-auto">
      {NAV.map(({ label, icon }) => {
        const on = label === active
        return (
          <div key={label} className="flex flex-col items-center gap-0.5 w-14">
            <span className={`px-3.5 py-1 rounded-full transition-colors ${on ? 'bg-brand/12' : ''}`}>
              <Icon name={icon} size={20} fill={on} className={on ? 'text-brand' : 'text-sub'} />
            </span>
            <span className={`text-[10px] ${on ? 'font-bold text-brand' : 'font-medium text-sub'}`}>{label}</span>
          </div>
        )
      })}
    </div>
  )
}

export function Section({ title, right, children, className = '' }) {
  return (
    <div className={`px-4 mt-5 ${className}`}>
      {(title || right) && (
        <div className="flex items-center justify-between mb-2.5">
          {title && <h2 className="font-display font-bold text-[15px] text-ink tracking-tight">{title}</h2>}
          {right}
        </div>
      )}
      {children}
    </div>
  )
}

/* No-line rule: cards are tonal — white heroes on the canvas, cont-low for quiet tiles. Never 1px borders. */
export function Card({ children, className = '', tone = 'card' }) {
  const tones = { card: 'bg-card', low: 'bg-cont-low', hero: 'bg-card shadow-ambient' }
  return <div className={`${tones[tone]} rounded-2xl ${className}`}>{children}</div>
}

export function Chip({ children, tone = 'blue', className = '' }) {
  const tones = {
    blue: 'bg-brand/10 text-brand',
    green: 'bg-grow-chip text-grow',
    gold: 'bg-gold-chip text-gold',
    warn: 'bg-orange-100 text-orange-700',
    red: 'bg-fall-chip text-fall',
    gray: 'bg-cont text-sub',
    navy: 'bg-navy text-white',
  }
  return <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full ${tones[tone]} ${className}`}>{children}</span>
}

export function Stars({ n = 5, size = 14 }) {
  return (
    <span className="inline-flex gap-px" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" size={size} fill={i <= n} style={{ color: i <= n ? '#f5a623' : '#d7dee9' }} />
      ))}
    </span>
  )
}

export function IconWell({ name, color = '#0065ff', size = 40, fill = false }) {
  return (
    <div className="rounded-full flex items-center justify-center shrink-0"
      style={{ width: size, height: size, background: `color-mix(in srgb, ${color} 11%, transparent)`, color }}>
      <Icon name={name} size={Math.round(size * 0.52)} fill={fill} />
    </div>
  )
}

export function Ring({ value, size = 96, delta }) {
  const r = (size - 13) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e6ebf4" strokeWidth="9" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#0065ff" strokeWidth="9" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-extrabold text-[26px] text-navy leading-none tracking-tight">{value}</span>
        {delta && <span className="text-[9.5px] font-bold text-grow mt-0.5">▲ {delta} this wk</span>}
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
          {data2 && <div className="w-full rounded-sm bg-gold/70" style={{ height: Math.max(2, (data2[i] / Math.max(...data2)) * 16) }} />}
          <div className={`w-full rounded-sm ${i === data.length - 1 ? 'bg-brand' : 'bg-brand/20'}`} style={{ height: Math.max(3, (v / max) * (h - 22)) }} />
        </div>
      ))}
    </div>
  )
}

/* Pills everywhere — DLS rule */
export function BtnPrimary({ children, className = '', small = false, onClick }) {
  return <button onClick={onClick} className={`cursor-pointer bg-brand active:bg-brand-press active:scale-95 text-white font-semibold rounded-full transition-all ${small ? 'text-[12px] px-4 py-2' : 'text-[14px] px-5 py-3.5 w-full'} ${className}`}>{children}</button>
}

export function BtnWa({ children, className = '', small = false, onClick }) {
  return <button onClick={onClick} className={`cursor-pointer bg-wa active:bg-green-700 active:scale-95 text-white font-semibold rounded-full transition-all flex items-center justify-center gap-2 ${small ? 'text-[12px] px-4 py-2' : 'text-[14px] px-5 py-3.5 w-full'} ${className}`}>{children}</button>
}

export function BtnGhost({ children, className = '', onClick }) {
  return <button onClick={onClick} className={`cursor-pointer bg-cont-low active:bg-cont text-navy font-semibold rounded-full text-[13px] px-4 py-2.5 transition-colors ${className}`}>{children}</button>
}
