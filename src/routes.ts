import type { ComponentType } from 'react';
import { About } from './pages/About';
import { Home } from './pages/Home';

export interface Route {
  /** Starts and ends with a slash. */
  path: string;
  /** Text of the link in the side arm. */
  label: string;
  /** The heading in the frame's header bar. */
  heading: string;
  /** The document title. */
  title: string;
  description: string;
  /** Color of the link in the side arm. */
  role: string;
  Page: ComponentType;
}

/**
 * Every page of the site. Adding one here puts it in the navigation and the build.
 * The home page comes first, and its title and description must match index.html.
 */
export const routes: Route[] = [
  {
    path: '/',
    label: 'Home',
    heading: 'Noah B. Johnson',
    title: 'Noah B. Johnson | Engineering Lead',
    description:
      'Noah B. Johnson is an engineering lead and hands-on systems architect in Madison, WI, building high-performing teams and resilient, scalable platforms.',
    role: 'sf-role-tertiary',
    Page: Home,
  },
  {
    path: '/about/',
    label: 'About',
    heading: 'About',
    title: 'About | Noah B. Johnson',
    description: 'Experience, open source work, skills and education of Noah B. Johnson, engineering lead at FORM.',
    role: 'sf-role-secondary',
    Page: About,
  },
];

export function findRoute(pathname: string): Route {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return routes.find((route) => route.path === path) ?? routes[0];
}
