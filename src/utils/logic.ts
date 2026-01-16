import { Task } from "../types";

/* ---------------- ROI ---------------- */

export function calculateROI(
  revenue?: number,
  timeTaken?: number
): number | null {
  if (!revenue || !timeTaken || timeTaken <= 0) return null;
  return Number((revenue / timeTaken).toFixed(2));
}

/* ---------------- Sorting ---------------- */

export function sortTasks(tasks: Task[]): Task[] {
  const priorityRank: Record<Task["priority"], number> = {
    High: 3,
    Medium: 2,
    Low: 1,
  };

  return [...tasks].sort((a, b) => {
    const roiA = calculateROI(a.revenue, a.timeTaken) ?? 0;
    const roiB = calculateROI(b.revenue, b.timeTaken) ?? 0;

    if (roiB !== roiA) return roiB - roiA;
    if (priorityRank[b.priority] !== priorityRank[a.priority]) {
      return priorityRank[b.priority] - priorityRank[a.priority];
    }
    return a.title.localeCompare(b.title); // ✅ stable tie-breaker
  });
}

/* ---------------- Analytics (RESTORED) ---------------- */

export function daysBetween(a?: string, b?: string): number {
  if (!a || !b) return 0;
  const d1 = new Date(a).getTime();
  const d2 = new Date(b).getTime();
  return Math.max(0, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)));
}

export function computeWeightedPipeline(tasks: Task[]) {
  return tasks.map((t) => ({
    ...t,
    weight: t.priority === "High" ? 1 : t.priority === "Medium" ? 0.6 : 0.3,
  }));
}

export function computeForecast(tasks: Task[]) {
  return tasks.reduce((sum, t) => {
    const roi = calculateROI(t.revenue, t.timeTaken) ?? 0;
    return sum + roi;
  }, 0);
}

export function computeVelocityByPriority(tasks: Task[]) {
  return tasks.reduce<Record<Task["priority"], number>>(
    (acc, t) => {
      acc[t.priority] += 1;
      return acc;
    },
    { High: 0, Medium: 0, Low: 0 }
  );
}
