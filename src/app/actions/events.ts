"use server";

import { createServerSupabaseClient } from "@/utils/supabase/createServerSupabaseClient";
import { revalidatePath } from "next/cache";

export type EventType = "INCREMENT" | "DECREMENT";

async function validateGoalYear(goalId: string) {
  const supabase = createServerSupabaseClient();

  const { data: goal, error } = await supabase
    .from("goals")
    .select("created_at")
    .eq("id", goalId)
    .single();

  if (error || !goal) throw new Error("Goal not found");

  const goalYear = new Date(goal.created_at).getFullYear();
  const currentYear = new Date().getFullYear();

  if (goalYear !== currentYear) {
    throw new Error("Goals can only be modified in the year they were created");
  }
}

export async function incrementGoal(goalId: string) {
  await validateGoalYear(goalId);

  const supabase = createServerSupabaseClient();

  const { error } = await supabase.from("events").insert({
    goal_id: goalId,
    type: "INCREMENT" as EventType,
    description: "Incremented goal",
  });

  if (error) throw new Error(error.message);

  revalidatePath("/goals");
}

export async function decrementGoal(goalId: string) {
  await validateGoalYear(goalId);

  const supabase = createServerSupabaseClient();

  const { error } = await supabase.from("events").insert({
    goal_id: goalId,
    type: "DECREMENT" as EventType,
    description: "Decremented goal",
  });

  if (error) throw new Error(error.message);

  revalidatePath("/goals");
}

export async function getGoalEvents(
  goalId: string,
  page: number = 1,
  pageSize: number = 10
) {
  const supabase = createServerSupabaseClient();

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from("events")
    .select("*", { count: "exact" })
    .eq("goal_id", goalId)
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) throw error;
  return { data, count };
}

export async function updateEventDescription(
  eventId: string,
  description: string
) {
  const supabase = createServerSupabaseClient();

  const { error } = await supabase
    .from("events")
    .update({ description })
    .eq("id", eventId);

  if (error) throw error;
  revalidatePath("/goals");
}
