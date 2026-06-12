import { motion } from "framer-motion";

export type Screen = "entry" | "thread" | "booking" | "incoming" | "call" | "member";

export type Msg =
  | { kind: "sms"; from: "alex" | "jordan"; text: string; urgent?: boolean }
  | { kind: "chip"; text: string; type?: "default" | "wait" }
  | { kind: "call"; outcome: "missed" }
  | { kind: "typing" };

type PhoneUIProps = {
  screen: Screen;
  messages: Msg[];
  chips: { label: string; go: string }[];
  onChip: (go: string) => void;
  onReset: () => void;
};

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function PhoneUI({ screen, messages, chips, onChip, onReset }: PhoneUIProps) {
  return (
    <motion.div
      className="w-full max-w-[375px] h-[750px] bg-[#0a0a0a] rounded-[3rem] border-8 border-[#1a1a1a] shadow-2xl relative overflow-hidden flex flex-col mx-auto"
      initial={prefersReducedMotion ? {} : { opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Status bar */}
      <div className="pt-2 px-5 flex justify-between items-center text-[10px] text-white/50 bg-[#0a0a0a] relative z-50 shrink-0">
        <span>9:02 AM</span>
        <div className="flex items-center gap-1.5">
          <div className="flex items-end gap-0.5 h-3">
            <div className="w-0.5 h-1 bg-white/50 rounded-full" />
            <div className="w-0.5 h-1.5 bg-white/50 rounded-full" />
            <div className="w-0.5 h-2 bg-white/50 rounded-full" />
            <div className="w-0.5 h-2.5 bg-white/50 rounded-full" />
          </div>
          <span>87%</span>
        </div>
      </div>
      {/* Dynamic island */}
      <div className="absolute top-0 inset-x-0 h-7 bg-[#1a1a1a] rounded-b-3xl w-36 mx-auto z-40 mt-5" />

      {/* Main content */}
      <div className="flex-1 overflow-hidden flex flex-col min-h-0">

        {/* Entry screen */}
        {screen === "entry" && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-4">
            <button
              onClick={() => onChip("first_ad")}
              className="w-full bg-[#101513] border border-[#1e2e28] text-[#F4F6F4] font-medium py-4 rounded-xl hover:border-primary/50 transition-all"
            >
              I tapped an ad
            </button>
            <button
              onClick={() => onChip("first_cdl")}
              className="w-full bg-[#101513] border border-[#1e2e28] text-[#F4F6F4] font-medium py-4 rounded-xl hover:border-primary/50 transition-all"
            >
              I met the owner at a popup event
            </button>
          </div>
        )}

        {/* Thread screen */}
        {screen === "thread" && (
          <div className="flex-1 flex flex-col bg-[#111] min-h-0">
            <div className="px-4 py-3 border-b border-white/10 bg-[#111]/90 backdrop-blur-md z-30 flex items-center gap-3 shrink-0">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold text-primary">
                A
              </div>
              <span className="font-semibold text-white text-sm">Alex · Studio</span>
            </div>
            <div className="flex-1 p-4 space-y-4 overflow-y-auto flex flex-col min-h-0">
              {messages.map((m, i) => {
                if (m.kind === "sms") {
                  const isFirstAlexSms =
                    m.from === "alex" &&
                    i === messages.findIndex((x) => x.kind === "sms" && x.from === "alex");
                  const jordanIndices = messages
                    .map((x, j) => (x.kind === "sms" && x.from === "jordan" ? j : -1))
                    .filter((x) => x >= 0);
                  const isLastJordanSms = m.from === "jordan" && i === jordanIndices.at(-1);
                  return (
                    <div key={i} className="flex flex-col">
                      {isFirstAlexSms && (
                        <div className="flex justify-center my-1">
                          <span className="text-[10px] text-white/30 px-2">Tue 9:02 AM</span>
                        </div>
                      )}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                          m.from === "jordan"
                            ? "bg-primary text-black self-end ml-auto rounded-tr-sm font-medium"
                            : m.urgent
                            ? "bg-[var(--amber)] text-black font-medium self-start rounded-tl-sm"
                            : "bg-[#222] text-white self-start rounded-tl-sm"
                        }`}
                      >
                        {m.text}
                      </motion.div>
                      {isLastJordanSms && (
                        <div className="text-[10px] text-white/30 text-right mr-2 mt-1">
                          Delivered
                        </div>
                      )}
                    </div>
                  );
                }
                if (m.kind === "call") {
                  return (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      key={i}
                      className="flex justify-center my-2"
                    >
                      <span className="text-xs px-3 py-1 rounded-full font-medium bg-white/10 text-white/60">
                        Missed call · Alex
                      </span>
                    </motion.div>
                  );
                }
                if (m.kind === "chip") {
                  const isWait = m.type === "wait";
                  return (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      key={i}
                      className="flex justify-center my-2"
                    >
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-medium ${
                          isWait
                            ? "bg-[#1a1a1a] text-white/50 border border-white/5"
                            : "bg-white/10 text-white/60"
                        }`}
                      >
                        {m.text}
                      </span>
                    </motion.div>
                  );
                }
                if (m.kind === "typing") {
                  return (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      key={i}
                      className="bg-[#222] text-white self-start rounded-2xl rounded-tl-sm p-3 w-16 flex items-center justify-center gap-1"
                    >
                      <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" />
                      <span
                        className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                      />
                    </motion.div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        )}

        {/* Incoming call screen */}
        {screen === "incoming" && (
          <div className="flex-1 bg-[#1a1a1a]/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 pt-16">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-8">
                <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center relative">
                  <div className="w-16 h-16 bg-primary text-black font-bold text-2xl rounded-full flex items-center justify-center">
                    A
                  </div>
                </div>
              </div>
              <h3 className="text-2xl text-white font-semibold mb-2">Alex · Studio</h3>
              <p className="text-white/50 mb-12">Incoming call...</p>
            </motion.div>
            <p className="text-white/30 text-xs text-center">Choose below</p>
          </div>
        )}

        {/* Booking screen */}
        {screen === "booking" && (
          <div className="flex-1 bg-[#0a0a0a] flex flex-col items-center justify-center p-6">
            <div className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold text-primary">
                  A
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Alex · Studio</p>
                  <p className="text-white/40 text-[10px]">15 min intro call</p>
                </div>
              </div>
              <div className="text-white/40 text-[10px] uppercase tracking-widest mb-3 font-bold">
                Available
              </div>
              <div className="space-y-2 opacity-40 pointer-events-none select-none">
                {["Thu Jun 12 · 5:30pm", "Fri Jun 13 · 12:15pm", "Sat Jun 14 · 9:00am"].map((d) => (
                  <div key={d} className="bg-[#222] rounded-lg px-3 py-2 text-white/60 text-xs">
                    {d}
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-[10px] text-center mt-5">Select a time below</p>
            </div>
          </div>
        )}

        {/* Call screen — prescriptive single recommendation */}
        {screen === "call" && (
          <div className="flex-1 bg-[#0a0a0a] p-6 flex flex-col pt-8">
            <div className="flex flex-col items-center mb-8 mt-4">
              <div className="w-20 h-20 bg-[#222] rounded-full flex items-center justify-center mb-4 border border-white/10">
                <span className="text-2xl text-white font-bold">A</span>
              </div>
              <h3 className="text-white text-xl font-medium mb-2">Alex · Studio</h3>
              <div className="flex items-center gap-1 h-4">
                <div className="w-1 bg-primary/60 h-2 animate-[pulse_1s_ease-in-out_infinite]" />
                <div className="w-1 bg-primary/80 h-4 animate-[pulse_1.2s_ease-in-out_infinite]" />
                <div className="w-1 bg-primary/60 h-3 animate-[pulse_0.8s_ease-in-out_infinite]" />
                <div className="w-1 bg-primary/80 h-2 animate-[pulse_1.5s_ease-in-out_infinite]" />
              </div>
            </div>
            <div className="bg-[#1a1a1a] border border-primary/30 p-5 rounded-xl">
              <div className="text-primary/60 text-[10px] uppercase tracking-widest mb-2 font-bold">
                Alex's recommendation
              </div>
              <h4 className="text-white font-bold text-base mb-2">Premium founders membership</h4>
              <p className="text-white/50 text-sm leading-relaxed">
                Rate locked for life. Gear, first access, and founders perks stacked on top. Built around what you told me.
              </p>
            </div>
            <button
              onClick={() =>
                document.getElementById("data-audio")?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-auto text-white/30 text-xs underline underline-offset-4 text-center pt-4"
            >
              Hear a real call
            </button>
          </div>
        )}

        {/* Member screen */}
        {screen === "member" && (
          <div className="flex-1 bg-card text-foreground flex flex-col items-center justify-center p-8 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mb-6"
            >
              <div className="w-24 h-24 bg-primary text-black rounded-full flex items-center justify-center text-3xl font-bold shadow-2xl">
                #137
              </div>
            </motion.div>
            <h3 className="text-3xl font-bold mb-2">Founding Member</h3>
            <p className="font-medium text-muted-foreground mb-12">Rate locked for life.</p>
            <button
              onClick={onReset}
              className="text-muted-foreground font-semibold hover:text-primary transition-colors"
            >
              Restart simulation
            </button>
          </div>
        )}

      </div>

      {/* Chip bar — dumb renderer: shows exactly what BeTheLead passes */}
      {chips.length > 0 && (
        <div className="p-4 bg-[#1a1a1a] border-t border-white/10 flex flex-col gap-2 z-40 shrink-0">
          {chips.map((chip, i) => (
            <button
              key={chip.go + chip.label}
              onClick={() => onChip(chip.go)}
              className={`w-full py-3 rounded-xl font-medium transition-all ${
                i === 0
                  ? "bg-card border border-primary text-primary font-bold hover:bg-primary/10"
                  : i >= 2
                  ? "bg-[#0a0a0a] border border-white/10 text-white/50 text-sm hover:bg-[#111]"
                  : "bg-[#101513] border border-[#1e2e28] text-[#8FA39A] text-sm hover:border-border"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

    </motion.div>
  );
}
