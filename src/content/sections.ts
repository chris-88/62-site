export interface WikiSection {
  slug: string
  title: string
}

// Section titles and their order live app-side: they are structural and change
// rarely. Page bodies live in Supabase; each page's `section` column references
// a slug below. Adding or reordering a section is a small code change here.
export const sections: WikiSection[] = [
  { slug: 'start-here', title: 'Start here' },
  { slug: 'the-idea', title: 'The idea' },
  { slug: 'what-it-stands-for', title: 'What it stands for' },
  { slug: 'ownership-and-contribution', title: 'Ownership and contribution' },
  { slug: 'decisions-and-people', title: 'Decisions and people' },
  { slug: 'opportunities', title: 'Opportunities' },
  { slug: 'where-things-stand', title: 'Where things stand' },
]
