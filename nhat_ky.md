# Nhật ký bài S2

## Trước khi giao

| Câu hỏi dành cho vai chị Linh                                             | Câu trả lời dùng để chốt yêu cầu                                                                                        |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Khi xem danh sách, mỗi người một dòng hay cả nhóm trên một dòng?          | In cả nhóm trên một dòng, cách nhau bằng dấu phẩy và một dấu cách.                                                      |
| Lấy tên từ danh sách thành viên hay từ các việc đã giao? Sắp xếp thế nào? | Dùng danh sách trong `src/team.js` theo thứ tự có sẵn.                                                                  |
| Khi gõ `--team`, có cần in báo cáo tuần kèm theo không?                   | Chỉ in danh sách thành viên.                                                                                            |
| Báo cáo cũ cần giữ những gì?                                              | Giữ nguyên toàn bộ đầu ra của báo cáo chung và báo cáo riêng. Bảng tính đọc ba dòng ngay sau tiêu đề của báo cáo chung. |

Trước khi sửa, `npm.cmd test` cho kết quả 4 test qua, 0 lỗi. `node src/app.js --team` in tiêu đề `Báo cáo tuần đến Invalid Date` vì CLI đọc đối số đầu tiên như ngày. Bản lưu có sẵn trong `ban_luu.txt` khớp toàn bộ đầu ra của `node src/app.js 2026-12-11` sau khi chuẩn hóa xuống dòng. Ba dòng ở vị trí 2–4 lần lượt là `Tổng số việc: 7`, `Đã xong: 1` và `Quá hạn: 4`. Đầu ra của báo cáo riêng cũng được ghi lại để đối chiếu sau khi sửa.

## Yêu cầu

**Mục tiêu:** Thêm lệnh `node src/app.js --team` để xem danh sách thành viên Todo.

**Bối cảnh:** Làm việc trong `S2/todo-s2`. Danh sách có sẵn trong `src/team.js`. Trước khi sửa, CLI nhận đối số đầu tiên làm ngày và đối số thứ hai làm tên người để in báo cáo riêng.

**Ràng buộc:** Dùng danh sách trong `src/team.js` theo thứ tự có sẵn. Giữ nguyên các tệp test cũ, dữ liệu việc và đầu ra của các lệnh báo cáo. Giữ nguyên nội dung và vị trí ba dòng bảng tính đọc. Đưa bản lưu gốc `ban_luu.txt` vào Git và kiểm tra trước khi commit.

**Tiêu chí hoàn thành:** `node src/app.js --team` in đúng một dòng `An, Bình, Hà, Nam`. Cả 4 test cũ đều qua. Báo cáo chung ngày `2026-12-11` khớp `ban_luu.txt` và báo cáo riêng của Nam cùng ngày khớp đầu ra trước khi sửa.

Chia một bước gồm thêm lệnh `--team` và đưa bản lưu vào Git. Sau đó chạy test, xem diff và chạy thử lệnh mới cùng các lệnh cũ rồi mới commit.

## Bước 1

**Agent:** Codex.

**Lời báo của agent:** “`--team` đã in đúng `An, Bình, Hà, Nam`. Cả 4 test đều qua, đầu ra của 5 lệnh cũ khớp với bản trước khi sửa, và `ban_luu.txt` đã có trong commit.”

| Nguồn         | Lệnh                                                                                                                            | Kết quả thật                                                                                                                                                                                      | Quyết định |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Test          | `npm.cmd test`                                                                                                                  | `# tests 4`, `# pass 4`, `# fail 0`.                                                                                                                                                              | Đạt        |
| Diff          | `git diff --cached` và `git diff --cached --check` trước khi commit                                                             | `src/app.js` xử lý riêng lệnh `--team` và lấy danh sách từ `src/team.js`. `.gitignore` thêm ngoại lệ cho `ban_luu.txt`. Bản lưu xuất hiện trong diff. `git diff --cached --check` thoát với mã 0. | Đạt        |
| Diff          | `git diff --cached --quiet 73f5642 -- test src/report.js src/filters.js src/tasks.js src/team.js package.json` trước khi commit | Mã thoát 0. Các test gốc, mã tạo báo cáo, dữ liệu và cấu hình test khớp commit gốc.                                                                                                               | Đạt        |
| Chạy ứng dụng | `node src/app.js --team`                                                                                                        | Mã thoát 0, đầu ra chỉ có một dòng `An, Bình, Hà, Nam`.                                                                                                                                           | Đạt        |
| Chạy ứng dụng | `node src/app.js 2026-12-11`                                                                                                    | Toàn bộ báo cáo khớp `ban_luu.txt` sau khi chuẩn hóa xuống dòng. Ba dòng bảng tính vẫn ở vị trí 2–4, lần lượt là `Tổng số việc: 7`, `Đã xong: 1` và `Quá hạn: 4`.                                 | Đạt        |
| Chạy ứng dụng | `node src/app.js 2026-12-11 Nam`                                                                                                | Toàn bộ đầu ra khớp bản trước khi sửa. Nam có hai việc quá hạn là `Gửi báo cáo tuần` (09/12) và `Sửa lỗi đăng nhập` (10/12).                                                                      | Đạt        |
| Chạy ứng dụng | `node src/app.js`, `node src/app.js 2026-12-11 Bình`, `node src/app.js 2026-12-11 Lan`                                          | Cả ba đầu ra khớp bản trước khi sửa, gồm báo cáo mặc định, báo cáo cho tên có dấu và thông báo khi tên không có trong nhóm.                                                                       | Đạt        |

**Quyết định:** Duyệt bước 1 sau khi kiểm tra đủ ba nguồn. Commit `0da7492` chứa thay đổi CLI và bản lưu.

## Sau khi duyệt

`git ls-files -- ban_luu.txt` trả về `ban_luu.txt`, xác nhận bản lưu có trong Git. Khi cần xem lại phần cài đặt và bản lưu đã duyệt, dùng `git show 0da7492`.

Số lượt gửi cho agent: 5.
