import type { ProfilePage } from '../src/pages/profile-page.ts';
import type { ProfileDetail } from '../src/components/profile-detail.ts';
import type { AboutPage } from '../src/pages/about-page.ts';

declare global {
  interface HTMLElementTagNameMap {
    'profile-page': ProfilePage;
    'profile-detail': ProfileDetail;
    'about-page': AboutPage;
  }
}
