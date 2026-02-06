export default function TrainerCourseDetail({ course, onBack }) {
  return (
    <div className="bg-white p-6 rounded shadow space-y-4">
      <button
        onClick={onBack}
        className="text-sm text-blue-600"
      >
        ← Back to Courses
      </button>

      <h3 className="text-xl font-semibold">
        {course.title}
      </h3>

      <p>Enrolled Learners: {course.enrolled}</p>
      <p>Completed Learners: {course.completed}</p>

      <div className="mt-4">
        <p className="font-medium mb-2">Course Progress</p>
        <div className="w-full bg-gray-200 rounded h-3">
          <div
            className="bg-blue-600 h-3 rounded"
            style={{
              width: `${(course.completed / course.enrolled) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
