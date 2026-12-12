// Hàm tiện ích dùng chung cho trang bán hàng và quản trị

// Dữ liệu API được chèn vào innerHTML nên cần thay các ký tự đặc biệt của HTML
export function escapeHTML(value) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value ?? "").replace(/[&<>"']/g, (c) => map[c]);
}

export function formatPrice(price) {
  return `$${Number(price).toLocaleString("en-US")}`;
}
