import Products from "../../shared/js/models/Products.js";
import ProductService from "../../shared/js/services/productService.js";
import CartItem from "./models/CartItem.js";
import Cart from "./models/Cart.js";

const productService = new ProductService();
const cart = new Cart();

// Lưu ý: file này là ES module, hàm gắn vào onclick/onchange trong HTML
// cần khai báo thêm: window.tenHam = tenHam;

function getProductList() {
  // TODO (YC 3)
}

function renderProducts(list) {
  // TODO (YC 3)
}

function filterByType() {
  // TODO (YC 4)
}

function addToCart(id) {
  // TODO (YC 5-7)
}

function renderCart() {
  // TODO (YC 8, 10)
}

function updateQuantity(id, quantity) {
  // TODO (YC 9)
}

function removeFromCart(id) {
  // TODO (YC 13)
}

function checkout() {
  // TODO (YC 12)
}
