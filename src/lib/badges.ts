export type Badge = {
  name: string;
  issuer: string;
  /** Path under /public, e.g. "/badges/aws-cloud-practitioner.png". Leave out to show a placeholder. */
  image?: string;
  /** Link to the credential or its verification page. */
  href?: string;
};

export const badges: Badge[] = [
  { name: "Azure Administrator Associate", issuer: "Microsoft", image: "/badges/azure_associate.png" },
  { name: "Azure Databricks Platform Architect", issuer: "Databricks", image: "/badges/platform_architect.png" },
  { name: "Platform Administrator", issuer: "Databricks", image: "/badges/platform_admin.png" },
  { name: "Azure Data Fundamentals", issuer: "Microsoft", image: "/badges/azure_fundamentals.svg" },
  { name: "Azure Fundamentals", issuer: "Microsoft", image: "/badges/azure_fundamentals.svg" },
  { name: "Databricks Fundamentals", issuer: "Databricks", image: "/badges/databricks_fundamentals.png"  },
];
