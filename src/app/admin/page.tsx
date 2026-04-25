"use client";

import { useState } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, TrendingUp, Activity, MessageSquare, Star, Map, AlertTriangle, BrainCircuit, MessageCircle } from "lucide-react";

// Seed Data for Charts
const belongingData = [
  { week: 'Week 1', score: 3.2 },
  { week: 'Week 2', score: 3.5 },
  { week: 'Week 3', score: 3.8 },
  { week: 'Week 4', score: 4.1 },
  { week: 'Week 5', score: 4.4 },
];

const participationData = [
  { day: 'Mon', optins: 45 },
  { day: 'Tue', optins: 52 },
  { day: 'Wed', optins: 61 },
  { day: 'Thu', optins: 85 },
  { day: 'Fri', optins: 102 },
];

const tableTypesData = [
  { name: 'Connect', value: 45, color: '#3b82f6' }, // blue
  { name: 'Purpose', value: 30, color: '#a855f7' }, // purple
  { name: 'Give-Back', value: 15, color: '#22c55e' }, // green
  { name: 'Dilemma', value: 10, color: '#ef4444' }, // red
];

const sentimentData = [
  { theme: "Academic Stress", count: 124, sentiment: "negative", trend: "up" },
  { theme: "New Connections", count: 312, sentiment: "positive", trend: "up" },
  { theme: "Cafeteria Food Quality", count: 85, sentiment: "neutral", trend: "flat" },
  { theme: "Weekend Boredom", count: 94, sentiment: "negative", trend: "down" },
];

const recentReflections = [
  { name: "Ahmed", text: "Met 3 people I've seen around Bldg 4 but never spoke to. Great prompt.", rating: 5, table: "Connect" },
  { name: "Fatima", text: "The dilemma debate got heated but it was really respectful. Good food for thought.", rating: 4, table: "Dilemma" },
  { name: "Sami", text: "We ended up planning a weekend tutoring session for local kids in Ifrane. Sitting again tomorrow.", rating: 5, table: "Give-Back" },
];

