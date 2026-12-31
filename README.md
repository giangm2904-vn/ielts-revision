# IELTS Revision: một cổng, nhiều bài

- `index.html`: trang học sinh. `teacher.html`: trang giáo viên (thêm `/teacher.html` vào cuối link).
- `lessons.js`: danh sách bài. Mỗi bài có một file câu hỏi: `questions.js` (CB Writing Midterm), `lesson-cd-midterm.js` (CD Writing Midterm), `lesson-ielts-format.js` (IELTS Format).
- `portal.js`: phần giao bài (lớp nào, bài nào, hạn nào). Lưu trong bảng Classes của Google Sheet, các dòng bắt đầu bằng `»`. Không sửa tay các dòng đó.
- `config.js`: chỗ dán link lưu kết quả.
- `google-apps-script/Code.gs`: phần lưu kết quả vào Google Sheet.

## Bật phần lưu kết quả (làm một lần)
1. Mở https://script.google.com, bấm **New project**, xoá hết chữ có sẵn, dán toàn bộ `Code.gs` vào.
2. Đổi `DOI-MAT-KHAU` thành mật khẩu riêng, ít nhất 8 ký tự. Bấm lưu. **Không đưa mật khẩu này lên GitHub.**
3. Bấm **Deploy > New deployment**, chọn loại **Web app**. *Execute as*: **Me**. *Who has access*: **Anyone**. Bấm **Deploy** và cho phép quyền.
4. Copy link kết thúc bằng `/exec`, dán vào `config.js`.

## Mở website
1. **Settings > General > Change visibility > Public**.
2. **Settings > Pages**, chọn nhánh `main`, thư mục `/ (root)`, bấm **Save**.

Không đưa danh sách học sinh hoặc kết quả vào kho GitHub này. Các dữ liệu đó nằm trong Google Sheet.
