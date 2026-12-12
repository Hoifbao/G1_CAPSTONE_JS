import CartItem from "./CartItem.js";

const CART_KEY = "G1_CART";

export default class Cart {
  constructor() {
    this.mangGioHang = [];
  }

  themGH(sp) {
    const viTri = this.timViTri(sp.id);
    if (viTri === -1) {
      this.mangGioHang.push(new CartItem(sp.id, sp.name, sp.price, sp.img, 1));
    } else {
      this.mangGioHang[viTri].quantity++;
    }
  }

  timViTri(ma) {
    return this.mangGioHang.findIndex((item) => String(item.id) === String(ma));
  }

  tinhTongSoLuong() {
    return this.mangGioHang.reduce((tong, item) => tong + item.quantity, 0);
  }

  xoaGH(id) {
    const viTri = this.timViTri(id);
    if (viTri !== -1) this.mangGioHang.splice(viTri, 1);
  }

  capNhatSoLuong(id, sl) {
    const viTri = this.timViTri(id);
    if (viTri === -1) return;

    const item = this.mangGioHang[viTri];
    item.quantity = Math.max(1, item.quantity + sl);
  }

  tinhTongTien() {
    return this.mangGioHang.reduce((tong, item) => tong + Number(item.price) * item.quantity, 0);
  }

  luuLocalStorage() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(this.mangGioHang));
    } catch (error) {
      console.error("Không lưu được giỏ hàng", error);
    }
  }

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

  xoaTatCa() {
    this.mangGioHang = [];
  }
}
