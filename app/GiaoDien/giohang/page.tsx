import "../../../public/css/trangchu.css";

export default function Home() {
  return (
    <>
      {/* Header */}
      <div
        style={{
          display: "flex",
          gap: "100px",
          alignItems: "center",
          padding: "20px",
        }}
      >
        <div>
          <img
            style={{ width: "170px", height: "46px" }}
            src="/image/1.png"
            alt=""
          />
        </div>

        <div>
          <input
            style={{
              border: "1px solid",
              height: "50px",
              width: "350px",
              borderRadius: "30px",
              paddingLeft: "20px",
            }}
            placeholder="Moi ban nhap vao..."
            type="text"
          />
        </div>
      </div>

      {/* Menu */}
      <nav className="menu">
        <ul className="menu-cha">
          <li>
            GẤU TEDDY
            <ul className="menu-con">
              <li>Gấu Teddy nhỏ</li>
              <li>Gấu Teddy lớn</li>
              <li>Gấu Teddy khổng lồ</li>
            </ul>
          </li>

          <li>
            BỘ SƯU TẬP
            <ul className="menu-con">
              <li>Valentine</li>
              <li>Sinh nhật</li>
              <li>Noel</li>
            </ul>
          </li>

          <li>
            GẤU HOẠT HÌNH
            <ul className="menu-con">
              <li>Doraemon</li>
              <li>Pokemon</li>
              <li>Minion</li>
            </ul>
          </li>

          <li>THÚ BÔNG</li>
          <li>HOA GẤU BÔNG</li>
          <li>GỐI BÔNG</li>
          <li>PHỤ KIỆN</li>
          <li>GÓC CỦA GẤU</li>
          <li>DỊCH VỤ</li>
          <li>TẤT CẢ SP</li>
        </ul>
      </nav>
   
      <div className="tieude">
        <div>
          <img className="anh" src="/image/31.png" alt="" />
        </div>
        <div>
          <img className="anh" src="/image/32.png" alt="" />
        </div>
        <div>
          <img className="anh" src="/image/33.png" alt="" />
        </div>
        <div>
          <img className="anh" src="/image/35.png" alt="" />
        </div>
        <div>
          <img className="anh" src="/image/34.png" alt="" />
        </div>
      </div>
      


   </>
  );
}
