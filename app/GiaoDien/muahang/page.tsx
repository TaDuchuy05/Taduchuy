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
      

     <div className="muahang" style={{ display: "flex", gap: "30px" }}>
  {/* Ảnh */}
  <div>
    <img src="/image/40.png" alt="" />
<br />
    <div style={{display:"flex", gap:"10px"}}>
        <div>
            <img style={{width:"100px"}} src="/image/41.png" alt="" />
        </div>
        <div>
               <img style={{width:"100px"}} src="/image/42.png" alt="" />
        </div>
        <div>
               <img style={{width:"100px"}} src="/image/43.png" alt="" />
        </div>
        <div>
               <img style={{width:"100px"}} src="/image/44.png" alt="" />
        </div>
         <div>
               <img style={{width:"100px"}} src="/image/44.png" alt="" />
        </div>
    </div>
  </div>

  {/* Nội dung */}
  <div>
    <h3>BÔNG HOA HỒNG KHỔNG LỒ</h3>

    {/* Box size */}
    <div>
      <button
        style={{
          border: "1px solid #90cdf4",
          width: "230px",
          height: "80px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          padding: "5px",
        }}
      >
        {/* Cột Size */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span>Size</span>
          <span>70cm</span>
        </div>

        {/* Cột Giá */}
        <div>
          <span>Giá bán</span>
        </div>

        {/* Cột Trạng thái */}
        <div>
          <span>Trạng thái</span>
        </div>
      </button>
    </div>

    {/* Giá */}
    <div>
      <span style={{ color: "#90cdf4" }}>455.000đ</span>
    </div>

    {/* Nút size */}
    <div>
      <button style={{ background: "pink", color: "white" }}>70cm</button>
    </div>

    <br />

    {/* Nút mua */}
    <div>
      <button
     className="nutmua"
      >
        MUA HÀNG
      </button>
    </div>

    <br />

    {/* Thông tin */}
    <div>
      <ul>
        <li>100% bông trắng tinh khiết</li>
        <li>Bảo hành đường chỉ trọn đời</li>
        <li>Miễn phí Gói quà</li>
        <li>Miễn phí Nén chân không gấu</li>
      </ul>

      <ul>
        Hà Nội | 8:30 - 23:00
        <li>275 Bạch Mai, Hai Bà Trưng, Hà Nội - 0979896616</li>
        <li>368 Nguyễn Trãi, Trung Văn (Phùng Khoang) - 033.567.6616</li>
        <li>411 Nguyễn Văn Cừ, Long Biên - 034.369.6616</li>
        <li>161 Xuân Thủy, Cầu Giấy - 033.876.6616</li>
        <li>104 - 106 Cầu Giấy - 03.9799.6616</li>
        <li>1028 Đường Láng, Đống Đa - 035.369.6616</li>
      </ul>

      <ul>
        Hồ Chí Minh | 8:30 - 23:00
        <li>228 Lê Văn Sỹ, Phường 1, Tân Bình - 097 989 6616</li>
        <li>Mua hàng buôn/ sỉ: 03.9797.6616</li>
  
      </ul>
    </div>
  </div>
</div>
<br />
<div style={{marginLeft:"250px"}}>
<ul style={{display:"flex",gap:"20px"}}>
    <li>Thông Tin Sản Phẩm </li>
    <li>Hướng Dẫn Mua Hàng </li>
    <li> Bảo Hành</li>
</ul>
</div>
<hr />  
<br />
<div  style={{marginLeft:"250px"}}>
<h4>Bông Hoa Hồng Khổng Lồ</h4>
<ul>
    – Kích thước:
    <li>+ Size 1: 70cm – 435.000đ</li>
    <li>– Chất liệu bông: 100% bông nguyên sinh.</li>
    <li>– Hướng dẫn sử dụng: Dùng làm gấu ôm, đồ trang trí bàn làm việc, hoặc làm quà tặng.</li>
    <li>– Lưu ý: Nên vệ sinh bằng dịch vụ giặt khô hoặc mang tới Gấu Bông Online để được phục vụ dịch vụ giặt gấu bông chuyên nghiệp.</li>
  
</ul>

</div>
<div  style={{marginLeft:"400px"}}>
    <img  src="/image/40.png" alt="" />
      <img  src="/image/40.png" alt="" />
        <img  src="/image/40.png" alt="" />
</div>
<br />
<h4 style={{marginLeft:"250px"}}>Bình luận </h4>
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
