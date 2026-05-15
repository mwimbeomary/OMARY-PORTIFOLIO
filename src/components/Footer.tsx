import { profile } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          &copy; {year} {profile.name}. All rights reserved.
        </p>
        <p className="footer-tagline">Mechanical Engineer · Educator · Aviation Enthusiast</p>
      </div>
    </footer>
  );
}
