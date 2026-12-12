import Products from "../../shared/js/models/Products.js";
import ProductService from "../../shared/js/services/productService.js";
import Cart from "./models/Cart.js";
import { escapeHTML, formatPrice } from "../../shared/js/utils/format.js";

const productService = new ProductService();
const cart = new Cart();
let productList = []; // dùng lại cho lọc (YC 4) và giỏ hàng (YC 5)

// Lưu ý: file này là ES module, hàm gắn vào onclick/onchange trong HTML
// cần khai báo thêm: window.tenHam = tenHam;

async function getProductList() {
  showProductMessage("Đang tải sản phẩm...");
  try {
    const data = await productService.getList();
    productList = data.map(
      (p) =>
        new Products(p.id, p.name, p.price, p.screen, p.backCamera, p.frontCamera, p.img, p.desc, p.type)
    );
    renderTypeOptions();
    renderProducts(productList);
    filterByType(); // giữ đúng loại đang chọn trên dropdown
  } catch (error) {
    console.error(error);
    showProductMessage("Không tải được sản phẩm. Vui lòng tải lại trang.");
  }
}

function showProductMessage(message) {
  document.getElementById("productList").innerHTML = `<p class="products__msg">${message}</p>`;
}

function renderProducts(list) {
  if (list.length === 0) {
    showProductMessage("Chưa có sản phẩm nào.");
    return;
  }

  document.getElementById("productList").innerHTML = list
    .map(
      (sp) => `
        <article class="card">
          <img class="card__img" src="${escapeHTML(sp.img)}" alt="${escapeHTML(sp.name)}" />
          <span class="card__type">${escapeHTML(sp.type)}</span>
          <h3 class="card__name">${escapeHTML(sp.name)}</h3>
          <ul class="card__specs">
            <li>Màn hình: ${escapeHTML(sp.screen)}</li>
            <li>Camera sau: ${escapeHTML(sp.backCamera)}</li>
            <li>Camera trước: ${escapeHTML(sp.frontCamera)}</li>
          </ul>
          <p class="card__desc">${escapeHTML(sp.desc)}</p>
          <div class="card__foot">
            <strong class="card__price">${formatPrice(sp.price)}</strong>
            <button type="button" class="btn btn--blue" data-id="${escapeHTML(sp.id)}" onclick="addToCart(this.dataset.id)">
              <i class="fa-solid fa-cart-plus"></i> Thêm
            </button>
          </div>
        </article>`
    )
    .join("");
}

// Dropdown có sẵn iPhone và Samsung theo đề bài. Nếu dữ liệu có thêm loại khác
// (Xiaomi, OPPO...) thì bổ sung vào dropdown để khách lọc được.
function renderTypeOptions() {
  const select = document.getElementById("typeFilter");
  const daCo = [...select.options].map((option) => option.value);

  productList.forEach((sp) => {
    const tenLoai = String(sp.type ?? "").trim();
    const value = tenLoai.toLowerCase();
    if (value && !daCo.includes(value)) {
      select.add(new Option(tenLoai, value));
      daCo.push(value);
    }
  });
}

function filterByType() {
  if (productList.length === 0) return; // chưa tải xong hoặc không có dữ liệu

  const type = document.getElementById("typeFilter").value; // "", "iphone", "samsung"
  const result = type
    ? productList.filter((sp) => String(sp.type).trim().toLowerCase() === type)
    : productList;
  renderProducts(result);
}
window.filterByType = filterByType; // để onchange trong HTML gọi được

function addToCart(id) {
  const sp = productList.find((p) => String(p.id) === String(id));
  if (!sp) return;

  cart.themGH(sp);
  renderCart();
}
window.addToCart = addToCart;

function updateCartCount() {
  document.getElementById("cartCount").textContent = cart.tinhTongSoLuong();
}

