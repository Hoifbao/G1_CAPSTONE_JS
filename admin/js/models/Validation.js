export default class Validation {
  hienLoi(errorId, message) {
    document.getElementById(errorId).textContent = message;
    return false;
  }

  xoaLoi(errorId) {
    document.getElementById(errorId).textContent = "";
    return true;
  }

  kiemTraRong(value, errorId, message) {
    if (String(value ?? "").trim() === "") return this.hienLoi(errorId, message);
    return this.xoaLoi(errorId);
  }

  kiemTraSo(value, errorId, message) {
    const so = Number(value);
    if (String(value ?? "").trim() === "" || !Number.isFinite(so) || so <= 0) {
      return this.hienLoi(errorId, message);
    }
    return this.xoaLoi(errorId);
  }

  kiemTraUrl(value, errorId, message) {
    if (!/^https?:\/\/\S+$/i.test(String(value ?? "").trim())) return this.hienLoi(errorId, message);
    return this.xoaLoi(errorId);
  }
}
