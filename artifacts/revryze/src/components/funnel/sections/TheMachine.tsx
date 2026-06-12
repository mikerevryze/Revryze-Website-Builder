import { useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function TheMachine() {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const nodes = {
    paid: {
      title: "Channel A: Paid social",
      desc: "Hyper-local founding-member campaigns targeted to the trade area. $16 to $20 cost per lead. Spend ramps daily based on close rate, not impressions. You supply the ad creative. We supply the direction: what to shoot, which angles convert, and what to kill. Every asset gets your approval before it runs. Your brand stays in your hands.",
    },
    cdl: {
      title: "Channel B: CDLs",
      desc: "Community-Driven Leads. The owner acts as 'mayor of the town', using local business partnerships with a target list of 50 to 100 businesses plus the scripts, and QR-code capture at events.",
    },
    engine: {
      title: "The Engine",
      desc: "Lead lands in CRM. Opportunity created. Round-robin assigned to one dedicated rep. That rep's name, number, and calendar follow the lead for life. AI conversation layer armed to catch replies around the clock. Human rep calling from minute one.",
    },
  };

  return (
    <section id="machine" className="px-6 md:px-12 py-32">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Two channels. One engine. One outcome.</h2>
        <blockquote className="border-l-2 border-muted-foreground pl-4 text-xl italic text-muted-foreground mb-16 max-w-2xl">
          "Nothing matters more to cash flow than the opening."
        </blockquote>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 relative">

          <div className="space-y-12 relative">
            <Tooltip>
              <TooltipTrigger asChild>
                <div
                  className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => setActiveNode(activeNode === 'paid' ? null : 'paid')}
                >
                  <h3 className="text-2xl font-bold text-foreground mb-3">{nodes.paid.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {nodes.paid.desc}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent className="bg-popover text-popover-foreground border-border max-w-sm p-4 text-base">
                <p>We don't buy likes. We buy booked calls. The budget scales with pipeline velocity, not calendar schedules.</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <div
                  className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => setActiveNode(activeNode === 'cdl' ? null : 'cdl')}
                >
                  <h3 className="text-2xl font-bold text-foreground mb-3">{nodes.cdl.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {nodes.cdl.desc}
                  </p>
                  <div className="mt-6 bg-primary/10 text-primary px-4 py-3 rounded text-sm font-medium border border-primary/20">
                    CDLs close at roughly 3.5x the rate of paid leads, and omnipresence drives paid CPL down at the same time.
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent className="bg-popover text-popover-foreground border-border max-w-sm p-4 text-base">
                <p>Omnipresence drives cost per lead down and close rates up. The battle is being everywhere at once.</p>
              </TooltipContent>
            </Tooltip>
          </div>

          <div className="flex flex-col justify-center items-start md:pl-12 border-l-0 md:border-l border-border/50 pt-12 md:pt-0">
            <div className="bg-primary/5 p-8 rounded-xl border border-primary/30 w-full">
              <h3 className="text-3xl font-bold text-foreground mb-4 text-primary">{nodes.engine.title}</h3>
              <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                {nodes.engine.desc}
              </p>
              <div className="space-y-4">
                <blockquote className="border-l-2 border-muted-foreground pl-4 text-lg italic text-muted-foreground">
                  "Be the mayor of your town."
                </blockquote>
                <blockquote className="border-l-2 border-muted-foreground pl-4 text-lg italic text-muted-foreground">
                  "Raffle leads want free stuff. Community leads want a membership."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
