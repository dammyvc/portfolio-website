export type Track = "DBA" | "Cloud" | "Data" | "AI";
export type Project = {
  track: Track;
  title: string;
  description: string;
  tech: string[];
  href: string;
};

// Replace these sample entries with your real projects.
export const projects: Project[] = [
  // { track: "DBA", title: "Postgres query tuning", description: "Slow query, EXPLAIN ANALYZE, index fix, and the before and after timings.", tech: ["Postgres", "Indexing"], href: "#" },
  // { track: "DBA", title: "Backup and restore runbook", description: "A tested backup, restore and point-in-time recovery setup.", tech: ["Postgres", "Linux"], href: "#" },
  // { track: "Data", title: "API to warehouse pipeline", description: "Ingest a public API into Postgres on a schedule, transform and chart it.", tech: ["Airflow", "dbt", "Postgres"], href: "#" },
  // { track: "Data", title: "Analytics models with dbt", description: "Clean staging and mart models with tests and documentation.", tech: ["dbt", "SQL"], href: "#" },
  // { track: "AI", title: "RAG app with pgvector", description: "Semantic search over my own notes using embeddings stored in Postgres.", tech: ["pgvector", "Python"], href: "#" },
  // { track: "AI", title: "LLM evaluation harness", description: "A small test set and scripts to measure answer quality over time.", tech: ["Python", "Evals"], href: "#" },
];
