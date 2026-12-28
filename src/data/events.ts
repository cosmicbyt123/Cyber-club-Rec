export interface CyberEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  venue: string;
  status: 'upcoming' | 'completed';
  description: string;
  image: string;
  tags: string[];
}

export const events: CyberEvent[] = [
  {
    id: '01',
    title: 'Identity Unlocked',
    subtitle: 'Cyber Club Logo & Caption Design Competition',
    date: '23-09-2026',
    venue: 'Raghu Engineering College',
    status: 'completed',
    image: '/images/logocomp.png',
    tags: ['DESIGN', 'OPEN TO STUDENTS'],
    description:
      '150+ students attended and showcased their creativity by designing logos and captions that capture curiosity, collaboration, and digital defense for the Cyber Club.',
  },
  {
    id: '02',
    title: 'Cyber Club Inauguration',
    subtitle: 'The beginning of a shared mission',
    date: '23-09-2026',
    venue: 'Raghu Engineering College',
    status: 'completed',
    image: '/images/launch.png',
    tags: ['COMMUNITY', 'LAUNCH'],
    description:
      'The official launch of the Cyber Club at Raghu Engineering College, bringing students and faculty together to introduce our cybersecurity learning tracks, hands-on labs, and community roadmap.',
  },
  {
    id: '03',
    title: 'Cybercrime Awareness Session',
    subtitle: 'Awareness is your first line of defense',
    date: '26-09-2026',
    venue: 'Raghu Engineering College',
    status: 'completed',
    image: '/images/awareness.png',
    tags: ['AWARENESS', 'DIGITAL SAFETY'],
    description:
      '200+ students attended this interactive digital safety and cybercrime awareness session conducted in association with Visakhapatnam Police / Cyber Crime officials.',
  },
];
