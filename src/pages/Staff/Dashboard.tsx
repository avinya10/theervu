type Role = "student" | "staff" | "admin";

type DashboardProps = {
  role: Role;
};

export default function Dashboard({ role }: DashboardProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#0b1c2d",
        color: "#ffffff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>
        {role === "student" && "Student Dashboard"}
        {role === "staff" && "Support Staff Dashboard"}
        {role === "admin" && "Admin Dashboard"}
      </h1>

      <p style={{ marginBottom: "30px", opacity: 0.85 }}>
        Welcome to Theervu – Ticket & Grievance Management System
      </p>

      {/* DASHBOARD CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        <DashboardCard title="Total Tickets" value="24" />
        <DashboardCard title="Open Tickets" value="8" />
        <DashboardCard title="In Progress" value="10" />
        <DashboardCard title="Resolved" value="6" />
      </div>

      {/* ROLE SPECIFIC CONTENT */}
      <div
        style={{
          marginTop: "40px",
          background: "#ffffff",
          color: "#000000",
          padding: "20px",
          borderRadius: "12px",
        }}
      >
        {role === "student" && (
          <>
            <h2>Raise a Complaint</h2>
            <p>Submit and track your issues with ease.</p>
            <button style={buttonStyle}>Raise Ticket</button>
          </>
        )}

        {role === "staff" && (
          <>
            <h2>Assigned Tickets</h2>
            <p>View and respond to tickets assigned to you.</p>
            <button style={buttonStyle}>View Tickets</button>
          </>
        )}

        {role === "admin" && (
          <>
            <h2>Admin Controls</h2>
            <p>Manage tickets, staff, and system overview.</p>
            <button style={buttonStyle}>Manage System</button>
          </>
        )}
      </div>
    </div>
  );
}

function DashboardCard({ title, value }: { title: string; value: string }) {
  return (
    <div
      style={{
        background: "#ffffff",
        color: "#000000",
        padding: "20px",
        borderRadius: "14px",
        textAlign: "center",
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>{title}</h3>
      <p style={{ fontSize: "28px", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}

const buttonStyle = {
  marginTop: "12px",
  padding: "10px 18px",
  borderRadius: "8px",
  border: "none",
  background: "#0b1c2d",
  color: "#ffffff",
  cursor: "pointer",
};
