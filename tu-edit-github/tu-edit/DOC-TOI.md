# Tự Edit bản web
- `site/`: trang tĩnh. `may.js` được đóng gói từ `src-may.js` (npm i; npx esbuild src-may.js --bundle --format=iife --global-name=MAY --minify --target=chrome120 --outfile=site/may.js).
- `worker/index.js`: Worker `tu-edit`, đọc trang từ KV `tu-edit-trang`, cổng `/api/nghe` gọi Workers AI Whisper, khoá bằng secret `MA`.
- Đưa lên: đặt biến môi trường `CLOUDFLARE_ACCOUNT_ID` và `CLOUDFLARE_API_TOKEN`, chạy `python3 dua-len.py` (file trang) rồi `npx wrangler deploy` (chỉ khi sửa worker). Không dùng Workers Assets vì proxy ghi đè header Authorization của bước tải lên. KV cần khoảng 1 phút để thấy bản mới.
- `/api/tai`: lấy video TikTok công khai, và file Google Drive mở cho "Bất kỳ ai có đường liên kết", từ link. Facebook trả trang đăng nhập cho máy chủ nên không làm.
- Đổi mã: `npx wrangler secret put MA`.
- Ô trám video: media có cờ `tram:true`, đặt lên timeline thành `S.ov` như hình phủ thường. Dự án cũ không cần đổi gì.
- Thư mục Drive: `MAY.folder` đọc trang `embeddedfolderview` công khai của Google (đổi giao diện thì sửa các class `.flip-entry`).
- Cỡ và ẩn hiện khung lưu ở `localStorage.bocuc`, chung cho mọi dự án.

## Học style từ video đã edit
- `site/hoc.js`: `hocStyle(files)` nhận 1 đến 3 video MP4 có chữ nằm chết trong hình. Trình tự: `MAY.docMau` nghe lời và lấy mốc từ, `HOC.luc` chọn 18 lúc nên chụp, `MAY.khung` chụp, `/api/xem` hỏi AI có chữ gì và nằm đâu (3 khung một lần), `HOC.loc` bỏ tiêu đề cố định và biển hiệu, `HOC.phan` đo phông, màu, cỡ trên điểm ảnh, `HOC.gop` ghép thành style, `moHoc` hiện bảng so sánh rồi lưu.
- AI đoán phông và màu hay sai nên chỉ lấy chữ và vị trí của AI; phông được chọn bằng cách vẽ thử cả 31 phông rồi so nét.
- Style học được có thêm các trường `up`, `upn` (viết hoa chữ to, chữ nhỏ), `nho` (cỡ chữ nhỏ so với chữ to), `colors.a` (màu ô nền chữ to). Dự án không có các trường này thì dàn y như cũ. Đổi sang mẫu khác thì `boHoc` xoá đi.
- Chưa học: cảnh chèn, thẻ ảnh bật lên, đồ hoạ, chuyển cảnh, tiếng động, chữ đổi màu theo nền, chữ nghiêng, phông ngoài 31 phông có sẵn.
- `/api/xem` ở `worker/ai.js` (`MAT`, `NHAC_XEM`, `docXem`). Một lần học tốn khoảng 150 neuron cộng phần nghe; dùng chung 10.000 neuron miễn phí mỗi ngày, mở lại 7 giờ sáng giờ Việt Nam. Thử nhiều lần là hết lượt của cả trang.

## Style của tôi và AI tự edit
- `site/style.js`: lưu, áp, nhập, xuất style; AI tự edit; bảng xem lại chỗ AI sửa. Style nằm ở OPFS thư mục `style/`, mỗi style một file JSON, tách khỏi dự án. Style mặc định ở `localStorage.styleMD`.
- `site/khop.js`: ghép chữ AI trả về với từng từ máy nghe để giữ mốc giờ. AI chỉ được sửa từ gần âm; thêm lời, bớt lời, đổi số, đổi nghĩa phủ định đều bị bỏ. Chạy được bằng node để thử.
- `worker/ai.js`: cổng `/api/sua`. Đổi AI thì sửa `MAY`, `MAC_DINH` và `hoi()`; phần trang không phải đổi. Mặc định Gemma 4 26B trên Workers AI, dùng chung lượt miễn phí với phần nghe.
- Trường mới trong dự án, đều không bắt buộc: `line.manh` (0 đến 2, độ mạnh của câu), `word.sua` ({g: chữ máy nghe, id}), `word.tay` (người dùng tự sửa, AI không đụng).
