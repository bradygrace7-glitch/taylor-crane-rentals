export type FaqItem = { q: string; a: string };

export type ContentSubsection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ContentSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: ContentSubsection[];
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
  faqHeading?: string;
  related: { href: string; label: string }[];
  datePublished?: string;
  dateModified?: string;
};
