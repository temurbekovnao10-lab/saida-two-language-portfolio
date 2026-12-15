// Saida's projects. Add an entry here and it appears in the Projects section;
// while the list is empty the section shows its "coming soon" state.
export type Project = {
  title: { en: string; uz: string };
  description: { en: string; uz: string };
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
  imageUrl?: string;
};

export const projects: Project[] = [];
