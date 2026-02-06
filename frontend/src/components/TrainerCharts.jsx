import UserActivityChart from "./UserActivityChart";

const TrainerCharts = () => {
  return (
    <div style={container}>
      <h3 style={title}>Trainer Activity Analytics</h3>

      {/* ACTIVITY CHART */}
      <div style={chartBox}>
        <UserActivityChart />
      </div>

      {/* SECONDARY KPIs */}
      <div style={secondaryGrid}>
        <Metric title="Avg Engagement" value="78%" />
        <Metric title="Active Courses" value="4" />
        <Metric title="Pending Reviews" value="9" />
      </div>
    </div>
  );
};

const Metric = ({ title, value }) => (
  <div style={metricCard}>
    <p style={metricLabel}>{title}</p>
    <h3>{value}</h3>
  </div>
);

export default TrainerCharts;

/* ===== STYLES ===== */

const container = {
  background: "#fff",
  padding: "24px",
  borderRadius: "16px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
};

const title = {
  fontSize: "18px",
  fontWeight: "600",
  marginBottom: "20px"
};

const chartBox = {
  marginBottom: "25px"
};

const secondaryGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3,1fr)",
  gap: "20px"
};

const metricCard = {
  background: "#f9fafb",
  padding: "16px",
  borderRadius: "12px",
  textAlign: "center"
};

const metricLabel = {
  fontSize: "13px",
  color: "#6b7280"
};
