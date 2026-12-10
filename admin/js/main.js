import Products from "../../shared/js/models/Products.js";
import ProductService from "../../shared/js/services/productService.js";
import Validation from "./models/Validation.js";

const productService = new ProductService();
const validation = new Validation();

// Lưu ý: file này là ES module, hàm gắn vào onclick/onchange trong HTML
// cần khai báo thêm: window.tenHam = tenHam;

function getProductList() {
  // TODO (YC 1: hiện danh sách)
}

function renderTable(list) {
  // TODO (YC 1)
}

function addProduct() {
  // TODO (YC 1, 2)
}

function deleteProduct(id) {
  // TODO (YC 1)
}

function editProduct(id) {
  // TODO (YC 1: đổ dữ liệu lên form)
}

function updateProduct() {
  // TODO (YC 1, 2)
}

function searchByName() {
  // TODO (YC 3)
}

function sortByPrice(order) {
  // TODO (YC 4)
}
