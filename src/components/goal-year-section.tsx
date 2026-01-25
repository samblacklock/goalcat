"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GoalCard } from "./goal-card";
import { Goal } from "@/types";
import { cn } from "@/lib/utils";

interface GoalYearSectionProps {
  year: number;
  goals: Goal[];
  defaultOpen?: boolean;
}

export function GoalYearSection({
  year,
  goals,
  defaultOpen = false,
}: GoalYearSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="space-y-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 w-full text-left group"
      >
        <ChevronDown
          className={cn(
            "size-5 text-muted-foreground transition-transform duration-200",
            !isOpen && "-rotate-90"
          )}
        />
        <h2 className="text-xl font-semibold">{year}</h2>
        <span className="text-sm text-muted-foreground">
          ({goals.length} {goals.length === 1 ? "goal" : "goals"})
        </span>
      </button>

      {isOpen && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pl-7">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      )}
    </div>
  );
}
