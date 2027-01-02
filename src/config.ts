// Everything you are likely to change lives in this file.

export const site = {
  name: 'Wahid Billah',
  initials: 'WB',
  role: 'Researcher, Civil Engineer, AI Automation',
  intro:
    'Wahid Billah: civil engineer and researcher at KFUPM, working on generative AI, machine learning and automation for construction.',
  // Leave a link empty ('') to hide it.
  links: {
    email: 'wahidbillah.ac@gmail.com',
    linkedin: 'https://www.linkedin.com/in/wahid-billah-asif-76456b241/',
    github: 'https://github.com/WBARE36',
  },
  // Google Form for the "Ask me" page. Paste the form's link (docs.google.com/forms/d/e/.../viewform).
  // Leave it empty and the page shows a simple email option instead.
  // Google Calendar booking page (Google Meet, every day 9 to 11 AM Riyadh time).
  meetingLink: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0zeGhBaIfdTzhmQ72Z_JNKI_w2_4yaxAulcnQS8VU3Fa6aD_3Fsf3XHhTDUq2lwdEXSKy7egDm',
  queriesForm: 'https://docs.google.com/forms/d/e/1FAIpQLScBVf3v1wxKnVU1dOwD1jx6x90LnNMUWCGOUzS1-K0jkdRJ3Q/viewform',
};

// Project categories, in the order they appear in the filter.
// A category only shows up once at least one project uses it.
export const categories = [
  { id: 'ai-ml', label: 'AI & ML engineering', short: 'AI & ML' },
  { id: 'ai-automation', label: 'No-code automation', short: 'Automation' },
  { id: 'tools', label: 'Plugin, MCP & skill building', short: 'Plugins & MCP' },
  { id: 'research', label: 'Research', short: 'Research' },
];

// Sections that are built but switched off for now.
export const sections = {
  certificates: false,
};
