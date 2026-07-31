"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { History, Trash2, ArrowRight, Inbox } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useHistory } from "@/hooks/use-history";
import { calculateAge } from "@/lib/age-utils";

export default function HistoryPage() {
  const { entries, hydrated, removeEntry, clearAll } = useHistory();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History size={18} className="text-nebula-soft" />
          <h1 className="font-display text-2xl font-semibold text-ink">History</h1>
        </div>
        {entries.length > 0 && (
          <Button variant="outline" size="sm" onClick={clearAll}>
            Clear all
          </Button>
        )}
      </div>

      {!hydrated ? null : entries.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 p-12 text-center">
          <Inbox size={28} className="text-ink-faint" />
          <p className="text-sm text-ink-muted">No saved calculations yet.</p>
          <Link href="/">
            <Button size="sm" className="mt-2">
              Calculate an age <ArrowRight size={14} />
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {entries.map((entry, i) => {
            const age = calculateAge(new Date(entry.birthDate));
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="flex items-center justify-between p-4">
                  <div>
                    <p className="font-medium text-ink">{entry.label}</p>
                    <p className="text-xs text-ink-muted">
                      Born {new Date(entry.birthDate).toLocaleDateString()} · {age.years}y {age.months}m {age.days}d old
                    </p>
                    <p className="text-[10px] text-ink-faint">
                      Saved {new Date(entry.savedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => removeEntry(entry.id)}
                    aria-label={`Remove ${entry.label} from history`}
                    className="rounded-full p-2 text-ink-faint transition-colors hover:bg-void-deep hover:text-red-400"
                  >
                    <Trash2 size={16} />
                  </button>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