// YC 8, 10: mỗi sản phẩm trong giỏ là một <tr>, kèm tổng tiền
// emptyMessage: dòng chữ hiện ra khi giỏ không còn sản phẩm nào
function renderCart(emptyMessage = "Giỏ hàng đang trống.") {
  const rows = cart.mangGioHang.map(
    (item) => `
      <tr>
        <td>
          <div class="cart__product">
            <img src="${escapeHTML(item.img)}" alt="" />
            <div><strong>${escapeHTML(item.name)}</strong><span>${formatPrice(item.price)}</span></div>
          </div>
        </td>
        <td>
          <div class="qty">
            <button type="button" data-id="${escapeHTML(item.id)}" onclick="updateQuantity(this.dataset.id, -1)" aria-label="Giảm số lượng" ${item.quantity <= 1 ? "disabled" : ""}>−</button>
            <span>${item.quantity}</span>
            <button type="button" data-id="${escapeHTML(item.id)}" onclick="updateQuantity(this.dataset.id, 1)" aria-label="Tăng số lượng">+</button>
          </div>
        </td>
        <td>${formatPrice(item.price * item.quantity)}</td>
        <td>
          <button type="button" class="icon-btn icon-btn--danger" data-id="${escapeHTML(item.id)}" onclick="removeFromCart(this.dataset.id)" aria-label="Xóa ${escapeHTML(item.name)}">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>`
  );

  document.getElementById("cartBody").innerHTML =
    rows.join("") || `<tr><td colspan="4" class="cart__msg">${emptyMessage}</td></tr>`;
  document.getElementById("cartTotal").textContent = formatPrice(cart.tinhTongTien());
  document.getElementById("btnCheckout").disabled = cart.mangGioHang.length === 0;
  updateCartCount();
  cart.luuLocalStorage(); // YC 11: giỏ hàng thay đổi là lưu lại
}

// YC 9
function updateQuantity(id, sl) {
  cart.capNhatSoLuong(id, sl);
  renderCart();
}
window.updateQuantity = updateQuantity;

// YC 13
function removeFromCart(id) {
  cart.xoaGH(id);
  renderCart();
}
window.removeFromCart = removeFromCart;

// YC 12: thanh toán xong thì giỏ hàng về mảng rỗng
function checkout() {
  if (cart.mangGioHang.length === 0) return;

  cart.xoaTatCa();
  renderCart("Thanh toán thành công. Cảm ơn bạn đã mua hàng!");
}
window.checkout = checkout;

// Menu trên điện thoại: nút 3 gạch bật/tắt, bấm vào một link thì đóng lại
function toggleMenu(open) {
  const isOpen = document.getElementById("nav").classList.toggle("nav--open", open);
  document.getElementById("navToggle").setAttribute("aria-expanded", isOpen);
}
window.toggleMenu = toggleMenu;

// Link "Danh mục" ở footer: chọn loại trên dropdown rồi lọc.
// Trang tự cuộn lên danh sách sản phẩm nhờ href="#products" của link.
function selectType(type) {
  const select = document.getElementById("typeFilter");
  select.value = type;
  if (select.value !== type) select.value = ""; // dữ liệu không có loại này thì hiện tất cả
  filterByType();
}
window.selectType = selectType;

// Form nhận tin ở footer: chưa có API lưu email nên chỉ kiểm tra và báo lại cho khách
function subscribe(event) {
  event.preventDefault();

  const input = document.getElementById("newsletterEmail");
  const msg = document.getElementById("newsletterMsg");
  const hopLe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());

  msg.textContent = hopLe ? "Cảm ơn bạn đã đăng ký nhận tin!" : "Vui lòng nhập email hợp lệ.";
  msg.classList.toggle("footer__msg--error", !hopLe);
  if (hopLe) event.target.reset();
}
window.subscribe = subscribe;

// Nút lên đầu trang: cuộn xuống quá 300px thì hiện, bấm vào thì cuộn mượt về đầu trang
function toggleBackTop() {
  document.getElementById("backTop").classList.toggle("back-top--show", window.scrollY > 300);
}
window.addEventListener("scroll", toggleBackTop);
toggleBackTop();

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
window.scrollToTop = scrollToTop;

// YC 11: tải giỏ hàng đã lưu TRƯỚC lần renderCart() đầu tiên,
// nếu không giỏ rỗng sẽ ghi đè lên dữ liệu trong localStorage
cart.layLocalStorage();
renderCart();
getProductList();
