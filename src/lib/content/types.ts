export type FaqItem = { q: string; a: string };

export type ContentSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ContentPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  sections: ContentSection[];
  faqs: FaqItem[];
  related: { href: string; label: string }[];
};
