import { AddGoalButton } from "@/components/add-goal-button";
import { GoalYearSection } from "@/components/goal-year-section";
import { SignOutButton } from "@/components/sign-out-button";
import { getGoals } from "@/services/goals";
import { getUser } from "@/services/users";
import { Goal } from "@/types";
import Link from "next/link";

function groupGoalsByYear(goals: Goal[]): Map<number, Goal[]> {
  const grouped = new Map<number, Goal[]>();

  for (const goal of goals) {
    const year = new Date(goal.created_at).getFullYear();
    const existing = grouped.get(year) || [];
    grouped.set(year, [...existing, goal]);
  }

  return grouped;
}

export default async function GoalsPage() {
  const [goals, user] = await Promise.all([getGoals(), getUser()]);

  const goalsByYear = groupGoalsByYear(goals);
  const sortedYears = Array.from(goalsByYear.keys()).sort((a, b) => b - a);
  const currentYear = new Date().getFullYear();

  return (
    <div>
      <div className="flex items-center justify-between p-4">
        <h1>Welcome, {user?.username}</h1>
        <SignOutButton />
      </div>

      <div className="p-4 space-y-6">
        <Link href="/goals/new">
          <AddGoalButton />
        </Link>

        {goals.length === 0 && (
          <p className="text-muted-foreground">
            No goals found. Add a goal to get started.
          </p>
        )}

        {sortedYears.map((year) => (
          <GoalYearSection
            key={year}
            year={year}
            goals={goalsByYear.get(year)!}
            defaultOpen={year === currentYear}
          />
        ))}
      </div>
    </div>
  );
}
