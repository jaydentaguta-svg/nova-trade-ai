import { useEffect, useMemo, useRef, useState } from 'react';
import { createChart, CandlestickSeries, ColorType, type IChartApi, type UTCTimestamp } from 'lightweight-charts';
import { Activity, ArrowDownRight, ArrowUpRight, Bell, Bot, CandlestickChart, ChevronDown, CircleHelp, LayoutDashboard, Menu, Plus, Search, Settings2, ShieldCheck, Sparkles, Wallet, X } from 'lucide-react';

type SymbolRow = { symbol: string; name: string; price: string; change: string; positive: boolean };
const markets: SymbolRow[] = [
  { symbol: 'EURUSD', name: 'Euro / US Dollar', price: '1.08426', change: '+0.18%', positive: true },
  { symbol: 'GBPUSD', name: 'British Pound / US Dollar', price: '1.27140', change: '+0.09%', positive: true },
  { symbol: 'USDJPY', name: 'US Dollar / Japanese Yen', price: '149.820', change: '-0.12%', positive: false },
  { symbol: 'XAUUSD', name: 'Gold / US Dollar', price: '2,034.60', change: '+0.42%', positive: true },
  { symbol: 'BTCUSD', name: 'Bitcoin / US Dollar', price: '42,680.00', change: '-0.35%', positive: false },
];

function PriceChart({ symbol, period }: { symbol: string; period: string }) {
  const host = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  useEffect(() => {
    if (!host.current) return;
    const chart = createChart(host.current, {
      autoSize: true,
      layout: { background: { type: ColorType.Solid, color: '#0b1727' }, textColor: '#8294aa', fontFamily: 'Inter, system-ui, sans-serif' },
      grid: { vertLines: { color: '#142438' }, horzLines: { color: '#142438' } },
      rightPriceScale: { borderColor: '#1b2b40' },
      timeScale: { borderColor: '#1b2b40', timeVisible: true },
      crosshair: { vertLine: { color: '#54718d' }, horzLine: { color: '#54718d' } },
    });
    const candles = chart.addSeries(CandlestickSeries, {
      upColor: '#20c997', downColor: '#ff667a', borderUpColor: '#20c997',
      borderDownColor: '#ff667a', wickUpColor: '#20c997', wickDownColor: '#ff667a',
    });
    const base = symbol === 'XAUUSD' ? 2030 : symbol === 'BTCUSD' ? 42600 : symbol === 'USDJPY' ? 149.8 : 1.08;
    const now = Math.floor(Date.now() / 1000);
    const interval = period === '15M' ? 900 : period === '4H' ? 14400 : period === '1D' ? 86400 : 3600;
    const rows = Array.from({ length: 72 }, (_, i) => {
      const drift = Math.sin(i * 0.43) * base * 0.001 + Math.cos(i * 0.17) * base * 0.0007;
      const open = base + drift + Math.sin(i * 0.7) * base * 0.0005;
      const close = open + Math.cos(i * 1.13) * base * 0.0008;
      return { time: (now - (71 - i) * interval) as UTCTimestamp, open, high: Math.max(open, close) + base * 0.00035, low: Math.min(open, close) - base * 0.00035, close };
    });
    candles.setData(rows);
    chart.timeScale().fitContent();
    chartRef.current = chart;
    const resize = () => chart.timeScale().fitContent();
    window.addEventListener('resize', resize);
    return () => { window.removeEventListener('resize', resize); chart.remove(); chartRef.current = null; };
  }, [symbol, period]);
  return <div className="chart-wrap"><div ref={host} className="chart-host" /><div className="chart-watermark">NOVA <span>DEMO DATA</span></div></div>;
}

