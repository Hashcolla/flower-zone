import React from 'react';
import { Link } from 'react-router-dom';

interface Crumb {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  crumbs: Crumb[];
}

const ChevronRightIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ crumbs }) => {
  return (
    <nav aria-label="breadcrumb" className="container mx-auto px-6 pt-8">
      <ol className="flex items-center space-x-2 text-sm text-text/70">
        {crumbs.map((crumb, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && <ChevronRightIcon className="w-4 h-4 text-gray-400" />}
            {crumb.path ? (
              <Link to={crumb.path} className="ml-2 hover:text-primary hover:underline">
                {crumb.label}
              </Link>
            ) : (
              <span className="ml-2 font-semibold text-text">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
