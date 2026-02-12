
import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { AnalysisReport } from '../types';

interface DashboardProps {
  report: AnalysisReport;
  domain: string;
}

const Dashboard: React.FC<DashboardProps> = ({ report, domain }) => {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">LLM Activity for {domain}</h1>
          <p className="text-slate-500">Last 30 days of AI crawler traffic from <code className="bg-slate-200 px-1 rounded">/logs</code></p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center gap-2">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
             Export Report
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total LLM Requests</p>
          <div className="flex items-end gap-2 mt-1">
            <span className="text-3xl font-bold text-slate-900">{report.totalBotRequests.toLocaleString()}</span>
            <span className="text-amber-500 text-sm font-semibold mb-1">AI Traffic</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Bot Families</p>
          <div className="flex items-end gap-2 mt-1">
            <span className="text-3xl font-bold text-slate-900">{report.detectedLlmFamilies}</span>
            <span className="text-blue-500 text-sm font-semibold mb-1">Unique Sources</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Scraping Volume</p>
          <div className="flex items-end gap-2 mt-1">
            <span className="text-3xl font-bold text-slate-900">{report.bandwidthConsumed}</span>
            <span className="text-slate-400 text-sm font-semibold mb-1">Est. Payload</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trend Area Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">LLM Crawl Trend (30 Days)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={report.dailyTrends}>
                <defs>
                  <linearGradient id="colorGpt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}}
                  interval={6}
                />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="gpt" stackId="1" stroke="#10b981" fillOpacity={1} fill="url(#colorGpt)" name="OpenAI / GPT" />
                <Area type="monotone" dataKey="claude" stackId="1" stroke="#d97706" fill="#d97706" fillOpacity={0.1} name="Anthropic / Claude" />
                <Area type="monotone" dataKey="others" stackId="1" stroke="#6366f1" fill="#6366f1" fillOpacity={0.1} name="Other AI Bots" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Agent Pie Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Bot Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={report.topAgents}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="hits"
                  nameKey="agent"
                >
                  {report.topAgents.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || ['#10b981', '#d97706', '#6366f1', '#ec4899'][index % 4]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Resources */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900">Most Scraped Paths</h3>
          </div>
          <div className="divide-y divide-slate-100">
            {report.topResources.map((res, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                    {i + 1}
                  </span>
                  <code className="text-sm text-slate-600 bg-slate-100 px-2 py-0.5 rounded">{res.path}</code>
                </div>
                <span className="text-sm font-bold text-slate-900">{res.hits.toLocaleString()} AI hits</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Agents Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900">AI Crawler Breakdown</h3>
          </div>
          <div className="p-6 space-y-4">
            {report.topAgents.map((agent, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-700">{agent.agent}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200 uppercase font-bold tracking-tighter">
                      {agent.category}
                    </span>
                  </div>
                  <span className="text-slate-500">{agent.percentage}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-1000" 
                    style={{ width: `${agent.percentage}%`, backgroundColor: agent.color || '#6366f1' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
