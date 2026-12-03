import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© 2026 Rugmani RP. All Rights Reserved.</p>

        <div className="footer-links">
          <Link to="/projects">Projects</Link>
          <Link to="/internship">Internship</Link>
          <Link to="/contact">Contact</Link>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email Rugmani RP" title="Email">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
