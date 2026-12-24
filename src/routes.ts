import type { ComponentType } from 'react';
import { About } from './pages/About';
import { Home } from './pages/Home';

export interface Route {
  /** Starts and ends with a slash. */
  path: string;
  /** Text of the link in the side arm. */
  label: string;
  /** The document title. */
  title: string;
  description: string;
  /** Color of the link in the side arm. */
  role: string;
  Page: ComponentType;
}

const description =
  'I lead the image recognition platform team at FORM, and I make open source tools in Go and TypeScript. Madison, Wisconsin.';

/**
 * Every page of the site. Adding one here puts it in the navigation and the build.
 * The home page comes first, and its title and description must match index.html.
 */
export const routes: Route[] = [
  {
    path: '/',
    label: 'Home',
    title: 'Noah B. Johnson | Engineering lead',
    description,
    role: 'sf-role-tertiary',
    Page: Home,
  },
  {
    path: '/about/',
    label: 'About',
    title: 'About | Noah B. Johnson',
    description,
    role: 'sf-role-secondary',
    Page: About,
  },
];

export function findRoute(pathname: string): Route {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return routes.find((route) => route.path === path) ?? routes[0];
}
