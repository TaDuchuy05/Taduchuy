"use client";

import { useEffect, useState } from "react";
import { getSanpham, Sanpham } from "@/service/sanpham.api";

export default function Page() {
  const [data, setData] = useState<Sanpham[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getSanpham();
        setData(result);
      } catch (error) {
        console.error("Loi lay du lieu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Danh sách gấu bông</h2>

      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <table style={tableStyle}>
          <thead style={{ background: "#27ae60", color: "white" }}>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Tên sản phẩm</th>
              <th style={thStyle}>Giá</th>
              <th style={thStyle}>Số lượng</th>
              <th style={thStyle}>Mô tả</th>
              <th style={thStyle}>Danh mục</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((item) => (
                <tr key={item.id} style={trStyle}>
                  <td style={tdStyle}>{item.id}</td>
                  <td style={tdStyle}>{item.tensanpham}</td>
                  <td style={tdStyle}>
                    {Number(item.gia).toLocaleString()} đ
                  </td>
                  <td style={tdStyle}>{item.soluong}</td>
                  <td style={tdStyle}>{item.mota}</td>
                  <td style={tdStyle}>{item.danhmucid}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} style={tdStyle}>
                  Không có dữ liệu
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

// style
const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  background: "white",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const thStyle: React.CSSProperties = {
  padding: "12px",
  border: "1px solid #ddd",
};

const tdStyle: React.CSSProperties = {
  padding: "10px",
  border: "1px solid #ddd",
  textAlign: "center",
};

const trStyle: React.CSSProperties = {
  transition: "0.2s",
};