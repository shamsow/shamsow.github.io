import {
  GithubIcon,
  GlobeIcon,
  GraduationCapIcon,
  HomeIcon,
  LinkedinIcon,
  MailIcon,
  NavigationIcon,
  NewspaperIcon,
  PencilLineIcon
} from '@/components/ui/huge-icon'

export const sharedMetadata = {
  title: 'Sadat',
  description: 'Software Engineer, HCI researcher based in Seoul, South Korea',
  url: 'https://shamsow.github.io'
}

export const PROFILES = {
  linkedin: {
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sadat-shams-chowdhury',
    icon: <LinkedinIcon size={16} />
  },
  scholar: {
    title: 'Google Scholar',
    url: 'https://scholar.google.com/citations?hl=en&user=lCE3ecYAAAAJ',
    icon: <GraduationCapIcon size={16} />
  },
  github: {
    title: 'GitHub',
    url: 'https://github.com/shamsow',
    icon: <GithubIcon size={16} />
  },
  email: {
    title: 'Email',
    url: 'mailto:sadatshams@gmail.com',
    icon: <MailIcon size={16} />
  }
}

export const LINKS = [
  {
    href: '/',
    label: 'Home',
    icon: <HomeIcon size={16} />
  },
  {
    href: '/journey',
    label: 'Journey',
    icon: <NavigationIcon size={16} />
  },
  {
    href: '/publications',
    label: 'Publications',
    icon: <NewspaperIcon size={16} />
  },
  {
    href: '/travels',
    label: 'Travels',
    icon: <GlobeIcon size={16} />
  },
  {
    href: '/writing',
    label: 'Writing',
    icon: <PencilLineIcon size={16} />
  }
]

export const SCROLL_AREA_ID = 'scroll-area'
export const MOBILE_SCROLL_THRESHOLD = 20
