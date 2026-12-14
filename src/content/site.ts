// Every word on the page lives here, so a wording change never touches layout.
// The copy follows the rules in CLAUDE.md: no track record, no pressure, no
// mention of age, always point to the owner's own advice. Read them before
// editing.

export interface NavLink {
  label: string
  href: `#${string}`
}

export interface Action {
  label: string
  href: `#${string}`
}

export interface TitledText {
  title: string
  text: string
}

export interface Question {
  question: string
  answer: string
}

export interface SiteContent {
  wordmark: string
  nav: { label: string; links: NavLink[]; action: Action }
  hero: {
    eyebrow: string
    heading: string
    text: string
    primary: Action
    secondary: Action
    note: string
  }
  why: { id: string; heading: string; text: string }
  offer: { id: string; heading: string; blocks: TitledText[] }
  steps: { id: string; heading: string; steps: TitledText[] }
  fit: { id: string; heading: string; points: string[]; note: string }
  questions: { id: string; heading: string; items: Question[] }
  contact: {
    id: string
    heading: string
    text: string
    emailLabel: string
    phoneLabel: string
    fallback: string
  }
  footer: {
    company: string
    registered: string
    companyNumberLabel: string
    registeredOfficeLabel: string
    privacy: string
  }
}

export const site: SiteContent = {
  wordmark: '62 Lower',

  nav: {
    label: 'Main',
    links: [
      { label: 'How it works', href: '#how-it-works' },
      { label: 'What to expect', href: '#what-to-expect' },
      { label: 'Questions', href: '#questions' },
    ],
    action: { label: 'Start a conversation', href: '#contact' },
  },

  hero: {
    eyebrow: 'For owners of established Irish businesses',
    heading: 'A good next chapter for the business you built.',
    text: '62 Lower is a new Irish company, set up to buy established businesses from owners who are ready to step back, and to keep them running: the same name over the door, the same people, the same customers.',
    primary: { label: 'Start a conversation', href: '#contact' },
    secondary: { label: 'How it works', href: '#how-it-works' },
    note: 'In confidence. No obligation. No valuation by form.',
  },

  why: {
    id: 'why',
    heading: 'Stepping back should not mean closing the doors.',
    text: 'Many owners reach a point where they want to do less, and the options are not obvious. Family may not want the business. A sale to a competitor can mean the name comes down. Winding up means letting go of people who have been with you for years. We think there should be another way: a sale to a buyer whose plan is to keep the business as it is.',
  },

  // The brief gives this section no visible heading; this one is read by
  // screen readers only and matches the header link that points here.
  offer: {
    id: 'what-to-expect',
    heading: 'What to expect',
    blocks: [
      {
        title: 'The business carries on.',
        text: 'The name, the team and the customers are the reason to buy it. Our plan is to keep what works and to change things slowly, with the people who know the business.',
      },
      {
        title: 'A fair price, set out plainly.',
        text: 'Based on the real numbers, looked at properly with your accountant. Part is paid when the sale completes and part over an agreed period, all of it in writing.',
      },
      {
        title: 'At your pace.',
        text: 'Stay on for a handover, step back in stages, or leave cleanly. You decide how and when, and it goes into the agreement.',
      },
    ],
  },

  steps: {
    id: 'how-it-works',
    heading: 'Four steps, and any of them can end with “not for me”.',
    steps: [
      {
        title: 'A conversation.',
        text: 'In confidence and without paperwork. We listen to what you want from the next few years.',
      },
      {
        title: 'A look at the numbers.',
        text: 'If it makes sense to both of us, we go through the accounts together, with your accountant involved.',
      },
      {
        title: 'A proposal in writing.',
        text: 'Plain terms you can show to your solicitor and your accountant. We will always ask you to take your own advice.',
      },
      {
        title: 'A planned handover.',
        text: 'Agreed in advance: who does what, how customers and staff hear about it, and when you step back.',
      },
    ],
  },

  fit: {
    id: 'is-this-you',
    heading: 'Is this you?',
    points: [
      'Trading for fifteen years or more',
      'Between about three and thirty people',
      'Work your customers come back for: servicing and maintenance, fire and security, specialist trades',
      'Thinking about what the next five years look like',
    ],
    note: 'Not sure it fits? Talk to us anyway.',
  },

  questions: {
    id: 'questions',
    heading: 'Straight answers.',
    items: [
      {
        question: 'Have you bought businesses before?',
        answer:
          'No. 62 Lower is new and has not bought a business yet. Right now we are talking to owners to understand what a good exit looks like to them. If there is a fit, we take it one careful step at a time.',
      },
      {
        question: 'Will you tell me what my business is worth?',
        answer:
          'Not from a form or a phone call. A fair figure comes from the real numbers, looked at properly, with your accountant involved.',
      },
      {
        question: 'Is it confidential?',
        answer:
          'Yes. We do not tell anyone that we have spoken to you, and we do not pass your details to anyone.',
      },
      {
        question: 'What happens to my staff?',
        answer:
          'Keeping the team is the point of buying a working business. What happens with staff is talked through openly and written into any agreement.',
      },
      {
        question: 'Do I have to decide quickly?',
        answer:
          'No. Some owners are thinking two or three years ahead. That is a good time to talk.',
      },
      { question: 'Will it cost me anything to talk?', answer: 'No.' },
    ],
  },

  contact: {
    id: 'contact',
    heading: 'Start a conversation.',
    text: 'Tell us a little about the business and what you are thinking about. One person reads it and replies, and it goes no further.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    fallback: 'Contact details will be here shortly.',
  },

  footer: {
    company: '62 Lower Holdings Limited.',
    registered: 'Registered in Ireland.',
    companyNumberLabel: 'Company number',
    registeredOfficeLabel: 'Registered office',
    privacy: 'This site uses no cookies and collects nothing about you.',
  },
}
