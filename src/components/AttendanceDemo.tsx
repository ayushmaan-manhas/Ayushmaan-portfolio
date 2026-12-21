import { useState } from 'react';

type Mark = 'present' | 'absent';

const DAYS = 20;
const students = [
  { name: 'Simran', course: 'Mathematics', attended: 19 },
  { name: 'Arjun', course: 'Physics', attended: 16 },
  { name: 'Neha', course: 'Chemistry', attended: 18 },
  { name: 'Kabir', course: 'Mathematics', attended: 14 },
];

export function AttendanceDemo() {
  const [marks, setMarks] = useState<Record<string, Mark>>({ Simran: 'present' });
  const [phone, setPhone] = useState('Simran');
  const [updates, setUpdates] = useState(0);

  const student = students.find((s) => s.name === phone)!;
  const mark = marks[phone];
  const percent = Math.round(((student.attended + (mark === 'present' ? 1 : 0)) / (DAYS + (mark ? 1 : 0))) * 100);

  function set(name: string, value: Mark) {
    setMarks({ ...marks, [name]: value });
    setPhone(name);
    setUpdates(updates + 1);
  }

  return (
    <div className="demo attendance">
      <div className="register">
        <h4>Teacher’s register</h4>
        <ul>
          {students.map((s) => (
            <li key={s.name} className={s.name === phone ? 'is-open' : ''}>
              <button type="button" className="register-name" aria-pressed={s.name === phone} onClick={() => setPhone(s.name)}><b>{s.name}</b>{s.course}</button>
              <span className="register-marks" role="group" aria-label={`Attendance for ${s.name}`}>
                <button type="button" aria-pressed={marks[s.name] === 'present'} onClick={() => set(s.name, 'present')}>Present</button>
                <button type="button" className="is-absent" aria-pressed={marks[s.name] === 'absent'} onClick={() => set(s.name, 'absent')}>Absent</button>
              </span>
            </li>
          ))}
        </ul>
        <p className="demo-note">Sample students. A small imitation of the app’s live updates, running in your browser.</p>
      </div>

      <div className="phone">
        <div className="phone-screen">
          <div className="phone-bar"><span>{phone}’s phone</span><i /></div>
          <div className="phone-push" role="status" key={`${phone}-${updates}`}>
            <b>The Study Shack</b>
            {mark ? `You were marked ${mark} in ${student.course} today.` : 'No attendance marked yet today.'}
          </div>
          <div className="phone-ring" style={{ background: `conic-gradient(var(--sky) ${percent}%, rgb(255 255 255 / .14) 0)` }}>
            <span><b>{percent}%</b>this term</span>
          </div>
          <p>{student.course}<br />{student.attended + (mark === 'present' ? 1 : 0)} of {DAYS + (mark ? 1 : 0)} classes attended</p>
        </div>
      </div>
    </div>
  );
}
