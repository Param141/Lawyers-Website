import { disclaimer } from '../data/advocate';
import { PageHeader } from '../components/PageHeader';

export function DisclaimerPage() {
  return (
    <>
      <PageHeader title="Disclaimer" lede="Bar Council of India Rules, Rule 36" crumbs={[{ label: 'Disclaimer' }]} />
      <div className="wrap page">
        <div className="prose">
          <p>{disclaimer.intro}</p>
          <ol className="numbered">
            {disclaimer.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
          {disclaimer.full.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="notice">{disclaimer.demoNote}</p>
        </div>
      </div>
    </>
  );
}
