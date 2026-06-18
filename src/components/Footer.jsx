import { Link } from 'react-router-dom'
import { TrendingUp, GitBranch, Link2, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: '#020817', marginTop: '80px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 24px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '12px', background: 'linear-gradient(135deg, #3b82f6, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <TrendingUp size={18} color="white" />
              </div>
              <div>
                <p style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>Sector Rotation</p>
                <p style={{ color: '#94a3b8', fontSize: '12px' }}>Intelligence Engine</p>
              </div>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.6' }}>
              ML-powered Indian macro regime detection and sector allocation.
              Built with Random Forest, SHAP explainability, and live NSE data.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p style={{ color: 'white', fontWeight: '600', fontSize: '14px', marginBottom: '4px' }}>Navigation</p>
            <Link to="/" style={{ color: '#94a3b8', fontSize: '14px', textDecoration: 'none' }}>Home</Link>
            <Link to="/dashboard" style={{ color: '#94a3b8', fontSize: '14px', textDecoration: 'none' }}>Dashboard</Link>
            <Link to="/methodology" style={{ color: '#94a3b8', fontSize: '14px', textDecoration: 'none' }}>Methodology</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ color: 'white', fontWeight: '600', fontSize: '14px' }}>Built By</p>
            <div>
              <p style={{ color: 'white', fontWeight: 'bold' }}>Prem 
                Purswani
              </p>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>BTech CSE + MBA — Nirma University</p>
              <p style={{ color: '#64748b', fontSize: '12px', marginTop: '4px' }}>Targeting IB and Strategy Consulting 2029</p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="https://github.com" target="_blank" rel="noreferrer" style={{ padding: '8px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', display: 'flex' }}>
                <GitBranch size={16} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ padding: '8px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', display: 'flex' }}>
                <Link2 size={16} />
              </a>
              <a href="mailto:prempurswani333@gmail.com" style={{ padding: '8px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', display: 'flex' }}>
                <Mail size={16} />
              </a>
            </div>
          </div>

        </div>

        <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: '#64748b', fontSize: '12px' }}>2026 Sector Rotation Intelligence Engine India</p>
          <p style={{ color: '#64748b', fontSize: '12px' }}>Data: NSE via yfinance · ML: scikit-learn · Charts: Recharts</p>
        </div>

      </div>
    </footer>
  )
}