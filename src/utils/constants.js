// constants.js — colors, labels, configs

export const REGIME_CONFIG = {
  Expansion: {
    color:     '#22c55e',
    bg:        'rgba(34,197,94,0.1)',
    border:    'rgba(34,197,94,0.3)',
    label:     'Expansion',
    desc:      'Markets rising, low volatility, INR stable',
    icon:      '📈',
  },
  Slowdown: {
    color:     '#f59e0b',
    bg:        'rgba(245,158,11,0.1)',
    border:    'rgba(245,158,11,0.3)',
    label:     'Slowdown',
    desc:      'Growth decelerating, moderate volatility',
    icon:      '📉',
  },
  Contraction: {
    color:     '#ef4444',
    bg:        'rgba(239,68,68,0.1)',
    border:    'rgba(239,68,68,0.3)',
    label:     'Contraction',
    desc:      'Markets falling, high VIX, risk-off',
    icon:      '⚠️',
  },
  Stagflation: {
    color:     '#a855f7',
    bg:        'rgba(168,85,247,0.1)',
    border:    'rgba(168,85,247,0.3)',
    label:     'Stagflation',
    desc:      'INR weakening, inflation rising, markets down',
    icon:      '🔥',
  },
}

export const SECTOR_COLORS = {
  NIFTY_PHARMA:  '#3b82f6',
  NIFTY_AUTO:    '#22c55e',
  NIFTY_FMCG:    '#f59e0b',
  NIFTY_METAL:   '#ef4444',
  NIFTY_REALTY:  '#8b5cf6',
  NIFTY_INFRA:   '#06b6d4',
  NIFTY_MEDIA:   '#f97316',
  NIFTY_ENERGY:  '#84cc16',
}

export const CHART_COLORS = {
  strategy:  '#3b82f6',
  benchmark: '#f97316',
  positive:  '#22c55e',
  negative:  '#ef4444',
  grid:      '#1e2d45',
  text:      '#94a3b8',
}