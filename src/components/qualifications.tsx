// Layout placeholders only. No qualifications have been supplied for publication.
const chapters = [
  {
    id: 'education',
    number: '02',
    title: 'Education & Academic Qualifications',
    records: [
      ['Academic degree', 'Degree in architecture', 'University · Location · Graduation year'],
      ['Continuing education', 'Architectural courses', 'Course title · Training provider · Completion date'],
      ['Certificates', 'Public & private institutions', 'Certificate title · Issuing institution · Year'],
    ],
  },
  {
    id: 'registration',
    number: '03',
    title: 'Professional Registration & Technical Certifications',
    records: [
      ['Abu Dhabi Municipality', 'Engineering registration', 'Registration level · Discipline · Validity period'],
      ['ThinkProp', 'Municipality-accredited courses', 'Course title · Accreditation · Completion date'],
      ['Professional examinations', 'Examinations passed', 'Exam title · Examining authority · Date passed'],
    ],
  },
]

export function Qualifications() {
  return chapters.map(({ id, number, title, records }) => (
    <section key={id} id={id} className="section credentials" aria-labelledby={id + '-title'}>
      <div>
        <span className="chapter-number">{number}</span>
        <h2 id={id + '-title'}>{title}</h2>
        <p className="preview-note">Layout preview · Records pending confirmation</p>
      </div>
      <ol className="records">
        {records.map(([label, heading, fields]) => (
          <li key={label}>
            <p className="role">{label}</p>
            <h3>{heading}</h3>
            <p className="record-fields">{fields}</p>
          </li>
        ))}
      </ol>
    </section>
  ))
}
