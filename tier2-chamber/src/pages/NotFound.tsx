import { Link } from '../lib/router';
import { PageHeader } from '../components/PageHeader';

export function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" lede="This address does not match any page on the website." />
      <div className="wrap page">
        <Link to="/" className="btn btn--primary">
          Go to the overview
        </Link>
      </div>
    </>
  );
}
