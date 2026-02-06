const users = [
  { id: 1, name: "Admin", email: "admin@lms.com", role: "Admin", status: "Active" },
  { id: 2, name: "Trainer One", email: "trainer@lms.com", role: "Trainer", status: "Active" },
  { id: 3, name: "Learner One", email: "learner@lms.com", role: "Learner", status: "Inactive" },
];

export default function UsersTable({ onView }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="text-xl font-semibold mb-4">User Management</h3>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-b">
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.status}</td>
              <td>
                <button
                  className="text-blue-600"
                  onClick={() => onView(u)}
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
