"use client";

import { useState, type RefObject } from "react";
import { Check, Download, Save, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ShareExportProps {
  targetRef: RefObject<HTMLElement | null>;
  summary: string;
  onSave: () => void;
  saved: boolean;
}

export function ShareExport({ targetRef, summary, onSave, saved }: ShareExportProps) {
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "AgeWise", text: summary });
        return;
      } catch {
        // user cancelled — fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — silently ignore
    }
  }

  async function handleExport() {
    if (!targetRef.current) return;
    setExporting(true);
    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(targetRef.current, {
        backgroundColor: "#0B0E1A",
        pixelRatio: 2,
        cacheBust: true,
        skipFonts: true,
      });
      const link = document.createElement("a");
      link.download = "agewise-results.png";
      link.href = dataUrl;
      link.click();
    } catch {
      // export can fail on some browsers/extensions — fail quietly
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="outline" size="sm" onClick={handleShare}>
        {copied ? <Check size={14} /> : <Share2 size={14} />}
        {copied ? "Copied" : "Share"}
      </Button>
      <Button variant="outline" size="sm" onClick={handleExport} disabled={exporting}>
        <Download size={14} />
        {exporting ? "Exporting…" : "Export as image"}
      </Button>
      <Button variant={saved ? "ghost" : "primary"} size="sm" onClick={onSave} disabled={saved}>
        {saved ? <Check size={14} /> : <Save size={14} />}
        {saved ? "Saved to history" : "Save to history"}
      </Button>
    </div>
  );
}
