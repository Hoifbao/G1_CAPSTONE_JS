import CartItem from "./CartItem.js";

const CART_KEY = "G1_CART"; // tên khóa lưu giỏ hàng trong localStorage

// Lớp giỏ hàng. 4 hàm đầu theo sơ đồ lớp, các hàm sau bổ sung theo YC 10-12.
export default class Cart {
  constructor() {
    this.mangGioHang = [];
  }

  // YC 5-7: chưa có thì push CartItem với quantity = 1, có rồi thì chỉ tăng quantity
  themGH(sp) {
    const viTri = this.timViTri(sp.id);
    if (viTri === -1) {
      this.mangGioHang.push(new CartItem(sp.id, sp.name, sp.price, sp.img, 1));
    } else {
      this.mangGioHang[viTri].quantity++;
    }
  }

  // Trả về vị trí trong mangGioHang, không tìm thấy trả về -1
  timViTri(ma) {
    return this.mangGioHang.findIndex((item) => String(item.id) === String(ma));
  }

  tinhTongSoLuong() {
    return this.mangGioHang.reduce((tong, item) => tong + item.quantity, 0);
  }

  // YC 13: tìm vị trí rồi cắt phần tử đó ra khỏi mảng
  xoaGH(id) {
    const viTri = this.timViTri(id);
    if (viTri !== -1) this.mangGioHang.splice(viTri, 1);
  }

  // YC 9: sl là số cộng thêm (+1 hoặc -1), số lượng thấp nhất là 1 (xóa dùng xoaGH)
  capNhatSoLuong(id, sl) {
    const viTri = this.timViTri(id);
    if (viTri === -1) return;

    const item = this.mangGioHang[viTri];
    item.quantity = Math.max(1, item.quantity + sl);
  }

  // YC 10: tổng của (giá * số lượng)
  tinhTongTien() {
    return this.mangGioHang.reduce((tong, item) => tong + Number(item.price) * item.quantity, 0);
  }

  // YC 11: localStorage chỉ lưu được chuỗi nên chuyển mảng sang JSON
  luuLocalStorage() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(this.mangGioHang));
    } catch (error) {
      console.error("Không lưu được giỏ hàng", error);
    }
  }

  // YC 11: đọc lại lúc mở trang, tạo lại CartItem từ dữ liệu đã lưu
  layLocalStorage() {
    try {
      const data = JSON.parse(localStorage.getItem(CART_KEY)) || [];
      this.mangGioHang = data.map(
        (item) => new CartItem(item.id, item.name, item.price, item.img, Number(item.quantity) || 1)
      );
    } catch (error) {
      console.error("Dữ liệu giỏ hàng đã lưu bị lỗi", error);
      this.mangGioHang = [];
    }
  }

  // YC 12: thanh toán xong thì đưa giỏ hàng về mảng rỗng
  xoaTatCa() {
    this.mangGioHang = [];
  }
}
