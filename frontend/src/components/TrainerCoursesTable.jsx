export default function TrainerCoursesTable({ onSelect }) {
  const courses = [
    {
      id: 1,
      title: "React Basics",
      enrolled: 20,
      completed: 14,
    },
    {
      id: 2,
      title: "Node Fundamentals",
      enrolled: 15,
      completed: 9,
    },
  ];

  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="text-lg font-semibold mb-4">
        My Courses
      </h3>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th>Course</th>
            <th>Enrolled</th>
            <th>Completed</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <tr key={course.id} className="border-b">
              <td>{course.title}</td>
              <td>{course.enrolled}</td>
              <td>{course.completed}</td>
              <td>
                <button
                  onClick={() => onSelect(course)}
                  className="text-blue-600"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
