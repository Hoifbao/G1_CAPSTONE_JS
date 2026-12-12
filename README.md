# G1_CAPSTONE_JS

Bài tập Capstone JS (CyberSoft): website bán điện thoại và trang quản trị sản phẩm.

## Link nộp bài

| Mục | Link |
| --- | --- |
| Source code | https://github.com/Hoifbao/G1_CAPSTONE_JS |
| Website online | [https://hoifbao.github.io/G1_CAPSTONE_JS/](https://g1capstonejs.vercel.app/) |
| Video demo YouTube | _(điền sau khi quay)_ |
| Phân chia công việc | [TASKS.md](./TASKS.md) |

## Chức năng

### Trang bán hàng (`user/`)

- Hiển thị danh sách sản phẩm lấy từ MockAPI.
- Lọc sản phẩm theo loại (iPhone, Samsung và các loại khác có trong dữ liệu).
- Giỏ hàng: thêm sản phẩm, tăng/giảm số lượng, xóa sản phẩm, tính tổng tiền.
- Lưu giỏ hàng bằng localStorage, mở lại trang vẫn còn.
- Thanh toán: xóa sạch giỏ hàng.

### Trang quản trị (`admin/`)

- Xem danh sách, thêm, xóa, cập nhật sản phẩm (gọi API bằng Axios).
- Kiểm tra dữ liệu nhập (validation) trước khi thêm hoặc cập nhật.
- Tìm sản phẩm theo tên.
- Sắp xếp sản phẩm theo giá tăng dần hoặc giảm dần.

## Công nghệ

HTML, SASS (SCSS), JavaScript (ES module, lớp đối tượng), Axios, MockAPI.

API: `https://6afc40cf892984c4494b367e.mockapi.io/api/Products`

## Cấu trúc thư mục

```
index.html                 Trang mở đầu, dẫn vào trang bán hàng và trang quản trị
user/                      Trang bán hàng
  index.html
  js/main.js               Hiển thị sản phẩm, lọc, giỏ hàng
  js/models/Cart.js        Lớp giỏ hàng (thêm, xóa, số lượng, tổng tiền, localStorage)
  js/models/CartItem.js    Lớp sản phẩm trong giỏ hàng
  scss/, css/              Giao diện (SCSS và CSS đã compile)
admin/                     Trang quản trị
  index.html
  js/main.js               Danh sách, thêm, sửa, xóa, tìm kiếm, sắp xếp
  js/models/Validation.js  Lớp kiểm tra dữ liệu form
  scss/, css/
shared/                    Phần dùng chung cho cả hai trang
  js/models/Products.js    Lớp sản phẩm
  js/services/productService.js  Gọi API bằng Axios
  js/utils/format.js       Hàm định dạng giá, lọc ký tự HTML
  scss/                    Biến, mixin, style nền
```

## Chạy dự án

1. Mở thư mục dự án bằng VS Code.
2. Chạy Live Server rồi mở `http://127.0.0.1:5501/`.
3. Khi sửa SCSS, bật Watch Sass (Live Sass Compiler) để compile ra `css/style.css`.

File JS là ES module nên phải mở qua Live Server, mở trực tiếp file HTML sẽ không chạy.
