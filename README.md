# Tự Edit

Web app tự làm chữ cho video ngắn tiếng Việt. Đưa video vào, tool nghe lời nói, dựng chữ có hiệu ứng, rải tiếng động, cắt chỗ im lặng, rồi xuất video hoàn chỉnh hoặc dự án CapCut. Chạy trong Chrome hoặc Edge bản mới trên máy tính, không cần cài đặt.

Bản hiện tại: **bản 7**, cập nhật ngày 30/12/2026.

## Mục lục
- [Tính năng](#tính-năng)
- [Lịch sử cập nhật](#lịch-sử-cập-nhật)
- [Giới hạn hiện tại](#giới-hạn-hiện-tại)
- [Dữ liệu đi đâu](#dữ-liệu-đi-đâu)
- [Các thư mục](#các-thư-mục)
- [Tự đưa lên Cloudflare](#tự-đưa-lên-cloudflare)

## Tính năng

### 1. Đưa video vào
- Kéo thả hoặc chọn file video, nhạc, ảnh trên máy.
- Dán link TikTok công khai, dán được nhiều link một lúc.
- Dán link file Google Drive đã mở cho "Bất kỳ ai có đường liên kết".
- Dán link thư mục Google Drive, xem danh sách, tick chọn video muốn lấy, mở được thư mục con.

### 2. Nghe lời nói ra chữ
- Nhận dạng giọng nói bằng Whisper large v3 turbo, có mốc giờ cho từng từ.
- Nghe hai lần để tìm chỗ dễ sai, đánh dấu để bạn kiểm tra.
- Bỏ câu máy tự bịa khi chỉ có nhạc, ví dụ "Hãy subscribe cho kênh".
- Nhập trước tên riêng, thương hiệu, thuật ngữ để máy nghe đúng hơn.
- Từ điển tự sửa cho những từ hay bị nghe nhầm.
- Chấm chất lượng tiếng của video.

### 3. Sửa câu chữ
- Bấm vào từ để sửa, bấm để bật hoặc tắt nhấn mạnh, bấm giờ để nhảy tới câu.
- Tách câu, gộp câu, chia lại câu theo số từ tối đa.
- Tự chọn từ nhấn.

### 4. Mẫu chữ
- 152 mẫu: Làm đẹp 30, Fashion 30, Food 30, Cưới 30, Xe 20, Basic 12.
- 31 phông có dấu tiếng Việt, 11 cách xếp chữ (xếp trái, xếp giữa, viết tay lớn, đan viết tay, hai cột, nhãn màu, hoạ tiết, bậc thang, khung góc, khối màu, chữ đầu lớn) và kiểu Basic một cỡ chữ.
- Áp một mẫu cho cả video, đặt mẫu riêng cho từng câu, hoặc trộn nhiều mẫu cùng ngành.
- Chỉnh phông, màu, cỡ, vị trí, bóng đổ, phát sáng, màu chuyển sắc.
- 5 lựa chọn hiệu ứng: theo mẫu, trượt lên, mờ dần, bật nảy, hiện luôn.
- 13 kiểu nền chữ: kính màu, kính trắng, kính tối, nút bóng 3D, thẻ bóng 3D, nút neon, khung góc, khung neon, bong bóng chat, khối đặc, chuyển sắc, giấy trắng, mờ tối dần.

### 5. Tiếng động
- 16 tiếng động có sẵn, hoặc dùng file tiếng động của bạn.
- Tự rải theo câu: mỗi câu, cách một câu, cách hai câu, hoặc đúng lúc từ nhấn.
- Tiếng động chạy theo câu, kể cả sau khi cắt video.
- Thêm nhạc nền, chỉnh âm lượng từng đoạn, tắt tiếng từng hàng.

### 6. Cắt lặng
- Tìm và cắt chỗ im lặng, chỗ đang có lời được giữ lại.
- Chỉnh độ nhạy, thời gian im tối thiểu và khoảng chừa lại.
- Vùng sẽ cắt hiện màu đỏ trên timeline. Trả lại video chưa cắt bất cứ lúc nào.

### 7. Ô trám video
- Ô riêng để chứa cảnh chèn (b-roll).
- Kéo cảnh xuống hàng Phủ trên timeline, hoặc bấm nút để đặt tại vạch.
- Chỉnh cỡ, vị trí, hoặc cho cảnh lấp đầy khung.

### 8. Style của tôi
- Lưu cách chỉnh của một dự án ưng ý: mẫu chữ, phông, màu, vị trí, hiệu ứng, tiếng động, cắt lặng, từ khoá, từ điển.
- Áp style vào dự án khác mà giữ nguyên lời.
- Đặt một style làm mặc định cho dự án mới.
- Đổi tên, cập nhật, xuất ra file và nhập từ file.

### 9. AI tự edit theo style
- Đưa video vào là AI dựng bản nháp theo style đã chọn.
- AI sửa từ nghe sai, chia câu và chọn từ nhấn. Tool rải tiếng động và cắt lặng theo style.
- Chặn AI thêm lời, bớt lời, đổi con số hoặc đổi nghĩa phủ định.
- Bảng xem lại từng chỗ AI sửa, bấm "Trả lại" để lấy lời cũ. Từ bạn tự sửa tay thì AI không đụng tới.
- Hoàn tác một lần là về như trước khi AI chạy.

### 10. Học style từ video đã edit
- Đưa 1 đến 3 video MP4 đã edit và xuất sẵn, cùng một kiểu.
- AI đọc chữ nằm trong hình. Tool đo phông gần nhất, màu, viền, cỡ, vị trí, cách xếp, nền chữ và cách cắt lặng.
- Bảng so sánh video mẫu với bản tool dựng lại, xem xong mới lưu.
- Chỉnh thêm được sau khi học: viết hoa, cỡ chữ nhỏ so với chữ to, màu ô nền.

### 11. Timeline và giao diện
- Các hàng Chữ, Phủ, Video, Tiếng nói, Nhạc và SFX.
- Cắt, bỏ phần trước, bỏ phần sau, xoá, gộp, hoàn tác, làm lại, phóng to thu nhỏ.
- Phím tắt: Space phát hoặc dừng, S cắt, Delete xoá, Ctrl+Z hoàn tác, Ctrl+Y làm lại, mũi tên trái phải đi từng khung hình, giữ Shift để đi từng giây.
- Ẩn, hiện và kéo to nhỏ từng khung giao diện.
- Khung hình theo video gốc, 9:16, 4:5, 1:1 hoặc 16:9.
- Nhiều dự án, tự lưu trong Chrome.

### 12. Xuất
- Video hoàn chỉnh MP4.
- Chỉ chữ, nền trong suốt (MOV).
- Dự án CapCut (ZIP): chữ rời sửa được từng miếng, hoặc một lớp chữ giống hệt khung xem.
- Phụ đề SRT.

## Lịch sử cập nhật

Giờ Việt Nam. Mới nhất ở trên.

| Bản | Thời gian | Có gì mới |
|---|---|---|
| 7 | 30/12/2026, 00:40 | Học style từ video đã edit và xuất sẵn, có bảng so sánh trước khi lưu. Thêm chỉnh viết hoa, cỡ chữ nhỏ và màu ô nền cho style đã học. |
| 6 | 30/12/2026, 00:02 | Style của tôi. AI tự edit theo style, có bảng xem lại chỗ AI sửa. Bộ mã nguồn để lưu lên GitHub. |
| 5 | 29/12/2026, 23:34 | Ô trám video. Chọn video trong thư mục Google Drive. Ẩn hiện và kéo to nhỏ các khung. |
| 4 | 29/12/2026, 23:14 | Dán link file Google Drive. |
| 3 | 29/12/2026, 23:04 | Dán link TikTok. |
| 2 | 29/12/2026, 22:52 | Bản web chạy trong Chrome, không phải cài đặt. |
| 1 | 29/12/2026, 21:46 | Bản cài trên máy tính: nghe tiếng Việt, 140 mẫu chữ, cắt lặng, 16 tiếng động, xuất MP4, MOV và CapCut. Bộ mã này là bản web, không gồm bản cài. |

## Giới hạn hiện tại
- Phần nghe và AI dùng lượt miễn phí của Cloudflare, chung cho mọi người dùng trang. Hết lượt thì chờ 7 giờ sáng hôm sau.
- Style học từ video chỉ là bản gần giống, dùng phông và hiệu ứng có sẵn. Chưa học được cảnh chèn, thẻ ảnh, đồ hoạ, chuyển cảnh, tiếng động, chữ nghiêng và chữ đổi màu theo nền.
- Bản mới nhất của phần học style đã thử từng bước, chưa chạy trọn một lượt với AI thật.
- AI vẫn có lúc sửa sai lời, nên xem lại trước khi xuất.
- Chưa lấy được video từ link Facebook.
- Video HEVC (H.265) chỉ mở được nếu Chrome trên máy hỗ trợ, nếu không thì đổi sang H.264.
- Chưa thử: mở dự án trong ứng dụng CapCut thật (cỡ chữ có thể lệch), Chrome trên Windows, video HEVC quay bằng iPhone.

## Dữ liệu đi đâu
- Video và dự án được xử lý và lưu ngay trong Chrome. Xoá dữ liệu trang trong Chrome là mất dự án.
- Khi nghe lời: phần tiếng được gửi tới Cloudflare Workers AI.
- Khi AI sửa lời: phần chữ được gửi tới Cloudflare Workers AI.
- Khi học style: phần tiếng và khoảng 18 ảnh chụp từ video mẫu được gửi tới Cloudflare Workers AI.
- Khi dán link TikTok hoặc Google Drive: video đi qua máy chủ Cloudflare của trang để tải về Chrome, máy chủ không lưu lại.

## Các thư mục
- `site/`: trang web
- `worker/`: máy chủ nhỏ trên Cloudflare (nghe, sửa lời, xem hình, lấy video từ link)
- `src-may.js`: mã gốc của `site/may.js`
- `DOC-TOI.md`: ghi chú kỹ thuật cho người sửa mã

## Tự đưa lên Cloudflare
1. `npm install`
2. Đặt biến môi trường `CLOUDFLARE_ACCOUNT_ID` và `CLOUDFLARE_API_TOKEN`. Không ghi hai giá trị này vào mã nguồn.
3. `python3 dua-len.py` để tạo kho và đưa trang lên. Dùng tài khoản Cloudflare khác thì chép mã KV mà lệnh in ra vào `wrangler.jsonc`.
4. `npx wrangler deploy`
5. `npx wrangler secret put MA` để đặt mã sử dụng, tránh người lạ dùng ké.

Giấy phép phông chữ ở `site/fonts/licenses/`, bộ nén video ở `site/ff/GIAY-PHEP.txt`.
