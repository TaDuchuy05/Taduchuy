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

   
      <div className="noidung">
       <img src="/image/2.png" alt="" />
      </div>
      <div className="b" style={{display:"flex",gap:"150px",padding:"20px"}}>
       <div>
        <img style={{width:"80px",height:"80px"}} src="/image/3.png" alt="" />
        <h2 className="c">Giao Hàng </h2>
       </div>
       <div>
           <img style={{width:"80px",height:"80px"}} src="/image/4.png" alt="" />
         <h2 className="c"> Bọc Quà </h2>
       </div>
       <div>
           <img style={{width:"80px",height:"80px"}} src="/image/6.png" alt="" />
           <h2 className="c">Tặng Thiệp </h2>
       </div>
       <div>
           <img style={{width:"80px",height:"80px"}} src="/image/7.png" alt="" />
        <h2 className="c" >Giặt Gấu</h2>
       </div>
       <div>
           <img style={{width:"80px",height:"80px"}} src="/image/8.png" alt="" />
           <h2 className="c">Nén Gấu</h2>
       </div>
      </div>

      <div style={{display:"flex",gap:"20px",marginLeft:"80px"}}>
       <div>
        <img style={{width:"600px",height:"300px"}} src="/image/9.png" alt="" />
       </div>
       <div>
        <img style={{width:"600px",height:"300px"}} src="/image/10.png" alt="" />
       </div>
      </div>
      <div style={{display:"flex",gap:"20px",marginLeft:"80px"}}>
       <div>
         <img style={{width:"600px",height:"300px"}} src="/image/11.png" alt="" />
       </div>
       <div>
        <img style={{width:"600px",height:"286px"}} src="/image/12.png" alt="" />
       </div>
      </div>
      <hr />
       <div className="d"><h1> GẤU BÔNG HOT</h1></div>
         <div className="gau">
             <div className="chia">
              <div className="tren">
                <img  src="/image/14.png" alt="" />
              </div>
              <div className="duoi">
                <p>Bông Hoa Hồng</p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
             <div className="chia">
              <div className="tren">
               <img  src="/image/15.png" alt="" />
              </div>
              <div className="duoi" >
                <p>Gấu Bông Trái Cây</p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
             <div className="chia">
              <div className="tren">
              <img  src="/image/16.png" alt="" />
              </div>
              <div className="duoi">
                <p>Gấu Bông cánh Cụt </p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
             <div className="chia">
              <div className="tren">
             <img  src="/image/17.png" alt="" />
              </div>
              <div className="duoi">
              <p>Gấu Bông Dưa Hấu</p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
         </div>
        <div className="buton"> <button className="button"> XEM GẤU BÔNG THEO TREND</button></div>

 <hr/>
       <div style={{padding:"20px"}} className="d"><h1> BST GẤU BÔNG TỰ HÀO VIỆT NAM</h1></div>
         <div className="gau">
             <div className="chia">
              <div className="tren">
                <img  src="/image/18.png" alt="" />
              </div>
              <div className="duoi">
                <p>Combo Tự Hào Tổ Quốc</p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
             <div className="chia">
              <div className="tren">
               <img  src="/image/19.png" alt="" />
              </div>
              <div className="duoi" >
                <p>Gấu Cô Gái Việt Nam</p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
             <div className="chia">
              <div className="tren">
              <img  src="/image/20.png" alt="" />
              </div>
              <div className="duoi">
                <p>Gấu Bông Chú Bộ Đội </p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
             <div className="chia">
              <div className="tren">
             <img  src="/image/21.png" alt="" />
              </div>
              <div className="duoi">
              <p>Gấu Bông Chú Công An</p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
         </div>
        <div className="buton"> <button className="button"> XEM GẤU BÔNG TỰ HÀO VIỆT NAM</button></div>


        
 <hr/>
       <div style={{padding:"20px"}} className="d"><h1> HỆ THỐNG CỬA HÀNG</h1></div>
         <div className="gau">
             <div className="chia">
              <div className="tren">
                <img  src="/image/22.png" alt="" />
              </div>
              <div className="duoi">
                <p>Gấu Bông Cặp Đôi </p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
             <div className="chia">
              <div className="tren">
               <img  src="/image/23.png" alt="" />
              </div>
              <div className="duoi" >
                <p>Gấu Bông Trái Tim </p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
             <div className="chia">
              <div className="tren">
              <img  src="/image/24.png" alt="" />
              </div>
              <div className="duoi">
                <p>Gấu Bông Couple </p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
             <div className="chia">
              <div className="tren">
             <img  src="/image/25.png" alt="" />
              </div>
              <div className="duoi">
              <p>Gấu Bông Couple Cặp Đôi</p>
                <span style={{color:"red"}} >455.00đ</span> <br />
                <button style={{border:"1px solid pink",background:"pink",color:"White"}}>70cm</button>
              </div>
             </div>
         </div>
        <div className="buton"> <button className="button"> XEM GẤU BÔNG COUPLE CẶP ĐÔI</button></div>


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