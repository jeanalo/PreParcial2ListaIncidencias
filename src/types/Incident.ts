export type Incident = {
  id: number;
  title: string;
  user: string;
  category: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in-progress" | "resolved";
  date: string;
  description: string;
};
