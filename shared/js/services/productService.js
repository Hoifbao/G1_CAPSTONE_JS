// Gọi API sản phẩm bằng Axios (axios được nạp qua CDN trong file HTML).
const BASE_URL = "https://6afc40cf892984c4494b367e.mockapi.io/api/Products";

export default class ProductService {
  getList() {
    // TODO: GET BASE_URL
  }

  getById(id) {
    // TODO: GET BASE_URL/id
  }

  add(product) {
    // TODO: POST BASE_URL
  }

  update(id, product) {
    // TODO: PUT BASE_URL/id
  }

  delete(id) {
    // TODO: DELETE BASE_URL/id
  }
}
