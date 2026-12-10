// Lớp giỏ hàng. 4 hàm đầu theo sơ đồ lớp, các hàm sau bổ sung theo YC 10-12.
export default class Cart {
  constructor() {
    this.mangGioHang = [];
  }

  themGH(sp) {
    // TODO (YC 5, 7): chưa có thì push với quantity = 1, có rồi thì tăng quantity
  }

  timViTri(ma) {
    // TODO: trả về vị trí trong mangGioHang (id từ API là chuỗi)
  }

  xoaGH(id) {
    // TODO (YC 13)
  }

  capNhatSoLuong(id, sl) {
    // TODO (YC 9)
  }

  tinhTongTien() {
    // TODO (YC 10)
  }

  luuLocalStorage() {
    // TODO (YC 11)
  }

  layLocalStorage() {
    // TODO (YC 11)
  }

  xoaTatCa() {
    // TODO (YC 12)
  }
}
