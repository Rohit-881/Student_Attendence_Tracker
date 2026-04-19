import { useEffect, useState } from 'react'
import FilterButtons from "./component/FilterButtons";
import StudentList from "./component/StudentList";

const App = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showLowAttendance, setShowLowAttendance] = useState(false);
  const [sortOrder, setSortOrder] = useState("none");

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await response.json();

      const studentsWithAttendance = [];

      for (let i = 0; i < data.length; i++) {
        const student = data[i];

        studentsWithAttendance.push({
          ...student,
          attendance: Math.floor(Math.random() * 101),
        });
      }

      setStudents(studentsWithAttendance);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  // Filtering + Sorting
  const filteredStudents = students
    .filter((student) => {
      if (filterType === "Present" && student.attendance < 75) return false;
      if (filterType === "Absent" && student.attendance >= 75) return false;
      if (showLowAttendance && student.attendance >= 75) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortOrder === "asc") return a.attendance - b.attendance;
      if (sortOrder === "desc") return b.attendance - a.attendance;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Student Attendance Viewer
      </h1>

      {/* Filter Buttons */}
      <FilterButtons
        filterType={filterType}
        setFilterType={setFilterType}
      />

      {/* Toggle */}
      <div className="flex justify-center mb-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={showLowAttendance}
            onChange={() => setShowLowAttendance(!showLowAttendance)}
          />
          Show Low Attendance Only
        </label>
      </div>

      {/* Dropdown */}
      <div className="flex justify-center mb-6">
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="px-4 py-2 border rounded"
        >
          <option value="none">Sort By Attendance</option>
          <option value="asc">Low → High</option>
          <option value="desc">High → Low</option>
        </select>
      </div>

      {/* Counts */}
      <div className="flex justify-between items-center mb-4 px-4">
        <p className="text-gray-700 font-medium">
          Total Students: {students.length}
        </p>
        <p className="text-gray-700 font-medium">
          Showing: {filteredStudents.length}
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-lg">Loading Students...</p>
      )}

      {/* Empty State */}
      {!loading && filteredStudents.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          No students match the selected filters.
        </p>
      )}

      {/* Student List */}
      {!loading && filteredStudents.length > 0 && (
        <StudentList
          students={filteredStudents}
          selectedStudent={selectedStudent}
          setSelectedStudent={setSelectedStudent}
        />
      )}
    </div>
  );
};

export default App;