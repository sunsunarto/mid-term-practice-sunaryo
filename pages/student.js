import React, { useState, useEffect } from 'react';
import LayoutApp from '../components/LayoutApp';
import StudentTable from '../components/StudentTable';

export default function StudentsPage() {
  const [students, setStudents] = useState([
    {
      key: '1',
      fullName: 'Ayu Lestari',
      class: '10A',
      extracurricular: ['Music', 'Art'],
      birthDate: '2008-05-12',
    },
    {
      key: '2',
      fullName: 'Rizky Pratama',
      class: '11A',
      extracurricular: ['Basketball'],
      birthDate: '2007-09-30',
    },
  ]);
  useEffect(() => {
  const stored = localStorage.getItem('students');
  if (stored) {
    const parsed = JSON.parse(stored);
    const withKeys = parsed.map((s, i) => ({ ...s, key: i }));
    setStudents(withKeys);
  }
}, []);
  return (
    <LayoutApp>
      <StudentTable students={students} />
    </LayoutApp>
  );
}

