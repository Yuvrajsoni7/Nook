import type { Metadata } from 'next';
import './globals.css';
import './welcome.css';
import './motion.css';
import './navigation.css';
import './vibrance.css';
import './landscape-motion.css';
import './studio-motion.css';
import './dimension.css';
import './header-art.css';
import './personal-space.css';
import './landing-motion.css';

export const metadata: Metadata = {
  title: 'NOOK — A little home for your life',
  description: 'A cozy personal workspace for plans, notes, goals and routines.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
