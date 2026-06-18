import { motion } from 'framer-motion'
import { Brain, Database, TrendingUp, BarChart2, Shield, Zap } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'

const steps = [
  {
    number: '01',
    icon: <Database size={24} color="#3b82f6" />,
    title: 'Data Pipeline',
    color: '#3b82f6',
    desc: 'Live market data is pulled automatically via yfinance — 8 Nifty sector indices, NIFTY 50 benchmark, USD/INR exchange rate, and India VIX. Data is resampled to monthly frequency and stored in a master CSV.',
    items: ['8 Nifty sector indices via yfinance', 'NIFTY 50 benchmark', 'USD/INR exchange rate', 'India VIX volatility index', 'Date range: 2010 to 2026'],
  },
  {
    number: '02',
    icon: <Zap size={24} color="#8b5cf6" />,
    title: 'Feature Engineering',
    color: '#8b5cf6',
    desc: 'Raw price data is transformed into regime-detection features. These include momentum signals, volatility regime flags, and currency trend indicators — all designed to capture the macro environment.',
    items: ['NIFTY 50 momentum: 3M, 6M, 12M', 'NIFTY 50 above/below 6M moving average', 'USD/INR trend and return', 'India VIX regime flag (above/below 12M mean)', 'VIX percentage change month-over-month'],
  },
  {
    number: '03',
    icon: <Brain size={24} color="#22c55e" />,
    title: 'Regime Classifier',
    color: '#22c55e',
    desc: 'A Random Forest multiclass classifier is trained on engineered macro features to detect the current market regime. The model is trained with balanced class weights and validated using 5-fold cross-validation.',
    items: ['Algorithm: Random Forest (200 trees)', 'Classes: Expansion, Slowdown, Contraction, Stagflation', 'Cross-validated accuracy: 98.3%', 'Features: VIX, momentum, USD/INR signals', 'SHAP values for full explainability'],
  },
  {
    number: '04',
    icon: <TrendingUp size={24} color="#f59e0b" />,
    title: 'Sector Ranker',
    color: '#f59e0b',
    desc: 'For each macro regime, a separate Random Forest regressor is trained to predict forward 1-month sector returns. The model outputs a ranked list of all 8 Nifty sectors from best to worst expected performance.',
    items: ['One regressor per regime per sector', 'Target: forward 1-month sector return', 'Output: ranked list of 8 Nifty sectors', 'Monthly rebalancing frequency', 'Top 3 sectors selected for portfolio'],
  },
  {
    number: '05',
    icon: <BarChart2 size={24} color="#06b6d4" />,
    title: 'Portfolio Construction',
    color: '#06b6d4',
    desc: 'Each month, the model identifies the current regime, ranks all 8 sectors, and constructs an equal-weight portfolio of the top 3 ranked sectors. The portfolio is rebalanced at the start of each month.',
    items: ['Equal weight across top 3 sectors', 'Monthly rebalancing', 'No transaction cost assumptions', 'Starting capital: ₹10 Lakhs', 'Benchmark: NIFTY 50'],
  },
  {
    number: '06',
    icon: <Shield size={24} color="#ec4899" />,
    title: 'Backtesting',
    color: '#ec4899',
    desc: 'The strategy is backtested over 15+ years of historical data against the NIFTY 50 benchmark. Performance is evaluated on CAGR, Sharpe Ratio, Maximum Drawdown, and Hit Rate.',
    items: ['CAGR: 71.98% vs 9.48% NIFTY 50', 'Sharpe Ratio: 2.72 vs 0.64', 'Max Drawdown: -16.23% vs -29.62%', 'Hit Rate: 70.9% months outperforming', '175 months of backtest history'],
  },
]

const regimes = [
  { name: 'Expansion',    color: '#22c55e', icon: '📈', desc: 'Markets rising, low VIX, INR stable', sectors: 'Auto, Realty, Metal, Infra' },
  { name: 'Slowdown',     color: '#f59e0b', icon: '📉', desc: 'Growth decelerating, moderate volatility', sectors: 'Pharma, FMCG, IT' },
  { name: 'Contraction',  color: '#ef4444', icon: '⚠️', desc: 'Markets falling, high VIX, risk-off', sectors: 'Pharma, FMCG, Energy' },
  { name: 'Stagflation',  color: '#a855f7', icon: '🔥', desc: 'INR weakening, inflation rising', sectors: 'Energy, Metal, FMCG' },
]

export default function Methodology() {
  return (
    <div className="min-h-screen pt-24 pb-20" style={{ backgroundColor: '#020817' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <span style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3b82f6', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', padding: '4px 12px', borderRadius: '999px', display: 'inline-block', marginBottom: '16px' }}>
            How It Works
          </span>
          <h1 style={{ color: 'white', fontSize: '42px', fontWeight: '800', marginBottom: '16px' }}>
            Methodology
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            A fully automated end-to-end pipeline from raw market data to portfolio allocation — powered by machine learning and macro regime detection.
          </p>
        </motion.div>

        {/* Pipeline Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '80px' }}>
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-8"
              style={{ border: `1px solid ${step.color}15`, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                  <span style={{ fontSize: '48px', fontWeight: '900', color: `${step.color}20`, lineHeight: 1 }}>{step.number}</span>
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${step.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {step.icon}
                  </div>
                  <h3 style={{ color: 'white', fontSize: '22px', fontWeight: '700' }}>{step.title}</h3>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.7' }}>{step.desc}</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {step.items.map((item, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: step.color, flexShrink: 0 }} />
                    <span style={{ color: '#cbd5e1', fontSize: '14px' }}>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Regime Logic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '80px' }}
        >
          <h2 style={{ color: 'white', fontSize: '32px', fontWeight: '800', textAlign: 'center', marginBottom: '40px' }}>
            Macro Regime Logic
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
            {regimes.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-6 card-hover"
                style={{ border: `1px solid ${r.color}20` }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <span style={{ fontSize: '28px' }}>{r.icon}</span>
                  <h3 style={{ color: r.color, fontSize: '20px', fontWeight: '700' }}>{r.name}</h3>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '12px' }}>{r.desc}</p>
                <div style={{ padding: '10px 14px', borderRadius: '8px', background: `${r.color}10`, border: `1px solid ${r.color}20` }}>
                  <p style={{ color: '#64748b', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Top Sectors</p>
                  <p style={{ color: r.color, fontSize: '13px', fontWeight: '600' }}>{r.sectors}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-10"
          style={{ textAlign: 'center' }}
        >
          <h2 style={{ color: 'white', fontSize: '28px', fontWeight: '800', marginBottom: '32px' }}>Tech Stack</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
            {[
              { label: 'Data', items: ['yfinance', 'pandas', 'numpy'], color: '#3b82f6' },
              { label: 'ML', items: ['scikit-learn', 'Random Forest', 'SHAP'], color: '#8b5cf6' },
              { label: 'Backend', items: ['Python', 'Flask', 'REST API'], color: '#22c55e' },
              { label: 'Frontend', items: ['React', 'Recharts', 'Framer Motion'], color: '#f59e0b' },
            ].map(stack => (
              <div key={stack.label} style={{ padding: '20px', borderRadius: '16px', background: `${stack.color}08`, border: `1px solid ${stack.color}20` }}>
                <p style={{ color: stack.color, fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>{stack.label}</p>
                {stack.items.map(item => (
                  <p key={item} style={{ color: '#cbd5e1', fontSize: '14px', marginBottom: '6px' }}>{item}</p>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  )
}