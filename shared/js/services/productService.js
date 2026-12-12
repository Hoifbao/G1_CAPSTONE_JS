// Gọi API sản phẩm bằng Axios (axios được nạp qua CDN trong file HTML).
const BASE_URL = "https://6afc40cf892984c4494b367e.mockapi.io/api/Products";

export default class ProductService {
  async getList() {
    const res = await axios.get(BASE_URL);
    return res.data;
  }

  async getById(id) {
    const res = await axios.get(`${BASE_URL}/${id}`);
    return res.data;
  }

  async add(product) {
    const res = await axios.post(BASE_URL, product);
    return res.data;
  }

  async update(id, product) {
    const res = await axios.put(`${BASE_URL}/${id}`, product);
    return res.data;
  }

  async delete(id) {
    const res = await axios.delete(`${BASE_URL}/${id}`);
    return res.data;
  }
}
