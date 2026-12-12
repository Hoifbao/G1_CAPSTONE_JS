// Kiểm tra dữ liệu form thêm/cập nhật sản phẩm (Phần 2, YC 2).
// Mỗi hàm kiểm tra: hợp lệ thì xóa thông báo và trả về true,
// không hợp lệ thì hiện message vào thẻ có id là errorId và trả về false.
export default class Validation {
  hienLoi(errorId, message) {
    document.getElementById(errorId).textContent = message;
    return false;
  }

  xoaLoi(errorId) {
    document.getElementById(errorId).textContent = "";
    return true;
  }

  // Không được để trống (chỉ có khoảng trắng cũng tính là trống)
  kiemTraRong(value, errorId, message) {
    if (String(value ?? "").trim() === "") return this.hienLoi(errorId, message);
    return this.xoaLoi(errorId);
  }

  // Phải là số lớn hơn 0
  kiemTraSo(value, errorId, message) {
    const so = Number(value);
    if (String(value ?? "").trim() === "" || !Number.isFinite(so) || so <= 0) {
      return this.hienLoi(errorId, message);
    }
    return this.xoaLoi(errorId);
  }

  // Phải là đường dẫn bắt đầu bằng http:// hoặc https://
  kiemTraUrl(value, errorId, message) {
    if (!/^https?:\/\/\S+$/i.test(String(value ?? "").trim())) return this.hienLoi(errorId, message);
    return this.xoaLoi(errorId);
  }
}