export default function App() {
  const [active, setActive] = useState('Overview');
  const [symbol, setSymbol] = useState('EURUSD');
  const [period, setPeriod] = useState('1H');
  const [mode, setMode] = useState<'BUY' | 'SELL'>('BUY');
  const [showConnect, setShowConnect] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [watchQuery, setWatchQuery] = useState('');
  const [risk, setRisk] = useState('1.0');
  const [notice, setNotice] = useState('Demo workspace · No broker connected');
  const selected = markets.find(m => m.symbol === symbol) ?? markets[0];
  const filtered = useMemo(() => markets.filter(m => (m.symbol + m.name).toLowerCase().includes(watchQuery.toLowerCase())), [watchQuery]);
  const nav = [{ label: 'Overview', icon: LayoutDashboard }, { label: 'Trading', icon: CandlestickChart }, { label: 'AI Analyst', icon: Bot }, { label: 'Portfolio', icon: Wallet }];
  const submitOrder = () => setNotice('Demo only: connect a supported broker to place real orders.');
  return <div className="app-shell">
    <aside className={`sidebar ${showMobileNav ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark">N</div><div><b>NOVA</b><span>TRADE AI</span></div><button className="icon-btn mobile-close" onClick={() => setShowMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(item => <button key={item.label} className={active === item.label ? 'nav-item active' : 'nav-item'} onClick={() => { setActive(item.label); setShowMobileNav(false); }}><item.icon size={18}/>{item.label}{item.label === 'AI Analyst' && <span className="nav-new">AI</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="secure-note"><ShieldCheck size={17}/><span><b>Security first</b><small>Demo environment</small></span></div><button className="nav-item"><Settings2 size={18}/>Settings</button><div className="profile"><div className="avatar">NT</div><div><b>NOVA Trader</b><small>Personal workspace</small></div><ChevronDown size={15}/></div></div>
    </aside>
    {showMobileNav && <div className="scrim" onClick={() => setShowMobileNav(false)} />}
    <main className="main-area">
      <header className="topbar"><div className="top-left"><button className="icon-btn mobile-menu" onClick={() => setShowMobileNav(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{active}</b></div></div><div className="top-actions"><span className="demo-pill"><i/> DEMO MODE</span><button className="icon-btn" aria-label="Notifications"><Bell size={18}/></button><button className="connect-btn" onClick={() => setShowConnect(true)}><Plus size={16}/> Connect broker</button></div></header>
      <div className="content">
        <section className="welcome-row"><div><div className="eyebrow">TRADING INTELLIGENCE, REIMAGINED</div><h1>{active === 'Overview' ? 'Market overview' : active}</h1><p>One workspace for your markets, decisions and trading activity.</p></div><div className="date-chip"><Activity size={15}/> Markets dashboard</div></section>
        <section className="stat-grid">
          <div className="stat-card"><div className="stat-head">Account balance <Wallet size={17}/></div><div className="stat-value">— <small>USD</small></div><div className="stat-foot">Connect a broker to view balance</div></div>
          <div className="stat-card"><div className="stat-head">Equity <Activity size={17}/></div><div className="stat-value">— <small>USD</small></div><div className="stat-foot">Live account data unavailable</div></div>
          <div className="stat-card"><div className="stat-head">Open positions <CandlestickChart size={17}/></div><div className="stat-value">0</div><div className="stat-foot">No active broker positions</div></div>
          <div className="stat-card accent-card"><div className="stat-head">AI market assistant <Sparkles size={17}/></div><div className="stat-value">Ready</div><div className="stat-foot"><span className="status-dot"/> Analysis workspace initialized</div></div>
        </section>
        <section className="trading-layout">
          <div className="panel chart-panel">
            <div className="panel-header chart-header"><div><div className="panel-title">Market chart</div><div className="instrument"><b>{symbol}</b><span>{markets.find(m => m.symbol === symbol)?.name}</span></div></div><div className="periods">{['15M','1H','4H','1D'].map(p => <button key={p} className={period === p ? 'period active' : 'period'} onClick={() => setPeriod(p)}>{p}</button>)}</div></div>
            <div className="chart-price"><strong>{selected.price}</strong><span className={selected.positive ? 'positive' : 'negative'}>{selected.change} today</span></div>
            <PriceChart symbol={symbol} period={period}/>
            <div className="chart-legend"><span><i className="up-dot"/> Bullish</span><span><i className="down-dot"/> Bearish</span><span className="sample-label">Illustrative sample candles · Not live prices</span></div>
          </div>
          <div className="panel watch-panel"><div className="panel-header"><div className="panel-title">Market watch</div><button className="icon-btn small"><Plus size={16}/></button></div><div className="search-box"><Search size={15}/><input value={watchQuery} onChange={e => setWatchQuery(e.target.value)} placeholder="Search instruments"/></div><div className="market-list">{filtered.map(m => <button key={m.symbol} className={symbol === m.symbol ? 'market-row selected' : 'market-row'} onClick={() => setSymbol(m.symbol)}><span className="market-icon">{m.symbol.slice(0,1)}</span><span className="market-name"><b>{m.symbol}</b><small>{m.name}</small></span><span className="market-quote"><b>{m.price}</b><small className={m.positive ? 'positive' : 'negative'}>{m.change}</small></span></button>)}</div><div className="watch-note">Sample quotes for interface preview</div></div>
        </section>
        <section className="bottom-grid">
          <div className="panel order-panel"><div className="panel-header"><div className="panel-title">Manual order ticket</div><span className="demo-tag">DEMO PREVIEW</span></div><div className="order-symbol"><div><b>{symbol}</b><small>{selected.name}</small></div><span>{selected.price}</span></div><div className="side-toggle"><button className={mode === 'BUY' ? 'buy active' : 'buy'} onClick={() => setMode('BUY')}><ArrowUpRight size={16}/> BUY</button><button className={mode === 'SELL' ? 'sell active' : 'sell'} onClick={() => setMode('SELL')}><ArrowDownRight size={16}/> SELL</button></div><div className="form-grid"><label>Volume (lots)<input type="number" min="0.01" step="0.01" defaultValue="0.01"/></label><label>Risk per trade (%)<input type="number" min="0.1" max="2" step="0.1" value={risk} onChange={e => setRisk(e.target.value)}/></label><label>Stop loss<input placeholder="Price level"/></label><label>Take profit<input placeholder="Price level"/></label></div><button className="order-submit" onClick={submitOrder}>{mode} · Demo preview</button><p className="fine-print">No order is sent. Broker execution is not connected in this build.</p></div>
          <div className="panel ai-panel"><div className="ai-heading"><div className="ai-icon"><Sparkles size={19}/></div><div><div className="panel-title">NOVA AI analyst</div><small>Assisted market research</small></div><span className="beta-tag">FOUNDATION</span></div><div className="ai-placeholder"><Bot size={25}/><b>Your AI analyst is being prepared</b><p>Next: connect verified market data, then add explainable technical analysis and risk-aware trade ideas.</p></div><div className="ai-checks"><div><ShieldCheck size={15}/> No autonomous execution</div><div><CircleHelp size={15}/> Signals will include reasoning and risk</div></div></div>
        </section>
        <div className="notice-bar"><ShieldCheck size={16}/>{notice}<button onClick={() => setNotice('Demo workspace · No broker connected')}>Dismiss</button></div>
        <footer>NOVA TRADE AI <span>Version 0.1.0 · Foundation build</span></footer>
      </div>
    </main>
    {showConnect && <div className="modal-backdrop" onClick={() => setShowConnect(false)}><div className="modal" onClick={e => e.stopPropagation()}><button className="modal-close icon-btn" onClick={() => setShowConnect(false)}><X size={18}/></button><div className="modal-icon"><Wallet size={22}/></div><h2>Connect a broker</h2><p>Broker connections are not enabled yet. We'll start with a secure MT5 integration bridge and demo-account testing.</p><div className="broker-option"><b>MetaTrader 5</b><span>Planned integration · Demo first</span></div><button className="order-submit" onClick={() => { setShowConnect(false); setNotice('Broker connection is on the development roadmap. No credentials have been requested.'); }}>Got it</button></div></div>}
  </div>;
}