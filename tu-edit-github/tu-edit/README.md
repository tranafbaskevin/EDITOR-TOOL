# Tự Edit
Web app tự làm chữ cho video ngắn tiếng Việt, chạy trong Chrome trên máy tính.

- Nghe lời nói ra chữ, 152 mẫu chữ có hiệu ứng, tiếng động tự động, cắt lặng, ô trám video.
- **Style của tôi:** lưu cách chỉnh của một video ưng ý rồi dùng lại.
- **Học style từ video đã edit:** đưa MP4 đã xuất sẵn vào, AI đọc chữ trong hình, tool đo phông, màu, cỡ, vị trí rồi tạo style gần giống.
- **AI tự edit:** đưa video vào, AI sửa bản chép lời, chọn từ nhấn, chia câu và dựng bản nháp theo style.
- Xuất MP4, chữ nền trong suốt (MOV), dự án CapCut, phụ đề SRT.

Video được xử lý và lưu ngay trong Chrome. Chỉ phần tiếng và chữ được gửi tới Cloudflare Workers AI.

## Các thư mục
- `site/`: trang web
- `worker/`: máy chủ nhỏ trên Cloudflare (nghe, sửa lời, lấy video từ link)
- `src-may.js`: mã gốc của `site/may.js`

## Tự đưa lên Cloudflare
1. `npm install`
2. Đặt biến môi trường `CLOUDFLARE_ACCOUNT_ID` và `CLOUDFLARE_API_TOKEN`. Không ghi hai giá trị này vào mã nguồn.
3. `python3 dua-len.py` để tạo kho và đưa trang lên. Dùng tài khoản Cloudflare khác thì chép mã KV mà lệnh in ra vào `wrangler.jsonc`.
4. `npx wrangler deploy`
5. `npx wrangler secret put MA` để đặt mã sử dụng, tránh người lạ dùng ké.

Cách sửa mã nguồn: xem `DOC-TOI.md`. Giấy phép phông chữ ở `site/fonts/licenses/`, bộ nén video ở `site/ff/GIAY-PHEP.txt`.
