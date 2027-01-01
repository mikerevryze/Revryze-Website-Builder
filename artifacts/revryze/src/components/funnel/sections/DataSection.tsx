import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";
import { cycleBuckets, monthlyLeadAge } from "@/data/stats";

export default function DataSection() {
  return (
    <section id="data" className="px-5 md:px-12 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl leading-[1.1] text-balance tracking-tight mb-4 text-foreground">The machine, measured.</h2>
          <p className="text-xl text-muted-foreground max-w-3xl">
            A 13-week slice from a single client account. Four simultaneous prelaunches, 394 closed-won founding memberships in one window. This is what one engagement looks like when you zoom in.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">

          {/* Chart 1 */}
          <div className="bg-card p-6 md:p-8 rounded-2xl border border-border">
            <h3 className="text-xl font-bold text-foreground mb-6">Sales cycle distribution</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cycleBuckets} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(143,163,154,0.15)" />
                  <XAxis dataKey="label" stroke="#8FA39A" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#8FA39A" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v: number) => `${v}%`} />
                  <Tooltip
                    cursor={{ fill: 'rgba(43,240,166,0.05)' }}
                    contentStyle={{ backgroundColor: '#101513', border: '1px solid rgba(143,163,154,0.3)', borderRadius: '8px', color: '#F4F6F4' }}
                    formatter={(v: number) => [`${Number(v).toFixed(1)}% of closes`, '']}
                  />
                  <Bar dataKey="pct" radius={[4, 4, 0, 0]} isAnimationActive>
                    {cycleBuckets.map((_, i) => (
                      <Cell key={i} fill={i < 3 ? "#2BF0A6" : "rgba(43,240,166,0.45)"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-primary font-medium">Half of all founding memberships close within 3 days of the lead existing. The first hour decides most of them.</p>
            </div>
          </div>

          {/* Chart 2 */}
          <div className="bg-card p-6 md:p-8 rounded-2xl border border-border">
            <h3 className="text-xl font-bold text-foreground mb-6">The wake-up effect</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyLeadAge} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="mintGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2BF0A6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2BF0A6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(143,163,154,0.15)" />
                  <XAxis dataKey="month" stroke="#8FA39A" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#8FA39A" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#101513', border: '1px solid rgba(143,163,154,0.3)', borderRadius: '8px', color: '#F4F6F4' }} />
                  <Area type="monotone" dataKey="meanAgeDays" stroke="#2BF0A6" fill="url(#mintGrad)" strokeWidth={3} isAnimationActive />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-primary font-medium">In week 1 we close day-old leads. In the final weeks, deadline pressure closed leads that had been sitting cold for 60 to 83 days.</p>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center mb-8">
          <p className="text-primary font-display tabular-nums text-sm md:text-base tracking-tight leading-relaxed">
            <span className="font-bold">15%</span> same-day &nbsp;·&nbsp; <span className="font-bold">32%</span> &le;24h &nbsp;·&nbsp; <span className="font-bold">50%</span> &le;3 days &nbsp;·&nbsp; <span className="font-bold">72%</span> &le;1 week &nbsp;·&nbsp; median <span className="font-bold">3.5d</span> &nbsp;·&nbsp; mean <span className="font-bold">7.7d</span> &nbsp;·&nbsp; longest resurrected lead: <span className="font-bold">83 days</span>
          </p>
        </div>

        <p className="text-xs text-muted-foreground text-center">
          Closed-won records from a live client account, anonymized. One engagement window; excludes 30 records with incomplete or inconsistent date fields.
        </p>
      </div>
    </section>
  );
}
