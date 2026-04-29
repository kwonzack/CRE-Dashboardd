import React, { useState } from 'react';
import { 
  Building2, 
  TrendingUp, 
  BarChart3, 
  PieChart as PieChartIcon, 
  Globe2, 
  ArrowUpRight, 
  ArrowDownRight, 
  Layers,
  Search,
  Settings,
  Bell,
  Menu,
  X,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { cn } from './lib/utils';
import { 
  MACRO_INDICATORS, 
  OFFICE_MARKET_KPI, 
  REGIONAL_OFFICE_DATA, 
  RECENT_TRANSACTIONS,
  VACANCY_TREND,
  SUPPLY_PIPELINE,
  MarketIndicator
} from './data/marketData';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-50 font-sans selection:bg-brand-accent selection:text-white">
      {/* Sidebar */}
      <aside className={cn(
        "bg-brand-900 flex flex-col shrink-0 transition-all duration-300",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10 h-10">
            <div className="w-8 h-8 bg-brand-accent rounded flex items-center justify-center shrink-0">
              <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
            </div>
            <AnimatePresence mode="wait">
              {isSidebarOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="text-white font-bold tracking-tight text-xl font-mono whitespace-nowrap"
                >
                  BAROMETER.ai
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <nav className="space-y-1">
            <NavItem 
              icon={<Globe2 />} 
              label="통합 대시보드" 
              isActive={activeTab === 'overview'} 
              onClick={() => setActiveTab('overview')}
              isOpen={isSidebarOpen}
            />
            <NavItem 
              icon={<TrendingUp />} 
              label="포트폴리오 분석" 
              isActive={activeTab === 'cycles'} 
              onClick={() => setActiveTab('cycles')}
              isOpen={isSidebarOpen}
            />
            <NavItem 
              icon={<BarChart3 />} 
              label="시장 지표" 
              isActive={activeTab === 'regional'} 
              onClick={() => setActiveTab('regional')}
              isOpen={isSidebarOpen}
            />
            <NavItem 
              icon={<Layers />} 
              label="데이터 취합" 
              isActive={activeTab === 'sectors'} 
              isOpen={isSidebarOpen}
            />
             <NavItem 
              icon={<FileText />} 
              label="통합 리포트" 
              isOpen={isSidebarOpen}
            />
          </nav>
        </div>

        <div className="mt-auto p-8 space-y-6">
          {isSidebarOpen && (
            <div className="p-4 bg-brand-800/50 rounded-lg border border-white/5 backdrop-blur-sm">
              <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-2 font-bold">동기화 상태</p>
              <div className="flex items-center justify-between">
                <span className="text-emerald-400 text-xs font-semibold">데이터 소스 활성</span>
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
              </div>
            </div>
          )}
          
          <div className="flex flex-col gap-2">
            <NavItem icon={<Settings />} label="설정" isOpen={isSidebarOpen} />
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="w-full flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden bg-slate-50">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div>
            <h1 className="text-sm font-semibold text-slate-500">
              종합 분석 현황 / <span className="text-slate-900">{activeTab === 'overview' ? '메인 바로미터' : '권역별 상세 현황'}</span>
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
              <button className="px-3 py-1 bg-white shadow-sm rounded-md text-xs font-semibold text-brand-900">실시간</button>
              <button className="px-3 py-1 text-xs font-semibold text-slate-500 hover:text-slate-700 transition-colors">과거 기록</button>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-brand-accent transition-colors">
                <Bell size={18} />
              </button>
              <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 shadow-inner flex items-center justify-center">
                 <span className="text-[10px] font-bold text-slate-500">AZ</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-8">
          {activeTab === 'overview' ? (
            <>
              {/* Top KPIs */}
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {OFFICE_MARKET_KPI.map((kpi, idx) => (
                  <KPICard key={idx} data={kpi} index={idx} />
                ))}
              </section>

              {/* Main Visualizations Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-auto lg:h-[480px]">
                {/* Performance Barometer Chart */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <TrendingUp size={16} className="text-brand-accent" /> 시장 성과 바로미터
                      </h3>
                      <p className="text-[10px] text-slate-400 font-mono italic mt-1 uppercase">프라임 오피스 지수 통합 벤치마크</p>
                    </div>
                    <select className="text-[10px] font-bold bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 outline-none font-mono text-slate-600 uppercase tracking-tighter">
                      <option>최근 6분기</option>
                      <option>2026년 전망</option>
                    </select>
                  </div>
                  <div className="flex-1 min-h-[300px] relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={VACANCY_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="quarter" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 9, fill: '#94a3b8', fontWeight: 600 }} 
                          dy={10}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 9, fill: '#94a3b8', fontWeight: 600 }} 
                          unit="%"
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '8px', color: 'white', fontSize: '11px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                          itemStyle={{ padding: '2px 0' }}
                          cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '4 4' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="Seoul" 
                          stroke="#3b82f6" 
                          fillOpacity={1} 
                          fill="url(#chartGradient)" 
                          strokeWidth={3}
                          activeDot={{ r: 6, strokeWidth: 0, fill: '#3b82f6' }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div className="flex gap-6">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">프라임 평균</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full border-2 border-brand-accent bg-transparent"></div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">A급 이하</span>
                      </div>
                    </div>
                    <div className="text-[10px] font-bold text-brand-accent flex items-center gap-1 uppercase tracking-tighter">
                      지수 목표 최적화 중 <ArrowUpRight size={12} />
                    </div>
                  </div>
                </div>

                {/* Intelligence Feed */}
                <IntelligenceFeed />
              </div>

              {/* Transactions Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/40">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2">
                        <Building2 size={16} className="text-brand-accent" /> 주요 자산 거래 현황 (Aggregate)
                      </h3>
                    </div>
                  </div>
                  <div className="overflow-x-auto font-mono">
                    <table className="w-full text-left">
                      <thead>
                        <tr>
                          <th className="data-grid-header">자산 프로필</th>
                          <th className="data-grid-header">권역</th>
                          <th className="data-grid-header text-right">평가액 (십억)</th>
                          <th className="data-grid-header text-right">평당가 (백만)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {RECENT_TRANSACTIONS.map((tx, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-4 px-4">
                              <span className="text-xs font-bold text-slate-900 block truncate leading-none mb-1.5">{tx.building}</span>
                              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">매수: {tx.buyer}</span>
                            </td>
                            <td className="py-4 px-4">
                              <span className={cn(
                                "text-[9px] font-black px-2 py-1 rounded-sm tracking-tighter border",
                                tx.region === 'CBD' ? "bg-blue-50 text-blue-600 border-blue-100" : "bg-emerald-50 text-emerald-600 border-emerald-100"
                              )}>
                                {tx.region}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-xs text-right text-slate-900 font-black tabular-nums tracking-tighter">₩{tx.price.toLocaleString()}</td>
                            <td className="py-4 px-4 text-[10px] text-right text-slate-500 font-bold tabular-nums italic shrink-0">{tx.unitPrice.toFixed(1)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-shadow flex flex-col justify-between">
                   <div className="mb-6">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2">
                       공급 파이프라인 (2026F)
                    </h3>
                    <p className="text-[10px] text-slate-400 font-mono mt-1 italic leading-relaxed uppercase font-bold">
                      도시 재생 및 재개발 프로젝트 공급 피크 도달
                    </p>
                  </div>
                  <div className="h-[220px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={SUPPLY_PIPELINE} barGap={0}>
                        <CartesianGrid strokeDasharray="2 2" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="year" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 9, fill: '#94a3b8', fontWeight: 600 }} 
                        />
                        <Tooltip 
                          cursor={{fill: '#f8fafc'}}
                          contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '8px', color: 'white', fontSize: '10px' }}
                        />
                        <Bar 
                          dataKey="supply" 
                          radius={[4, 4, 0, 0]} 
                          barSize={28}
                        >
                          {SUPPLY_PIPELINE.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={entry.year.includes('F') ? '#3b82f6' : '#f1f5f9'} 
                              stroke={entry.year.includes('F') ? 'none' : '#e2e8f0'}
                              strokeWidth={entry.year.includes('F') ? 0 : 1}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-8 flex items-start gap-4 p-5 bg-brand-900 rounded-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                      <Globe2 size={48} className="text-white" />
                    </div>
                    <div className="relative z-10">
                      <p className="text-[11px] leading-relaxed text-slate-400 font-bold uppercase tracking-tight">
                        <span className="text-white block mb-1 tracking-widest text-[10px]">기관 자문 의견 (Advisory)</span>
                        임대료가 역사적 고점에 도달함에 따라 ESG 인증 프라임 자산에 대한 선별적 투자 권고. 2027/28년에는 재개발 급증 이후 공급 조정 예상.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === 'regional' ? (
            <RegionalView />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
              <Layers size={48} className="opacity-20 translate-y-[-20%]" />
              <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-50">데이터 분석 모델 통합 중</p>
            </div>
          )}
          </div>
        </div>
      </main>
    </div>
  );
}

function RegionalView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {REGIONAL_OFFICE_DATA.map((data, idx) => (
          <motion.div 
            key={data.region} 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-xl border border-slate-200 p-8 hover:border-brand-accent transition-all duration-300 group hover:shadow-lg"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex flex-col">
                <h4 className="text-3xl font-black text-brand-950 font-mono italic leading-none">{data.region}</h4>
                <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest mt-2 px-2 py-0.5 bg-blue-50 rounded-full w-fit">프라임 섹터</span>
              </div>
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100 group-hover:bg-brand-accent group-hover:text-white transition-colors">
                <Building2 size={20} />
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-end justify-between border-b border-slate-50 pb-4">
                <span className="text-[11px] text-slate-400 uppercase font-black tracking-widest leading-none">공실률</span>
                <span className={cn(
                  "text-2xl font-bold font-mono tabular-nums leading-none tracking-tighter",
                  data.vacancy < 2 ? "text-emerald-500" : "text-brand-950"
                )}>{data.vacancy}%</span>
              </div>
              <div className="flex items-end justify-between border-b border-slate-50 pb-4">
                <span className="text-[11px] text-slate-400 uppercase font-black tracking-widest leading-none">기본 임대료</span>
                <div className="text-right flex flex-col items-end">
                   <span className="text-2xl font-bold font-mono text-brand-950 leading-none tracking-tighter tabular-nums">₩{(data.rent/1000).toFixed(1)}k</span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter mt-1">평당 / 월</span>
                </div>
              </div>
              <div className="flex items-end justify-between border-b border-slate-50 pb-4">
                <span className="text-[11px] text-slate-400 uppercase font-black tracking-widest leading-none">순흡수면적</span>
                <span className={cn(
                  "text-sm font-bold font-mono tabular-nums",
                  data.netAbsorption < 0 ? "text-brand-negative" : "text-emerald-500"
                )}>{data.netAbsorption > 0 ? '+' : ''}{data.netAbsorption.toLocaleString()} sqm</span>
              </div>
            </div>
            <div className="mt-10">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">2026년 파이프라인</div>
                <div className="text-[10px] font-black text-brand-accent font-mono">{(data.supply / 1000).toFixed(1)}k py</div>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden p-0.5 border border-slate-50 shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(data.supply / 150000) * 100}%` }}
                  transition={{ duration: 1.5, delay: idx * 0.2, ease: "easeOut" }}
                  className="bg-brand-accent h-full rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" 
                />
              </div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight mt-3 italic text-center">시장 수용 목표: 150k py</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-brand-900 text-white rounded-2xl p-10 relative overflow-hidden group shadow-2xl">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none -rotate-12 translate-x-1/4 group-hover:scale-110 transition-transform duration-1000">
          <BarChart3 size={500} />
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/5 mb-6">
            <div className="w-1.5 h-1.5 bg-brand-accent rounded-full border border-white/20 shadow-[0_0_8px_#3b82f6]"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-300">투자 전략 Insight</span>
          </div>
          <h3 className="text-4xl font-black mb-6 tracking-tighter leading-tight italic">권역별 차별화 <br/><span className="text-brand-accent underline underline-offset-8 decoration-white/10">수렴 및 발산 분석</span></h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-8 font-medium uppercase tracking-tight max-w-2xl">
            강남권(GBD)은 극심한 공급 부족과 역대 최저 공실률(1.7%)을 보이며 임대료 상승을 견인하고 있습니다. 도심권(CBD)은 대규모 재개발 레이어(118k sqm) 진입으로 단기적 변동성이 예상되나, 장기적 기관 수요 안정화의 기회가 될 것입니다. 여의도(YBD)는 금융 중심의 안정적 허브 역할을 지속합니다.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl flex flex-col hover:bg-white/10 transition-colors cursor-default">
              <span className="text-[10px] font-black text-brand-accent uppercase tracking-widest mb-1">매수 우위 권역</span>
              <span className="text-sm font-bold text-white tracking-widest">강남 (GBD 프라임)</span>
            </div>
            <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl flex flex-col hover:bg-white/10 transition-colors cursor-default">
              <span className="text-[10px] font-black text-brand-accent uppercase tracking-widest mb-1">밸류애드 전략</span>
              <span className="text-sm font-bold text-white tracking-widest">도심 도시 재생 (CBD)</span>
            </div>
            <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl flex flex-col hover:bg-white/10 transition-colors cursor-default ml-auto">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">리스크 등급</span>
              <span className="text-sm font-bold text-emerald-400 tracking-widest">안정 / 낮음</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function NavItem({ icon, label, isActive, onClick, isOpen }: { 
  icon: React.ReactNode, 
  label: string, 
  isActive?: boolean, 
  onClick?: () => void,
  isOpen: boolean
}) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 p-3 rounded-md transition-all duration-200 group relative",
        isActive ? "bg-brand-accent text-white shadow-lg shadow-brand-accent/20" : "text-white/60 hover:bg-white/10 hover:text-white"
      )}
    >
      <span className={cn("shrink-0 transition-transform group-hover:scale-110", isActive ? "text-white" : "text-white/60")}>
        {React.cloneElement(icon as React.ReactElement, { size: 20 })}
      </span>
      {isOpen && (
        <span className="text-sm font-medium whitespace-nowrap overflow-hidden text-ellipsis">
          {label}
        </span>
      )}
      {!isOpen && isActive && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-l-full" />
      )}
    </button>
  );
}

interface KPICardProps {
  data: MarketIndicator;
  index: number;
  key?: React.Key;
}

const KPICard = ({ data, index }: KPICardProps) => {
  const isUp = data.trend === 'up';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col hover:shadow-md transition-shadow group"
    >
      <div className="flex items-center justify-between mb-3 border-b border-slate-50 pb-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{data.label}</span>
        {data.trend && (
          <div className={cn(
            "p-1 rounded-full",
            isUp ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-brand-negative"
          )}>
            {isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          </div>
        )}
      </div>
      <div className="flex items-end gap-2 mb-1">
        <span className="text-2xl font-bold text-slate-900 tabular-nums tracking-tight">
          {typeof data.value === 'number' && data.unit === 'KRW/Py' ? `₩${(data.value/10000).toFixed(1)}M` : (typeof data.value === 'number' ? data.value.toLocaleString() : data.value)}
          {data.unit === '%' ? data.unit : ''}
        </span>
        {data.change && (
          <span className={cn(
            "text-[10px] font-bold pb-1",
            isUp ? "text-emerald-600" : "text-brand-negative"
          )}>
            {data.change}
          </span>
        )}
      </div>
      <div className="flex items-center justify-between mt-auto pt-2">
        <span className="text-[9px] font-mono text-slate-400 truncate pr-2">SRC: {data.source}</span>
        {data.unit && data.unit !== '%' && (
          <span className="text-[9px] font-bold text-slate-300 uppercase tracking-tighter shrink-0">{data.unit}</span>
        )}
      </div>
    </motion.div>
  );
};

function IntelligenceFeed() {
  const feeds = [
    { title: "서울스퀘어 데이터 통합", desc: "MDM 자산 취득 및 캡레이트 분석 수치가 핵심 지표에 반영되었습니다.", type: "blue", time: "2시간 전" },
    { title: "강남권역 시장 조정", desc: "GBD 공실률 임계치 도달 경고: 사상 최저(1.7%) 감지됨.", type: "emerald", time: "4시간 전" },
    { title: "분당권 파이프라인 경보", desc: "현재 개발 지연으로 인해 2027년 공급 부족이 예상됩니다.", type: "amber", time: "8시간 전" },
    { title: "과거 데이터 백필 완료", desc: "2020-2023년 산재된 리포트 데이터가 벤치마크 지수에 통합되었습니다.", type: "slate", time: "1일 전" },
  ];

  const colors = {
    blue: "bg-blue-500",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    slate: "bg-slate-600"
  };

  return (
    <div className="bg-brand-900 text-white rounded-xl shadow-xl flex flex-col p-6 h-full relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
        <Layers size={140} />
      </div>
      <div className="flex items-center justify-between mb-8 relative z-10">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">인텔리전스 피드</h3>
        <span className="px-2 py-0.5 bg-white/10 text-[9px] font-black rounded uppercase tracking-widest text-slate-400">실시간</span>
      </div>
      <div className="space-y-6 flex-1 overflow-hidden relative z-10">
        {feeds.map((feed, idx) => (
          <div key={idx} className="flex gap-4 group/item">
            <div className={cn("w-1 rounded-full h-10 shrink-0 transition-all duration-300 group-hover/item:h-12", colors[feed.type as keyof typeof colors])}></div>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-xs font-semibold truncate group-hover/item:text-brand-accent transition-colors">{feed.title}</p>
                <span className="text-[8px] font-mono text-slate-500 shrink-0 uppercase">{feed.time}</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-normal line-clamp-2">{feed.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="mt-8 w-full py-2.5 bg-slate-800 text-[10px] font-bold tracking-[0.2em] rounded-md uppercase hover:bg-brand-accent transition-all duration-300 shadow-lg shadow-black/20 group-hover:translate-y-[-2px]">
        마스터 리포트 생성
      </button>
    </div>
  );
}
