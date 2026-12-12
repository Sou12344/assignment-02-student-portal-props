import { useState } from 'react';
import './App.css';

const STUDENTS_DATA = [
  {
    id: 1,
    name: 'Souraja Chatterjee',
    rollNumber: 'BCA-24-014',
    department: 'Computer Applications (BCA)',
    semester: '3rd Semester',
    cgpa: 9.15,
    photo:
      'https://ui-avatars.com/api/?name=Souraja+Chatterjee&background=1d4ed8&color=fff&size=160',
  },
  {
    id: 2,
    name: 'Aritra Mondal',
    rollNumber: 'BCA-24-008',
    department: 'Computer Applications (BCA)',
    semester: '3rd Semester',
    cgpa: 8.62,
    photo:
      'https://ui-avatars.com/api/?name=Aritra+Mondal&background=0f766e&color=fff&size=160',
  },
  {
    id: 3,
    name: 'Diya Mukherjee',
    rollNumber: 'BCA-24-021',
    department: 'Computer Applications (BCA)',
    semester: '3rd Semester',
    cgpa: 9.4,
    photo:
      'https://ui-avatars.com/api/?name=Diya+Mukherjee&background=7c3aed&color=fff&size=160',
  },
  {
    id: 4,
    name: 'Subhajit Roy',
    rollNumber: 'BCA-24-033',
    department: 'Computer Applications (BCA)',
    semester: '3rd Semester',
    cgpa: 7.85,
    photo:
      'https://ui-avatars.com/api/?name=Subhajit+Roy&background=b45309&color=fff&size=160',
  },
  {
    id: 5,
    name: 'Ankita Chakraborty',
    rollNumber: 'BCA-24-019',
    department: 'Computer Applications (BCA)',
    semester: '3rd Semester',
    cgpa: 8.92,
    photo:
      'https://ui-avatars.com/api/?name=Ankita+Chakraborty&background=be123c&color=fff&size=160',
  },
  {
    id: 6,
    name: 'Rishav Sen',
    rollNumber: 'BCA-24-027',
    department: 'Computer Applications (BCA)',
    semester: '3rd Semester',
    cgpa: 8.2,
    photo:
      'https://ui-avatars.com/api/?name=Rishav+Sen&background=0369a1&color=fff&size=160',
  },
];

function Header({ title, subtitle, totalStudents }) {
  return (
    <header className="portal-header">
      <div className="container header-inner">
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <span className="student-count-badge">Total Students: {totalStudents}</span>
      </div>
    </header>
  );
}

function StudentCard({
  name,
  rollNumber,
  department,
  semester,
  cgpa,
  photo,
}) {
  return (
    <article className="student-card">
      <div className="card-avatar-wrap">
        <img src={photo} alt={name} className="card-avatar" />
      </div>
      <div className="card-body">
        <h2 className="student-name">{name}</h2>
        <p className="student-roll">Roll No: {rollNumber}</p>
        <p className="student-meta">
          <strong>Department:</strong> {department}
        </p>
        <p className="student-meta">
          <strong>Semester:</strong> {semester}
        </p>
        <div className="cgpa-row">
          <span>CGPA</span>
          <strong className="cgpa-pill">{cgpa.toFixed(2)}</strong>
        </div>
      </div>
    </article>
  );
}

function StudentList({ students, sortOrder, onSortChange }) {
  const sortedStudents = [...students].sort((a, b) => {
    if (sortOrder === 'high-to-low') {
      return b.cgpa - a.cgpa;
    }
    if (sortOrder === 'low-to-high') {
      return a.cgpa - b.cgpa;
    }
    return a.id - b.id;
  });

  return (
    <section className="container list-section">
      <div className="toolbar">
        <h2>Student Directory</h2>
        <div className="sort-controls">
          <label htmlFor="cgpa-sort">Sort by CGPA:</label>
          <select
            id="cgpa-sort"
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">Default Order</option>
            <option value="high-to-low">CGPA: High to Low</option>
            <option value="low-to-high">CGPA: Low to High</option>
          </select>
        </div>
      </div>

      <div className="cards-grid">
        {sortedStudents.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            rollNumber={student.rollNumber}
            department={student.department}
            semester={student.semester}
            cgpa={student.cgpa}
            photo={student.photo}
          />
        ))}
      </div>
    </section>
  );
}

function Footer({ text }) {
  return (
    <footer className="portal-footer">
      <div className="container footer-inner">
        <p>{text}</p>
      </div>
    </footer>
  );
}

function App() {
  const [sortOrder, setSortOrder] = useState('default');

  return (
    <div className="portal-page">
      <Header
        title="Student Information Portal"
        subtitle="Assignment 2 — Component Reusability & Props with CGPA Sorting"
        totalStudents={STUDENTS_DATA.length}
      />
      <main>
        <StudentList
          students={STUDENTS_DATA}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />
      </main>
      <Footer text="© 2026 Student Information Management using React Props" />
    </div>
  );
}

export default App;