import { BRAND } from '../brand';
import { padNumber } from '../lib/factories';
import { ChevronMark } from './ChevronMark';

interface HeaderProps {
  seriesName: string;
  projectName: string;
  projectNumber: number;
}

/** The series on the left, the project on the right, as plain type: no pills. */
export function Header({ seriesName, projectName, projectNumber }: HeaderProps) {
  return (
    <header className="post-header" aria-label="Series and project">
      <div className="flex items-start gap-4">
        <ChevronMark size={44} />
        <div>
          <p className="post-series">{seriesName}</p>
          <p className="post-credentials">{BRAND.credentials.join('  ·  ')}</p>
        </div>
      </div>
      <div className="post-project" aria-label={`Project ${padNumber(projectNumber)}: ${projectName}`}>
        <span className="post-project-number">project {padNumber(projectNumber)}</span>
        <span className="post-project-name">{projectName}</span>
      </div>
    </header>
  );
}
