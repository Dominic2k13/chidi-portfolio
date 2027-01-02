export type ProjectCategory = 'Website' | 'Web app' | 'Mobile app' | 'Backend' | 'Other';

export type Project = {
  title: string;
  description: string;
  categories: ProjectCategory[];
  tech: string;
  image: string;
  /** How the image sits in its frame. Screenshots fill it; logos are contained. */
  fit?: 'logo' | 'center';
  /** Leave out while a site is offline and the card shows no link. */
  live?: string;
  github?: string;
  role?: string;
  status?: string;
};

export type Video = {
  title: string;
  subject: string;
  description: string;
  /** An embed address (https://www.youtube-nocookie.com/embed/ID) or a direct .mp4 link. */
  src: string;
  kind: 'embed' | 'file';
  thumbnail: string;
};

export type Milestone = { title: string; text: string; image?: string; imageAlt?: string };

export type Experience = {
  organisation: string;
  summary: string;
  position?: string;
  period?: string;
};
