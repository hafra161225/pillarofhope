import { photos } from './images';

export type Program = {
  slug: string;
  title: string;
  description: string;
  details: string[];
  image: string;
  href: string;
  hrefLabel: string;
};

export const programs: Program[] = [
  {
    slug: 'daily-elderly-care',
    title: 'Daily Elderly Care',
    description: 'Providing daily assistance and companionship to ensure seniors live with dignity.',
    details: [
      'Staff and volunteers help with everyday routines so seniors can stay comfortable in the community.',
      'Companionship visits give people someone to talk with and check in on them through the day.',
      'The aim of this care is dignity, comfort, and steady support for each older person.',
    ],
    image: photos.homeVisit,
    href: '/volunteer',
    hrefLabel: 'Volunteer with us',
  },
  {
    slug: 'health-and-wellness',
    title: 'Health & Wellness',
    description: 'Regular medical checkups, nutritious meals, and wellness guidance.',
    details: [
      'Community checkups cover basic health monitoring, including visits where a clinician can check blood pressure.',
      'Nutritious meals and practical guidance help seniors keep their strength and feel well day to day.',
      'Health support sits alongside emotional care, so treatment is paired with comfort and dignity.',
    ],
    image: photos.classroom,
    href: '/donate',
    hrefLabel: 'Support this work',
  },
  {
    slug: 'social-engagement',
    title: 'Social Engagement',
    description: 'Activities, clubs, and events that foster community and happiness.',
    details: [
      'Weekly activities include arts and crafts and storytelling sessions.',
      'Clubs and community gatherings give seniors a place to meet neighbours and share time together.',
      'These moments are meant to build friendship, reduce isolation, and bring joy into the week.',
    ],
    image: photos.childrenIndoor,
    href: '/stories/joyful-moments',
    hrefLabel: 'Read a story',
  },
  {
    slug: 'volunteer-programs',
    title: 'Volunteer Programs',
    description: 'Opportunities to get involved and make a positive impact in seniors’ lives.',
    details: [
      'Volunteers help with companionship, meals, health check-ins, and daily activities.',
      'New volunteers contact the team, attend an orientation on programs and safety, then join the work.',
      'The program is open to people who want to spend time with seniors and support events.',
    ],
    image: photos.schoolyard,
    href: '/volunteer',
    hrefLabel: 'Become a volunteer',
  },
];

export function getProgram(slug: string | undefined) {
  return programs.find((program) => program.slug === slug);
}

export function relatedPrograms(slug: string) {
  return programs.filter((program) => program.slug !== slug);
}
