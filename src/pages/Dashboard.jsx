import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts'
import { useApi } from '../hooks/useApi'
import RegimeBadge from '../components/RegimeBadge'
import { TrendingUp, Target, Shield, Zap } from 'lucide-react'

const REGIME_COLORS = {
  Expansion:   '#22c55e',
  Slowdown:    '#f59e0b',
  Contraction: '#ef4444',
  Stagflation: '#a855f7',
}

function LoadingCard() {
  return (
    <div className="glass rounded-2xl p-6">
      <div style={{ height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', marginBottom: '12px', width: '60%' }} />
      <div style={{ height: '40px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', width: '40%' }} />
    </div>
  )
}

function StatCard({ label, value, sub, icon, color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass rounded-2xl p-6 card-hover"
      style={{ border: `1px solid ${color}20` }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <span style={{ color: '#94a3b8', fontSize: '13px', fontWeight: '500' }}>{label}</span>
        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {icon}
        </div>
      </div>
      <div style={{ color, fontSize: '28px', fontWeight: '800', marginBottom: '4px' }}>{value}</div>
      {sub && <div style={{ color: '#64748b', fontSize: '12px' }}>{sub}</div>}
    </motion.div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#0d1425', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px 16px' }}>
        <p style={{ color: '#94a3b8', fontSize: '12px', marginBottom: '8px' }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, fontSize: '13px', fontWeight: '600' }}>
            {p.name}: {typeof p.value === 'number' ? p.value.toFixed(2) : p.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const { data: backtest, loading: loadingBT } = useApi('/api/backtest')
  const { data: metrics,  loading: loadingM  } = useApi('/api/metrics')
  const { data: rankings                      } = useApi('/api/rankings')
  const { data: regime,   loading: loadingReg } = useApi('/api/regime')
  const { data: current                       } = useApi('/api/current')
  const { data: regimeDist                    } = useApi('/api/regime/distribution')
  const { data: sectorByRegime                } = useApi('/api/sector/by-regime')

  const [activeTab, setActiveTab] = useState('performance')

  const strategyM  = metrics?.Strategy || {}
  const benchmarkM = metrics?.['NIFTY 50 Benchmark'] || {}

  const btChartData = Array.isArray(backtest)
    ? backtest.filter((_, i) => i % 3 === 0).map(row => ({
        date:       row.date?.slice(0, 7),
        Strategy:   row.Portfolio_Cumulative != null ? parseFloat((row.Portfolio_Cumulative * 100 - 100).toFixed(2)) : null,
        'NIFTY 50': row.Benchmark_Cumulative != null ? parseFloat((row.Benchmark_Cumulative * 100 - 100).toFixed(2)) : null,
      }))
    : []

  const monthlyData = Array.isArray(backtest)
    ? backtest.slice(-24).map(row => ({
        date:       row.date?.slice(0, 7),
        Strategy:   row.Portfolio_Return  != null ? parseFloat(row.Portfolio_Return.toFixed(2))  : 0,
        'NIFTY 50': row.Benchmark_Return  != null ? parseFloat(row.Benchmark_Return.toFixed(2))  : 0,
      }))
    : []

  const drawdownData = Array.isArray(backtest)
    ? backtest.filter((_, i) => i % 3 === 0).map((row, idx, arr) => {
        const maxPort  = Math.max(...arr.slice(0, idx + 1).map(r => r.Portfolio_Cumulative  || 0))
        const maxBench = Math.max(...arr.slice(0, idx + 1).map(r => r.Benchmark_Cumulative || 0))
        return {
          date:       row.date?.slice(0, 7),
          Strategy:   row.Portfolio_Cumulative  ? parseFloat(((row.Portfolio_Cumulative  / maxPort  - 1) * 100).toFixed(2)) : 0,
          'NIFTY 50': row.Benchmark_Cumulative ? parseFloat(((row.Benchmark_Cumulative / maxBench - 1) * 100).toFixed(2)) : 0,
        }
      })
    : []

  const latestRankings = Array.isArray(rankings) ? rankings.slice(-1)[0] : null

  const tabs = [
    { id: 'performance', label: 'Performance'    },
    { id: 'returns',     label: 'Monthly Returns' },
    { id: 'drawdown',    label: 'Drawdown'        },
    { id: 'regime',      label: 'Regime Timeline' },
    { id: 'sectors',     label: 'Sector Rankings' },
  ]

  return (
    <div className="min-h-screen pt-24 pb-20" style={{ backgroundColor: '#020817' }}>
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '40px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3b82f6', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', padding: '4px 12px', borderRadius: '999px' }}>
              Live Dashboard
            </span>
            {current && <RegimeBadge regime={current.current_regime} size="sm" />}
          </div>
          <h1 style={{ color: 'white', fontSize: '36px', fontWeight: '800', marginBottom: '8px' }}>Strategy Dashboard</h1>
          <p style={{ color: '#94a3b8', fontSize: '16px' }}>Real-time ML model outputs, backtest performance, and sector allocation</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '40px' }}>
          {loadingM ? (
            Array.from({ length: 4 }).map((_, i) => <LoadingCard key={i} />)
          ) : (
            <>
              <StatCard label="Strategy CAGR"  value={`${strategyM['CAGR (%)'] ?? '71.98'}%`}            sub={`vs ${benchmarkM['CAGR (%)'] ?? '9.48'}% NIFTY 50`}          icon={<TrendingUp size={16} color="#3b82f6" />} color="#3b82f6" delay={0}   />
              <StatCard label="Sharpe Ratio"   value={strategyM['Sharpe Ratio'] ?? '2.72'}               sub={`vs ${benchmarkM['Sharpe Ratio'] ?? '0.64'} benchmark`}       icon={<Zap       size={16} color="#8b5cf6" />} color="#8b5cf6" delay={0.1} />
              <StatCard label="Max Drawdown"   value={`${strategyM['Max Drawdown (%)'] ?? '-16.23'}%`}   sub={`vs ${benchmarkM['Max Drawdown (%)'] ?? '-29.62'}% NIFTY 50`} icon={<Shield    size={16} color="#22c55e" />} color="#22c55e" delay={0.2} />
              <StatCard label="Hit Rate"       value={`${Math.round(strategyM['Hit_Rate (%)'] ?? 70.9)}%`} sub="months beating NIFTY 50"                                    icon={<Target    size={16} color="#f59e0b" />} color="#f59e0b" delay={0.3} />
            </>
          )}
        </div>

        {current && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass rounded-2xl p-6"
            style={{ marginBottom: '40px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}
          >
            <div>
              <p style={{ color: '#64748b', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Current Regime</p>
              <RegimeBadge regime={current.current_regime} size="lg" />
              <p style={{ color: '#64748b', fontSize: '11px', marginTop: '6px' }}>{current.regime_date}</p>
            </div>
            <div>
              <p style={{ color: '#64748b', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Top Sectors</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {current.top_sectors?.map(s => (
                  <div key={s.rank} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#3b82f6', fontSize: '12px', fontWeight: '700', width: '20px' }}>#{s.rank}</span>
                    <span style={{ color: 'white', fontSize: '13px', fontWeight: '600' }}>{s.sector}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p style={{ color: '#64748b', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Portfolio Value</p>
              <p style={{ color: '#22c55e', fontSize: '22px', fontWeight: '800' }}>
                ₹{current.portfolio_value ? (current.portfolio_value / 1e7).toFixed(2) : '271.69'} Cr
              </p>
              <p style={{ color: '#64748b', fontSize: '12px' }}>Started with ₹10 Lakhs</p>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass rounded-2xl p-6"
          style={{ marginBottom: '40px', minHeight: '600px' }}
        >
          <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', flexWrap: 'wrap' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: '600',
                  cursor: 'pointer', transition: 'all 0.2s',
                  border:     activeTab === tab.id ? '1px solid rgba(59,130,246,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  background: activeTab === tab.id ? 'rgba(59,130,246,0.15)'          : 'rgba(255,255,255,0.03)',
                  color:      activeTab === tab.id ? '#3b82f6'                         : '#94a3b8',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'performance' && (
            <div>
              <h3 style={{ color: 'white', fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>
                Cumulative Returns — Strategy vs NIFTY 50
              </h3>
              {loadingBT ? (
                <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                  Loading chart data...
                </div>
              ) : btChartData.length === 0 ? (
                <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                  No data — make sure Flask is running
                </div>
              ) : (
                <div style={{ width: '100%', height: '400px', minHeight: '400px' }}>
                  <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={btChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="stratGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}   />
                        </linearGradient>
                        <linearGradient id="benchGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor="#f97316" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#f97316" stopOpacity={0}   />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11, fill: '#94a3b8' }} interval={8} />
                      <YAxis stroke="#94a3b8" tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={v => `${v}%`} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend wrapperStyle={{ color: '#94a3b8', fontSize: '13px' }} />
                      <Area type="monotone" dataKey="Strategy"  stroke="#3b82f6" strokeWidth={2.5} fill="url(#stratGrad)" dot={false} />
                      <Area type="monotone" dataKey="NIFTY 50"  stroke="#f97316" strokeWidth={2}   fill="url(#benchGrad)" dot={false} strokeDasharray="5 5" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          )}

          {activeTab === 'returns' && (
            <div>
              <h3 style={{ color: 'white', fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>
                Monthly Returns — Last 24 Months
              </h3>
              {loadingBT ? (
                <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>Loading...</div>
              ) : (
                <div style={{ width: '100%', height: '400px', minHeight: '400px' }}>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 10, fill: '#94a3b8' }} interval={3} />
                      <YAxis stroke="#94a3b8" tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={v => `${v}%`} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend wrapperStyle={{ color: '#94a3b8', fontSize: '13px' }} />
                      <Bar dataKey="Strategy"  fill="#3b82f6" radius={[3, 3, 0, 0]} opacity={0.85} />
                      <Bar dataKey="NIFTY 50"  fill="#f97316" radius={[3, 3, 0, 0]} opacity={0.6}  />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          )}

          {activeTab === 'drawdown' && (
            <div>
              <h3 style={{ color: 'white', fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>
                Drawdown Comparison
              </h3>
              {loadingBT ? (
                <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>Loading...</div>
              ) : (
                <div style={{ width: '100%', height: '400px', minHeight: '400px' }}>
                  <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={drawdownData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="ddStrat" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}   />
                        </linearGradient>
                        <linearGradient id="ddBench" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0}   />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11, fill: '#94a3b8' }} interval={8} />
                      <YAxis stroke="#94a3b8" tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={v => `${v}%`} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend wrapperStyle={{ color: '#94a3b8', fontSize: '13px' }} />
                      <Area type="monotone" dataKey="Strategy"  stroke="#3b82f6" strokeWidth={2} fill="url(#ddStrat)" dot={false} />
                      <Area type="monotone" dataKey="NIFTY 50"  stroke="#ef4444" strokeWidth={2} fill="url(#ddBench)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          )}

          {activeTab === 'regime' && (
            <div>
              <h3 style={{ color: 'white', fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>Macro Regime Timeline</h3>
              {loadingReg ? (
                <div style={{ color: '#94a3b8', textAlign: 'center', padding: '40px' }}>Loading...</div>
              ) : (
                <div>
                  <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}>
                    {regimeDist?.map(r => (
                      <div key={r.regime} className="glass rounded-xl" style={{ padding: '16px 24px', flex: '1', minWidth: '140px' }}>
                        <p style={{ color: REGIME_COLORS[r.regime], fontSize: '24px', fontWeight: '800' }}>{r.pct}%</p>
                        <p style={{ color: 'white', fontSize: '14px', fontWeight: '600' }}>{r.regime}</p>
                        <p style={{ color: '#64748b', fontSize: '12px' }}>{r.count} months</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                    {regime?.slice(-24).map((r, i) => (
                      <div
                        key={i}
                        style={{
                          padding: '10px 14px', borderRadius: '10px',
                          background: `${REGIME_COLORS[r.predicted] || REGIME_COLORS[r.actual] || '#3b82f6'}15`,
                          border:     `1px solid ${REGIME_COLORS[r.predicted] || REGIME_COLORS[r.actual] || '#3b82f6'}30`,
                        }}
                      >
                        <p style={{ color: '#64748b', fontSize: '10px' }}>{r.date?.slice(0, 7)}</p>
                        <p style={{ color: REGIME_COLORS[r.predicted] || REGIME_COLORS[r.actual] || '#94a3b8', fontSize: '12px', fontWeight: '600' }}>
                          {r.predicted || r.actual}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'sectors' && (
            <div>
              <h3 style={{ color: 'white', fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>Sector Rankings by Regime</h3>
              {sectorByRegime?.map(regimeData => (
                <div key={regimeData.regime} style={{ marginBottom: '32px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: REGIME_COLORS[regimeData.regime] }} />
                    <h4 style={{ color: REGIME_COLORS[regimeData.regime], fontSize: '16px', fontWeight: '700' }}>{regimeData.regime}</h4>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {regimeData.sectors.slice(0, 5).map((s, i) => (
                      <div key={s.sector} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ color: '#64748b', fontSize: '12px', width: '20px', textAlign: 'right' }}>#{i + 1}</span>
                        <div style={{ flex: 1, height: '32px', borderRadius: '6px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                          <div style={{
                            height: '100%',
                            width: `${s.count > 0 ? Math.max(10, (s.count / (regimeData.sectors[0].count || 1)) * 100) : 5}%`,
                            background: `linear-gradient(90deg, ${REGIME_COLORS[regimeData.regime]}40, ${REGIME_COLORS[regimeData.regime]}20)`,
                            display: 'flex', alignItems: 'center', paddingLeft: '12px',
                          }}>
                            <span style={{ color: 'white', fontSize: '12px', fontWeight: '600', whiteSpace: 'nowrap' }}>{s.sector}</span>
                          </div>
                        </div>
                        <span style={{ color: '#64748b', fontSize: '12px', width: '60px' }}>{s.count} months</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {latestRankings && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6"
          >
            <h3 style={{ color: 'white', fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Latest Monthly Rankings</h3>
            <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '24px' }}>
              {latestRankings.date} · Regime: <span style={{ color: REGIME_COLORS[latestRankings.Regime], fontWeight: '600' }}>{latestRankings.Regime}</span>
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(rank => {
                const sector = latestRankings[`Rank_${rank}`]
                if (!sector) return null
                const rankColors = ['#ffd700', '#c0c0c0', '#cd7f32', '#3b82f6', '#8b5cf6', '#22c55e', '#f97316', '#06b6d4']
                return (
                  <div
                    key={rank}
                    style={{
                      padding: '16px', borderRadius: '12px',
                      background: 'rgba(255,255,255,0.03)',
                      border: `1px solid ${rankColors[rank - 1]}30`,
                      display: 'flex', flexDirection: 'column', gap: '6px',
                    }}
                  >
                    <span style={{ color: rankColors[rank - 1], fontSize: '20px', fontWeight: '800' }}>#{rank}</span>
                    <span style={{ color: 'white', fontSize: '13px', fontWeight: '600' }}>{sector.replace('NIFTY_', 'NIFTY ')}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  )
}