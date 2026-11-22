import type { PubspecLayoutData } from '../types/post';

/** The stack as an annotated pubspec.yaml: one package per line, and why. */
export function PubspecLayout({ data }: { data: PubspecLayoutData }) {
  return (
    <div className="pubspec">
      <p className="pubspec-key">
        dependencies<span className="text-fl-ink3">:</span>
      </p>
      <div className="pubspec-body">
        {data.groups.map((group) => (
          <section key={group.title} className="pubspec-group">
            <p className="pubspec-group-title">
              <span className="text-fl-sky">#</span> {group.title}
            </p>
            {group.packages.map((pkg) => (
              <div key={pkg.name} className="pubspec-row">
                <span className="pubspec-name">{pkg.name}</span>
                <span className="pubspec-why">{pkg.why}</span>
              </div>
            ))}
          </section>
        ))}
      </div>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
