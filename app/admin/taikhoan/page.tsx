"use client";

import { useEffect, useState } from "react";
import { getTaiKhoan, TaiKhoan } from "@/service/TaiKhoan.api";

export default function Page() {
  const [data, setData] = useState<TaiKhoan[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const result: TaiKhoan[] = await getTaiKhoan();
      setData(result);
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Danh sách tài khoản</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
   <thead>
  <tr>
    <th style={thStyle}>ID</th>
    <th style={thStyle}>Tên đăng nhập</th>
    <th style={thStyle}>Mật khẩu</th>
    <th style={thStyle}>Vai trò</th>
  </tr>
</thead>

<tbody>
  {data.map((item) => (
    <tr key={item.id}>
      <td style={tdStyle}>{item.id}</td>
      <td style={tdStyle}>{item.tendangnhap}</td>
      <td style={tdStyle}>{item.matkhau}</td>
      <td style={tdStyle}>{item.vaitro}</td>
    </tr>
  ))}
</tbody>
      </table>
    </div>
  );
}

const thStyle = {
  padding: "12px",
  border: "1px solid #ddd",
};

const tdStyle = {
  padding: "10px",
  border: "1px solid #ddd",
  textAlign: "center" as const,
};

const trStyle = {
  transition: "0.2s",
};
