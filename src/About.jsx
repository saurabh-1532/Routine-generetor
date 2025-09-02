import React from 'react'

const About = () => {
  return (
     <div className="main">
       <div className="about">
          <div className="box1">
              <h1>What is the Class Routine Generator?</h1>
              <p>
              The Class Routine Generator is a web-based application designed to automate the scheduling of classes based on subjects, faculty availability, and predefined time slots. It allows users to: <br />
               ✅ Set class periods with custom durations<br />
               ✅ Assign subjects and faculty members<br />
               ✅ Configure faculty availability for specific periods<br />
               ✅ Automatically generate a balanced schedule
              </p>
          </div>
          <div className="box2">
              <h1>Technology Stack Used</h1>
              <p>
              This project is built using modern web technologies, ensuring a fast, responsive, and user-friendly experience: <br />

              <span>🟢 Frontend:</span>  <br />

               React.js – For building a dynamic, component-based user interface <br />

               Tailwind CSS / CSS – For styling the application <br />

               State Management (useState, useEffect) – To handle scheduling data <br />

               <span>🟢 Backend (Future Enhancements):</span> <br />

               Node.js with Express.js – For handling scheduling logic (if needed) <br />

               MongoDB / Firebase – For saving timetables (optional for persistence) <br />
              </p>
          </div>
       </div>
     </div>
  )
}

export default About