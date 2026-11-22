import { BRAND } from '../brand';
import { padNumber } from '../lib/factories';
import type { PostNumber } from '../types/post';

interface FooterProps {
  postNumber: PostNumber;
}

export function Footer({ postNumber }: FooterProps) {
  return (
    <footer className="post-footer">
      <div>
        <p className="post-author">{BRAND.author}</p>
        <p className="post-role">{BRAND.role}</p>
        <p className="post-site">{BRAND.website}</p>
      </div>
      <div className="post-count" aria-label={`Post ${postNumber.current} of ${postNumber.total}`}>
        <span className="post-count-label">post</span>
        <span className="post-count-value">
          <span className="text-fl-blue">{padNumber(postNumber.current)}</span>
          <span className="text-fl-line"> / </span>
          {padNumber(postNumber.total)}
        </span>
      </div>
    </footer>
  );
}