export default function AdminDashboard() {
  const [password, setPassword] = useState("");
  const [auth, setAuth] = useState(false);

  // Simple demo lock
  if (!auth) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen px-4 animate-fade-in">
        <form 
          onSubmit={(e) => { e.preventDefault(); if (password === "aui2026") setAuth(true); }}
          className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md w-full max-w-sm"
        >
          <h2 className="text-xl font-bold text-white mb-4 text-center">Student Affairs Login</h2>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin Password"
            className="w-full bg-navy/80 border border-white/20 rounded-xl px-4 py-3 text-white mb-4 focus:ring-2 focus:ring-orange focus:outline-none"
          />
          <button type="submit" className="w-full bg-orange text-white font-bold py-3 rounded-xl hover:bg-orange/90 transition-colors">
            Access Dashboard
          </button>
          <p className="text-xs text-white/30 text-center mt-4">Hint: try aui2026</p>
        </form>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0f0f1a] p-4 md:p-8 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-black text-white">Open Table Dashboard</h1>
            <p className="text-white/50">Spring 2026 Pilot - Live Metrics</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <span className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full text-xs font-bold flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
              Pilot Active
            </span>
          </div>
        </header>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Students Matched", value: "345", icon: Users, trend: "+12% this week" },
            { label: "Repeat Opt-in Rate", value: "78%", icon: Activity, trend: "High stickiness" },
            { label: "Avg Belonging Score", value: "4.4/5", icon: TrendingUp, trend: "+1.2 since W1" },
            { label: "New Connections", value: "890", icon: MessageSquare, trend: "Reported in feedback" },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-5 rounded-2xl">
              <div className="flex items-start justify-between mb-2">
                <div className="p-2 bg-white/5 rounded-lg">
                  <stat.icon className="w-5 h-5 text-orange" />
                </div>
              </div>
              <div className="text-2xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs font-medium text-white/50">{stat.label}</div>
              <div className="text-[10px] text-green-400 mt-2 font-medium">{stat.trend}</div>
            </div>
          ))}
        </div>

        {/* Institutional Heatmap */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-blue-500/10 blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <h3 className="text-sm font-bold text-white/70 mb-2 uppercase tracking-wider flex items-center relative z-10">
            <Map className="w-4 h-4 mr-2 text-red-400" />
            Live Isolation Heatmap
          </h3>
          <p className="text-xs text-white/40 mb-6 relative z-10">Real-time isolation risk index based on opt-in density & dining hall absence over 7 days.</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
            {/* Building 4 */}
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 relative overflow-hidden shadow-[0_0_20px_rgba(239,68,68,0.1)]">
              <div className="absolute top-0 right-0 p-3">
                <AlertTriangle className="w-5 h-5 text-red-400 animate-pulse" />
              </div>
              <div className="text-sm font-bold text-white mb-1">Building 4 (Freshmen)</div>
              <div className="text-2xl font-black text-red-400 mb-2">High Risk</div>
              <div className="w-full bg-black/50 rounded-full h-1.5 mb-1">
                <div className="bg-red-500 h-1.5 rounded-full w-[85%]" />
              </div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest mt-3 flex items-center">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 animate-ping" />
                Triggering targeted nudges...
              </div>
            </div>
            
            {/* Building 8 */}
            <div className="bg-orange/10 border border-orange/20 rounded-xl p-4">
              <div className="text-sm font-bold text-white mb-1">Building 8</div>
              <div className="text-xl font-black text-orange mb-2">Elevated</div>
              <div className="w-full bg-black/50 rounded-full h-1.5">
                <div className="bg-orange h-1.5 rounded-full w-[60%]" />
              </div>
            </div>

            {/* Building 38 */}
            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
              <div className="text-sm font-bold text-white mb-1">Building 38 (Seniors)</div>
              <div className="text-xl font-black text-green-400 mb-2">Stable</div>
              <div className="w-full bg-black/50 rounded-full h-1.5">
                <div className="bg-green-400 h-1.5 rounded-full w-[25%]" />
              </div>
            </div>

            {/* Off Campus */}
            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
              <div className="text-sm font-bold text-white mb-1">Off-Campus</div>
              <div className="text-xl font-black text-green-400 mb-2">Stable</div>
              <div className="w-full bg-black/50 rounded-full h-1.5">
                <div className="bg-green-400 h-1.5 rounded-full w-[15%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          
          {/* Chart 1 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl lg:col-span-2">
            <h3 className="text-sm font-bold text-white/70 mb-6 uppercase tracking-wider">Daily Opt-ins (This Week)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={participationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="day" stroke="#ffffff50" axisLine={false} tickLine={false} />
                  <YAxis stroke="#ffffff50" axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a2e', borderColor: '#ffffff20', borderRadius: '12px' }}
                    itemStyle={{ color: '#ff8c00' }}
                  />
                  <Bar dataKey="optins" fill="#ff8c00" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <h3 className="text-sm font-bold text-white/70 mb-6 uppercase tracking-wider">Table Type Split</h3>
            <div className="h-64 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tableTypesData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {tableTypesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a2e', borderColor: '#ffffff20', borderRadius: '12px', border: 'none' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-black text-white">4</span>
                <span className="text-[10px] text-white/50 font-bold uppercase">Types</span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {tableTypesData.map(type => (
                <div key={type.name} className="flex items-center text-[10px] text-white/60">
                  <span className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: type.color }} />
                  {type.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Belonging Trend */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <h3 className="text-sm font-bold text-white/70 mb-6 uppercase tracking-wider">Belonging Index (UCLA Scale)</h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={belongingData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="week" stroke="#ffffff50" axisLine={false} tickLine={false} />
                  <YAxis domain={[1, 5]} stroke="#ffffff50" axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a2e', borderColor: '#ffffff20', borderRadius: '12px' }}
                  />
                  <Line type="monotone" dataKey="score" stroke="#22c55e" strokeWidth={3} dot={{ r: 4, fill: '#22c55e', strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* The Pulse: AI Sentiment Analysis */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <BrainCircuit className="w-24 h-24 text-purple-500 -mt-4 -mr-4" />
            </div>
            
            <h3 className="text-sm font-bold text-white/70 mb-1 uppercase tracking-wider flex justify-between items-center relative z-10">
              <span className="flex items-center text-purple-400">
                <BrainCircuit className="w-4 h-4 mr-2" />
                The Pulse: AI Sentiment
              </span>
              <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30">Live Aggregate</span>
            </h3>
            <p className="text-xs text-white/40 mb-4 relative z-10">Aggregated from 1,204 post-dinner reflection voice notes this week.</p>
            
            <div className="space-y-3 flex-1 relative z-10">
              {sentimentData.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5">
                  <div className="flex items-center">
                    <MessageCircle className={`w-4 h-4 mr-3 ${item.sentiment === 'positive' ? 'text-green-400' : item.sentiment === 'negative' ? 'text-red-400' : 'text-gray-400'}`} />
                    <div>
                      <div className="text-xs font-bold text-white">{item.theme}</div>
                      <div className="text-[10px] text-white/40">{item.count} mentions</div>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                    item.sentiment === 'positive' ? 'bg-green-500/20 text-green-400' : 
                    item.sentiment === 'negative' ? 'bg-red-500/20 text-red-400' : 
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {item.sentiment}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl relative z-10">
              <p className="text-[10px] text-purple-300 font-bold uppercase tracking-widest mb-1">AI Executive Summary</p>
              <p className="text-xs text-white/70 leading-relaxed italic">
                "Students are highly engaged with new social connections, but 'Academic Stress' mentions spiked 40% in SBA tables. Recommend deploying 'Decompression Tables' near Building 8."
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
