import { photos } from './images';

export type Story = {
  slug: string;
  title: string;
  description: string;
  details: string[];
  image: string;
  href: string;
  hrefLabel: string;
};

export const stories: Story[] = [
  {
    slug: 'joyful-moments',
    title: 'Joyful Moments in Our Program',
    description: 'Our seniors enjoy weekly activities, from arts and crafts to storytelling sessions.',
    details: [
      'Weekly gatherings give seniors time for arts and crafts, storytelling, and simply being together.',
      'These sessions are part of the social program and are supported by staff and volunteers.',
      'The point of the time together is company, shared memories, and a happier week.',
    ],
    image: photos.childrenIndoor,
    href: '/our-programs',
    hrefLabel: 'See our programs',
  },
  {
    slug: 'volunteers-bringing-smiles',
    title: 'Volunteers Bringing Smiles',
    description: 'Dedicated volunteers help with meals, companionship, and health check-ins.',
    details: [
      'Volunteers sit with seniors, help at mealtimes, and support health check-ins.',
      'That time turns a routine visit into conversation and practical help.',
      'People who want to join start by contacting the team and attending orientation.',
    ],
    image: photos.schoolyard,
    href: '/volunteer',
    hrefLabel: 'Volunteer with us',
  },
  {
    slug: 'support-that-changes-lives',
    title: 'Support That Changes Lives',
    description: 'Donations have enabled us to improve facilities and provide essential services.',
    details: [
      'Gifts help pay for daily care, wellness programs, and companionship.',
      'Donations have also been used to improve facilities and keep essential services available.',
      'To give, reach Hannah Bwanali using the details on the donate page.',
    ],
    image: photos.buildingWindows,
    href: '/donate',
    hrefLabel: 'How to donate',
  },
];

export function getStory(slug: string | undefined) {
  return stories.find((story) => story.slug === slug);
}

export function relatedStories(slug: string) {
  return stories.filter((story) => story.slug !== slug);
}
