
export const sanityConfig = {
  projectId: "qdkijbnj",
  dataset: "production",
  apiVersion: "2025-02-19",
  useCdn: false,
  perspective: "published" as const,
};

export const DOCUMENT_IDS = {
  photography: "photographyPage",
  projects: "projectsPage",
  writing: "writingPage",
  about: "aboutPage",
  contact: "contactPage",
} as const;
