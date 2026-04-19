const StudentCard = ({ student, selectedStudent, setSelectedStudent }) => {
  const isSelected = selectedStudent === student.id;
  const isLow = student.attendance < 75;

  return (
    <div
      onClick={() => setSelectedStudent(student.id)}
      className={`p-4 rounded shadow cursor-pointer transition 
        ${
          isSelected
            ? "bg-blue-100 border-2 border-blue-500"
            : isLow
            ? "bg-red-50 border border-red-200"
            : "bg-white"
        }
      `}
    >
      <h2 className="text-lg font-semibold">
        {student.name}
      </h2>

      <p className="mt-2">
        Attendance:
        {isLow ? (
          <span className="px-2 py-1 text-xs bg-red-100 text-red-600 rounded ml-2">
            Low ({student.attendance}%)
          </span>
        ) : (
          <span className="px-2 py-1 text-xs bg-green-100 text-green-600 rounded ml-2">
            Good ({student.attendance}%)
          </span>
        )}
      </p>
    </div>
  );
};

export default StudentCard;