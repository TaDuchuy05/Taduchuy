"use client";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const handleLogout = () => {
    alert("Đăng xuất thành công");
    window.location.href = "/login";
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "220px",
          background: "#2c3e50",
          color: "white",
          padding: "20px",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Library Admin</h2>

        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ margin: "15px 0" }}>📚 Quản lý gấu bông</li>
          <li style={{ margin: "15px 0" }}>👤 Quản lý tài khoản</li>
          <li style={{ margin: "15px 0" }}>📄 Phiếu mua </li>
          <li style={{ margin: "15px 0" }}>📊 Thống kê</li>
        </ul>
      </div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        {/* Header */}
        <div
          style={{
            background: "#3498db",
            color: "white",
            padding: "15px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2 style={{ margin: 0 }}>Hệ Thống Quản Lý Thư Viện</h2>

          <button
            onClick={handleLogout}
            style={{
              background: "#e74c3c",
              color: "white",
              border: "none",
              padding: "8px 15px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>

        <div style={{ padding: "20px" }}>{children}</div>
      </div>
    </div>
  );
}
