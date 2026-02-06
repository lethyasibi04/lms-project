import UserActivityChart from "./UserActivityChart";

const TrainerCharts = () => {
  return (
    <div style={container}>
      <h3 style={title}>Trainer Activity Analytics</h3>

      {/* Chart Container with fixed height */}
      <div style={chartBox}>
        <UserActivityChart />
      </div>

      {/* Summary Metrics */}
      <div style={summaryGrid}>
        <Metric label="Avg Engagement" value="78%" />
        <Metric label="Active Courses" value="4" />
        <Metric label="Pending Reviews" value="9" />
      </div>
    </div>
  );
};

const Metric = ({ label, value }) => (
  <div style={metricCard}>
    <p style={metricLabel}>{label}</p>
    <h3>{value}</h3>
  </div>
);

export default TrainerCharts;

/* ================= STYLES ================= */

const container = {
  background: "#ffffff",
  padding: "24px",
  borderRadius: "16px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
};

const title = {
  fontSize: "18px",
  fontWeight: "600",
  marginBottom: "16px"
};

const chartBox = {
  height: "260px",
  marginBottom: "24px",
  background: "#f9fafb",
  borderRadius: "12px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const summaryGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3,1fr)",
  gap: "20px"
};

const metricCard = {
  background: "#f3f4f6",
  padding: "16px",
  borderRadius: "12px",
  textAlign: "center"
};

const metricLabel = {
  fontSize: "13px",
  color: "#6b7280"
};
