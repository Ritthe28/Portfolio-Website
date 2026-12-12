export const entryTypes = {
  project: 'Project',
  experience: 'Experience',
  achievement: 'Achievement',
  certificate: 'Certificate',
}

export const maxAttachmentSize = 4 * 1024 * 1024
export const attachmentTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']

export const starterEntries = [
  {
    id: '000000000000000000000001',
    type: 'project',
    title: 'Weather Wiz',
    description: 'A weather website built with HTML, CSS, and JavaScript that shows current temperature, humidity, and wind speed.',
    link: 'https://github.com/Ritthe28/Weather-App',
    media: { kind: 'image', url: '/portfolio/weather.png' },
  },
  {
    id: '000000000000000000000002',
    type: 'project',
    title: 'EstateEase',
    description: 'A real estate website built with React and Tailwind CSS for browsing listings, photos, and property details.',
    link: 'https://github.com/Ritthe28/Real-Estate-Website',
    media: { kind: 'image', url: '/portfolio/RealEstateProject.png' },
  },
  {
    id: '000000000000000000000003',
    type: 'project',
    title: 'Task Master',
    description: 'A to-do app built with React and Tailwind CSS for organizing tasks, setting priorities, and tracking progress.',
    link: 'https://github.com/Ritthe28/React-Todo-Project',
    media: { kind: 'image', url: '/portfolio/Todo.png' },
  },
  {
    id: '000000000000000000000004',
    type: 'experience',
    title: 'Cognifyz',
    media: { kind: 'image', url: '/portfolio/Cognifyz.png' },
  },
  {
    id: '000000000000000000000005',
    type: 'experience',
    title: 'Codesoft',
    media: { kind: 'image', url: '/portfolio/Codesoft.png' },
  },
  {
    id: '000000000000000000000006',
    type: 'certificate',
    title: 'Node.js Certificate',
    media: { kind: 'image', url: '/portfolio/Nodejs.jpg' },
  },
  {
    id: '000000000000000000000007',
    type: 'certificate',
    title: 'Cloud Certificate',
    media: { kind: 'image', url: '/portfolio/cloud.jpg' },
  },
]
