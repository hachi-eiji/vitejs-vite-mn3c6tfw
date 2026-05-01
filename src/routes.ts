import type { RouteConfig } from '@lit-labs/router';
import { html } from 'lit';
import './pages'

export function routes(): Array<RouteConfig> {
  return [
    {
      path: '/profile',
      render: () => html`
          <profile-page></profile-page>
      `
    },
    {
      path: '/about',
      render: () => html`
          <about-page></about-page>
      `
    }
  ];
}
