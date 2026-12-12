import Products from "../../shared/js/models/Products.js";
import ProductService from "../../shared/js/services/productService.js";
import Validation from "./models/Validation.js";
import { escapeHTML, formatPrice } from "../../shared/js/utils/format.js";

const productService = new ProductService();
const validation = new Validation();
let productList = [];
let editingId = null;

const getEle = (id) => document.getElementById(id);

function showTableMessage(message) {
  getEle("productTable").innerHTML = `<tr><td colspan="10" class="table__msg">${message}</td></tr>`;
}

let messageTimer;
function showPageMessage(message, isError = false) {
  const el = getEle("pageMsg");
  el.textContent = message;
  el.classList.toggle("toast--error", isError);
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => (el.textContent = ""), 3000);
}

async function getProductList() {
  try {
    const data = await productService.getList();
    productList = data.map(
      (p) =>
        new Products(p.id, p.name, p.price, p.screen, p.backCamera, p.frontCamera, p.img, p.desc, p.type)
    );
    updateTable();
  } catch (error) {
    console.error(error);
    showTableMessage("Không tải được danh sách sản phẩm. Vui lòng tải lại trang.");
  }
}

function renderTable(list) {
  getEle("productTable").innerHTML = list
    .map(
      (sp) => `
        <tr>
          <td>${escapeHTML(sp.id)}</td>
          <td><img src="${escapeHTML(sp.img)}" alt="${escapeHTML(sp.name)}" /></td>
          <td>${escapeHTML(sp.name)}</td>
          <td>${formatPrice(sp.price)}</td>
          <td>${escapeHTML(sp.screen)}</td>
          <td>${escapeHTML(sp.backCamera)}</td>
          <td>${escapeHTML(sp.frontCamera)}</td>
          <td>${escapeHTML(sp.type)}</td>
          <td>${escapeHTML(sp.desc)}</td>
          <td>
            <div class="table__actions">
              <button type="button" class="icon-btn" data-id="${escapeHTML(sp.id)}" onclick="editProduct(this.dataset.id)" aria-label="Sửa ${escapeHTML(sp.name)}">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button type="button" class="icon-btn icon-btn--danger" data-id="${escapeHTML(sp.id)}" onclick="deleteProduct(this.dataset.id)" aria-label="Xóa ${escapeHTML(sp.name)}">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>`
    )
    .join("");
}

function searchByName(list, keyword) {
  const tuKhoa = keyword.trim().toLowerCase();
  return list.filter((sp) => String(sp.name).toLowerCase().includes(tuKhoa));
}

function sortByPrice(list, order) {
  if (!order) return list;

  return [...list].sort((a, b) =>
    order === "asc" ? Number(a.price) - Number(b.price) : Number(b.price) - Number(a.price)
  );
}

function updateTable() {
  if (productList.length === 0) {
    showTableMessage("Chưa có sản phẩm nào.");
    return;
  }

  const ketQua = sortByPrice(
    searchByName(productList, getEle("searchInput").value),
    getEle("sortSelect").value
  );

  if (ketQua.length === 0) {
    showTableMessage("Không tìm thấy sản phẩm phù hợp.");
    return;
  }
  renderTable(ketQua);
}
window.updateTable = updateTable;

const ERROR_IDS = ["tbName", "tbPrice", "tbScreen", "tbType", "tbBackCamera", "tbFrontCamera", "tbImg", "tbDesc", "formMsg"];

function clearErrors() {
  ERROR_IDS.forEach((id) => (getEle(id).textContent = ""));
}

function setFormMode(mode) {
  const isAdd = mode === "add";
  getEle("modalTitle").textContent = isAdd ? "Thêm sản phẩm" : "Cập nhật sản phẩm";
  getEle("btnAdd").hidden = !isAdd;
  getEle("btnUpdate").hidden = isAdd;
}

function setFormBusy(isBusy) {
  getEle("btnAdd").disabled = isBusy;
  getEle("btnUpdate").disabled = isBusy;
}

function setType(type) {
  const select = getEle("type");
  const tenLoai = String(type ?? "").trim();
  const option = [...select.options].find((o) => o.value.toLowerCase() === tenLoai.toLowerCase());

  if (!option && tenLoai) select.add(new Option(tenLoai, tenLoai));
  select.value = option ? option.value : tenLoai;
}

