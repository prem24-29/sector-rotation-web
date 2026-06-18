import { REGIME_CONFIG } from '../utils/constants'

export default function RegimeBadge({ regime, size = 'md' }) {
  const config = REGIME_CONFIG[regime] || {
    color: '#94a3b8',
    bg: 'rgba(148,163,184,0.1)',
    border: 'rgba(148,163,184,0.3)',
    icon: '❓',
    label: regime,
  }

  const sizes = {
    sm: 'text-xs px-2 py-1 gap-1',
    md: 'text-sm px-3 py-1.5 gap-1.5',
    lg: 'text-base px-4 py-2 gap-2',
  }

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold
                  border ${sizes[size]}`}
      style={{
        color:           config.color,
        background:      config.bg,
        borderColor:     config.border,
      }}
    >
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </span>
  )
}