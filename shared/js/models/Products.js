// Lớp đối tượng sản phẩm (YC 2). Tên thuộc tính khớp với dữ liệu MockAPI.
export default class Products {
  constructor(id, name, price, screen, backCamera, frontCamera, img, desc, type) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.screen = screen;
    this.backCamera = backCamera;
    this.frontCamera = frontCamera;
    this.img = img;
    this.desc = desc;
    this.type = type; // dữ liệu hiện có cả "iphone" và "Samsung" -> so sánh bằng toLowerCase()
  }
}
