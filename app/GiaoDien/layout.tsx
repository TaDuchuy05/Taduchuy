"use client";

import Image from "next/image";

export default function ContractLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      {/* HEADER */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 40px",
          borderBottom: "1px solid #eee",
          background: "#fff",
        }}
      >
        {/* LOGO */}
        <div style={{ fontWeight: "bold", fontSize: "22px", color: "#ff4d4f" }}>
          🧸 GẤU BÔNG SHOP
        </div>

        {/* MENU */}
        <ul
          style={{
            display: "flex",
            listStyle: "none",
            gap: "30px",
            margin: 0,
            padding: 0,
            fontWeight: "600",
          }}
        >
          <li style={menu}>Trang chủ</li>
          <li style={menu}>Giới thiệu</li>
          <li style={menu}>Sản phẩm</li>
          <li style={menu}>Gấu bông Teddy</li>
          <li style={menu}>Gấu bông hoạt hình</li>
          <li style={menu}>Khuyến mãi</li>
          <li style={menu}>Tin tức</li>
          <li style={menu}>Liên hệ</li>
        </ul>

        {/* RIGHT ICON */}
        <div
          style={{
            width: "35px",
            height: "35px",
            borderRadius: "50%",
            background: "#ff4d4f",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          🔍
        </div>
      </header>

      {/* CONTENT */}
      <div style={{ padding: "20px" }}>
        {children}
      </div>
    </div>
  );
}

const menu = {
  cursor: "pointer",
};