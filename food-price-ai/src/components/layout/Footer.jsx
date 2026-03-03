import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border-default bg-white py-4 px-6 text-xs text-text-muted">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4">
        <p className="flex items-center gap-2">
          <TrendingUp size={12} className="text-text-muted" />
          <span>
            Food Price AI Project &copy; {new Date().getFullYear()}
          </span>
        </p>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-2">
          <Link to="/about" className="transition-colors hover:text-text-secondary">
            Documentation
          </Link>
          <span aria-hidden="true">&middot;</span>
          <Link to="/model-performance" className="transition-colors hover:text-text-secondary">
            Model Source
          </Link>
          <span aria-hidden="true">&middot;</span>
          <Link to="/settings/security" className="transition-colors hover:text-text-secondary">
            Data Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
