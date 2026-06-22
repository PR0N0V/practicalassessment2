import React from 'react'
import './App.css'

function App() {
  const students = [
    {
      id: 1,
      name: 'Rahul sharma',
      course: 'Btech Cse', 
      year: '3rd Year',
      cgpa: '8.5',
      image: 'https://randomuser.me/api/portraits/men/1.jpg'
    },
    {
      id: 2,
      name: 'Priya singh',
      course: 'BCA',
      year: '2nd Year',
      cgpa: '9.1',
      image: 'https://randomuser.me/api/portraits/women/1.jpg'
    }
  ]

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-heading">STUDENT PROFILE DASHBOARD</h1>
      
      <div className="cards-container">
        {students.map((student) => (
          <div key={student.id} className="student-card">
            <img 
              src={student.image}
              alt="Student" 
              className="student-image"
            />
            <div className="student-details">
              <div className="detail-item">
                <span className="label">NAME:</span>
                <span className="value">{student.name}</span>
              </div>
              <div className="detail-item">
                <span className="label">COURSE:</span>
                <span className="value">{student.course}</span>
              </div>
              <div className="detail-item">
                <span className="label">YEAR:</span>
                <span className="value">{student.year}</span>
              </div>
              <div className="detail-item">
                <span className="label">CGPA:</span>
                <span className="value">{student.cgpa}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
