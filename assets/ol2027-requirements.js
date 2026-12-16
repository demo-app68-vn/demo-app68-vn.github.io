window.OL2027={
  "US01": {
    "title": "US01 Tạo và cấu hình Profile 2027 P1 Ready to review",
    "br": [
      [
        "BR1",
        "Ô ẩn chỉ không hiện; số đã lưu vẫn giữ, không xoá",
        "🟣 Đề xuất (đã duyệt). Báo cáo và lịch sử không mất số"
      ],
      [
        "BR2",
        "Đổi Closing Year hoặc Function trên form thì các ô ẩn / hiện lại ngay",
        "🟣 Đề xuất. Form theo bảng Behaviour by Level"
      ],
      [
        "BR3",
        "Ô mới bắt buộc chỉ chặn trống, số nào cũng nhận; MRC threshold % không bắt buộc, ≤ 100%",
        "🟣 Đề xuất. Kiểm dữ liệu cơ bản"
      ],
      [
        "BR4",
        "Closing Year chỉ sửa được khi Profile chưa gắn commission nào; đã có commission thì khoá",
        "🟣 Đề xuất (đã duyệt). Đổi năm = đổi cả bộ luật áp cho commission đó. Dùng cùng điều kiện với luật không xoá được (S3 §8.4)."
      ],
      [
        "BR5",
        "Không xoá được Profile đã có commission (giữ như hiện tại)",
        "S3 §8.4"
      ],
      [
        "BR6",
        "⚠️ Đặt tên Profile 2027 theo quy ước {Entity}-{Cấp}-{Năm}, ví dụ AMAFR-M-2027, để Auto gen tìm được Profile (xem US03)",
        "S3 §8.5"
      ],
      [
        "BR7",
        "Profile 2027: ẩn Account opening upfront / % / Ceiling và bỏ luật bắt buộc của 3 ô này. Profile ≤ 2026 giữ luật bắt buộc như hiện tại",
        "✅ nguồn A: In fine lấy 3 số này từ Profile năm mở khách. 🟣 Đề xuất: bỏ luật bắt buộc, vì ô đã ẩn thì không nhập được"
      ],
      [
        "BR8",
        "4 ô mới: Project won / Recruitment / Account opening amount bắt buộc (chỉ chặn trống, số nào cũng nhận); MRC threshold % không bắt buộc, ≤ 100%, để trống thì lưu 35%",
        "🟣 Đề xuất. Cùng kiểu Team bonus: form hiện đã bắt buộc mọi ô"
      ]
    ],
    "ac": [
      [
        "AC1",
        "Nếu mở form Add profile và chọn Closing Year 2027 cùng một Function, thì form chỉ hiện các ô của cấp đó theo bảng Behaviour by Level. Ví dụ: chọn 2027 + M thì thấy Project won amount, không thấy Delta growth %.",
        "🟣 Đề xuất"
      ],
      [
        "AC2",
        "Nếu Profile 2027 chưa gắn commission nào, thì sửa Closing Year rồi Lưu vẫn được.",
        "🟣 Đề xuất"
      ],
      [
        "AC3",
        "Nếu Profile 2027 đã gắn ít nhất 1 commission, thì ô Closing Year bị khoá, kèm ghi chú \"Profile has commissions: create a new profile to change the year\" (đổi năm sẽ đổi luật của các commission đó; muốn đổi thì tạo Profile mới). Cùng điều kiện với luật không xoá được ở dưới.",
        "🟣 Đề xuất"
      ],
      [
        "AC4",
        "Nếu nhập MRC threshold % lớn hơn 100 rồi bấm Lưu, thì báo lỗi đúng ô đó và không lưu. Ví dụ: MRC threshold % = 135 → báo lỗi.",
        "🟣 Đề xuất"
      ],
      [
        "AC5",
        "Nếu Profile đã gắn commission mà bấm Delete, thì không xoá được và báo lý do, như hiện tại.",
        "**S3**  *\"§8.4: Không xoá được profile đã có commission, team bonus hoặc bản ghi tự sinh liên kết\"*"
      ],
      [
        "AC6",
        "Nếu mở form Profile 2027 (M, EM hoặc SM), thì không thấy Account opening upfront / % / Ceiling, và bấm Lưu không bị báo thiếu 3 ô này.",
        "**✅ nguồn A**  In fine lấy %, Upfront, Ceiling từ Profile của năm mở khách; commission Y+1 chỉ hiển thị"
      ],
      [
        "AC7",
        "Khi mở thẻ Profile ở tab Summary của một commission → Thì thẻ hiện đúng các ô mà form Profile của Profile đó đang hiện. Ví dụ: commission 2026 gắn AMABE-M-2026 → vẫn thấy Delta growth 10%. Commission 2027 gắn AMABE-M-2027 → không có Delta growth, có Project won amount.",
        "**S1**  *\"The 2026 rules and historical results must remain available (phần 2026) · 🟣 đề xuất (phần 2027)\"*"
      ],
      [
        "AC8",
        "Nếu để trống Project won amount, Recruitment amount hoặc Account opening amount rồi bấm Lưu, thì báo thiếu đúng ô đó và không lưu. (Nguồn có 3 khoản này cho M; việc \"bắt buộc\" là đề xuất.)",
        "**S1**  *\"calculate a base bonus of X€ per project won … calculate Y€ for each consultant hired … calculate Z€ for each account opening\"*"
      ],
      [
        "AC9",
        "Nếu để trống MRC threshold % rồi bấm Lưu, thì vẫn lưu được và tự lấy 35%. (Số 35% có nguồn; \"để trống thì tự điền\" là đề xuất.)",
        "**S1**  *\"For MRC below 35% (as a basis but this amount could be adapted locally)\"*"
      ],
      [
        "AC10",
        "Nếu mở form, thì không thấy Delta growth % và Fixed %, vì PO1 của M đổi sang tính theo project won.",
        "⚠️ suy luận"
      ],
      [
        "AC11",
        "Nếu mở Profile 2026 và để trống Account opening upfront, thì vẫn báo thiếu như hiện tại (> 0, bắt buộc).",
        "**✅ Test trên QA**  Form hiện bắt buộc mọi ô, Account opening upfront / % / Ceiling phải > 0"
      ],
      [
        "AC12",
        "Nếu mở Profile 2026, thì form giống hệt hiện tại, không có ô mới. Ví dụ: Profile M-2026 vẫn có Delta growth %, không có Project won amount.",
        "**S1**  *\"No impact on completed 2026 calculations … The 2027 configuration must be distinguishable from the 2026 configuration\"*"
      ],
      [
        "AC13",
        "Nếu mở form, thì thấy Account opening amount (bắt buộc) và không thấy Project won amount, MRC threshold %, Recruitment amount.",
        "**S1**  *\"EXPERIENCED MANAGERS: P01 - Same than previous system · P02 – Account Opening : calculate Z€ for each account opening\"*"
      ],
      [
        "AC14",
        "Nếu mở form, thì thấy Account opening amount (bắt buộc).",
        "**S1**  *\"SENIOR MANAGERS: … P02 – Account Opening : calculate Z€ for each account opening\"*"
      ],
      [
        "AC15",
        "Nếu mở form, thì Fixed % vẫn hiện, có gợi ý \"Used as y% for PO1B\". (Fixed % = y% đang chờ Business xác nhận.)",
        "⚠️ suy luận"
      ]
    ],
    "screens": "| Màn hình | 2027 đổi gì |  |\n| --- | --- | --- |\n| Settings › Profiles › danh sách | Giữ nguyên lưới Name / Currency / Function; chỉ có thêm dòng Profile 2027 | GIỮ |\n| Settings › Profiles › thẻ xem Profile | Hiện ô theo bảng Behaviour by Level | SỬA |\n| Settings › Profiles › popup Add / Edit profile | Thêm 4 ô ở cuối form, mỗi ô 1 dòng gợi ý tiếng Anh; ẩn / hiện theo bảng trên; Profile 2027 ẩn Account opening upfront / % / Ceiling (bỏ luật bắt buộc); khoá Closing Year khi đã có commission | SỬA |\n| Search › chi tiết commission › Summary › thẻ Profile | Hiện ô theo bảng Behaviour by Level | SỬA |\n\n**Add profile · M-2027.** 4 ô mới (xanh), Delta growth % và Fixed % ẩn (gạch chéo, chỉ hiện để so sánh). Account opening upfront / % / Ceiling ẩn (HIDE) trên Profile 2027.\n\n**Add profile · EM-2027.** Thêm Account opening amount; Account opening upfront / % / Ceiling ẩn (HIDE).\n\n**Add profile · SM-2027.** Thêm Account opening amount (NEW). Fixed % KEEP, có gợi ý \"Used as y% for PO1B\" ⚠️. Account opening upfront / % / Ceiling ẩn (HIDE).\n\n**Edit profile đã có commission.** Closing Year bị khoá, ghi chú ngay dưới nhãn.\n\n**Settings › Profiles · xem M-2027.** Thẻ bên phải như hiện tại, thêm các dòng mới; 3 dòng Account opening upfront / % / Ceiling ẩn.\n\n**Settings › Profiles · danh sách.** Không đổi, chỉ có thêm dòng 2027.\n\nẢnh lấy từ bản demo UI hiện tại của Bonusable (bạn gửi), chỉ đánh dấu chỗ đổi. Xem bấm thử từng trường hợp ở [trang UI mẫu](https://claude.ai/artifact/AV5MkmUe9vvGg25gaPZhXw).",
    "description": "Profile là bộ luật thưởng chung cho 1 entity + 1 cấp + 1 năm, ví dụ AMAFR-M-2027. Năm 2027 vẫn dùng màn và form hiện tại, chỉ thêm 4 ô mới. Form ẩn / hiện ô theo **Closing Year + Function**. Profile ≤ 2026 giữ nguyên.",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Name, Closing Year, Currency, Function, Target bonus, Team bonus, Fixed monthly advance** | Giữ | Giữ | Giữ | Giữ | Thông tin chung; S1 giữ Team bonus cho cả 3 cấp |\n| **Account opening upfront / % / Ceiling** | Ẩn, bỏ luật bắt buộc hiện tại trên Profile 2027 (nếu không, Lưu sẽ báo lỗi) | như M | như M | Giữ, vẫn bắt buộc như hiện tại | ✅ nguồn A: In fine lấy %, Upfront, Ceiling từ Profile của năm mở khách; commission Y+1 chỉ hiển thị. Khách mở 2027 dùng Z, nên Profile 2027 không cần 3 ô này. |\n| **Delta growth %** | Ẩn ⚠️ | Giữ | Giữ | Giữ | M-2027: PO1 đổi thành \"X€ per project won\", không đo tăng trưởng nữa (⚠️ suy ra, nguồn không ghi \"ẩn\"). EM \"Same than previous system\", SM \"PO1A = no change\" (S1) |\n| **Fixed %** | Ẩn ⚠️ | Giữ | Giữ, dùng làm **y%** cho PO1B ⚠️ | Giữ | SM: dùng làm y% cho PO1B, cùng công thức % × CM ⚠️ (S1 \"PO1B = y% * total CM\"), nên KEEP, chỉ thêm gợi ý. M-2027 ẩn vì PO1 của M đổi thành X ⚠️. |\n| **Project won amount** (X) | Thêm, bắt buộc 🟣 Đề xuất | – | – | – | S1: chỉ cấp M có \"X€ per project won\". Bắt buộc vì không có số mặc định; số nào cũng nhận (nguồn không nói giới hạn). |\n| **MRC threshold %** | Thêm, không bắt buộc, ≤ 100%; trống thì lưu 35% 🟣 Đề xuất | – | – | – | S1: \"MRC below 35% (as a basis but this amount could be adapted locally)\". Số 35% có nguồn; \"để trống = 35%\" là đề xuất. S15 Business: target margin tùy từng nước (xem Q3). |\n| **Recruitment amount** (Y) | Thêm, bắt buộc 🟣 Đề xuất | – | – | – | S1: chỉ cấp M có \"Y€ for each consultant hired on a Permanent contract\". Bắt buộc, số nào cũng nhận. |\n| **Account opening amount** (Z) | Thêm, bắt buộc 🟣 Đề xuất | Thêm, bắt buộc 🟣 Đề xuất | Thêm, bắt buộc 🟣 Đề xuất | – | S1: \"Z€ for each account opening\" có ở cả 3 cấp. Bắt buộc, số nào cũng nhận. |\n\nCác ô cũ giữ nguyên luật kiểm tra của form hiện tại (✅ nguồn A, test form trên QA). Import dùng đúng bảng này: ô bắt buộc mà trống thì lỗi, ô có dấu – mà có số thì bỏ số đó và cảnh báo (US02).",
    "questions": "**Q1 · SM-2027: y% nhập ở ô nào?**\\\n**Tài liệu nói gì:** S1 SENIOR MANAGERS chỉ ghi *\"PO1B = y% * total CM\"*, không nói y% nhập ở đâu.\\\n**Hệ thống hiện tại:** Profile đã có ô **Fixed %**; với SM, phần cố định = CM lũy kế × Fixed % (màn Breakdown).\\\n**Hỏi:** Số y% của PO1B có phải là ô Fixed % đang có trên Profile SM không, hay là một số khác?\\\n**Ví dụ:** Fixed % = 2%, total CM cả năm = €500.000 → PO1B = 2% × 500.000 = €10.000.\\\n**Đề xuất:** dùng luôn Fixed %, không thêm ô mới. Đề xuất · chờ Business/IT chốt\n\n**Q2 · Project won amount (X), Recruitment amount (Y), Account opening amount (Z) đặt ở đâu?**\\\n**Tài liệu nói gì:** S1 chỉ ghi *\"X€, Y€ and Z€ … must be configurable or explicitly validated by the business\"*, không nói đặt ở mức nào.\\\n**Hệ thống hiện tại:** các số tương tự (AO upfront, Team bonus) nằm trên Profile; mọi manager dùng chung Profile nhận cùng số.\\\n**Hỏi:** X, Y, Z là (a) 1 số chung cho cả công ty, (b) 1 số cho mỗi Profile, hay (c) mỗi manager 1 số riêng?\\\n**Ví dụ:** Profile AMAFR-M-2027 có 10 manager: (b) cả 10 người đều €100 / project won; (c) người A €100, người B €150.\\\n**Đề xuất:** (b) theo Profile, giống AO upfront; manager cần số khác thì tạo Profile riêng. Đề xuất · chờ Business/IT chốt\n\n**Q3 · Ngưỡng MRC 35% dùng để tính hệ số thưởng project won, và target margin theo từng nước (ghi ở trang đầu OL, dưới mức này thì Director phải duyệt), có phải là cùng một con số không?**\\\n**Ví dụ:** OL ở Bỉ ghi target margin 30%. Vậy ngưỡng MRC của manager ở Bỉ là 30% hay vẫn là 35%?\\\n**Nguồn:** S1 *\"MRC below 35% (… could be adapted locally)\"*, S15 *\"target margin depends on each country\"*.\\\n**Ảnh hưởng:** nếu là cùng một số thì Profile chỉ cần 1 ô. Nếu là 2 số khác nhau thì Profile cần 2 ô, file Import và AI Read OL cũng thêm 1 cột.\\\n**Đề xuất:** coi là cùng một số, để 1 ô **MRC threshold %** trên Profile, mặc định 35%. Đề xuất · chờ Business/IT chốt\n\n**Q4 · Giữa năm đổi X, Y, Z trên Profile thì các khoản trước đó tính theo số nào?**\\\n**Tài liệu nói gì:** S2 ghi *\"These objectives may be reviewed during the year on Director's discretion\"*, nhưng không nói đổi thì áp dụng từ lúc nào.\\\n**Hệ thống hiện tại:** 🔎 cần check: sửa Profile thì job tính lại có tính lại cả các tháng trước của commission đang Open không.\\\n**Hỏi:** Đổi số giữa năm thì các khoản trước ngày đổi giữ số cũ, hay tính lại theo số mới?\\\n**Ví dụ:** Project won amount đổi €100 → €150 từ 1/6. 3 project won tháng 2–5: vẫn €300, hay tính lại €450 và trả thêm €150?\\\n**Đề xuất:** số mới chỉ áp dụng từ ngày đổi; trước đó giữ số cũ. Đề xuất · chờ Business/IT chốt",
    "notes": ""
  },
  "US02": {
    "title": "US02 Mở rộng Import Profile cho 2027 P1 Ready to review",
    "br": [
      [
        "BR1",
        "Số Profile 2027 được đưa vào bằng file Excel tổng hợp của HR/Finance, import vào Bonusable",
        "✅ S1 \"A consolidation file will be prepared in order to be imported in Bonusable.\""
      ],
      [
        "BR2",
        "HR/Finance điền số vào Profile_Template tải từ Settings › Import, rồi CA import",
        "⚠️ Suy từ S1 \"A consolidation file will be prepared in order to be imported in Bonusable\""
      ],
      [
        "BR3",
        "1 template chung cho mọi năm: 13 cột cũ giữ nguyên, 4 cột mới thêm vào cuối",
        "📌 Đã chốt (13/12): quyết định thiết kế, không phải câu trong tài liệu"
      ],
      [
        "BR4",
        "Mỗi dòng đọc Closing Year + Function để biết cột nào bắt buộc, cột nào bỏ qua, theo bảng Behaviour by Level",
        "⚠️ Cùng luật với form Profile (US01)"
      ],
      [
        "BR5",
        "Ô có số nhưng cấp hoặc năm của dòng đó không dùng thì bỏ qua và cảnh báo \"column not used for this profile\"",
        "🟣 Đề xuất, để CA biết file có số bị bỏ"
      ],
      [
        "BR6",
        "Profile có sẵn được nhận diện theo Id (giữ như hiện tại)",
        "✅ Test trên QA + nguồn A"
      ],
      [
        "BR7",
        "Import dùng cùng luật với form (US01) và bảng Behaviour by Level. Ô bắt buộc trống hoặc không phải số, hoặc MRC threshold % > 100% → lỗi dòng đó, dòng đó không lưu. Tên đã có mà Id trống → \"Profile name already exists\"",
        "🟣 Đề xuất. Hiện tại dòng lỗi vẫn lưu, ô trống thành 0 (test trên QA), nên Import đang lỏng hơn form"
      ]
    ],
    "ac": [
      [
        "AC1",
        "Nếu file đúng template và đủ cột bắt buộc thì hệ thống tạo hoặc cập nhật đúng các Profile 2027 trong file. Ví dụ: 10 dòng đủ dữ liệu → 10 Profile.",
        "**S1**  *\"A consolidation file will be prepared in order to be imported in Bonusable.\"*"
      ],
      [
        "AC2",
        "Nếu dòng có Id của một profile có sẵn thì hệ thống cập nhật profile đó (nhận diện theo Id, như hiện tại).",
        "**✅ Test trên QA**  Profile có sẵn chỉ nhận diện theo Id"
      ],
      [
        "AC3",
        "1. Dòng thiếu hoặc sai không được lưu. Khi một dòng trống hoặc sai ở ô bắt buộc theo bảng US01 → Thì báo lỗi đúng dòng đó, không lưu dòng đó; các dòng khác vẫn lưu. Ví dụ: dòng 3 là M-2027 trống Project won amount → \"Dòng 3: Project won amount is required\", không tạo Profile. (MRC threshold % trống thì lưu 35%, như form.)",
        "🟣 Đề xuất"
      ],
      [
        "AC4",
        "2. Số ở ô không dùng bị bỏ. Khi dòng có số ở ô mà cấp/năm đó không có (theo bảng US01) → Thì vẫn lưu dòng, không lưu số đó, báo cảnh báo. Ví dụ: dòng 6 là M-2027 có Delta growth 10% → Profile được tạo, không có 10%, cảnh báo \"Dòng 6: Delta growth % not used for this profile\".",
        "🟣 Đề xuất"
      ],
      [
        "AC5",
        "3. Không tạo Profile trùng tên. Khi dòng không có Id mà Name đã có → Thì báo lỗi \"Profile name already exists\", không tạo thêm. Ví dụ: AMABE-M-2027 đã có, file có dòng AMABE-M-2027 không Id → báo lỗi.",
        "🟣 Đề xuất"
      ],
      [
        "AC6",
        "4. File Excel cũ vẫn dùng được. Khi import file mẫu cũ (chưa có 4 cột mới) chỉ có Profile 2026 → Thì chạy như hiện tại, không báo thiếu cột.",
        "**S1**  *\"must not alter already completed 2026 calculations\"*"
      ]
    ],
    "screens": "Settings › Import\n\n| Action | Hiện tại | 2027 |  |\n| --- | --- | --- | --- |\n| **Create (bulk)** | Upload file, tạo / cập nhật profile 🔎 Cần check behaviour hiện tại | Đọc thêm 4 cột mới | SỬA |\n| **View** | Bảng kết quả Sheet, RowId, Message | Thêm thông báo lỗi cho 4 cột mới | SỬA |\n| **Download template** | Profile_Template.xlsx 13 cột | 17 cột (4 cột mới ở cuối) | SỬA |\n\n**Settings › Import · tải template Profile.** Màn giữ nguyên. File template thêm 4 cột cuối (NEW), 13 cột cũ giữ.\n\n**Import file đúng.** Kết quả hiện ở bảng Sheet · RowId · Message có sẵn.\n\n**Dòng M-2027 thiếu Project won amount.** Báo lỗi đúng dòng đó, các dòng khác vẫn lưu. 🔎 Cần check behaviour hiện tại.\n\n**Dòng M-2027 trống MRC threshold %, có Delta growth %.** MRC dùng Default value 35%; Delta growth % bị bỏ qua, có cảnh báo.",
    "description": "HR/Finance chốt các số X, Y, Z (S1), điền vào một file Excel tổng hợp (S1 gọi là consolidation file) theo Profile_Template, rồi CA import 1 lần. Giữ nguyên luồng import hiện tại (tải template → upload → bảng kết quả), chỉ mở rộng template và luật kiểm tra. Dùng 1 template chung cho mọi năm: 13 cột cũ + 4 cột mới ở cuối. Hệ thống đọc Closing Year và Function của từng dòng để biết dòng đó cần cột nào, giống luật hiện ô của form Profile (US01).",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **13 cột cũ** | Như hiện tại; Delta Growth % bỏ qua ⚠️ | Như hiện tại | Như hiện tại; Fixed % = y% ⚠️ | Như hiện tại | bảng Behaviour by Level của US01 |\n| **Project won amount** | Bắt buộc 🟣 | Bỏ qua + cảnh báo | Bỏ qua + cảnh báo | Bỏ qua + cảnh báo | X chỉ cho M (S1) |\n| **MRC threshold %** | Không bắt buộc; để trống thì dùng Default value 35% 🟣 | Bỏ qua + cảnh báo | Bỏ qua + cảnh báo | Bỏ qua + cảnh báo | S1 \"MRC below 35% (as a basis…could be adapted locally)\". Default 35% là đề xuất; xem Q3 của US01: nếu target margin khác MRC threshold thì template thêm 1 cột |\n| **Recruitment amount** | Bắt buộc 🟣 | Bỏ qua + cảnh báo | Bỏ qua + cảnh báo | Bỏ qua + cảnh báo | Y chỉ cho M (S1) |\n| **Account opening amount** | Bắt buộc 🟣 | Bắt buộc 🟣 | Bắt buộc 🟣 | Bỏ qua + cảnh báo | Z cho cả 3 cấp (S1) |",
    "questions": "**Q1 · Profile 2027 có 3 đường vào (nhập tay US01, Import US02, AI Read OL US04). Số khác nhau thì giữ số nào?**\\\n**Ví dụ:** Import đã ghi Account opening amount = 500 cho Profile A. Sau đó AI đọc OL của 1 manager thuộc Profile A ra 400. Hệ thống giữ 500 hay 400?\\\n**Vì sao hỏi:** Chưa US nào ghi luật này. S1 nói số X, Y, Z do HR/Finance chốt và import bằng file tổng hợp.\\\n**Đề xuất:** Import là nguồn chính của X, Y, Z (S1). AI Read OL đọc ra số khác thì báo \"Conflicted values\", giống luật đang có của AI Read OL (S3 §8.4), để CA chọn. Đề xuất · chờ Business/IT chốt\n\n**Q2 · \\[Business\\] Import có bắt buộc ô như form không?**\\\n**Ví dụ:** File có dòng M-2027 để trống Project won amount. (1) Như hiện tại: vẫn lưu, ô thành 0. (2) Như form: báo E1, dòng không được lưu.\\\n**Vì sao hỏi:** Form đang bắt buộc mọi ô, còn Import thì lưu cả dòng lỗi, ô trống thành 0 (test trên QA). Hai đường vào cho ra Profile khác nhau.\\\n**Đề xuất:** Chọn (2): Import cùng luật với form, vì form đã chạy như vậy. Đề xuất · chờ Business/IT chốt",
    "notes": ""
  },
  "US03": {
    "title": "US03 Tạo Commission 2027 P1 Ready to review",
    "br": [
      [
        "BR1",
        "Mỗi commission gắn đúng 1 Profile; Period lấy theo năm của Profile",
        "✅ Màn Add Manual: lưới Manager · Period · Profile (ảnh màn hình thật 14/12)"
      ],
      [
        "BR2",
        "Add Manual chọn được Profile 2027; phải có Profile trước (US01 / US02)",
        "⚠️ Ô Profile ở Add Manual"
      ],
      [
        "BR3",
        "Các ô của Setup giữ hay đổi theo bảng Behaviour by Level",
        "⚠️ S1 chỉ nói EM/SM \"same than previous\"; phần ẩn ô của M là suy luận"
      ],
      [
        "BR4",
        "Đổi cấp giữa năm: commission cũ End = ngày trước ngày đổi cấp; commission mới Start = ngày đổi cấp. Khoản chưa trả chuyển sang commission mới. Mỗi commission tính theo Profile của nó",
        "⚠️ S3 §4; S5 \"tiền chưa trả thì nó sẽ chuyển lên cái commission mới\""
      ],
      [
        "BR5",
        "Tab Pending giữ nguyên như hiện tại: chỉ xem và tải Excel; CA tạo commission bằng AI Read OL hoặc Add Manual",
        "✅ Test trên QA: Pending hiện dòng New Closing Year 01/01, nút Accept ẩn"
      ],
      [
        "BR6",
        "Ô Profile ở Add Manual giữ nguyên: ô này đã có tìm kiếm, gõ \"2027\" là lọc ra Profile 2027",
        "✅ Ảnh màn Add Manual thật 14/12 (gõ 2026 lọc ra các profile 2026)"
      ],
      [
        "BR7",
        "Profile 2027 phải đặt tên theo quy ước {Entity}-{Cấp}-{Năm} (ví dụ AMAFR-M-2027), để Auto gen tìm được Profile",
        "⚠️ S3 §8.5: Auto gen tìm profile theo tên {BillingTo}-{M|EM|SM}-{Year}"
      ],
      [
        "BR8",
        "Commission M-2027 không cần Initial values GM/CM: ô này là mốc đo tăng trưởng cho PO1 Delta cũ, M-2027 không còn PO1 Delta. EM/SM giữ",
        "⚠️ S3 §2 \"mốc để đo tăng trưởng\"; S1 M: PO1 = X × số project won"
      ],
      [
        "BR9",
        "Ô Profile ở ⚙ Setup giữ nguyên: gõ năm là lọc ra Profile của năm đó",
        "✅ Test trên QA"
      ],
      [
        "BR10",
        "Start / End date trên ⚙ Setup do HR Officer (HRO) nhập; các ô khác của Setup do Commission Analyst (CA) nhập",
        "⚠️ Suy luận theo bảng vai trò: HRO quản lý \"ngày bắt đầu/kết thúc commission\""
      ]
    ],
    "ac": [
      [
        "AC1",
        "Chung",
        "Entity của manager đã có Profile 2027 đúng cấp",
        "CA tạo commission bằng Add Manual",
        "Commission được tạo, Period = 2027, gắn đúng Profile đó"
      ],
      [
        "AC2",
        "Chung",
        "Entity của manager chưa có Profile 2027",
        "CA mở ô Profile ở Add Manual",
        "Không có Profile 2027 để chọn; phải tạo Profile trước (US01 / US02)"
      ],
      [
        "AC3",
        "Chung",
        "Danh sách Profile có cả năm cũ và 2027",
        "CA gõ \"2027\" trong ô Profile",
        "Chỉ còn Profile 2027"
      ],
      [
        "AC4",
        "Chung",
        "Manager đổi cấp giữa năm",
        "CA đóng commission cũ và tạo commission mới",
        "Commission cũ: End = ngày trước ngày đổi cấp. Commission mới: Start = ngày đổi cấp. Khoản chưa trả chuyển sang commission mới. Mỗi commission tính theo Profile của nó"
      ],
      [
        "AC5",
        "M-2027",
        "Commission gắn Profile cấp M năm 2027",
        "CA mở Setup",
        "Không hiện Initial GM/CM; Major / Minor và bảng Account/Solution vẫn như hiện tại Đề xuất · chờ Business/IT chốt"
      ],
      [
        "AC6",
        "EM-2027",
        "Commission gắn Profile cấp EM năm 2027",
        "CA mở Setup và lưu",
        "Mọi ô hiện và lưu như năm 2026"
      ],
      [
        "AC7",
        "SM-2027",
        "Commission gắn Profile cấp SM năm 2027",
        "CA mở Setup và lưu",
        "Mọi ô hiện và lưu như năm 2026"
      ],
      [
        "AC8",
        "≤ 2026",
        "Commission gắn Profile năm 2026 trở về trước",
        "CA mở Setup",
        "Như hiện tại"
      ]
    ],
    "screens": "Settings › Commission › Manage Commission · ⚙ › Setup\n\n| Action | Hiện tại | 2027 |  |\n| --- | --- | --- | --- |\n| **Create** | Add Manual: chọn Manager + Profile (ô Profile có tìm kiếm), bấm Add | Giữ; có Profile 2027 (US01/US02) là chọn được | GIỮ |\n| **Create (bulk)** | Import Commission_Template | Giữ cột; dòng M-2027 có InitialGm/Cm thì bỏ qua Đề xuất · chờ Business/IT chốt | GIỮ |\n| **Create (auto)** | Pending (Auto gen): thiết kế có Accept → commission Open (S4), hiện nút đã ẩn (S3 §8.5) | Không sửa; 2027 dùng Add Manual hoặc AI Read OL Đề xuất · chờ Business/IT chốt 🔎 Cần check behaviour hiện tại | GIỮ |\n| **View** | Lưới Add Manual, Search list, chi tiết commission | Giữ | GIỮ |\n| **Update** | ⚙ › Setup: Profile, Initial GM/CM, Start/End, Major/Minor, Account/Solution, Status | Theo bảng Behaviour by Level | SỬA ⚠️ |\n| **Delete** | Nút 🗑 | Giữ | GIỮ |\n\n**Settings › Commission › Manage Commission › Pending.** Giữ nguyên: chỉ xem và tải Excel, lọc được Closing Year 2027.\n\n**Add Manual commission 2027.** Giữ nguyên: chọn Manager + Profile 2027 (ô Profile đã có tìm kiếm) rồi Add.\n\n**⚙ › Setup · EM-2027.** Như hiện tại: Major / Minor và bảng Account/Solution KEEP.\n\n**⚙ › Setup · M-2027.** Đề xuất: ẩn Initial GM/CM. Major / Minor và bảng Account/Solution tạm giữ như hiện tại (đang hỏi Business).",
    "description": "Profile là bộ luật chung cho một nhóm manager (theo entity + cấp + năm). Commission là hồ sơ thưởng của 1 manager trong 1 năm, gắn vào 1 Profile. Nhóm manager được tính do HR/Finance xác nhận (S1 \"the eligible population\"). Năm 2027 giữ nguyên cách tạo commission hiện tại. Chỉ cần: chọn được Profile 2027, và các ô trong Setup hiện đúng theo cấp.",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Profile (Add Manual, Setup)** | Chọn Profile M-2027 | Chọn Profile EM-2027 | Chọn Profile SM-2027 | Như hiện tại | Mỗi commission gắn 1 Profile |\n| **Initial values GM/CM** | Ẩn, không bắt buộc; Import có nhập thì bỏ qua | Giữ | Giữ | Như hiện tại | M: PO1 = X × số project won (S1), ô này chỉ dùng cho PO1 Delta cũ. EM \"Same than previous system\", SM \"PO1A = no change\" (S1) |\n| **Major / Minor + weight** | Giữ như hiện tại Đề xuất · chờ Business/IT chốt | Giữ | Giữ | Như hiện tại | S1 chỉ ghi EM/SM \"same than previous\", không nhắc M. Tạm giữ để CA nhập được nếu có (câu hỏi cho Business) |\n| **Bảng Account/Solution** | Giữ như hiện tại Đề xuất · chờ Business/IT chốt | Giữ | Giữ | Như hiện tại | S1 EM, SM \"+ split of profile with account or solutions: same than previous profile\"; M không được nhắc nên tạm giữ (câu hỏi cho Business) |\n| **Start/End, Account target override, Status** | Giữ | Giữ | Giữ | Như hiện tại | Không nguồn nào đổi |",
    "questions": "**\\[Business\\] Manager cấp M năm 2027 có còn chia thưởng theo khách lớn (Account/Solution) và Major/Minor không?**\\\n**Ví dụ:** Manager M có 1 khách lớn chiếm 40% doanh thu. Năm 2026 phần này được tính riêng theo Account. Năm 2027 còn tách như vậy không?\\\n**Vì sao hỏi:** S1 chỉ ghi EM/SM \"same than previous\", không nhắc M. Nếu bỏ thì Setup của M phải ẩn thêm bảng Account/Solution.\\\n**Đề xuất:** Tạm giữ như hiện tại để CA nhập được nếu có.\n\n**\\[Business\\] Project won lúc là M, nhưng start lúc đã lên EM: tính theo luật M (theo ngày Won), còn tiền chưa trả chuyển sang commission EM để trả, đúng không?**\\\n**Ví dụ:** Won 15/06 khi còn là M, start 01/08 khi đã là EM, X = €100 → €100 được trả trong commission EM.\\\n**Vì sao hỏi:** Luật 2027 gắn tiền với ngày Won, còn việc đổi cấp tạo commission mới. Cần chốt khoản này thuộc luật nào và trả ở đâu.\\\n**Đề xuất:** Tính theo luật M theo ngày Won; trả trong commission EM (giống S5: tiền chưa trả chuyển sang commission mới).",
    "notes": ""
  },
  "US04": {
    "title": "US04 Mở rộng AI Read OL cho OL 2027 P1",
    "br": [
      [
        "BR1",
        "OL năm 2027 được đưa vào xử lý (bỏ chặn năm \\< 2027)",
        "✅ S3 §8.4 \"Hiện chỉ xử lý OL có năm \\< 2027 (PR 60750, loại 2027 khỏi bộ lọc)\""
      ],
      [
        "BR2",
        "Nhận đúng mẫu OL 2027 của từng cấp M / EM / SM",
        "✅ S2 mẫu OL 2027 Managers (PO khác nhau theo cấp)"
      ],
      [
        "BR3",
        "M-2027: đọc Project won amount (X), Recruitment amount (Y), Account opening amount (Z), MRC threshold %",
        "✅ S1 \"X€ per project won\", \"Y€ for each consultant hired on a Permanent contract\", \"Z€ for each account openi…"
      ],
      [
        "BR4",
        "EM-2027, SM-2027: đọc Account opening amount (Z)",
        "✅ S1 Z áp dụng cho cả 3 cấp"
      ],
      [
        "BR5",
        "SM-2027: đọc y% của PO1B vào ô Fixed %",
        "⚠️ S1 \"PO1B = y% * total CM\"; y% = Fixed % ⚠️ (US01)"
      ],
      [
        "BR6",
        "M-2027: không đọc Delta growth % (ô ẩn ở US01)",
        "✅ S1 M PO1 thay bằng X"
      ],
      [
        "BR7",
        "Luật \"số không > 0 → Need Reviewing\" chỉ áp cho các ô có trong bảng Behaviour by Level của năm + cấp đó",
        "⚠️ S3 §8.4 \"Need Reviewing: … một giá trị số không > 0\"; EM/SM-2027 không có X, Y"
      ],
      [
        "BR8",
        "Các luật cũ giữ nguyên: Orphan, nhóm mâu thuẫn \"Conflicted values exist\", cầu dao ≥ 5 nhóm lỗi",
        "✅ S3 §8.4"
      ],
      [
        "BR9",
        "OL ≤ 2026 đọc và kiểm tra y như hiện tại",
        "✅ S1 \"must not alter already completed 2026 calculations\""
      ],
      [
        "BR10",
        "Approved tạo Profile 2027 + Commission 2027 theo luật US01 / US03",
        "✅ S3 §8.4 \"Approved tạo Profile + Commission\""
      ],
      [
        "BR11",
        "Profile 2027: không đọc Account opening upfront / % / Ceiling (3 ô ẩn ở US01)",
        "✅ nguồn A: In fine lấy 3 số này từ Profile năm mở khách; Profile 2027 ẩn 3 ô (US01)"
      ],
      [
        "BR12",
        "HR Officer (HRO) tải OL lên; Commission Analyst (CA) review và bấm Approved",
        "⚠️ Suy luận theo bảng vai trò: HRO \"gắn file OL\"; CA \"thiết lập profile, commission\""
      ]
    ],
    "ac": [
      [
        "AC1",
        "Chung",
        "OL M-2027 ghi X = 100, Y = 100, Z = 500, MRC 35%",
        "AI đọc xong, CA mở màn review",
        "Hiện đúng 100 / 100 / 500 / 35% ở 4 ô mới, không có ô Delta growth %"
      ],
      [
        "AC2",
        "Chung",
        "Nhóm M-2027 Ready to Create với các số trên",
        "CA bấm Approved",
        "Profile M-2027 lưu Project won amount 100, Recruitment amount 100, Account opening amount 500, MRC threshold % 35, và tạo commission 2027 gắn profile đó"
      ],
      [
        "AC3",
        "Chung",
        "OL EM-2027 ghi Z = 500, không có X, Y",
        "AI đọc xong",
        "File ở trạng thái OK, không bị Need Reviewing vì thiếu X, Y"
      ],
      [
        "AC4",
        "Chung",
        "OL SM-2027 ghi y = 2%, Z = 500",
        "AI đọc xong",
        "Fixed % = 2%, Account opening amount = 500"
      ],
      [
        "AC5",
        "Chung",
        "2 OL cùng nhóm M-2027, một ghi X = 100, một ghi X = 120",
        "AI đọc xong",
        "Nhóm Need Reviewing \"Conflicted values exist\", không tạo được cho tới khi CA sửa"
      ],
      [
        "AC6",
        "Chung",
        "OL M-2026 ghi Delta growth 10%",
        "AI đọc xong",
        "Đọc như hiện tại, không đòi X, Y, Z"
      ]
    ],
    "screens": "Settings › Commission › AI Read OL File\n\n| Action | Hiện tại | 2027 |  |\n| --- | --- | --- | --- |\n| **List** | OL năm \\< 2027 | Có cả OL 2027 | SỬA |\n| **View / Review** | Các ô cũ (Delta growth, Fixed %, AO…) | Thêm 4 ô 2027, ẩn Delta growth % cho M-2027 | SỬA |\n| **Update** | CA sửa số trước khi duyệt | Sửa được cả 4 ô mới | SỬA |\n| **Approve** | Tạo Profile + Commission | Tạo Profile + Commission 2027 | SỬA |\n| **Reject** | Rejected | Giữ | GIỮ |\n| **Update (AI Prompt)** | Settings › Commission › AI Prompt: prompt đọc OL cũ | Thêm hướng dẫn đọc mẫu OL 2027 theo cấp Đề xuất · chờ Business/IT chốt | SỬA |\n\n**Settings › Commission › AI Read OL File.** Ô Closing Year có thêm 2027 (CHANGE); bảng có các nhóm Profile 2027.\n\n**Kết quả đọc OL · M-2027.** 4 ô mới (NEW), Delta growth % và Fixed % ẩn (HIDE).\n\n**Kết quả đọc OL · SM-2027.** Account opening amount NEW; Fixed % KEEP (dùng làm y% cho PO1B ⚠️); AO upfront / % / Ceiling KEEP + gợi ý.\n\n**Nhóm M-2027 có số mâu thuẫn.** Các OL trong cùng Profile ghi số khác nhau → báo \"Conflicted values exist\" như hiện tại.",
    "description": "AI Read OL đang có: HR Officer (HRO) tải OL ⚠️ → Azure AI đọc → Commission Analyst (CA) review → Approved thì tạo Profile + Commission. Hiện bộ lọc loại OL năm 2027 (PR 60750), và AI chỉ biết các trường của OL cũ. US này mở bộ lọc cho 2027, dạy AI nhận mẫu OL 2027 của từng cấp, đọc thêm các số mới, và sửa luật kiểm tra cho hợp với 2027. OL 2026 trở về trước chạy y như cũ.",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Currency, Function, Year, Company, tên nhân viên** | KEEP | KEEP | KEEP | Như hiện tại | Thông tin chung, Year mở cho 2027 |\n| **Team Bonus** | KEEP | KEEP | KEEP | Như hiện tại | S1 giữ team bonus |\n| **AO Upfront / % / Ceiling** | KEEP | KEEP | KEEP | Như hiện tại | Như US01 |\n| **Delta growth %** | HIDE | KEEP | KEEP | Như hiện tại | M bỏ PO1 cũ |\n| **Fixed %** | HIDE ⚠️ | KEEP | KEEP (= y%) ⚠️ | Như hiện tại | SM PO1B |\n| **Major / Minor %** | KEEP | KEEP | KEEP | Như hiện tại | EM, SM giữ split (S1) |\n| **Project won amount** | NEW | – | – | Như hiện tại | X chỉ cho M |\n| **Recruitment amount** | NEW | – | – | Như hiện tại | Y chỉ cho M |\n| **MRC threshold %** | NEW | – | – | Như hiện tại | Booster chỉ cho M |\n| **Account opening amount** | NEW | NEW | NEW | Như hiện tại | Z cho cả 3 cấp |",
    "questions": "- Mẫu OL 2027 cuối cùng (S2 đang là bản nháp, số trong ngoặc) có giữ đúng vị trí các số X, Y, Z không?\n- MRC threshold % có ghi trong OL không, hay chỉ có trên file Excel tổng hợp của HR/Finance (S1 \"could be adapted locally\")?\n- Nếu OL không ghi MRC threshold %, CA để trống thì dùng Default value 35%?\n- X, Y, Z đặt chung theo Profile (như cách hiện tại) hay riêng từng manager? Request không ghi rõ; S1 chỉ nói \"configurable or validated by business\" và MRC \"adapted locally\". Đề xuất tạm: chung theo Profile, ngoại lệ thì tạo Profile riêng có suffix.",
    "notes": ""
  },
  "US05": {
    "title": "US05 Lấy và kiểm project won P1 Ready to review",
    "br": [
      [
        "BR1",
        "X cho mỗi project won, nhân hệ số theo MRC và DeltaFac",
        "✅ S1 \"calculate a base bonus of X€ per project won and apply the coefficient defined by the project margin (M…"
      ],
      [
        "BR2",
        "Project kéo dài ít nhất 3 tháng",
        "✅ S2 \"The project lasts at least three months, or generates revenue equivalent to at least three months of ac…"
      ],
      [
        "BR3",
        "Ký thẳng với khách, không qua công ty trung gian",
        "✅ S2 \"The project is won directly from the client, without an intermediary company.\""
      ],
      [
        "BR4",
        "Project có margin dưới target margin phải được Director duyệt trước khi ký hợp đồng. Việc duyệt làm ngoài Bonusable, Bonusable không tự kiểm",
        "✅ S2 \"If the project’s theoretical margin is below the target margin, the project must be approved by the Dir…"
      ],
      [
        "BR5",
        "DeltaFac lấy ở cột BH của file Export",
        "⚠️ Đã xác nhận với người dùng; tài liệu chưa ghi"
      ],
      [
        "BR6",
        "MRC ghi lúc khai opportunity",
        "✅ S2 \"MRC, recorded when the opportunity is declared\""
      ],
      [
        "BR7",
        "CA được ghi đè MRC và DeltaFac, bắt buộc ghi lý do. Hệ thống dùng số ghi đè nếu có; job chạy lại chỉ cập nhật số gốc, không đè số CA đã sửa",
        "🟣 Đề xuất. S2 \"The MRC declared … may be checked later\"; giống ghi đè GM ở In fine (S3 §5.3)"
      ],
      [
        "BR8",
        "Thưởng cho Owner (cột AF)",
        "⚠️ IT Request 2027 – P01 \"calculate a base bonus of X€ per project won\" (không nói ai nhận) · File Export S13 …"
      ],
      [
        "BR9",
        "Project Won chưa có MRC: hiện nhãn \"Thiếu MRC\", chưa tính X cho tới khi CA điền / ghi đè MRC",
        "🟣 Đề xuất. Bonusable hiện không có MRC (nguồn A), và nguồn MRC theo project chưa rõ (Q2)"
      ]
    ],
    "ac": [
      [
        "AC1",
        "Nếu job chạy lại mà opportunity đã có trong Bonusable thì hệ thống không tạo dòng trùng, chỉ cập nhật số mới. Ví dụ OPP-1001 chạy 2 lần → vẫn 1 dòng.",
        "🟣 Đề xuất"
      ],
      [
        "AC2",
        "Nếu opportunity chưa ở S5 Won thì hệ thống không lấy về. Ví dụ OPP-1005 đang S3 → không có trong danh sách.",
        "**S13**  *\"File Export: cột F Status, giá trị S5 = Won\"*"
      ],
      [
        "AC3",
        "Nếu CA bấm Exclude mà không ghi lý do thì hệ thống không cho lưu.",
        "🟣 Đề xuất"
      ],
      [
        "AC4",
        "Nếu project đủ điều kiện thì hệ thống ghi Eligible cho manager là Owner của opportunity. Ví dụ: Project A won 03/2027, bắt đầu 01/04/2027, dự kiến kết thúc 31/12/2027 → Eligible.",
        "⚠️ suy luận"
      ],
      [
        "AC5",
        "Nếu project ngắn hơn 3 tháng (tính từ ngày bắt đầu, cột W, tới ngày dự kiến kết thúc, cột X) thì hệ thống loại, lý do \"dưới 3 tháng\". Ví dụ: Project B bắt đầu 01/04/2027, kết thúc 31/05/2027 → Excluded. Nếu project ngắn nhưng doanh thu bằng 3 tháng làm việc thì CA bấm Include, ghi lý do (xem Q4).",
        "**S2**  *\"The project lasts at least three months, or generates revenue equivalent to at least three months of activity.\"*"
      ],
      [
        "AC6",
        "Nếu CA biết project ký qua công ty trung gian thì CA bấm Exclude, lý do \"qua trung gian\". Hệ thống không tự kiểm vì nguồn chưa có field này (Q3).",
        "**S2**  *\"The project is won directly from the client, without an intermediary company.\"*"
      ],
      [
        "AC7",
        "Nếu project có margin dưới target margin thì hệ thống vẫn ghi Eligible như bình thường, vì Director đã duyệt trước khi ký hợp đồng (ngoài Bonusable). Nếu CA biết project chưa được duyệt thì CA bấm Exclude, ghi lý do \"chưa được Director duyệt\".",
        "**S15**  *\"the approval should be done before the bonus instance … if it's approved, the bonus is approved too. We keep this sentence a security step\"*"
      ],
      [
        "AC8",
        "Nếu Owner không có commission M-2027 thì hệ thống không gắn project cho ai (không phải lỗi). Nếu opportunity trống Owner, hoặc mã Owner không có trong DNA, thì hệ thống không lưu dòng đó, chỉ ghi 1 dòng nhắc vào Message của lần chạy job (màn Worker task chỉ giữ lần chạy cuối, test trên QA) (ví dụ \"OPP-1010: không có Owner, bỏ qua\"). Khi Owner được sửa ở OpportunityManagement, lần chạy sau job lấy về như project bình thường.",
        "🟣 Đề xuất"
      ],
      [
        "AC9",
        "Nếu CA Exclude một project thì project đó không được tính thưởng, nhưng vẫn hiện trong danh sách kèm lý do.",
        "🟣 Đề xuất"
      ],
      [
        "AC10",
        "Nếu CA ghi đè MRC (ví dụ 31% → 36%) và ghi lý do, thì hệ thống tính hệ số theo số mới, số gốc vẫn hiện bên cạnh.",
        "🟣 Đề xuất"
      ],
      [
        "AC11",
        "Nếu job chạy lại sau khi CA đã ghi đè MRC hoặc DeltaFac, thì hệ thống chỉ cập nhật số gốc, không đè số CA đã sửa.",
        "🟣 Đề xuất"
      ],
      [
        "AC12",
        "Nếu Owner đổi từ A sang B ở OpportunityManagement, thì lần lấy sau project chuyển sang commission của B. Ví dụ A đã được trả €100 → Balance A = −€100, Balance B = +€100.",
        "🟣 Đề xuất"
      ],
      [
        "AC13",
        "Chỉ áp cho cách 2B: nếu up lại file bất cứ lúc nào thì worker đọc ngay; project đã có không bị tạo dòng trùng (giống AC1).",
        "🟣 Đề xuất"
      ],
      [
        "AC14",
        "Nếu project Won chưa có MRC thì hệ thống hiện nhãn \"Thiếu MRC\" trên dòng đó và chưa tính X. Khi CA điền / ghi đè MRC thì tính bình thường.",
        "🟣 Đề xuất"
      ],
      [
        "AC15",
        "Hệ thống không hiện khối Projects won (dữ liệu vẫn được lấy về cho US07). Các commission này không có thưởng X (S1 chỉ ghi X ở phần MANAGERS).",
        "**S1**  *\"calculate a base bonus of X€ per project won\"*"
      ]
    ],
    "screens": "Search › chi tiết › ⚙ › Financial data › tab Proximity indicators › khối Projects won (mới)\n\n| Action | Hiện tại | 2027 |  |\n| --- | --- | --- | --- |\n| **List** | Chưa có | Danh sách project won của commission, trạng thái, lý do | MỚI |\n| **Update** | Chưa có | Exclude / Include; ghi đè MRC / DeltaFac. Luôn bắt buộc ghi lý do Đề xuất · chờ Business/IT chốt | MỚI |\n| **Create / Delete** | — | CA không thêm tay, không xoá. Thiếu project thì sửa ở OpportunityManagement, ngày hôm sau job lấy về. Muốn loại thì bấm Exclude để giữ lịch sử Đề xuất · chờ Business/IT chốt | — |\n\n**Search › chi tiết › ⚙ › Financial data · M-2027.** Thêm khối Projects won và Recruitments (NEW) trên tab Proximity indicators; nút Exclude / Include là đề xuất. Số liệu, mã và tên là ví dụ.",
    "description": "Project won nằm ở OpportunityManagement (Status S5 = Won). Cần job mới mỗi ngày lấy về cho mọi manager 2027, kiểm điều kiện của S2 (cho X, chỉ cấp M), và cho CA xem / loại trước khi tính.",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Lấy project won về Bonusable** | Thêm | Thêm | Thêm | – | M dùng cho X. Cả 3 cấp: US07 cần project 1/2/3 của khách mới để tính Z (S2 \"€250 for the second project won on the account\") |\n| **Kiểm điều kiện X + khối Projects won (≥ 3 tháng, ký thẳng với khách)** | Thêm | – | – | – | S1: X€ per project won chỉ có ở phần MANAGERS; S2 phần Project Won. Director duyệt làm ngoài Bonusable (S15) |",
    "questions": "**Q1 · DeltaFac thật sự là số nào?**\\\n**Ví dụ:** Project có cột BH = 39%. OL chia hệ số theo mốc DeltaFac \\< 6, 6–12, ≥ 12. Vậy 39 rơi vào mốc ≥ 12?\\\n**Vì sao hỏi:** Cột BH tên là \"Gross margin (%)\". 98% project Won có BH ≥ 12, tức gần như project nào cũng vào mốc cao nhất. Có thể BH không phải DeltaFac, hoặc 6/12 là đơn vị khác.\\\n**Đề xuất:** Hỏi Business định nghĩa DeltaFac. Trong lúc chờ thì chưa dùng BH để tính. Đề xuất · chờ Business/IT chốt\n\n**Q2 · MRC của từng project lấy ở hệ thống nào?**\\\n**Ví dụ:** Project A ký với MRC 38%. Bonusable đọc số 38% này ở đâu?\\\n**Vì sao hỏi:** S2 ghi MRC \"recorded when the opportunity is declared\". S15 xác nhận MRC tính theo từng project. Nhưng file Export không có cột MRC, còn hệ thống MRC (S12) chỉ là máy tính giá, không gắn với project.\\\n**Đề xuất:** IT chỉ ra field MRC trong opportunity (tab Finance), job lấy về cùng lúc với project won. Đề xuất · chờ Business/IT chốt\n\n**Q3 · \"Ký thẳng với khách\": Bonusable không tự kiểm, CA Exclude tay khi cần, đúng không?**\\\n**Ví dụ:** Project B ký qua một công ty trung gian. Theo S2, project này không được tính. CA bấm Exclude, lý do \"qua trung gian\".\\\n**Vì sao hỏi:** File Export không có cột nào cho biết có trung gian hay không.\\\n**Đề xuất:** Bonusable không tự kiểm. CA Exclude tay. Nếu IT có field thì sau này thêm vào kiểm tự động. Đề xuất · chờ Business/IT chốt\n\n**Q4 · Project ngắn hơn 3 tháng nhưng doanh thu bằng 3 tháng thì sao?**\\\n**Ví dụ:** Project C chỉ chạy 2 tháng nhưng doanh thu bằng 3 tháng làm việc. Theo S2 vẫn được tính, nhưng file không có số doanh thu để so.\\\n**Vì sao hỏi:** S2: \"lasts at least three months, or generates revenue equivalent to at least three months of activity\".\\\n**Đề xuất:** Hệ thống loại theo ngày, CA bấm Include tay và ghi lý do. Đề xuất · chờ Business/IT chốt",
    "notes": ""
  },
  "US06": {
    "title": "US06 Lấy và kiểm lượt tuyển dụng P1 Ready to review",
    "br": [
      [
        "BR1",
        "Dựa vào \"hiring manager\" ghi trong SMART",
        "✅ S2 \"This criterion is based on the “hiring manager” recorded in the SMART application.\""
      ],
      [
        "BR2",
        "Chỉ tính hợp đồng Permanent",
        "✅ S2 \"\\[€100\\] x per hiring of a consultant with a Permanent Contract.\""
      ],
      [
        "BR3",
        "Người tuyển chưa làm cho Mantu (cả tập đoàn) trong 12 tháng trước ngày start. Ví dụ: làm Temporary 6 tháng rồi ký Permanent → loại; chuyển từ Amaris Bỉ sang Amaris Pháp → loại",
        "✅ S2 \"did not work with Mantu during the last 12 months\""
      ],
      [
        "BR4",
        "Huỷ đi làm thì không thưởng",
        "✅ S2 \"If the consultant or Amaris cancels the start, no bonus is paid\""
      ],
      [
        "BR5",
        "Chỉ tính người có Status = In và Entry Date ≤ hôm nay trên DNA (màn Employee List). Người ký rồi huỷ, không đi làm, tự bị loại. Trường hợp đặc biệt CA Exclude",
        "⚠️ Suy ra từ S2 \"If the consultant or Amaris cancels the start, no bonus is paid\" + màn DNA Employee List (Sta…"
      ],
      [
        "BR6",
        "Loại hợp đồng, ngày đi làm lấy từ DNA",
        "✅ S3 §10 Manager Overview hiện loại hợp đồng lấy từ DNA; S3 §13 RefreshUserTask đọc DNA hằng ngày"
      ],
      [
        "BR7",
        "Lấy Hiring Manager tại ngày start. SMART đổi Hiring Manager sau đó thì không chuyển thưởng",
        "⚠️ Buổi onboarding (S5): \"người nào sale được là của người đó\"; S3 §5.10 Consultant Inheritance chia theo khoả…"
      ]
    ],
    "ac": [
      [
        "AC1",
        "Nếu job chạy lại thì hệ thống không tạo dòng trùng: khoá là Consultant ID + Start date. Ví dụ: EMP-2001 start 01/03/2027, job chạy 2 lần → vẫn 1 dòng.",
        "🟣 Đề xuất"
      ],
      [
        "AC2",
        "Nếu CA bấm Exclude mà không ghi lý do thì hệ thống không cho lưu.",
        "🟣 Đề xuất"
      ],
      [
        "AC3",
        "Nếu SMART ghi M là hiring manager thì lượt tuyển đó gắn cho M. Ví dụ: Consultant A, hiring manager = M → hiện trong khối Recruitments của M.",
        "**S2**  *\"This criterion is based on the “hiring manager” recorded in the SMART application.\"*"
      ],
      [
        "AC4",
        "Nếu SMART đổi Hiring Manager sau ngày start thì hệ thống vẫn giữ thưởng cho Hiring Manager tại ngày start. Ví dụ: start 01/03/2027 với Manager A, 01/06 SMART đổi sang Manager B → thưởng vẫn của A.",
        "⚠️ suy luận"
      ],
      [
        "AC5",
        "Nếu hợp đồng không phải Permanent thì hệ thống loại, lý do \"không phải Permanent\". Ví dụ: Consultant B Fixed-term → Excluded.",
        "**S2**  *\"Bonus amount = \\[€100\\] x per hiring of a consultant with a Permanent Contract.\"*"
      ],
      [
        "AC6",
        "Nếu ngày nghỉ lần trước nằm trong 12 tháng trước Start date thì hệ thống loại, lý do \"đã làm cho Mantu trong 12 tháng qua\". Ví dụ: nghỉ 15/09/2026, start lại 01/04/2027 → Excluded. Người làm Temporary rồi ký Permanent, hoặc chuyển từ entity Mantu khác sang, cũng bị loại.",
        "**S2**  *\"The bonus only rewards the recruitment of permanent contracts who did not work with Mantu during the last 12 months.\"*"
      ],
      [
        "AC7",
        "Nếu người đó huỷ đi làm (DNA không có Status In, hoặc Entry Date chưa tới) thì hệ thống loại, lý do \"huỷ start\". Ví dụ: ký hợp đồng tháng 2, hẹn đi làm 1/3 nhưng huỷ → Excluded.",
        "**S2**  *\"If the consultant or Amaris cancels the start, no bonus is paid, even if the employment contract has already been signed.\"*"
      ],
      [
        "AC8",
        "Nếu CA Exclude một lượt tuyển thì lượt đó không được tính thưởng, nhưng vẫn hiện kèm lý do.",
        "🟣 Đề xuất"
      ],
      [
        "AC9",
        "Hệ thống không hiện khối Recruitments. Các commission này không có thưởng Y (S1 chỉ ghi Y ở phần MANAGERS).",
        "**S1**  *\"calculate Y€ for each consultant hired on a Permanent contract.\"*"
      ]
    ],
    "screens": "Search › chi tiết › ⚙ › Financial data › tab Proximity indicators › khối Recruitments (mới)\n\n| Action | Hiện tại | 2027 |  |\n| --- | --- | --- | --- |\n| **List** | Chưa có | Danh sách lượt tuyển, trạng thái, lý do | MỚI |\n| **Update** | Chưa có | Exclude / Include, bắt buộc ghi lý do Đề xuất · chờ Business/IT chốt | MỚI |\n| **Create / Delete** | — | Không có: dữ liệu chỉ đến từ job đồng bộ | — |\n\n**Search › chi tiết › ⚙ › Financial data · M-2027 (cùng ảnh US05).** Khối Recruitments: Consultant ID · Contract type · Start date · Last exit date · Status · Reason.",
    "description": "Ai tuyển lấy ở SMART (mới). Loại hợp đồng và ngày đi làm lấy ở DNA (đang có).",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Lấy lượt tuyển từ SMART (+ hợp đồng, ngày start từ DNA)** | Thêm | – | – | – | S1: Y€ per Permanent hire chỉ có ở phần MANAGERS; S2: hiring manager trong SMART |\n| **Loại người làm cho Mantu trong 12 tháng qua, loại huỷ start** | Thêm | – | – | – | S2 |",
    "questions": "**Q1 · SMART đồng bộ về Bonusable lúc nào?**\\\n**Ví dụ:** Consultant start 10/03/2027. Lượt tuyển cần có trong Bonusable trước khi chốt thưởng tháng 04/2027.\\\n**Vì sao hỏi:** S2 trả thưởng \"in the month following the consultant's start date\". Chưa nguồn nào nói SMART đồng bộ thế nào.\\\n**Đề xuất:** Chạy hằng ngày như DNA (RefreshUserTask). Đề xuất · chờ Business/IT chốt\n\n**Q2 · Consultant đã đi làm rồi nghỉ trong thời gian thử việc thì có thu hồi thưởng không?**\\\n**Ví dụ:** Consultant F start 01/03/2027, đã thưởng €100 tháng 04. Nghỉ 15/04 khi đang thử việc. Có trừ €100 không?\\\n**Vì sao hỏi:** S2 chỉ nói \"huỷ start\" thì không thưởng, không nói nghỉ sau khi đã đi làm.\\\n**Đề xuất:** Không thu hồi, chỉ loại khi huỷ trước ngày đi làm. Đề xuất · chờ Business/IT chốt",
    "notes": ""
  },
  "US07": {
    "title": "US07 Xác định khách mới và xếp hạng project (Account Opening 2027) P1",
    "br": [
      [
        "BR1",
        "Một khách mới có tối đa 3 project được xếp hạng có hệ số: project 1 = 1, project 2 và 3 = 0,5; từ project thứ 4 hệ số 0",
        "✅ S2 \"Bonus amount per account opening = \\[€500\\] for opening the new account, linked to the first project… \\[€2…"
      ],
      [
        "BR2",
        "Project 2, 3 phải trong 12 tháng kể từ lúc mở khách. S2 tính theo ngày Won, S1 tính theo ngày Start: tạm theo Won (S2), chờ Q1",
        "⚠️ S2 \"must be won within the 12 months following the opening of the account\"; S1 \"when a second project start…"
      ],
      [
        "BR3",
        "Khách mới = chưa từng làm, hoặc ≥ 12 tháng chưa làm. Phần kiểm \"≥ 12 tháng không hoạt động\" là việc mới: dùng tháng cuối cùng có doanh thu trong EPM Đề xuất · chờ Business/IT chốt",
        "⚠️ S2 \"a client with whom Amaris has not done business for at least 12 months\" · ✅ nguồn A: hiện chưa có kiểm này"
      ],
      [
        "BR4",
        "Không tính Placement và project dưới 3 tháng (hoặc doanh thu dưới mức 3 tháng)",
        "✅ S2 \"does not apply to placement nor for projects that last less than 3 months (or with a revenue below the …"
      ],
      [
        "BR5",
        "Không tính project có Project Type (cột J) = Reselling, giống Placement",
        "⚠️ S13 cột J có giá trị \"Reselling\"; S15 Business \"yes reselling\""
      ],
      [
        "BR6",
        "Khách phải do chính manager mở. Dữ liệu không có cột cho việc này, nên CA Exclude tay nếu không đúng Đề xuất · chờ Business/IT chốt",
        "⚠️ S2 \"The account must be directly opened by the manager\""
      ],
      [
        "BR7",
        "Project 2, 3 trên khách đó tính cho người mở khách, dù manager khác thắng",
        "⚠️ S2 thưởng tính \"per account opening\" … \"second project won on the account\""
      ],
      [
        "BR8",
        "Placement, dưới 3 tháng, Reselling: không xếp hạng, project hợp lệ sau lên thay. Quá 12 tháng: vẫn giữ hạng nhưng hệ số 0 Đề xuất · chờ Business/IT chốt",
        "⚠️ Suy luận: S2 chỉ đếm project hợp lệ"
      ],
      [
        "BR9",
        "CA được Exclude / Include và phải ghi lý do Đề xuất · chờ Business/IT chốt",
        "⚠️ Giống cách CA tắt project ở In fine hiện tại (S3 §5.3)"
      ],
      [
        "BR10",
        "Director xác nhận khách mới: giữ quy trình hiện tại",
        "⚠️ S15 Business \"no change in the process\""
      ],
      [
        "BR11",
        "Lưu ngày Start của project để biết tháng trả",
        "✅ S2 \"paid monthly, in the month following the start of the project on the new account\""
      ]
    ],
    "ac": [
      [
        "AC1",
        "Nếu khách chưa từng làm với Amaris và project đầu tiên của manager Won, thì hệ thống tạo dòng Rank 1, hệ số 1, Eligible, có ngày Won và ngày Start.",
        "**S2**  *\"a client with whom Amaris has never done business\"*"
      ],
      [
        "AC2",
        "Nếu tháng cuối cùng có doanh thu của khách trong EPM cách đây ≥ 12 tháng, thì hệ thống coi là khách mới. Ví dụ: doanh thu cuối 01/2026, project mới won 03/2027 → khách mới. (Kiểm này là việc mới, đề xuất dùng EPM.)",
        "**S2**  *\"has not done business for at least 12 months\"*"
      ],
      [
        "AC3",
        "Nếu tháng cuối cùng có doanh thu của khách trong EPM cách đây \\< 12 tháng, thì hệ thống không tạo dòng nào.",
        "**S2**  *\"has not done business for at least 12 months\"*"
      ],
      [
        "AC4",
        "Nếu project 2 won trong 12 tháng kể từ lúc mở khách, thì hệ thống ghi Rank 2, hệ số 0,5.",
        "**S2**  *\"must be won within the 12 months following the opening of the account\"*"
      ],
      [
        "AC5",
        "Nếu project 3 won sau 12 tháng kể từ lúc mở khách, thì hệ thống giữ Rank 3, hệ số 0, lý do \"quá 12 tháng\".",
        "🟣 Đề xuất"
      ],
      [
        "AC6",
        "Nếu project là Placement, dưới 3 tháng, hoặc Project Type = Reselling, thì hệ thống ghi Excluded có lý do; project hợp lệ kế tiếp lên hạng thay.",
        "⚠️ suy luận"
      ],
      [
        "AC7",
        "Nếu project ngắn hơn 3 tháng nhưng doanh thu bằng 3 tháng làm việc, thì CA bấm Include và ghi lý do. Hệ thống chỉ tự kiểm theo ngày (cột W, X).",
        "**S2**  *\"or with a revenue below the equivalent of 3 months of project in average\"*"
      ],
      [
        "AC8",
        "Nếu khách không do chính manager mở, thì CA bấm Exclude, lý do \"không phải người mở khách\". Hệ thống không tự kiểm vì không có cột này.",
        "**S2**  *\"The account must be directly opened by the manager\"*"
      ],
      [
        "AC9",
        "Nếu project 2 trên khách do manager khác thắng, thì hệ thống vẫn ghi Rank 2 cho người mở khách.",
        "⚠️ suy luận"
      ],
      [
        "AC10",
        "Nếu khách đã có 3 project xếp hạng và project thứ 4 won, thì hệ thống ghi Rank 4, hệ số 0.",
        "**S2**  *\"\\[€250\\] for the third project\"*"
      ],
      [
        "AC11",
        "Nếu CA bấm Exclude và ghi lý do, thì hệ thống lưu Excluded, hệ số 0, lý do hiện trên dòng.",
        "🟣 Đề xuất"
      ],
      [
        "AC12",
        "Nếu khách mở năm 2026 tới tháng In fine, thì hệ thống vẫn lấy dữ liệu In fine như hiện tại.",
        "**S3 §5.3**  *\"In fine … thuộc về commission … thường là profile năm sau\"*"
      ]
    ],
    "screens": "Search › chi tiết › ⚙ › Financial data › Account openings\n\n| Action | Hiện tại | 2027 |  |\n| --- | --- | --- | --- |\n| **List** | Khối Account openings, ghi đè GM M+0…M+11 (In fine) | Giữ phần In fine; thêm danh sách khách mới 2027: Khách · Rank · Won date · Start date · Coefficient · Status · Reason | SỬA |\n| **Create** | — | Không tạo tay; dòng do job sinh ra | GIỮ |\n| **Update** | Ghi đè GM (In fine) | Giữ; thêm Exclude / Include, bắt buộc ghi lý do Đề xuất · chờ Business/IT chốt | SỬA |\n| **Delete** | — | Không xoá; dùng Exclude để giữ lịch sử | GIỮ |\n\n**Search › chi tiết › ⚙ › Financial data › Account openings.** Bảng In fine của khách mở ≤ 2026 giữ nguyên (KEEP). Thêm bảng khách mới 2027 (NEW): Rank · Won date · Start date · Coefficient · Status · Reason, nút Exclude / Include. Số liệu là ví dụ.",
    "description": "Khách mới = khách Amaris chưa từng làm, hoặc đã ≥ 12 tháng không làm (S2). Trên mỗi khách mới, hệ thống xếp hạng project 1, 2, 3 và lưu hệ số (1 / 0,5 / 0,5 / 0) cùng ngày Won, ngày Start. Dữ liệu In fine của khách mở ≤ 2026 vẫn lấy như cũ. US07 chỉ làm ra dữ liệu: tính tiền ở US10, trả tiền ở US12.",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Xác định khách mới + xếp hạng project** | Có | Có | Có | Không có; giữ Upfront / In fine cũ | S1: Account Opening có ở cả 3 cấp (P03 M, P02 EM, SM) |\n| **Dữ liệu In fine của khách mở ≤ 2026** | Giữ như hiện tại | như M | như M | Như hiện tại | S3 §5.3: In fine của khách mở 2026 có thể rơi vào commission 2027 |",
    "questions": "**\\[Business\\] Project 2, 3 tính 12 tháng theo ngày Won (S2) hay ngày Start (S1)? Và mốc \"mở khách\" là ngày Won hay ngày Start của project 1?**\\\n**Ví dụ:** Project 1 start 01/02/2027. Project 2 won 15/01/2028 nhưng start 01/03/2028. Theo S2 thì được (won trong 12 tháng), theo S1 thì không (start sau 12 tháng).\\\n**Vì sao hỏi:** S1 và S2 nói khác nhau. Hệ thống phải chọn 1 ngày để so, và kết quả xếp hạng đổi theo.\\\n**Đề xuất:** Theo S2 (Won), vì S2 viết riêng cho OL 2027 và nhắc lại 2 lần.",
    "notes": ""
  },
  "US08": {
    "title": "US08 Team Bonus 2027 – không cần sửa hệ thống",
    "br": [],
    "ac": [],
    "screens": "",
    "description": "",
    "behaviour": "",
    "questions": "",
    "notes": "\n\n#### 1. Yêu cầu\n\n- IT Request 2027 – P03/P04: *\"retain the existing calculation based on the predetermined team-bonus catalogue\"* (giữ cách tính hiện tại).\n- OL Template 2027 – Team bonus – Payment: *\"The manager must still be employed by Amaris at the end of the reference period to receive the bonus.\"* và *\"No prorated payment is made if the manager leaves Amaris before the end of the reference period\"* (nghỉ trước cuối kỳ thì không được, không chia theo tháng).\n\n#### 2. Cơ chế hiện tại\n\n- Team Bonus chỉ được tính khi profile Reached và nhân viên không nằm trong danh sách Exclude Employee (Tài liệu Bonusable – mục 5.6).\n- Người nghỉ được CA thêm tay vào Exclude Employee ở Settings › Team Bonus, nên Team Bonus = 0. Ví dụ QA: EM làm đủ 2025, nghỉ 21/02/2026, profile AMATLS-EM-2025 Reached, bị Exclude → Team Bonus = 0. ✅ test trên QA\n\n#### 3. Kết luận\n\nCơ chế hiện tại đã đáp ứng được yêu cầu 2027: người nghỉ nhận 0, không chia theo tháng. Không cần US riêng cho IT. Chỉ cần CA tiếp tục thêm người nghỉ vào Exclude Employee như đang làm.\n\n"
  },
  "US10": {
    "title": "US10 Tính và giải thích từng PO P1",
    "br": [
      [
        "BR1",
        "Chọn bộ công thức theo Closing Year của Profile: ≤ 2026 dùng công thức cũ, 2027 dùng công thức mới. Commission 2026 đang Open (chờ closing tháng 3/2027) vẫn được job tính lại theo luật 2026",
        "✅ S1 \"must not alter already completed 2026 calculations and still allow the payment of the closings in March…"
      ],
      [
        "BR2",
        "Làm công thức mới",
        "✅ S1 \"The application must implement the new criteria, weighting and calculation formulas\""
      ],
      [
        "BR3",
        "M: X mỗi project won, Y mỗi người tuyển",
        "✅ S1 \"X€ per project won\", \"Y€ for each consultant hired on a Permanent contract\""
      ],
      [
        "BR4",
        "M, EM, SM: Z mỗi khách mới",
        "✅ S1 \"Z€ for each account opening\""
      ],
      [
        "BR5",
        "EM PO1 giữ như cũ",
        "✅ S1 EM \"P01 - Same than previous system\""
      ],
      [
        "BR6",
        "SM PO1A giữ, PO1B = y% × total CM có trần",
        "✅ S1 \"PO1A = no change\", \"PO1B = y% * total CM, capped at 50% of the target if A \\< 50% of the target\""
      ],
      [
        "BR7",
        "Hệ số theo bảng MRC × DeltaFac (0,9 đến 1,5), chỉ cho M",
        "✅ S2 bảng hệ số"
      ],
      [
        "BR8",
        "Phải hiện tiêu chí, số đầu vào và cách tính",
        "✅ S1 \"clearly display the criteria, weights, input values and resulting calculation\""
      ]
    ],
    "ac": [
      [
        "AC1",
        "Chung",
        "M tháng 3: 2 project won, 1 người tuyển, 1 khách mới; X=100, Y=100, Z=500",
        "Job tính chạy",
        "PO1 €200 · PO2 €100 · PO3 €500"
      ],
      [
        "AC2",
        "Chung",
        "SM: y% = 10%, total CM €200.000",
        "Job tính chạy",
        "PO1B €20.000 trước trần ⚠️"
      ],
      [
        "AC3",
        "Chung",
        "Manager M mở Breakdown",
        "Bấm ô vàng trong Booster matrix",
        "Hiện danh sách project của ô đó"
      ],
      [
        "AC4",
        "Chung",
        "Commission M-2026 đang Open, PO1 Delta growth €3.000",
        "Job RefreshCommissionValuesTask chạy lại sau khi có công thức 2027",
        "PO1 vẫn €3.000 (tính theo luật 2026)"
      ],
      [
        "AC5",
        "Chung",
        "Commission 2026 còn closing chưa trả",
        "Tới tháng 3/2027",
        "Closing 2026 vẫn tính theo luật 2026 và trả được"
      ],
      [
        "AC6",
        "Chung",
        "Commission có Profile Closing Year 2027",
        "Job tính chạy",
        "Dùng công thức 2027"
      ]
    ],
    "screens": "| Màn hình (đường đi thật) | 2027 đổi gì |  |\n| --- | --- | --- |\n| System Settings › Worker task (màn của System Admin) | RefreshCommissionValues chạy công thức 2027 | SỬA |\n| Search › ⚙ › Financial data › Proximity indicators | Giữ GM/CM tháng và ngưỡng 15% của SM; total CM của PO1B đọc từ đây ⚠️ | GIỮ |\n| Search › Chi tiết › Summary | Thêm dòng PO1–PO4 (M), PO1A / PO1B (SM) | SỬA |\n| Search › Chi tiết › Breakdown | Chi tiết từng sự kiện | SỬA |\n| Search › Chi tiết › Breakdown (M) | Booster matrix chỉ xem, bấm ô ra danh sách | MỚI |\n\n**Search › chi tiết commission › Summary · M-2027.** Thêm dòng Project won (X), Recruitment (Y), Account opening (Z) (NEW); Proximity PO1 Delta ẩn với M (HIDE); tổng cộng theo dòng mới (CHANGE). Thẻ Profile hiện 4 ô mới. Số liệu là ví dụ.\n\n**Search › chi tiết commission › Breakdown · M-2027.** Booster matrix (MRC × DeltaFac) chỉ xem, ô vàng = có project, bấm ra danh sách. Hệ số theo S2; phần bù trả lúc đóng OL.",
    "description": "Viết công thức 2027 trong engine. EM PO1 và SM PO1A giữ như cũ. Hằng tháng X chỉ tính gốc, hệ số để lúc đóng OL (US15).",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **PO1** | Thêm X × hệ số (MRC, DeltaFac); Ẩn PO1 Delta | Giữ PO1 cũ | Giữ PO1A; Thêm PO1B = y% × CM có trần | Như hiện tại | S1 từng cấp |\n| **PO2** | Thêm Y × số người tuyển | Thêm Z (khách mới) | Thêm Z (khách mới) | Như hiện tại | S1 |\n| **PO3** | Thêm Z (khách mới) | Team bonus (giữ) | Team bonus (giữ) | Như hiện tại | S1 |\n| **Breakdown** | Thêm Booster matrix (chỉ xem) | – | – | – | S1 \"visible criteria, weights, input values and boosters\" |",
    "questions": "- Trong PO1B, \"A\" và \"target\" là gì?\n- \"total CM\" là CM nào: YTD hay cả năm, trước hay sau điều chỉnh?\n- Ngưỡng CM/Revenue 15% còn áp cho PO1B không?\n- In fine của khách mở năm 2026, trả trong commission 2027, dùng % và trần của Profile năm nào? Thử trên QA 🔎 Cần check behaviour hiện tại",
    "notes": ""
  },
  "US11": {
    "title": "US11 Cộng tổng thưởng theo cấp P1",
    "br": [
      [
        "BR1",
        "Tổng = PO1 + PO2 + PO3 + PO4",
        "✅ S2 \"The variable compensation of the Manager is defined as equal to PO1+PO2+PO3+PO4.\""
      ],
      [
        "BR2",
        "Có trọng số không",
        "❓ S1 nhắc \"weighting\", S2 cộng thẳng"
      ],
      [
        "BR3",
        "Breaker bonus (chia 2 hoặc về 0)",
        "❓ S2 \"divided by 2 automatically or brought to 0 with the Director or EVP validation\""
      ]
    ],
    "ac": [
      [
        "AC1",
        "Chung",
        "M: PO1 €200, PO2 €100, PO3 €500, PO4 €1.000",
        "Mở Summary",
        "Tổng €1.800"
      ]
    ],
    "screens": "| Màn hình (đường đi thật) | 2027 đổi gì |  |\n| --- | --- | --- |\n| Search › Chi tiết › Summary | Tổng, đã trả, còn lại | SỬA |\n\n**Search › chi tiết commission › Summary (cùng ảnh US10).** Est. cum. Total = cộng các dòng mới + phần In fine cũ (CHANGE).",
    "description": "Cộng các PO theo cấp. S2 nói tổng = PO1+PO2+PO3+PO4, nhưng S1 có nhắc \"weighting\".",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Tổng** | PO1 + PO2 + PO3 + PO4 | PO1 + PO2 + PO3 + chia Account | PO1A/B + PO2 + PO3 + chia Account | Như hiện tại | S1; S2 bảng tổng |",
    "questions": "- Có áp trọng số không?\n- Breaker bonus có làm trong Bonusable không?",
    "notes": ""
  },
  "US13": {
    "title": "US13 Báo cáo theo luật mới P2",
    "br": [
      [
        "BR1",
        "Truy được từ số đầu vào tới số tiền",
        "✅ S1 \"insufficient traceability between the inputs and the calculated amount\" (rủi ro)"
      ],
      [
        "BR2",
        "Chỉ người được phép mới xem",
        "✅ S1 \"access remains restricted to authorised Amaris users\""
      ],
      [
        "BR3",
        "Thêm cột X, Y, Z, PO1B",
        "⚠️ Suy ra từ S1 \"clearly display\""
      ]
    ],
    "ac": [
      [
        "AC1",
        "Chung",
        "M có PO1 €200 trên Summary",
        "Xuất Reports",
        "Cột PO1 cũng là €200 ⚠️"
      ]
    ],
    "screens": "| Màn hình (đường đi thật) | 2027 đổi gì |  |\n| --- | --- | --- |\n| Reports | Thêm cột X, Y, Z, PO1B ⚠️ | SỬA |\n\n**Reports · Overview.** Thêm 4 cột cuối: Project won, Recruitment, Account opening, PO1B (NEW ⚠️, chưa nguồn nào yêu cầu cột cụ thể). Tên người đã thay bằng tên giả.",
    "description": "Reports hiện có cột theo luật cũ. Không nguồn nào nói rõ cột nào cần thêm, nên phần này là giả định.",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Cột báo cáo** | Thêm X, Y, Z | Thêm Z | Thêm Z, PO1B | Như hiện tại | Báo cáo phải khớp Summary ⚠️ |",
    "questions": "- Báo cáo nào Business thật sự cần?\n- Generate Kpi Report có đổi không?",
    "notes": ""
  },
  "US12": {
    "title": "US12 Trả thưởng đúng tháng P1",
    "br": [
      [
        "BR1",
        "Project won: trả tháng sau tháng project bắt đầu",
        "✅ S2 \"paid monthly, in the month following the month in which the project is started\""
      ],
      [
        "BR2",
        "Tuyển dụng: trả tháng sau ngày đi làm",
        "✅ S2 \"paid monthly, in the month following the consultant’s start date\""
      ],
      [
        "BR3",
        "Mở khách: trả tháng sau khi project bắt đầu",
        "✅ S2 \"paid monthly, in the month following the start of the project on the new account\""
      ],
      [
        "BR4",
        "Team bonus trả cuối kỳ",
        "✅ S2 \"paid only at the end of the reference period\""
      ]
    ],
    "ac": [
      [
        "AC1",
        "Chung",
        "Project start 15/03",
        "Tới kỳ trả",
        "X €100 vào lương tháng 4"
      ],
      [
        "AC2",
        "Chung",
        "Consultant start 10/03",
        "Tới kỳ trả",
        "Y €100 vào lương tháng 4"
      ]
    ],
    "screens": "Home › ⓘ › Manager Homepage › Payment grid\n\n| Action | Hiện tại | 2027 |  |\n| --- | --- | --- | --- |\n| **Create** | Dấu + thêm dòng (nơi duy nhất tạo thanh toán) | Thêm Bonus Type mới nếu Business cần ❓ | SỬA ⚠️ |\n| **View** | Lưới + tổng đã trả, số dư | Giữ, số 2027 tự vào | GIỮ |\n| **Update** | Sửa dòng; dòng đã gửi thì gửi lại UB | Giữ | GIỮ |\n| **Delete** | Xoá dòng → Rejected; Paid không sửa được | Giữ | GIỮ |\n\n**Home › ⓘ › Manager Homepage.** Bonus Due giữ nguyên, số 2027 tự vào (KEEP). Cột Bonus Type của lưới Payment có thể cần loại mới (CHANGE ⚠️, chờ Business).\n\n**Search › chi tiết commission › Payments.** Lưới như hiện tại; dòng xanh là ví dụ khoản Project won 2027 với Bonus Type mới (CHANGE ⚠️).",
    "description": "X, Y, Z trả hằng tháng vào tháng sau sự kiện. Team bonus trả cuối kỳ. Hệ số DeltaFac trả khi đóng OL (US15).",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Khoản trả hằng tháng** | Thêm X (phần gốc), Y, Z | Thêm Z | Thêm Z | Như hiện tại | S2: trả tháng sau sự kiện |",
    "questions": "- Fixed monthly advance còn dùng cho 2027 không?",
    "notes": ""
  },
  "US14": {
    "title": "US14 Dự phòng có X, Y, Z P2",
    "br": [
      [
        "BR1",
        "Dự phòng = phải trả − đã trả",
        "✅ S3 Provision Remaining = YtdDue − YtdPayment"
      ],
      [
        "BR2",
        "Gồm cả X, Y, Z",
        "⚠️ Không có nguồn 2027"
      ]
    ],
    "ac": [
      [
        "AC1",
        "Chung",
        "X đã phát sinh €250, chưa trả",
        "Xuất Provision",
        "Dự phòng €250 ⚠️"
      ]
    ],
    "screens": "| Màn hình (đường đi thật) | 2027 đổi gì |  |\n| --- | --- | --- |\n| Extract › Provision & Reversal | Tính cả khoản mới ⚠️ | SỬA |",
    "description": "Mỗi tháng AFM (FP&A) xuất file dự phòng. Không nguồn 2027 nào nhắc, nên toàn bộ là giả định, cần hỏi AFM (FP&A).",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Dự phòng** | Thêm X, Y, Z còn nợ ⚠️ | Thêm Z ⚠️ | Thêm Z, PO1B ⚠️ | Như hiện tại | S3 §7 dự phòng = số đã phát sinh chưa trả ⚠️ |",
    "questions": "- AFM (FP&A) có cần dự phòng cho X, Y, Z không?",
    "notes": ""
  },
  "US15": {
    "title": "US15 Đóng OL 2027 và bù hệ số DeltaFac P3",
    "br": [
      [
        "BR1",
        "Hệ số DeltaFac chỉ tính và trả khi đóng OL, áp cho mọi project trong kỳ",
        "✅ S2 \"The coefficient linked to the DeltaFac is calculated and paid only when the objectives letter is closed\""
      ],
      [
        "BR2",
        "Mốc DeltaFac không chia theo tháng khi nghỉ",
        "✅ S2 \"The DeltaFac thresholds are not prorated if the manager leaves during the year.\""
      ],
      [
        "BR3",
        "Hệ số \\< 1 (0,9) thì có trừ tiền không",
        "❓ S2 bảng có 0,9"
      ]
    ],
    "ac": [
      [
        "AC1",
        "Chung",
        "Trong kỳ M có 2 project, đã trả 2 × €100; hệ số 1,25",
        "CA đổi Status sang Closed ⚠️",
        "Trả thêm 2 × 100 × 0,25 = €50"
      ],
      [
        "AC2",
        "Chung",
        "Hệ số 0,9",
        "Đóng OL",
        "❓ chờ Business"
      ]
    ],
    "screens": "| Màn hình (đường đi thật) | 2027 đổi gì |  |\n| --- | --- | --- |\n| Search › chi tiết › ⚙ › Setup | Đổi Status Closed như cũ | GIỮ |\n| Search › Chi tiết › Breakdown | Hiện phần bù ⚠️ | SỬA |",
    "description": "Hằng tháng X chỉ trả gốc. Lúc đóng OL mới áp hệ số cho tất cả project trong kỳ và trả phần chênh. Commission Analyst (CA) đổi Status sang Closed ⚠️. Khoản \"OL – Closing Bonus\" do HR Officer (HRO) tạo ở Manager Homepage › Payment ⚠️ (suy luận theo bảng vai trò: HRO quản lý thanh toán; nguồn A).",
    "behaviour": "**Cách đọc cột:** **M-2027** = Profile / commission năm 2027 của cấp Manager · **EM-2027** = Experienced Manager · **SM-2027** = Senior Manager · **≤ 2026** = năm 2026 trở về trước. Thêm mới · Ẩn không hiện nhưng số cũ vẫn giữ · Giữ như hiện tại · \"–\" không áp dụng\n\n| Ô / hành vi | M-2027 | EM-2027 | SM-2027 | ≤ 2026 | Vì sao |\n| --- | --- | --- | --- | --- | --- |\n| **Đóng OL** | Thêm tính hệ số DeltaFac và trả phần bù | – | – | Như hiện tại | S2: \"calculated and paid only when the objectives letter is closed\" |",
    "questions": "- Hệ số 0,9 thì có trừ lại tiền đã trả không?\n- Team bonus khi nghỉ việc cuối kỳ xử lý thế nào?",
    "notes": ""
  }
};
