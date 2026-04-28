import { motion } from "framer-motion";
import { FileText, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Brief } from "../../types";
import { parseRos } from "../../utils/rosParser";

interface BriefViewProps {
  brief: Brief;
  onReset: () => void;
}

export function BriefView({ brief, onReset }: BriefViewProps) {
  const rosBlocks = parseRos(brief.ros);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl relative z-10"
    >
      <Card className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl text-white overflow-hidden">
        <CardHeader className="bg-white/5 border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/30">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl font-semibold text-white tracking-wide">Visit Summary</CardTitle>
              <p className="text-indigo-200/80 text-sm mt-0.5">Clinical Brief — Wardly AI</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* CC */}
          <div className="px-6 py-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300 mb-2">
              Chief Complaint
            </p>
            <p className="text-slate-100 text-[15px] leading-relaxed font-light">{brief.cc}</p>
          </div>

          <Separator className="bg-white/10" />

          {/* HPI */}
          <div className="px-6 py-6 bg-black/10">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300 mb-2">
              History of Present Illness
            </p>
            <p className="text-slate-200 text-[15px] leading-relaxed font-light whitespace-pre-line">{brief.hpi}</p>
          </div>

          <Separator className="bg-white/10" />

          {/* ROS */}
          <div className="px-6 py-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300 mb-4">
              Review of Systems
            </p>
            {rosBlocks.length > 0 ? (
              <div className="space-y-4">
                {rosBlocks.map((block, i) => (
                  <div key={i}>
                    <p className="text-sm font-medium text-slate-300 mb-2">{block.system}</p>
                    <div className="flex flex-wrap gap-2">
                      {block.items.map((item, j) => (
                        <Badge 
                          key={j} 
                          variant={item.positive ? "default" : "secondary"}
                          className={item.positive 
                            ? "bg-red-500/20 text-red-200 hover:bg-red-500/30 border border-red-500/30" 
                            : "bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20 border border-emerald-500/20 font-light"}
                        >
                          {item.positive ? "✓" : "✗"} {item.label}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-300 text-sm whitespace-pre-line font-light">{brief.ros}</p>
            )}
          </div>

          <Separator className="bg-white/10" />

          <div className="px-6 py-5 bg-black/20">
            <Button
              onClick={onReset}
              className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white gap-2 shadow-lg shadow-indigo-500/25 transition-all"
            >
              <RefreshCw className="h-4 w-4" />
              Start New Consultation
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
