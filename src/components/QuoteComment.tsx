interface QuoteCommentProps {
  quote: string;
}

/** The takeaway, set as a Dart doc comment: `///` in the accent, then the line. */
export function QuoteComment({ quote }: QuoteCommentProps) {
  return (
    <figure className="post-quote">
      <span className="post-quote-mark" aria-hidden="true">
        ///
      </span>
      <blockquote className="post-quote-text">{quote}</blockquote>
    </figure>
  );
}
