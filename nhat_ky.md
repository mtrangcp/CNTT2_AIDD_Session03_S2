# Nhật ký bài S2

## Trước khi giao

- Việc dự kiến: thêm lệnh xem danh sách thành viên cho ứng dụng Todo.
- Câu hỏi cho bạn cùng lớp đóng vai chị Linh:
  1. Danh sách cần hiển thị trên một dòng hay mỗi tên một dòng? Dùng dấu phân cách nào?
  2. Lấy tên từ danh sách thành viên hay từ các việc được giao? Giữ thứ tự nào?
  3. Khi dùng `--team`, cần in riêng danh sách hay in kèm báo cáo?
  4. Báo cáo chung và báo cáo cá nhân cần giữ nguyên những gì?
- Câu trả lời mẫu để bạn cùng lớp xác nhận:
  1. In tất cả tên trên một dòng, ngăn cách bằng dấu phẩy và một dấu cách.
  2. Lấy tên từ `src/team.js` và giữ thứ tự An, Bình, Hà, Nam.
  3. Khi chạy `--team`, chỉ in danh sách thành viên.
  4. Giữ nguyên đầu ra của hai báo cáo, đặc biệt là nội dung và vị trí ba dòng `Tổng số việc`, `Đã xong` và `Quá hạn` trong báo cáo chung.
- Bản lưu: đã đối chiếu `ban_luu.txt` với kết quả chạy `node src/app.js 2026-12-11` ở commit gốc `73f5642`. Nội dung khớp sau khi chuẩn hóa ký tự xuống dòng. Ba dòng bảng tính đọc là `Tổng số việc: 7`, `Đã xong: 1`, `Quá hạn: 4`.
- Kiểm tra trước khi giao: `npm.cmd test` có 4 test qua, 0 lỗi. `node src/app.js 2026-12-11 Nam` báo 2 việc quá hạn là “Gửi báo cáo tuần” (09/12) và “Sửa lỗi đăng nhập” (10/12). `node src/app.js --team` hiện in báo cáo với `Invalid Date`.

## Yêu cầu

Dự thảo cho một bước, cập nhật theo câu trả lời của chị Linh trước khi gửi.

**Mục tiêu:** Thêm lệnh `node src/app.js --team` để xem danh sách thành viên.

**Bối cảnh:** Todo có báo cáo chung, báo cáo cá nhân và danh sách thành viên trong `src/team.js`. CLI hiện đọc `--team` như tham số ngày.

**Ràng buộc:** Giữ nguyên các tệp test cũ, dữ liệu việc và hành vi của các lệnh báo cáo hiện có. Giữ nguyên nội dung và vị trí của ba dòng bảng tính đọc. Để người giao việc tự kiểm tra trước khi commit.

**Tiêu chí hoàn thành:** `node src/app.js --team` in đúng một dòng `An, Bình, Hà, Nam` theo thứ tự trong `src/team.js`. Bốn test gốc đều qua. Báo cáo chung ngày `2026-12-11` khớp `ban_luu.txt`; báo cáo riêng của Nam cùng ngày giữ nguyên đầu ra.

## Bước 1

Chưa giao cho Claude Code. Sẽ ghi lời báo của agent, kết quả tự kiểm và quyết định duyệt sau khi giao.

| Nguồn         | Lệnh                                                                                       | Kết quả thật                | Quyết định |
| ------------- | ------------------------------------------------------------------------------------------ | --------------------------- | ---------- |
| Test          | `npm.cmd test`                                                                             | Chờ kiểm sau khi agent giao | Chờ duyệt  |
| Diff          | `git status --short` và `git diff HEAD`                                                    | Chờ kiểm sau khi agent giao | Chờ duyệt  |
| Chạy ứng dụng | `node src/app.js --team`, `node src/app.js 2026-12-11` và `node src/app.js 2026-12-11 Nam` | Chờ kiểm sau khi agent giao | Chờ duyệt  |

## Sau khi duyệt

Chấp nhận thay đổi sau khi kiểm tra test, diff và các lệnh CLI.
