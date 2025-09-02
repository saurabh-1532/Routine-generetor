import { useState } from "react";

const Scheduler = () => {
  const [subjects, setSubjects] = useState([]);
  const [facultyAvailability, setFacultyAvailability] = useState({});
  const [startTime, setStartTime] = useState("09:00"); // Default Start Time
  const [periods, setPeriods] = useState([
    { id: 1, duration: 60 },
    { id: 2, duration: 60 },
    { id: 3, duration: 30 }, // Default Tiffin Time
    { id: 4, duration: 60 },
    { id: 5, duration: 60 },
  ]);
  const [schedule, setSchedule] = useState(null);

  // Function to update the duration of a specific period
  const updateDuration = (id, newDuration) => {
    setPeriods(periods.map(p => p.id === id ? { ...p, duration: Number(newDuration) } : p));
  };

  // Function to add a subject and faculty
  const addSubject = () => {
    const subject = prompt("Enter subject name:");
    const faculty = prompt("Enter faculty name:");
    if (subject && faculty) {
      setSubjects([...subjects, { subject, faculty }]);
    }
  };

  // Function to set faculty availability
  const setAvailability = (faculty) => {
    const availablePeriods = prompt(`Enter available periods for ${faculty} (comma-separated):`);
    if (availablePeriods) {
      setFacultyAvailability({
        ...facultyAvailability,
        [faculty]: availablePeriods.split(",").map(Number),
      });
    }
  };

  // Function to calculate time slots dynamically
  const calculateTimeSlots = () => {
    let slots = [];
    let [hours, minutes] = startTime.split(":").map(Number);

    periods.forEach(({ id, duration }) => {
      let formattedTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"}`;
      slots.push({ id, time: formattedTime });

      // Increment time by period's duration
      minutes += duration;
      if (minutes >= 60) {
        hours += Math.floor(minutes / 60);
        minutes = minutes % 60;
      }
    });

    return slots;
  };

  // Algorithm: Simple Constraint-Based Scheduler
  const generateSchedule = () => {
    let tempSchedule = {};
    let usedSubjects = new Set();
    let timeSlots = calculateTimeSlots();

    timeSlots.forEach(({ id, time }) => {
      if (periods[id - 1].duration === 30) {
        tempSchedule[id] = { time, subject: "Tiffin Time", faculty: "-" };
        return;
      }

      for (let { subject, faculty } of subjects) {
        if (
          facultyAvailability[faculty]?.includes(id) &&
          !usedSubjects.has(subject)
        ) {
          tempSchedule[id] = { time, subject, faculty };
          usedSubjects.add(subject);
          break;
        }
      }
    });

    setSchedule(tempSchedule);
  };

  return (
    <div className="box p-4">
      <h1 className="text-center sm:text-[40px] text-2xl font-bold mb-4">Class Routine Generator</h1>

      {/* Input Section */}
      <div className="inp mb-4">
        <label className="mr-2">Start Time:</label>
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          className="border p-1"
        />
      </div>

      {/* Period Duration Input */}
    <div className="setperiod">
       <div className="setduration mb-4">
        <h2 className="text-lg font-bold">Set Period Durations</h2>
        {periods.map(({ id, duration }) => (
          <div key={id} className="period mb-2">
            <label className="mr-2">Period {id} Duration (mins):</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => updateDuration(id, e.target.value)}
              className="border p-1 w-16"
            />
          </div>
        ))}
      </div>
       {/* Subject & Faculty List */}
      <div className="faculty ">
      <ul className="mt-4">
        {subjects.map(({ subject, faculty }, index) => (
          <li key={index} className="mb-2">
            <div className="list">
            <span className="font-bold">{subject}</span> - {faculty}{" "}
            </div>
            <button
              className="bg-gray-500 text-white px-2 py-1 rounded ml-2"
              onClick={() => setAvailability(faculty)}
            >
               Availability
            </button>
          </li>
        ))}
      </ul>
      </div>
      </div>
      

      {/* Buttons */}
      <div className="btn">
      <button className="bg-blue-500 text-white px-4 py-2 rounded mr-2" onClick={addSubject}>
        Add Subject & Faculty
      </button>

      {subjects.length > 0 && (
        <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={generateSchedule}>
          Generate Schedule
        </button>
      )}
      </div>
      

      

      {/* Schedule Output */}
      {schedule && (
        <table className="table mt-6 border-collapse border border-gray-500 w-full">
          <thead>
            <tr>
              <th className="border p-2">Period</th>
              <th className="border p-2">Timing</th>
              <th className="border p-2">Subject</th>
              <th className="border p-2">Faculty</th>
            </tr>
          </thead>
          <tbody>
            {calculateTimeSlots().map(({ id, time }) => (
              <tr key={id}>
                <td className="border p-2">{id}</td>
                <td className="border p-2">{time}</td>
                <td className="border p-2">{schedule[id]?.subject || "Not Assigned"}</td>
                <td className="border p-2">{schedule[id]?.faculty || "Not Assigned"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Scheduler;
