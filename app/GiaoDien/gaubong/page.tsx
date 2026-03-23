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
      <p>Trang Chủ-Gấu TEDDY Cao Cấp </p>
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
      <h1 style={{ textAlign: "center" }}>
        Gấu Bông Teddy 1m-1m2-1m4-1m6-1m8 Chính Hãng Giá Rẻ
      </h1>
      <p style={{ textAlign: "center" }}>
        Gấu Teddy là dòng sản phẩm gấu bông cao cấp được các bạn trẻ ưa chuộng
        trên thị trường. Gấu bông Teddy không chỉ là món quà sang trọng và ý
        nghĩa mà còn là nơi gửi gắm tình cảm, yêu thương giữa mọi người. Hoạt
        động nhiều năm trong lĩnh vực, gaubongonline.vn tự hào là địa chỉ bán
        gấu Teddy ở Hà Nội chính hãng với đủ loại kích cỡ cùng giá thành hấp
        dẫn.
      </p>
      <div style={{ padding: "20px" }} className="d">
        <h1> HỆ THỐNG CỬA HÀNG</h1>
      </div>
      <div className="gau">
        <div className="chia">
          <div className="tren">
            <img src="/image/22.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Cặp Đôi </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
        <div className="chia">
          <div className="tren">
            <img src="/image/23.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Trái Tim </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
        <div className="chia">
          <div className="tren">
            <img src="/image/24.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Couple </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
        <div className="chia">
          <div className="tren">
            <img src="/image/25.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Cặp Đôi</p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
      </div>
      <br />

      <div className="gau">
        <div className="chia">
          <div className="tren">
            <img src="/image/36.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Teddy Socola </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
        <div className="chia">
          <div className="tren">
            <img src="/image/37.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Teddy Love </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
        <div className="chia">
          <div className="tren">
            <img src="/image/38.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Đeo Nhẫn </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
        <div className="chia">
          <div className="tren">
            <img src="/image/39.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Teddy Angel </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
      </div>

      <br />

      <div className="gau">
        <div className="chia">
          <div className="tren">
            <img src="/image/36.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Teddy Socola </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
        <div className="chia">
          <div className="tren">
            <img src="/image/37.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Teddy Love </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
        <div className="chia">
          <div className="tren">
            <img src="/image/38.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Đeo Nhẫn </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
        <div className="chia">
          <div className="tren">
            <img src="/image/39.png" alt="" />
          </div>
          <div className="duoi">
            <p>Gấu Bông Teddy Angel </p>
            <span style={{ color: "red" }}>455.00đ</span> <br />
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              70cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              80cm
            </button>{" "}
            <button
              style={{
                border: "1px solid pink",
                background: "pink",
                color: "White",
              }}
            >
              90cm
            </button>
          </div>
        </div>
      </div>
      <p style={{ marginLeft: "240px", padding: "20px", color: "blue" }}>
        {" "}
        Bạn biết gì về gấu bông Teddy ?
      </p>
      <p style={{ marginLeft: "240px", padding: "20px", marginRight:"230px" }}>
        Những chú gấu Teddy luôn được ưa chuộng, trở thành người bạn đồng hành
        của nhiều người. Không chỉ được các bạn nhỏ yêu thích mà ngay cả người
        lớn cũng bị thu hút. Vậy bạn đã biết về nguồn gốc của những chú gấu bông
        Teddy chưa?
      </p>
      <p style={{ marginLeft: "240px", padding: "20px", color: "blue" }}>
        Nguồn gốc gấu bông Teddy gấu bông Teddy ?
      </p>
      <p style={{ marginLeft: "240px", padding: "20px", marginRight:"230px" }}>
        Thật khó lòng có thể tin được gấu bông Teddy chính hãng lại bắt nguồn từ
        cựu tổng thống người Mỹ Theodore Roosevelt. Người có biệt danh là Teddy.
        Chính vì niềm yêu thích lớn với các hoạt động ngoài trời của ông mà tên
        gọi Teddy ra đời. Trong 1 cuộc đi săn, khi thuộc hạ của ông dồn một con
        gấu đen Mỹ vào bụi rậm. Người này đã chỉ
      </p>
      <p style={{ marginLeft: "240px", padding: "20px", color: "blue" }}>
      BÌNH LUẬN
      </p>
      <hr />    
      <div className="binhluan">
        <div>
          <textarea className="input" placeholder="Nội dung bình luận"></textarea>
        </div>
        <div className="noidungg">
            <div>
              <input  className="sdt" type="text" placeholder="Họ tên(*)"/>
            </div>
            <br />
            <div>
               <input className="sdt" type="text" placeholder="Số điện thoại(*)"/>
            </div>
            <br />

            <div>
                <button className="guibl"> GỬI BÌNH LUẬN</button>
            </div>
        </div>
      </div>
            <hr/>
       <div style={{padding:"20px"}} className="d"><h1> HỆ THỐNG CỬA HÀNG</h1></div>
          <div className="hethong">
            <div>
               <img style={{width:"600px"}} src="/image/26.png" alt="" />
            </div>
            <div>
                 <img style={{width:"600px"}} src="/image/27.png" alt="" />
            </div>
            <div>
                 <img style={{width:"600px"}} src="/image/28.png" alt="" />
            </div>
            <div>
                 <img style={{width:"600px"}} src="/image/29.png" alt="" />
            </div>
          </div>
           <br />
          <hr />
          <div className="chantrang">
           <div className="trai">
           <ul>
           Hệ Thống Cửa Hàng
           Hà Nội | 8:30 - 23:00
           <li>275 Bạch Mai, Hai Bà Trưng, Hà Nội - 0979896616</li>
           <li>368 Nguyễn Trãi, Trung Văn (Phùng Khoang) - 033.567.6616</li>
           <li>411 Nguyễn Văn Cừ, Long Biên - 034.369.6616</li>
           <li>161 Xuân Thủy, Cầu Giấy - 033.876.6616</li>
           <li>104 - 106 Cầu Giấy - 03.9799.6616</li>
          <li>275 Bạch Mai, Hai Bà Trưng, Hà Nội - 0979896616</li>
           <li>368 Nguyễn Trãi, Trung Văn (Phùng Khoang) - 033.567.6616</li>
           <li>411 Nguyễn Văn Cừ, Long Biên - 034.369.6616</li>
           <li>161 Xuân Thủy, Cầu Giấy - 033.876.6616</li>
           <li> <img style={{width:"200px"}} src="/image/30.png" alt="" /></li>
           </ul>
           </div>
           <div>
             <ul>
                Hệ Thống Cửa Hàng
      
           <li>275 Bạch Mai, Hai Bà Trưng, Hà Nội - 0979896616</li>
           <li>368 Nguyễn Trãi, Trung Văn (Phùng Khoang) - 033.567.6616</li>
           <li>411 Nguyễn Văn Cừ, Long Biên - 034.369.6616</li>
           <li>161 Xuân Thủy, Cầu Giấy - 033.876.6616</li>
           <li>104 - 106 Cầu Giấy - 03.9799.6616</li>
           </ul>
           </div>
           <div className="phai">
             <ul>
                Hệ Thống Cửa Hàng
         
           <li>275 Bạch Mai, Hai Bà Trưng, Hà Nội - 0979896616</li>
           <li>368 Nguyễn Trãi, Trung Văn (Phùng Khoang) - 033.567.6616</li>
           <li>411 Nguyễn Văn Cừ, Long Biên - 034.369.6616</li>
           <li>161 Xuân Thủy, Cầu Giấy - 033.876.6616</li>
           <li>104 - 106 Cầu Giấy - 03.9799.6616</li>
           </ul>
           </div>
          </div>
    </>
  );
}