function getFormData() {
  const value = (id) => getEle(id).value.trim();
  return new Products(
    editingId,
    value("name"),
    value("price"),
    value("screen"),
    value("backCamera"),
    value("frontCamera"),
    value("img"),
    value("desc"),
    value("type")
  );
}

function toPayload(sp) {
  const { id, ...data } = sp;
  return { ...data, price: Number(sp.price) };
}

function validateForm(sp) {
  let isValid = true;

  isValid &= validation.kiemTraRong(sp.name, "tbName", "Vui lòng nhập tên sản phẩm");
  isValid &=
    validation.kiemTraRong(sp.price, "tbPrice", "Vui lòng nhập giá bằng số") &&
    validation.kiemTraSo(sp.price, "tbPrice", "Giá phải là số lớn hơn 0");
  isValid &= validation.kiemTraRong(sp.screen, "tbScreen", "Vui lòng nhập thông tin màn hình");
  isValid &= validation.kiemTraRong(sp.type, "tbType", "Vui lòng chọn loại sản phẩm");
  isValid &= validation.kiemTraRong(sp.backCamera, "tbBackCamera", "Vui lòng nhập camera sau");
  isValid &= validation.kiemTraRong(sp.frontCamera, "tbFrontCamera", "Vui lòng nhập camera trước");
  isValid &=
    validation.kiemTraRong(sp.img, "tbImg", "Vui lòng nhập link hình ảnh") &&
    validation.kiemTraUrl(sp.img, "tbImg", "Link hình phải bắt đầu bằng http:// hoặc https://");
  isValid &= validation.kiemTraRong(sp.desc, "tbDesc", "Vui lòng nhập mô tả");

  return Boolean(isValid);
}

function openAddForm() {
  editingId = null;
  getEle("productForm").reset();
  clearErrors();
  setFormMode("add");
}
window.openAddForm = openAddForm;

async function addProduct() {
  const sp = getFormData();
  if (!validateForm(sp)) return;

  setFormBusy(true);
  try {
    await productService.add(toPayload(sp));
    getEle("productModal").hidePopover();
    showPageMessage(`Đã thêm sản phẩm "${sp.name}".`);
    await getProductList();
  } catch (error) {
    console.error(error);
    getEle("formMsg").textContent = "Không thêm được sản phẩm. Vui lòng thử lại.";
  } finally {
    setFormBusy(false);
  }
}
window.addProduct = addProduct;

async function editProduct(id) {
  try {
    const sp = await productService.getById(id);

    editingId = sp.id;
    getEle("productForm").reset();
    clearErrors();
    ["name", "price", "screen", "backCamera", "frontCamera", "img", "desc"].forEach(
      (field) => (getEle(field).value = sp[field] ?? "")
    );
    setType(sp.type);
    setFormMode("update");
    getEle("productModal").showPopover();
  } catch (error) {
    console.error(error);
    showPageMessage("Không lấy được thông tin sản phẩm. Vui lòng thử lại.", true);
  }
}
window.editProduct = editProduct;

async function updateProduct() {
  const sp = getFormData();
  if (!validateForm(sp)) return;

  setFormBusy(true);
  try {
    await productService.update(editingId, toPayload(sp));
    getEle("productModal").hidePopover();
    showPageMessage(`Đã cập nhật sản phẩm "${sp.name}".`);
    await getProductList();
  } catch (error) {
    console.error(error);
    getEle("formMsg").textContent = "Không cập nhật được sản phẩm. Vui lòng thử lại.";
  } finally {
    setFormBusy(false);
  }
}
window.updateProduct = updateProduct;

async function deleteProduct(id) {
  const sp = productList.find((p) => String(p.id) === String(id));
  if (!sp || !confirm(`Bạn có chắc muốn xóa "${sp.name}"?`)) return;

  try {
    await productService.delete(id);
    showPageMessage(`Đã xóa sản phẩm "${sp.name}".`);
    await getProductList();
  } catch (error) {
    console.error(error);
    showPageMessage("Không xóa được sản phẩm. Vui lòng thử lại.", true);
  }
}
window.deleteProduct = deleteProduct;

getProductList();
