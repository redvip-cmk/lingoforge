# NOTICE – Nguồn dữ liệu & giấy phép

Mã nguồn (HTML/CSS/JS) của LingoForge do chủ repo viết. Dữ liệu từ vựng đến từ các nguồn dưới đây và giữ nguyên giấy phép gốc.

| Trang | Dữ liệu | Nguồn | Giấy phép |
|---|---|---|---|
| `zh/` HanziForge | 5.400 từ HSK 3.0 cấp 1–6: hanzi, pinyin, từ loại, nghĩa Anh, câu ví dụ | [itsyujay/hsk3-vocabulary](https://github.com/itsyujay/hsk3-vocabulary) – theo Đề cương HSK 3.0 (CLEC, 11/2025) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `zh/` | Nghĩa tiếng Việt HSK1–3 (1.000 từ) | Biên soạn cho dự án | CC BY 4.0 |
| `ja/` JapanForge | 8.334 từ JLPT N5–N1: từ, cách đọc, nghĩa Anh, câu ví dụ | [OpenJLPT](https://github.com/evanclan/OpenJLPT) ← JMdict/EDICT (EDRDG), danh sách cấp độ của Jonathan Waller (tanos.co.uk), câu ví dụ Tatoeba | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) – **phần dữ liệu tiếng Nhật phải giữ CC BY-SA 4.0** |
| `ja/kanji.html` | 2.211 kanji N5–N1: âm On/Kun, số nét, nghĩa Anh | [OpenJLPT](https://github.com/evanclan/OpenJLPT) ← KANJIDIC2 (EDRDG), cấp độ theo J. Waller, câu ví dụ Tatoeba | CC BY-SA 4.0 |
| `ja/kana.html` | Bảng hiragana/katakana, nhóm chữ, bẫy chữ giống, từ ví dụ + nghĩa Việt (bản 2) | Biên soạn cho dự án (dựa trên bản trước lấy từ OpenJLPT) | CC BY-SA 4.0 |
| `en/` VocabForge | 4.397 từ CEFR A1–C2: IPA, từ đồng/trái nghĩa, collocation, câu ví dụ | ⚠️ **Chủ repo cần ghi rõ nguồn** trước khi public | ⚠️ Chưa xác định |

| `assets/` | Giao diện COSMOS, thiên thể & tàu vũ trụ vẽ bằng code, trạm đặt câu | Code do chủ repo viết | Theo giấy phép mã nguồn của repo |

## Lưu ý
- JLPT **không công bố** danh sách từ chính thức từ năm 2010; cấp N5–N1 ở đây là ước lượng theo danh sách cộng đồng.
- Đề luyện tập trong app **không phải** đề thi HSK/JLPT/IELTS chính thức.
- EDRDG files (JMdict, KANJIDIC2) are the property of the Electronic Dictionary Research and Development Group and are used in conformance with the Group's [licence](https://www.edrdg.org/edrdg/licence.html).
- Chuẩn đặt câu (độ dài, cấu trúc thử thách) là tiêu chí luyện tập do dự án tự đặt, mô phỏng độ khó HSK / IELTS (qua CEFR) / JLPT – không phải thang chấm chính thức.
- Mọi hình ảnh (hành tinh, hố đen, đĩa bay, kaiju, robot, phi thuyền) đều vẽ bằng code theo phong cách tự thiết kế; không dùng ảnh, logo hay nhân vật có bản quyền.
- `assets/heroes.js`, `assets/anime.js`: hình vẽ chibi bằng code, tri ân phi thương mại các nhân vật anime/manga quen thuộc; không dùng ảnh gốc, logo hay tên thương mại. Bản quyền nhân vật gốc thuộc về tác giả và nhà phát hành tương ứng. Nếu cần gỡ, xoá file và dòng `<script src="../assets/heroes.js">`.
