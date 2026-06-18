import { useMemo, useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Activity, ArrowRight, BarChart2, Brain, ChevronDown, Shield, TrendingUp, Zap } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import RegimeBadge from '../components/RegimeBadge'
import MetricCard from '../components/MetricCard'

function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let current = 0
        const steps = 60
        const increment = target / steps
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            setCount(target)
            clearInterval(timer)
          } else {
            setCount(Math.floor(current))
          }
        }, 2000 / steps)
      }
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

const PARTICLES = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  width: 2 + (i * 7) % 6,
  height: 2 + (i * 7) % 6,
  left: `${(i * 17 + 5) % 100}%`,
  top: `${(i * 13 + 10) % 100}%`,
  duration: 3 + (i % 4),
  delay: i % 3,
}))

export default function Hero() {
  const { data: current, loading } = useApi('/api/current')
  const { data: metrics } = useApi('/api/metrics')
  const strategyMetrics = metrics?.Strategy || {}

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(30,58,138,0.1), transparent, #020817)' }} />

      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{ width: p.width, height: p.height, left: p.left, top: p.top, backgroundColor: 'rgba(59,130,246,0.2)' }}
          animate={{ y: [0, -25, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: p.duration, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-20">
        <div className="flex flex-col items-center text-center gap-8">

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full"
            style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}
          >
            <Activity size={14} className="text-blue-400" />
            <span className="text-blue-300 text-sm font-medium">Live ML Engine · NSE Data · 2010–2026</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight">
              India Sector{' '}
              <span className="gradient-text">Rotation</span>
              <br />
              Intelligence Engine
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-3xl leading-relaxed mx-auto mt-4">
              ML-powered macroeconomic regime detection that predicts optimal
              Nifty sector allocation — combining quantitative finance with explainable AI.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/dashboard"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-semibold text-sm transition-all duration-200"
              style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}
            >
              <BarChart2 size={18} />
              View Live Dashboard
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/methodology"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-slate-300 font-semibold text-sm glass"
            >
              <Brain size={18} />
              How It Works
            </Link>
          </motion.div>

          {!loading && current && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="glass rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 max-w-2xl w-full"
            >
              <div className="flex flex-col items-center md:items-start gap-2">
                <p className="text-slate-400 text-xs font-medium tracking-wider uppercase">Current Macro Regime</p>
                <RegimeBadge regime={current.current_regime} size="lg" />
                <p className="text-slate-500 text-xs">{current.regime_date}</p>
              </div>
              <div className="w-px h-12 bg-white/10 hidden md:block" />
              <div className="flex flex-col gap-2 flex-1">
                <p className="text-slate-400 text-xs font-medium tracking-wider uppercase">Top Sectors This Month</p>
                <div className="flex flex-wrap gap-2">
                  {current.top_sectors?.map((s) => (
                    <span
                      key={s.rank}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-blue-300 text-xs font-semibold"
                      style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}
                    >
                      <span className="text-slate-500">#{s.rank}</span>
                      {s.sector}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="Strategy CAGR" value={`${strategyMetrics['CAGR (%)'] ?? '71.98'}%`} sub="vs 9.48% NIFTY 50" icon="🚀" color="#3b82f6" delay={0} />
          <MetricCard label="Sharpe Ratio" value={strategyMetrics['Sharpe Ratio'] ?? '2.72'} sub="vs 0.64 benchmark" icon="⚡" color="#8b5cf6" delay={0.1} />
          <MetricCard label="Max Drawdown" value={`${strategyMetrics['Max Drawdown (%)'] ?? '-16.23'}%`} sub="vs -29.62% NIFTY 50" icon="🛡️" color="#22c55e" delay={0.2} />
          <MetricCard label="Hit Rate" value={`${Math.round(strategyMetrics['Hit_Rate (%)'] ?? 70.9)}%`} sub="months beating NIFTY 50" icon="🎯" color="#f59e0b" delay={0.3} />
        </div>

        <div className="mt-24">
          <h2 className="text-3xl font-bold text-white text-center mb-12">What is Inside</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Brain className="text-blue-400" size={24} />, title: 'Regime Classifier', desc: 'Random Forest model classifies market into Expansion, Slowdown, Contraction, or Stagflation with 98.3% accuracy.', color: '#3b82f6', delay: 0 },
              { icon: <TrendingUp className="text-violet-400" size={24} />, title: 'Sector Ranker', desc: 'Per-regime regressors predict forward 1-month returns for 8 Nifty sectors. Top 3 held with equal weight monthly.', color: '#8b5cf6', delay: 0.1 },
              { icon: <Shield className="text-green-400" size={24} />, title: 'Backtested Strategy', desc: '15+ years of backtesting vs NIFTY 50. CAGR 71.98%, Sharpe 2.72, max drawdown -16.23%.', color: '#22c55e', delay: 0.2 },
              { icon: <Zap className="text-yellow-400" size={24} />, title: 'SHAP Explainability', desc: 'Every regime prediction explained using SHAP values — full transparency, no black box.', color: '#f59e0b', delay: 0.3 },
              { icon: <BarChart2 className="text-cyan-400" size={24} />, title: 'Live Dashboards', desc: 'Interactive Recharts visualizations pulling live data from Flask API — performance, drawdown, heatmap.', color: '#06b6d4', delay: 0.4 },
              { icon: <Activity className="text-pink-400" size={24} />, title: 'Live Data Pipeline', desc: 'Automated pipeline pulls 8 Nifty indices, NIFTY 50, USD/INR, and India VIX via yfinance.', color: '#ec4899', delay: 0.5 },
            ].map(({ icon, title, desc, color, delay }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 flex flex-col gap-4 card-hover"
                style={{ borderColor: `${color}15` }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
                  {icon}
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-2">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 glass rounded-2xl p-10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 15, suffix: '+', label: 'Years of Data' },
              { value: 8, suffix: '', label: 'Nifty Sectors' },
              { value: 98, suffix: '%', label: 'Model Accuracy' },
              { value: 175, suffix: '', label: 'Months Backtested' },
            ].map(({ value, suffix, label }) => (
              <div key={label} className="flex flex-col gap-2">
                <span className="text-4xl font-black gradient-text">
                  <Counter target={value} suffix={suffix} />
                </span>
                <span className="text-slate-400 text-sm">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="flex justify-center mt-16">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-slate-500"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ChevronDown size={18} />
          </motion.div>
        </div>
      </div>
    </div>
  )
}