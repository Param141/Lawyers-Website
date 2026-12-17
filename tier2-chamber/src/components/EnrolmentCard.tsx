import { advocate } from '../data/advocate';

/** Bar enrolment details, set out like an entry in a court record. */
export function EnrolmentCard() {
  const e = advocate.enrolment;
  return (
    <section className="record" aria-labelledby="record-title">
      <h2 id="record-title" className="record__title">
        Bar enrolment
      </h2>
      <dl className="record__list">
        <div>
          <dt>Name</dt>
          <dd>{advocate.name}</dd>
        </div>
        <div>
          <dt>Enrolment no.</dt>
          <dd className="record__mono">{e.number}</dd>
        </div>
        <div>
          <dt>State Bar Council</dt>
          <dd>{e.council}</dd>
        </div>
        <div>
          <dt>Year of enrolment</dt>
          <dd>{e.year}</dd>
        </div>
        <div>
          <dt>Association</dt>
          <dd>{e.association}</dd>
        </div>
        <div>
          <dt>Appears before</dt>
          <dd>{e.courts}</dd>
        </div>
      </dl>
    </section>
  );
}
