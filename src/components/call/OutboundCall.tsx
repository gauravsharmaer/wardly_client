import { Phone, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface OutboundCallProps {
  phoneNumber: string;
  setPhoneNumber: (val: string) => void;
  callStatus: "idle" | "calling" | "ended";
  callError?: string | null;
  onStartCall: () => void;
}

export function OutboundCall({ phoneNumber, setPhoneNumber, callStatus, callError, onStartCall }: OutboundCallProps) {
  return (
    <div className="w-full max-w-2xl mt-6 relative z-10">
      <div className="flex items-center gap-3 mb-5 opacity-70">
        <div className="flex-1 h-px bg-white/20" />
        <span className="text-xs font-medium text-white uppercase tracking-widest whitespace-nowrap">
          Or Conduct via Phone Call
        </span>
        <div className="flex-1 h-px bg-white/20" />
      </div>

      <Card className="bg-white/5 backdrop-blur-md border border-white/10 shadow-xl overflow-hidden">
        <CardContent className="px-6 py-5">
          <div className="flex items-center gap-4 mb-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white tracking-wide">Outbound Patient Call</p>
              <p className="text-xs text-indigo-200/60 font-light mt-0.5">AI conducts the intake over a phone call</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onStartCall()}
              placeholder="e.g. +14155552671 or +91XXXXXXXXXX"
              disabled={callStatus === "calling"}
              className="flex-1 bg-black/20 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-emerald-500/50"
            />
            <Button
              onClick={onStartCall}
              disabled={!phoneNumber.trim() || callStatus === "calling"}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white gap-2 px-6 shrink-0 shadow-lg shadow-emerald-500/20 transition-all border border-emerald-400/20"
            >
              {callStatus === "calling" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Phone className="h-4 w-4" />
              )}
              {callStatus === "calling" ? "Calling…" : "Call Patient"}
            </Button>
          </div>

          {callStatus === "calling" && (
            <p className="mt-4 text-xs text-emerald-300 flex items-center gap-2 font-light">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              Call initiated. Waiting for patient to complete intake…
            </p>
          )}

          {callError && (
            <div className="mt-4 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-lg backdrop-blur-sm">
              <p className="text-xs text-red-200 leading-relaxed font-light">
                <span className="font-semibold mr-1">Error:</span> 
                {callError}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
