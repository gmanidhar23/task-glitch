import { Task } from "../types";

export function calculateROI(revenue?: number, timeTaken?: number): number | null {
  if (!revenue || !timeTaken || timeTaken <= 0) return null;
  return Number((revenue / timeTaken).toFixed(2));
}

export function sortTasks(tasks: Task[]): Task[] {
  const priorityRank: Record<string, number> = { High: 3, Medium: 2, Low: 1 };

  return [...tasks].sort((a, b) => {
    const roiA = calculateROI(a.revenue, a.timeTaken) ?? 0;
    const roiB = calculateROI(b.revenue, b.timeTaken) ?? 0;

    if (roiB !== roiA) return roiB - roiA;
    if (priorityRank[b.priority] !== priorityRank[a.priority]) {
      return priorityRank[b.priority] - priorityRank[a.priority];
    }
    return a.title.localeCompare(b.title);
  });
}
