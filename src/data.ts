import type { FC, SVGProps } from 'react';
import {
  Globe,
  Linkedin,
  Github,
  Mail,
  Instagram,
  Facebook,
  type LucideIcon,
} from 'lucide-react';
import { XIcon } from './components/XIcon';

export interface LinkItem {
  id: string;
  title: string;
  url?: string;
  icon: LucideIcon | FC<SVGProps<SVGSVGElement>>;
}

/** URL publique GitHub Pages — à adapter si le dépôt est renommé */
export const SITE_URL = 'https://djamdeen.github.io/links/';

export const LINKS_DATA: LinkItem[] = [
  {
    id: 'website',
    title: 'Mon site web (en construction)',
    icon: Globe,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/djamdeen/',
    icon: Linkedin,
  },
  {
    id: 'github',
    title: 'GitHub',
    url: 'https://github.com/djamdeen',
    icon: Github,
  },
  {
    id: 'mail',
    title: 'Me contacter par e-mail',
    url: 'mailto:djamal.madougou@gmail.com',
    icon: Mail,
  },
  {
    id: 'x-twitter',
    title: 'X (Twitter)',
    url: 'https://x.com/djamdeen',
    icon: XIcon,
  },
  {
    id: 'instagram',
    title: 'Instagram',
    url: 'https://www.instagram.com/djamdeen_/',
    icon: Instagram,
  },
  {
    id: 'facebook',
    title: 'Facebook',
    url: 'https://www.facebook.com/people/Djamal-Alidou-Madougou/61574515420366/',
    icon: Facebook,
  },
];
