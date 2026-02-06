const Sidebar = ({ setRole }) => {
  return (
    <div
      style={{
        width: "240px",
        background: "#000",
        color: "#fff",
        padding: "20px"
      }}
    >
      <h2>LMS Dashboard</h2>

      <p onClick={() => setRole("admin")} style={item}>Admin</p>
      <p onClick={() => setRole("trainer")} style={item}>Trainer</p>
      <p onClick={() => setRole("learner")} style={item}>Learner</p>
    </div>
  );
};

const item = {
  cursor: "pointer",
  marginTop: "20px"
};

export default Sidebar;
