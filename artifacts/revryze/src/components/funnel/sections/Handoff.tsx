export default function Handoff() {
  return (
    <section id="handoff" className="px-6 md:px-12 py-32 bg-card/40 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-16 text-center text-foreground">What happens after the campaign.</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-card border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors group">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <div className="w-4 h-4 bg-primary rounded-full"></div>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Open with momentum</h3>
            <p className="text-muted-foreground leading-relaxed">
              Every lead gets pushed into the studio through day 30, converting at founding rates. The opening is the conversion event, not the finish line.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors group">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Everything transfers</h3>
            <p className="text-muted-foreground leading-relaxed">
              Every call recording, every conversation, every data point. The owner's team inherits a warm book, not a cold start.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors group">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Your team finishes ready</h3>
            <p className="text-muted-foreground leading-relaxed">
              The GM is inside the campaign from day one: same threads, same dashboard, same playbook. By opening day they know which offers converted, what the market responded to, and exactly who their members are. The handoff is a baton pass, not a briefing.
            </p>
          </div>
        </div>

        <div className="text-center">
          <blockquote className="text-3xl md:text-5xl text-foreground font-medium tracking-tight italic inline-block relative">
            <span className="text-primary">"</span>Open with members. Open with momentum. Open profitable.<span className="text-primary">"</span>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
