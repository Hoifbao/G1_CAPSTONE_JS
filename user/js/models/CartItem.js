// Mẫu "CartItem 1" trong sơ đồ lớp: chỉ lưu thuộc tính cần cho giỏ hàng (YC 6).
export default class CartItem {
  constructor(id, name, price, img, quantity = 1) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.img = img;
    this.quantity = quantity;
  }
}
