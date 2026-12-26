/* ==========================================================================
   ALTARA GAS SOLUTIONS — BILINGUAL (VI / EN) CONTENT & TECHNICAL ARTICLES
   Zero-CORS standard browser script (file:// & GitHub Pages compatible)
   ========================================================================== */
(function (global) {
  'use strict';

  var I18N = {
    vi: {
      /* Meta & Top Navigation */
      'meta.title': 'Altara Gas Solutions | Giải Pháp Khí Chuẩn & Khí Công Nghiệp Đạt Chuẩn Quốc Tế',
      'nav.brandSub': 'PRECISION GAS & METROLOGY',
      'nav.home': 'Trang chủ',
      'nav.about': 'Giới thiệu',
      'nav.aboutProcess': 'Quy trình kiểm định & nạp khí ISO',
      'nav.aboutAdv': 'Ưu điểm & So sánh giải pháp',
      'nav.aboutReviews': 'Đánh giá từ kỹ sư vận hành',
      'nav.products': 'Sản phẩm (48)',
      'nav.prodAll': 'Xem toàn bộ 48 mã khí & CAS',
      'nav.solutions': 'Giải pháp',
      'nav.sol1': 'Phòng thí nghiệm & R&D',
      'nav.sol2': 'Quan trắc & Hiệu chuẩn CEMS',
      'nav.sol3': 'Nhà máy & Công nghiệp nặng',
      'nav.projects': 'Dự án',
      'nav.proj1': 'Khu công nghiệp & Khu công nghệ cao',
      'nav.proj2': 'Mạng lưới trạm quan trắc CEMS',
      'nav.proj3': 'Viện nghiên cứu & Đo lường khí xả',
      'nav.proj4': 'Trạm điện cao thế GIS SF₆ & Hóa chất',
      'nav.news': 'Tin tức',
      'nav.newsGuides': 'Kiến thức khí chuẩn & An toàn MSDS',
      'nav.newsFaq': 'Câu hỏi kỹ thuật thường gặp (FAQ)',
      'nav.contact': 'Liên hệ',
      'nav.searchBtn': 'Tra mã CAS',
      'nav.quoteBtn': 'Nhận báo giá',

      /* Hero Section (#home) */
      'hero.eyebrow': 'ISO/IEC 17025 • ISO 17034 • NIST-TRACEABLE METROLOGY',
      'hero.h1': 'Giải Pháp Khí Chuẩn & Khí Công Nghiệp Đạt Chuẩn Quốc Tế',
      'hero.subtitle': 'Cung ứng toàn diện 48 danh mục khí tinh khiết UHP 5.0–6.0, khí chuẩn đơn và hỗn hợp đa thành phần pha trộn trọng lượng ISO 6142-1 trong vỏ bình nhôm thụ động hóa AA6061 — tối ưu tiến độ 10–20 ngày cho trạm CEMS, phòng Lab sắc ký và an toàn công nghiệp HSE.',
      'hero.check1': 'Độ không đảm bảo đo ±1% – ±2% (k=2), chứng chỉ COA liên kết chuẩn quốc gia NIST',
      'hero.check2': 'Vỏ bình hợp kim nhôm AA6061 thụ động hóa nội bề mặt giữ ổn định khí hoạt tính 12–24 tháng',
      'hero.check3': 'Rút ngắn thời gian cung ứng còn 10–20 ngày & tối ưu 15–30% chi phí so với nhập khẩu đơn lẻ',
      'hero.ctaCatalog': 'Khám phá 48 mã khí chuẩn',
      'hero.ctaQuote': 'Cấu hình yêu cầu báo giá',
      'hero.slide1Tag': 'SLIDE 01 / HỆ BÌNH NHÔM CHUẨN AA6061 & VAN GIẢM ÁP SS316L',
      'hero.slide2Tag': 'SLIDE 02 / PHÒNG PHÂN TÍCH SẮC KÝ GC-MS & PHÂN PHỐI KHÍ UHP',

      /* Hero Live Telemetry Matrix */
      'matrix.badge': 'LIVE GAS MATRIX TELEMETRY',
      'matrix.title': 'Truy Xuất Nhanh Cấu Hình Khí Chuẩn',
      'matrix.sub': 'Chọn ứng dụng để lọc tức thì danh mục & thông số CAS:',
      'matrix.m1Title': 'Trạm Quan Trắc Khí Thải CEMS',
      'matrix.m1Spec': 'NO • NO₂ • SO₂ • CO • O₂ / N₂ | ±1.5% (k=2)',
      'matrix.m2Title': 'Khí Mang Sắc Ký GC-MS / ICP',
      'matrix.m2Spec': 'He 6.0 • Ar 5.0 • N₂ 5.5 • H₂ 5.0 | UHP Grade',
      'matrix.m3Title': 'An Toàn HSE Máy Đo 4-Khí',
      'matrix.m3Spec': 'CH₄ (50% LEL) + O₂ (18%) + CO + H₂S / N₂',
      'matrix.m4Title': 'Trạm Biến Áp Cao Thế GIS SF₆',
      'matrix.m4Spec': 'SF₆ IEC 60376 & SO₂ / SF₆ Chẩn đoán hồ quang',
      'matrix.m5Title': 'Khí Chuẩn Điểm Không (Zero Gas)',
      'matrix.m5Spec': 'N₂ Zero & Synthetic Air (THC < 0.1 ppm)',
      'matrix.cmdHint': 'Mở bảng tra cứu nhanh 48 mã CAS & công thức',

      /* Hero 4-Stat Ribbon */
      'stat.1.val': '48',
      'stat.1.unit': 'SKU',
      'stat.1.label': 'Mã khí danh mục tiêu chuẩn & pha chế theo yêu cầu',
      'stat.2.val': '10–20',
      'stat.2.unit': 'Ngày',
      'stat.2.label': 'Tiến độ giao hàng toàn quốc, chủ động lịch kiểm định',
      'stat.3.val': '15–30%',
      'stat.3.unit': 'Tối ưu',
      'stat.3.label': 'Tiết kiệm chi phí so với khí chuẩn nhập khẩu truyền thống',
      'stat.4.val': '100%',
      'stat.4.unit': 'COA / MSDS',
      'stat.4.label': 'COA liên kết chuẩn NIST & bảng MSDS 16 mục chuẩn GHS',

      /* Section 2: Products (#products) */
      'prod.eyebrow': 'DANH MỤC 48 MÃ KHÍ & HỆ THỐNG TRA CỨU CAS',
      'prod.h2': 'Sản Phẩm Khí Nổi Bật',
      'prod.desc': 'Chọn nhóm sản phẩm hoặc nhập tên khí, công thức hóa học, mã SKU (ALT-01..ALT-48) hay số CAS (ví dụ: 7446-09-5, 7783-06-4, 10102-43-9) để tra cứu thông số kỹ thuật, chọn van giảm áp và tải bản mẫu COA / MSDS.',
      'prod.filterAll': 'Tất cả (48)',
      'prod.filterG1': 'Khí tinh khiết & ĐC (14)',
      'prod.filterG2': 'Chuẩn đơn nền N₂ (19)',
      'prod.filterG3': 'Nền Ar / He / SF₆ (4)',
      'prod.filterG4': 'Hỗn hợp 2–4 khí (11)',
      'prod.searchPlaceholder': 'Tìm theo tên khí, công thức (NO, SO2, SF6, CH4), SKU hoặc mã CAS (7727-37-9)...',
      'prod.viewGrid': 'Dạng thẻ',
      'prod.viewTable': 'Bảng kỹ thuật',
      'prod.expandAll': 'Xem tất cả 48 sản phẩm',
      'prod.collapseFeatured': 'Thu gọn về 12 mã tiêu biểu',
      'prod.showingPrefix': 'Đang hiển thị',
      'prod.showingOf': 'trên tổng số 48 mã khí danh mục',
      'prod.btnSpec': 'Thông số & COA/MSDS',
      'prod.btnQuote': 'Báo giá',
      'prod.featuredTag': 'TIÊU BIỂU',
      'prod.shelfUnit': 'tháng',
      'prod.tblStt': 'STT / SKU',
      'prod.tblName': 'Danh mục khí & Công thức',
      'prod.tblCas': 'Mã CAS thành phần',
      'prod.tblConc': 'Độ tinh khiết / Dải nồng độ',
      'prod.tblReg': 'Vỏ bình & Van giảm áp khuyến nghị',
      'prod.tblAction': 'Tài liệu / Báo giá',
      'prod.emptyTitle': 'Không tìm thấy mã khí khớp từ khóa',
      'prod.emptySub': 'Hãy thử tìm bằng mã CAS (VD: 7782-44-7), công thức (H2S, NO, SF6) hoặc đặt lại bộ lọc.',
      'prod.resetBtn': 'Hiển thị lại toàn bộ 48 mã khí',

      /* Cylinder Metallurgy Strip inside Section 2 */
      'cyl.badge': 'METALLURGY & CYLINDER ENGINEERING',
      'cyl.title': 'Hệ Vỏ Bình Nhôm Thụ Động Hóa AA6061 & Bình Thép Đúc Chịu Áp Cao',
      'cyl.desc': 'Lựa chọn đúng vật liệu vỏ bình quyết định trực tiếp đến độ ổn định nồng độ ppm của các khí hoạt tính (NO, NO₂, SO₂, H₂S, NH₃, CO) trong suốt vòng đời 12–24 tháng.',
      'cyl.alTitle': 'Hợp Kim Nhôm AA6061-T6 Thụ Động Hóa Nội Bề Mặt',
      'cyl.alSpec': 'Dung tích: 1L • 2L • 4L • 5L • 8L • 10L • 15L | Áp suất nạp: 100 – 150 bar',
      'cyl.alDesc': 'Bề mặt trong được đánh bóng và xử lý thụ động hóa đặc biệt, ngăn hiện tượng hấp phụ thành bình đối với khí chuẩn ppm và loại bỏ phản ứng tạo sắt/niken carbonyl đối với khí CO. Hỗ trợ thu hồi kiểm định & tái nạp vỏ bình tiết kiệm chi phí.',
      'cyl.stTitle': 'Thép Hợp Kim Đúc Liền Khối 34CrMo4 (Seamless Steel)',
      'cyl.stSpec': 'Dung tích: 10L • 40L • 47L | Áp suất nạp: 150 – 200 bar',
      'cyl.stDesc': 'Chuyên dụng cho khí tinh khiết lưu lượng lớn UHP 5.0–6.0 (N₂, Ar, He, O₂, H₂), khí cách điện trạm cao thế SF₆ và hệ thống giàn góp trung tâm (Manifold) phòng thí nghiệm hoặc nhà máy.',

      /* Section 3: Process (#process) */
      'proc.eyebrow': 'METROLOGY WORKFLOW & QUALITY ASSURANCE',
      'proc.h2': 'Quy Trình Kiểm Định & Nạp Khí Tiêu Chuẩn',
      'proc.desc': 'Mỗi bình khí chuẩn xuất xưởng trải qua 4 công đoạn kiểm soát đo lường khép kín nhằm đảm bảo tính liên kết chuẩn quốc tế và độ ổn định nồng độ dài hạn.',
      'proc.playLabel': 'Khởi chạy mô phỏng 4 bước kiểm định phòng Lab',
      'proc.videoCaption': 'MÔ PHỎNG TƯƠNG TÁC QUY TRÌNH NẠP GRAVIMETRIC ISO 6142-1 & SẮC KÝ GC',
      'proc.s1Title': 'Hút Chân Không Cao < 10⁻³ mbar & Thụ Động Hóa Bình Nhôm',
      'proc.s1Desc': 'Sấy gia nhiệt kết hợp hút chân không sâu dưới 10⁻³ mbar loại bỏ hoàn toàn hơi ẩm bám thành bình; xử lý thụ động hóa bề mặt trong bình nhôm AA6061 chống hấp phụ cấu tử ppm.',
      'proc.s2Title': 'Pha Trộn Trọng Lượng Chính Xác Cao Theo ISO 6142-1',
      'proc.s2Desc': 'Định lượng từng cấu tử khí trên cân khối lượng so sánh độ phân giải vi lượng chuẩn sơ cấp ISO 6142-1, sau đó lăn trộn đồng nhất pha khí hoàn toàn.',
      'proc.s3Title': 'Phân Tích Sắc Ký GC-TCD / GC-FID / FTIR & Cấp COA Liên Kết NIST',
      'proc.s3Desc': 'Kiểm chứng độc lập từng bình trên hệ thống GC-TCD, GC-FID, PDHID, CLD và FTIR vận hành theo chuẩn ISO/IEC 17025 & ISO 17034, xuất chứng chỉ COA ghi rõ độ không đảm bảo đo mở rộng (k=2).',
      'proc.s4Title': 'Kiểm Định Độ Kín Van, Niêm Phong GHS & Nhắc Lịch Tái Hiệu Chuẩn',
      'proc.s4Desc': 'Dò rò rỉ chân không đầu van CGA/DIN, chụp mũ bảo vệ, dán nhãn GHS kèm MSDS 16 mục và kích hoạt lịch nhắc khách hàng đặt khí mới trước hạn 30–45 ngày.',

      /* Section 4: Solutions (#solutions) */
      'sol.eyebrow': 'GIẢI PHÁP THEO NGÀNH CÔNG NGHIỆP',
      'sol.h2': 'Giải Pháp Khí Chuyên Biệt',
      'sol.desc': 'Tư vấn đồng bộ từ công thức khí nền, dung tích bình nhôm/thép đến chủng loại van giảm áp Inox SS316L hoặc Đồng thau tương thích thiết bị đầu cuối.',
      'sol.c1Tag': 'ANALYTICAL & CLEANROOM R&D',
      'sol.c1Title': 'Phòng Thí Nghiệm Phân Tích & R&D',
      'sol.c1Desc': 'Cung cấp nguồn khí mang siêu tinh khiết UHP 5.0–6.0 (He, Ar, N₂, H₂, Air Zero) và hỗn hợp chuẩn sắc ký đảm bảo đường nền phẳng tuyệt đối, kéo dài tuổi thọ cột mao quản và đầu dò MS/ECD/ICP.',
      'sol.c1B1': 'Khí mang Helium 6.0, Argon 5.0, Nitrogen 5.5 kiểm soát ẩm & O₂ < 0.5–1 ppm',
      'sol.c1B2': 'Chuẩn đa cấu tử Hydrocarbon C1–C6, VOCs và DGA dầu máy biến áp',
      'sol.c1B3': 'Tư vấn van giảm áp màng hàn Inox SS316L chống khuếch tán tạp chất khí quyển',
      'sol.c1Btn': 'Xem nhóm khí UHP Phòng Lab',

      'sol.c2Tag': 'ENVIRONMENTAL CEMS & AQMS',
      'sol.c2Title': 'Quan Trắc & Hiệu Chuẩn Thiết Bị CEMS',
      'sol.c2Desc': 'Danh mục chuẩn Zero và Span chuyên dụng (NO, NO₂, SO₂, CO, O₂, NH₃) giúp hệ thống quan trắc khí thải tự động liên tục vận hành chính xác, đáp ứng yêu cầu kiểm tra định kỳ RATA/CGA.',
      'sol.c2B1': 'Tổ hợp tích hợp 3–4 khí CEMS trong 1 bình nhôm giúp tiết kiệm 60% không gian tủ bình',
      'sol.c2B2': 'Độ ổn định nồng độ 12–24 tháng kèm chứng chỉ COA liên kết chuẩn quốc tế NIST',
      'sol.c2B3': 'Nhắc lịch tái cung ứng trước 30–45 ngày đảm bảo trạm CEMS không gián đoạn dữ liệu',
      'sol.c2Btn': 'Xem nhóm khí chuẩn CEMS',

      'sol.c3Tag': 'HEAVY INDUSTRY, POWER & HSE',
      'sol.c3Title': 'Nhà Máy, Điện Lực Cao Thế & An Toàn HSE',
      'sol.c3Desc': 'Đáp ứng tiêu chuẩn khắt khe cho trạm biến áp GIS 110kV–500kV, hệ thống hiệu chuẩn máy đo khí độc cầm tay HSE 4-khí và khí đặc chủng cho sản xuất bán dẫn, luyện kim, hóa dầu.',
      'sol.c3B1': 'Khí SF₆ đạt chuẩn IEC 60376 & khí chuẩn SO₂ trên nền SF₆ thật kiểm tra máy cắt cao thế',
      'sol.c3B2': 'Bình nhôm nhẹ 1L–10L hỗn hợp 4-khí (CH₄/O₂/CO/H₂S) tương thích mọi trạm Auto-Docking',
      'sol.c3B3': 'Cung cấp đầy đủ hồ sơ MSDS 16 mục chuẩn GHS phục vụ đánh giá an toàn nhà máy',
      'sol.c3Btn': 'Xem nhóm khí HSE & Đặc chủng',

      /* Section 5: Advantages & Comparison (#advantages) */
      'adv.eyebrow': 'LỢI THẾ VẬN HÀNH & KINH TẾ KỸ THUẬT',
      'adv.h2': 'Ưu Điểm Vượt Trội',
      'adv.desc': 'Giải quyết triệt để bài toán chờ đợi nhập khẩu kéo dài và rủi ro suy giảm hạn dùng khí chuẩn hoạt tính trên đường vận chuyển quốc tế.',
      'adv.b1Metric': '10 – 20 Ngày',
      'adv.b1Title': 'Chủ Động Tiến Độ Giao Hàng Toàn Quốc',
      'adv.b1Desc': 'Rút ngắn hơn một nửa thời gian chờ so với đơn hàng nhập khẩu lẻ 6–12 tuần, giữ trọn vẹn thời hạn sử dụng thực tế của bình khí khi tới tay kỹ sư hiện trường.',
      'adv.b2Metric': '15% – 30%',
      'adv.b2Title': 'Tối Ưu Chi Phí & Hỗ Trợ Tái Nạp Vỏ Bình Nhôm',
      'adv.b2Desc': 'Tiết kiệm đáng kể ngân sách vận hành thường niên nhờ tối ưu chuỗi logistics hóa chất nguy hiểm và chương trình kiểm định, hút chân không tái nạp vỏ bình nhôm đạt chuẩn.',
      'adv.b3Metric': 'ppm → % mol',
      'adv.b3Title': 'Pha Trộn Linh Hoạt Theo Đúng Dải Đo Thực Tế',
      'adv.b3Desc': 'Thiết kế nồng độ chính xác theo ngưỡng Full-Scale (20% / 50% / 80% FS) của từng đầu phân tích CEMS, GC hoặc cảm biến HSE thay vì bị bó buộc vào công thức cố định.',
      'adv.b4Metric': '100% NIST & GHS',
      'adv.b4Title': 'Hồ Sơ COA / MSDS Minh Bạch & Tư Vấn Van SS316L',
      'adv.b4Desc': 'Mỗi bình đi kèm COA riêng biệt theo số Serial, bảng dữ liệu an toàn MSDS 16 mục chuẩn GHS và hướng dẫn chọn đúng van giảm áp Inox SS316L hay Đồng thau C36000.',

      'cmp.title': 'Bảng Đối Chiếu Giải Pháp Cung Ứng Khí Chuẩn',
      'cmp.colCriteria': 'Tiêu chí kỹ thuật & Vận hành',
      'cmp.colAltara': 'Altara Gas Solutions',
      'cmp.colImport': 'Khí chuẩn nhập khẩu truyền thống',
      'cmp.r1C': 'Thời gian giao hàng tiêu chuẩn',
      'cmp.r1A': '10 – 20 ngày làm việc trên toàn quốc',
      'cmp.r1I': '6 – 12 tuần (phụ thuộc tàu biển & thủ tục hàng nguy hiểm)',
      'cmp.r2C': 'Hạn sử dụng thực tế còn lại khi nhận hàng',
      'cmp.r2A': 'Đạt ~95% – 100% chu kỳ ổn định (12 – 24 tháng)',
      'cmp.r2I': 'Thường hao hụt 2 – 3 tháng lưu kho và vận chuyển đường biển',
      'cmp.r3C': 'Chi phí đầu tư & Tái sử dụng vỏ bình nhôm',
      'cmp.r3A': 'Tối ưu 15% – 30% chi phí; hỗ trợ thu hồi kiểm định & tái nạp vỏ bình',
      'cmp.r3I': 'Chi phí vận chuyển DG cao; hầu hết phải hủy vỏ bình sau khi dùng hết',
      'cmp.r4C': 'Tùy biến dải nồng độ pha trộn đặc thù',
      'cmp.r4A': 'Linh hoạt từ mức ppm đến % trên nền N₂, Ar, He, Air, SF₆ theo yêu cầu',
      'cmp.r4I': 'Phụ thuộc mã có sẵn hoặc áp phí MOQ cao cho công thức riêng',
      'cmp.r5C': 'Liên kết chuẩn đo lường & Hỗ trợ kỹ thuật hiện trường',
      'cmp.r5A': 'ISO/IEC 17025 • ISO 17034 • COA NIST, tư vấn trực tiếp van CGA/DIN & SS316L',
      'cmp.r5I': 'Đạt chuẩn quốc tế nhưng phản hồi hỗ trợ kỹ thuật & đổi trả chậm',

      /* Section 6: Testimonials (#testimonials) */
      'test.eyebrow': 'ĐÁNH GIÁ THỰC TẾ TỪ ĐỘI NGŨ KỸ THUẬT B2B',
      'test.h2': 'Trải Nghiệm Của Khách Hàng',
      'test.desc': 'Ghi nhận từ các kỹ sư trưởng quan trắc môi trường, quản lý phòng thí nghiệm phân tích và giám sát an toàn HSE tại các tổ hợp công nghiệp.',
      'test.q1': '“Việc chuyển sang tổ hợp bình nhôm 3-khí NO + CO + SO₂ nền N₂ giúp đội vận hành CEMS của chúng tôi giảm số lượng bình trong shelter đi một nửa. Kết quả kiểm tra tuyến tính định kỳ ổn định trong ngưỡng ±1.5%, đặc biệt thời gian giao hàng chỉ khoảng 2 tuần giúp nhà máy không còn lo đứt quãng chuẩn Auto-Cal.”',
      'test.a1Role': 'Kỹ Sư Trưởng Hệ Thống Quan Trắc CEMS',
      'test.a1Sector': 'Khối Nhà Máy Xi Măng & Nhiệt Điện Công Nghiệp',
      'test.q2': '“Độ sạch của khí mang Helium 6.0 và Nitrogen 5.5 thể hiện rất rõ trên đường nền sắc ký khối phổ GC-MS: nhiễu nền thấp, không xuất hiện peak ẩm hay hydrocarbon lạ. Hồ sơ COA ghi đầy đủ độ không đảm bảo đo (k=2) đáp ứng trọn vẹn đợt đánh giá giám sát ISO/IEC 17025 của phòng thí nghiệm.”',
      'test.a2Role': 'Trưởng Phòng Thí Nghiệm Phân Tích & QA/QC',
      'test.a2Sector': 'Trung Tâm Kiểm Nghiệm Độc Lập & Nghiên Cứu Vật Liệu',
      'test.q3': '“Đội ngũ kỹ thuật tư vấn rất chuẩn xác về tương thích vật liệu: toàn bộ các bình H₂S, NH₃ và 4-khí HSE đều được cấu hình van giảm áp Inox SS316L đúng chuẩn ren C10 và CGA 660, khắc phục hoàn toàn tình trạng kẹt van và sai lệch nồng độ do ăn mòn van đồng trước đây.”',
      'test.a3Role': 'Giám Sát Thiết Bị Đo Lường & An Toàn HSE',
      'test.a3Sector': 'Tổ Hợp Xử Lý Khí, Hóa Dầu & Kho Cảng Năng Lượng',

      /* Section 7: Projects (#projects) */
      'proj.eyebrow': 'NĂNG LỰC TRIỂN KHAI THỰC TẾ ĐA NGÀNH',
      'proj.h2': 'Dự Án Tiêu Biểu Đã Thực Hiện',
      'proj.desc': 'Các mô hình cung ứng khí tinh khiết, khí chuẩn hiệu chuẩn và giải pháp điều áp chuyên dụng đã triển khai hiệu quả trên toàn quốc.',
      'proj.p1Tag': 'KHU CÔNG NGHIỆP & CÔNG NGHỆ CAO',
      'proj.p1Title': 'Chuỗi Cung Ứng Khí Tinh Khiết UHP Cho Tổ Hợp Nhà Máy KCN & Công Nghệ Cao',
      'proj.p1Desc': 'Thiết lập lịch cung ứng định kỳ khí Argon 5.0, Nitrogen 5.5, Helium 5.0–6.0 và Hydrogen 5.0 phục vụ dây chuyền kiểm tra chất lượng bán dẫn, hàn chính xác và quang phổ kim loại.',
      'proj.p1Spec': 'Cấu hình: Bình 40L/47L Seamless Steel & Van giảm áp màng SS316L hai cấp',

      'proj.p2Tag': 'QUAN TRẮC KHÍ THẢI TỰ ĐỘNG CEMS',
      'proj.p2Title': 'Đồng Bộ Khí Chuẩn Zero & Span Cho Hệ Thống Trạm Quan Trắc CEMS Liên Tuyến',
      'proj.p2Desc': 'Cung cấp trọn bộ bình nhôm AA6061 chứa N₂ Zero Gas và các tổ hợp NO/NO₂/SO₂/CO/O₂ kèm cơ chế nhắc lịch tái nạp tự động trước 45 ngày cho mạng lưới ống khói công nghiệp.',
      'proj.p2Spec': 'Cấu hình: Bình nhôm 8L/10L AA6061 + Regulator Inox SS316L có cổng Purge',

      'proj.p3Tag': 'VIỆN NGHIÊN CỨU & ĐO LƯỜNG KHÍ XẢ',
      'proj.p3Title': 'Cung Cấp Hỗn Hợp Khí Chuẩn Đa Cấu Tử Cho Viện Đo Lường & Thử Nghiệm Khí Xả',
      'proj.p3Desc': 'Pha trộn trọng lượng ISO 6142-1 các dải chuẩn Propane, CO, CO₂, NOₓ và Hydrocarbon C1–C6 có độ không đảm bảo đo ±1.0% (k=2) cho băng thử động cơ và phòng sắc ký chuẩn.',
      'proj.p3Spec': 'Cấu hình: Chuẩn Gravimetric ISO 6142-1 kèm COA liên kết chuẩn NIST',

      'proj.p4Tag': 'ĐIỆN LỰC CAO THẾ GIS & HÓA CHẤT',
      'proj.p4Title': 'Giải Pháp Khí SF₆ IEC 60376 & Chuẩn An Toàn 4-Khí Cho Trạm Biến Áp Cao Thế & Nhà Máy Hóa Chất',
      'proj.p4Desc': 'Triển khai khí cách điện SF₆ tinh khiết, bình chuẩn chẩn đoán SO₂ trên nền SF₆ cho trạm GIS 220kV/500kV kết hợp bình chuẩn 4-khí HSE phục vụ trạm Auto-Docking toàn nhà máy.',
      'proj.p4Spec': 'Cấu hình: SF₆ 99.999% + SO₂/SF₆ 4L Al & 4-Gas HSE C10/CGA 660',

      /* Section 8: Insights (#insights) */
      'ins.eyebrow': 'CẨM NANG KỸ THUẬT ĐO LƯỜNG & AN TOÀN HÓA CHẤT',
      'ins.h2': 'Kiến Thức Khí Chuẩn & An Toàn MSDS',
      'ins.desc': 'Tài liệu hướng dẫn thực hành tốt dành cho kỹ sư vận hành trạm CEMS, kiểm định viên phòng Lab sắc ký và cán bộ an toàn HSE.',
      'ins.readBtn': 'Đọc tài liệu chi tiết',
      'ins.a1Tag': 'HƯỚNG DẪN CEMS • 6 PHÚT ĐỌC',
      'ins.a1Title': 'Quy Trình Hiệu Chuẩn Zero / Span Trạm CEMS & Kỹ Thuật Xả Purge Chống Ẩm Đường Ống',
      'ins.a1Excerpt': 'Cách chọn dải nồng độ 80% Full-Scale, quy trình đuổi khí không khí chết trong đầu van giảm áp để ngăn NO bị oxy hóa thành NO₂ và bảo vệ buồng đo quang học.',
      'ins.a2Tag': 'VẬT LIỆU VAN ĐIỀU ÁP • 5 PHÚT ĐỌC',
      'ins.a2Title': 'Cách Chọn Van Giảm Áp Inox SS316L vs Đồng Thau C36000 Theo Từng Nhóm Khí Hoạt Tính',
      'ins.a2Excerpt': 'Vì sao dùng van Đồng thau cho khí H₂S, SO₂, NO, NH₃ gây sai số hấp phụ tới 30% ở dải ppm và nguyên tắc phân biệt màng ngăn Inox SS316L với màng cao su Neoprene.',
      'ins.a3Tag': 'AN TOÀN GHS & BẢO QUẢN • 5 PHÚT ĐỌC',
      'ins.a3Title': 'Quy Tắc Duy Trì Áp Suất Dư 3–5 Bar Bình Nhôm AA6061 & Cách Đọc Nhanh MSDS 16 Mục',
      'ins.a3Excerpt': 'Hướng dẫn neo giữ bình khí nén, ngưỡng nhiệt độ điểm sương đối với hỗn hợp Hydrocarbon nặng và ý nghĩa các mã cảnh báo nguy hại GHS02–GHS09.',

      /* Section 9: FAQ (#faq) */
      'faq.eyebrow': 'GIẢI ĐÁP KỸ THUẬT & THƯƠNG MẠI',
      'faq.h2': 'Câu Hỏi Kỹ Thuật Thường Gặp',
      'faq.desc': 'Tổng hợp các thông tin quan trọng nhất về hạn ổn định nồng độ, tái nạp vỏ bình nhôm, độ không đảm bảo đo và tiêu chuẩn đầu van.',

      /* Section 10: Footer & Quick Inquiry (#contact) */
      'foot.tagline': 'Đơn vị chuyên sâu cung cấp 48 danh mục khí tinh khiết UHP, khí chuẩn đơn và hỗn hợp khí chuẩn đa thành phần liên kết chuẩn quốc tế cho phòng thí nghiệm, trạm quan trắc CEMS và nhà máy công nghiệp.',
      'foot.coverageLabel': 'Phạm vi cung ứng',
      'foot.coverageVal': 'Hệ thống Cung ứng & Kho Lưu trữ Hóa chất Đạt chuẩn Toàn quốc',
      'foot.catTitle': 'Nhóm Danh Mục Khí (48 SKU)',
      'foot.quickTitle': 'Điều Hướng Nhanh',
      'foot.formBadge': 'CHẾ ĐỘ BẢN DEMO TƯƠNG TÁC',
      'foot.formTitle': 'Gửi Yêu Cầu Tư Vấn & Báo Giá Nhanh',
      'foot.formDesc': 'Nhập cấu hình khí cần báo giá — hệ thống Demo sẽ tổng hợp phiếu thông số kỹ thuật chuẩn để bạn kết nối ngay qua Email, Zalo hoặc Hotline.',
      'foot.fName': 'Họ tên & Đơn vị / Phòng ban',
      'foot.fPhone': 'Số điện thoại / Zalo liên hệ',
      'foot.fGas': 'Mã khí, số CAS hoặc nồng độ yêu cầu',
      'foot.fNamePh': 'VD: Kỹ sư Minh — Phòng Thiết bị CEMS',
      'foot.fPhonePh': 'VD: 09xx xxx xxx',
      'foot.fGasPh': 'VD: ALT-41 (NO/CO/SO2 nền N2) bình nhôm 8L...',
      'foot.fSubmit': 'Tạo phiếu yêu cầu báo giá (Demo)',
      'foot.copyright': '© 2026 Altara Gas Solutions. Bảo lưu mọi quyền. Bản giao diện Demo kỹ thuật — Tuân thủ tiêu chuẩn an toàn thông tin & hóa chất GHS.',

      /* Floating Dock */
      'dock.call': 'Gọi kỹ thuật: 0789 843 819',
      'dock.zalo': 'Chat Zalo: 0789 843 819',
      'dock.search': 'Tra nhanh CAS (Ctrl+K)',

      /* Modals */
      'modal.close': 'Đóng',
      'sku.tabSpec': 'Thông số đo lường & Vật liệu',
      'sku.components': 'Thành phần hóa học & Mã định danh CAS',
      'sku.colComp': 'Cấu tử',
      'sku.colCas': 'Số CAS',
      'sku.colRange': 'Dải tinh khiết / Nồng độ chuẩn',
      'sku.uncertainty': 'Độ không đảm bảo đo',
      'sku.balance': 'Khí nền & Kiểm soát tạp chất',
      'sku.cylinders': 'Tùy chọn dung tích bình',
      'sku.alloy': 'Vật liệu vỏ bình',
      'sku.pressure': 'Áp suất nạp tiêu chuẩn',
      'sku.valve': 'Chuẩn ren đầu van',
      'sku.regulator': 'Van giảm áp khuyến nghị',
      'sku.shelfLife': 'Thời hạn ổn định (Shelf-life)',
      'sku.method': 'Phương pháp phân tích chứng nhận',
      'sku.safety': 'Phân loại an toàn hóa chất GHS & Mã UN',
      'sku.apps': 'Ứng dụng kỹ thuật trọng tâm',
      'sku.btnCoa': 'Xem / Tải COA Mẫu (ISO 17025 / NIST)',
      'sku.btnMsds': 'Xem / Tải MSDS 16 Mục (Chuẩn GHS)',
      'sku.btnQuote': 'Cấu hình báo giá mã khí này',

      /* Command Palette Modal (Ctrl+K) */
      'cmd.title': 'Tra Cứu Nhanh 48 Mã Khí, Công Thức & Số CAS',
      'cmd.placeholder': 'Nhập số CAS (7782-44-7, 7446-09-5...), công thức (SF6, H2S, NO) hoặc mã ALT-...',
      'cmd.popular': 'Gợi ý tra cứu phổ biến:',
      'cmd.hint': 'Nhấn ESC để đóng • Click vào kết quả để mở bảng thông số kỹ thuật, COA & MSDS',

      /* Demo Quote Modal */
      'qmod.badge': 'CHẾ ĐỘ BẢN DEMO — INTERACTIVE RFQ CONFIGURATOR',
      'qmod.title': 'Cấu Hình Yêu Cầu Báo Giá Kỹ Thuật (RFQ)',
      'qmod.sub': 'Bản xem trước tương tác (không lưu dữ liệu lên máy chủ ngoài): cấu hình thông số bình & van giảm áp để tạo nội dung yêu cầu báo giá chuẩn xác.',
      'qmod.skuLabel': 'Chọn danh mục khí chuẩn / khí tinh khiết (48 SKU)',
      'qmod.concLabel': 'Nồng độ / Cấp độ tinh khiết mong muốn',
      'qmod.concPh': 'VD: NO 200 ppm, CO 500 ppm, SO2 200 ppm nền N2 (hoặc UHP 5.0)',
      'qmod.cylLabel': 'Dung tích & Vật liệu vỏ bình',
      'qmod.qtyLabel': 'Số lượng bình dự kiến',
      'qmod.regLabel': 'Tùy chọn kèm Van giảm áp (Regulator)',
      'qmod.regNone': 'Chỉ đặt bình khí (Đã có sẵn van giảm áp tương thích)',
      'qmod.regSS': 'Kèm Van giảm áp 100% Inox SS316L hai cấp (Khuyến nghị cho khí ăn mòn / ppm)',
      'qmod.regBrass': 'Kèm Van giảm áp Đồng thau mạ Chrome màng SS316L (Cho khí trơ / UHP)',
      'qmod.regFlow': 'Kèm Van Fixed-Flow 0.5 LPM / Demand-Flow Inox SS316L (Cho máy đo cầm tay HSE)',
      'qmod.contactName': 'Tên người liên hệ & Bộ phận',
      'qmod.contactPhone': 'Số điện thoại / Zalo',
      'qmod.contactEmail': 'Email nhận báo giá & COA mẫu',
      'qmod.generateBtn': 'Tổng hợp phiếu cấu hình báo giá',
      'qmod.previewTitle': 'Phiếu Tóm Tắt Cấu Hình Kỹ Thuật (Demo Preview)',
      'qmod.sendMail': 'Mở Email gửi sale@altara.com.vn',
      'qmod.sendZalo': 'Gửi qua Zalo 0789 843 819',
      'qmod.callNow': 'Gọi Hotline 0789 843 819',
      'qmod.copyBtn': 'Sao chép nội dung phiếu',
      'qmod.copied': 'Đã sao chép!'
    },

    en: {
      /* Meta & Top Navigation */
      'meta.title': 'Altara Gas Solutions | International-Standard Calibration & Industrial Gases',
      'nav.brandSub': 'PRECISION GAS & METROLOGY',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.aboutProcess': 'ISO Gravimetric Blending & Verification',
      'nav.aboutAdv': 'Key Advantages & Benchmark Comparison',
      'nav.aboutReviews': 'Field Engineer Testimonials',
      'nav.products': 'Products (48)',
      'nav.prodAll': 'Browse All 48 Gas SKUs & CAS Registry',
      'nav.solutions': 'Solutions',
      'nav.sol1': 'Analytical Laboratories & R&D',
      'nav.sol2': 'CEMS Stack Monitoring & Calibration',
      'nav.sol3': 'Industrial Plants, Power & HSE',
      'nav.projects': 'Projects',
      'nav.proj1': 'Industrial & High-Tech Manufacturing Parks',
      'nav.proj2': 'Automated CEMS Monitoring Networks',
      'nav.proj3': 'Metrology Institutes & Emission Test Labs',
      'nav.proj4': 'High-Voltage SF₆ GIS Substations & Chemical',
      'nav.news': 'Insights',
      'nav.newsGuides': 'Calibration Guides & MSDS Safety',
      'nav.newsFaq': 'Technical FAQ',
      'nav.contact': 'Contact',
      'nav.searchBtn': 'CAS Lookup',
      'nav.quoteBtn': 'Request Quote',

      /* Hero Section (#home) */
      'hero.eyebrow': 'ISO/IEC 17025 • ISO 17034 • NIST-TRACEABLE METROLOGY',
      'hero.h1': 'International-Standard Calibration & Specialty Industrial Gas Solutions',
      'hero.subtitle': 'Complete 48-SKU portfolio spanning UHP 5.0–6.0 pure gases, single-component standards, and ISO 6142-1 gravimetric multi-gas mixtures in passivated AA6061 aluminum cylinders — engineered with 10–20 day nationwide delivery for CEMS, chromatography labs, and HSE safety.',
      'hero.check1': '±1% – ±2% expanded analytical uncertainty (k=2) with NIST-traceable COA',
      'hero.check2': 'Passivated AA6061-T6 aluminum cylinders ensuring 12–24 month reactive-gas stability',
      'hero.check3': '10–20 day nationwide lead time & 15–30% cost savings vs. traditional overseas imports',
      'hero.ctaCatalog': 'Explore All 48 Gas SKUs',
      'hero.ctaQuote': 'Configure Technical RFQ',
      'hero.slide1Tag': 'SLIDE 01 / AA6061 PASSIVATED CYLINDERS & SS316L REGULATORS',
      'hero.slide2Tag': 'SLIDE 02 / GC-MS ANALYTICAL LAB & UHP DISTRIBUTION PANELS',

      /* Hero Live Telemetry Matrix */
      'matrix.badge': 'LIVE GAS MATRIX TELEMETRY',
      'matrix.title': 'Quick Application Matrix Selector',
      'matrix.sub': 'Select an application to filter matching SKUs & CAS specs:',
      'matrix.m1Title': 'CEMS Stack Emission Calibration',
      'matrix.m1Spec': 'NO • NO₂ • SO₂ • CO • O₂ / N₂ | ±1.5% (k=2)',
      'matrix.m2Title': 'GC-MS / ICP Carrier & Detector Gases',
      'matrix.m2Spec': 'He 6.0 • Ar 5.0 • N₂ 5.5 • H₂ 5.0 | UHP Grade',
      'matrix.m3Title': 'HSE 4-Gas Confined-Space Monitors',
      'matrix.m3Spec': 'CH₄ (50% LEL) + O₂ (18%) + CO + H₂S / N₂',
      'matrix.m4Title': 'High-Voltage SF₆ GIS Switchgear',
      'matrix.m4Spec': 'IEC 60376 Pure SF₆ & SO₂ / SF₆ Fault Standard',
      'matrix.m5Title': 'Certified Zero Baseline Gases',
      'matrix.m5Spec': 'N₂ Zero & Synthetic Air (THC < 0.1 ppm)',
      'matrix.cmdHint': 'Open global 48-SKU CAS & formula lookup palette',

      /* Hero 4-Stat Ribbon */
      'stat.1.val': '48',
      'stat.1.unit': 'SKUs',
      'stat.1.label': 'Standard & custom-blended gas formulations',
      'stat.2.val': '10–20',
      'stat.2.unit': 'Days',
      'stat.2.label': 'Predictable nationwide delivery for audit schedules',
      'stat.3.val': '15–30%',
      'stat.3.unit': 'Savings',
      'stat.3.label': 'Optimized TCO vs. traditional imported calibration gases',
      'stat.4.val': '100%',
      'stat.4.unit': 'COA / MSDS',
      'stat.4.label': 'NIST-traceable COA & 16-section GHS Safety Data Sheet',

      /* Section 2: Products (#products) */
      'prod.eyebrow': '48-SKU MASTER REGISTRY & CAS ENGINE',
      'prod.h2': 'Featured & Complete Gas Catalog',
      'prod.desc': 'Filter by product group or search instantly by gas name, chemical formula, SKU (ALT-01..ALT-48), or any component CAS number (e.g., 7446-09-5, 7783-06-4, 10102-43-9) to inspect specs and generate printable COA / MSDS documents.',
      'prod.filterAll': 'All SKUs (48)',
      'prod.filterG1': 'UHP Pure & Specialty (14)',
      'prod.filterG2': 'Single-Gas in N₂ (19)',
      'prod.filterG3': 'Ar / He / SF₆ Matrix (4)',
      'prod.filterG4': 'Multi-Gas 2–4 Mix (11)',
      'prod.searchPlaceholder': 'Search gas name, formula (NO, SO2, SF6, CH4), SKU, or CAS (7727-37-9)...',
      'prod.viewGrid': 'Card Grid',
      'prod.viewTable': 'Spec Table',
      'prod.expandAll': 'View All 48 Gas SKUs',
      'prod.collapseFeatured': 'Show 12 Featured SKUs',
      'prod.showingPrefix': 'Showing',
      'prod.showingOf': 'of 48 certified gas SKUs',
      'prod.btnSpec': 'Specs & COA/MSDS',
      'prod.btnQuote': 'Quote',
      'prod.featuredTag': 'FEATURED',
      'prod.shelfUnit': 'months',
      'prod.tblStt': 'No. / SKU',
      'prod.tblName': 'Gas Designation & Formula',
      'prod.tblCas': 'Component CAS Numbers',
      'prod.tblConc': 'Purity / Concentration Range',
      'prod.tblReg': 'Cylinder & Recommended Regulator',
      'prod.tblAction': 'Docs / RFQ',
      'prod.emptyTitle': 'No matching gas SKU found',
      'prod.emptySub': 'Try searching by CAS number (e.g. 7782-44-7), formula (H2S, NO, SF6), or reset filters.',
      'prod.resetBtn': 'Reset & Show All 48 SKUs',

      /* Cylinder Metallurgy Strip inside Section 2 */
      'cyl.badge': 'METALLURGY & CYLINDER ENGINEERING',
      'cyl.title': 'Passivated AA6061 Aluminum vs. High-Pressure Seamless Steel Cylinders',
      'cyl.desc': 'Selecting the right cylinder metallurgy directly governs ppm-level concentration stability for reactive species (NO, NO₂, SO₂, H₂S, NH₃, CO) across their 12–24 month shelf life.',
      'cyl.alTitle': 'Internal-Passivated AA6061-T6 Aluminum Cylinders',
      'cyl.alSpec': 'Capacities: 1L • 2L • 4L • 5L • 8L • 10L • 15L | Fill Pressure: 100 – 150 bar',
      'cyl.alDesc': 'Proprietary internal polishing and chemical passivation eliminate wall adsorption of ppm reactive gases and prevent iron/nickel carbonyl formation in CO blends. Eligible for return inspection and eco-refilling.',
      'cyl.stTitle': '34CrMo4 High-Pressure Seamless Steel Cylinders',
      'cyl.stSpec': 'Capacities: 10L • 40L • 47L | Fill Pressure: 150 – 200 bar',
      'cyl.stDesc': 'Engineered for high-volume UHP 5.0–6.0 pure carrier gases (N₂, Ar, He, O₂, H₂), IEC 60376 SF₆ switchgear charging, and centralized laboratory or plant manifold supply.',

      /* Section 3: Process (#process) */
      'proc.eyebrow': 'METROLOGY WORKFLOW & QUALITY ASSURANCE',
      'proc.h2': 'Standardized Filling & Analytical Verification Process',
      'proc.desc': 'Every cylinder undergoes a strict 4-stage closed-loop metrological workflow ensuring international traceability and long-term ppm stability.',
      'proc.playLabel': 'Launch Interactive 4-Stage Metrology Walkthrough',
      'proc.videoCaption': 'INTERACTIVE WALKTHROUGH: ISO 6142-1 GRAVIMETRIC BLENDING & GC ASSAY',
      'proc.s1Title': 'High-Vacuum Baking (< 10⁻³ mbar) & AA6061 Passivation',
      'proc.s1Desc': 'Thermal vacuum bake-out below 10⁻³ mbar strips residual moisture from cylinder walls, followed by proprietary internal passivation for reactive ppm stability.',
      'proc.s2Title': 'ISO 6142-1 Primary Gravimetric Mass Blending',
      'proc.s2Desc': 'Each gas component is weighed directly on high-resolution mass comparators per ISO 6142-1, then mechanically homogenized to eliminate stratification.',
      'proc.s3Title': 'GC-TCD / GC-FID / FTIR Verification & NIST-Traceable COA',
      'proc.s3Desc': 'Independent analytical verification per ISO/IEC 17025 & ISO 17034 against NIST-traceable reference standards, issuing an individual COA with k=2 uncertainty.',
      'proc.s4Title': 'Helium/Vacuum Leak Integrity, GHS Labeling & 30–45 Day Renewal Alert',
      'proc.s4Desc': 'CGA/DIN valve leak verification, protective cap sealing, 16-section GHS MSDS attachment, and proactive 30–45 day pre-expiry replenishment reminders.',

      /* Section 4: Solutions (#solutions) */
      'sol.eyebrow': 'INDUSTRY-ENGINEERED GAS PROGRAMS',
      'sol.h2': 'Specialized Gas Solutions',
      'sol.desc': 'End-to-end engineering alignment across balance gas matrix, cylinder metallurgy, and SS316L vs. Brass pressure regulation.',
      'sol.c1Tag': 'ANALYTICAL & CLEANROOM R&D',
      'sol.c1Title': 'Analytical Laboratories & R&D Centers',
      'sol.c1Desc': 'Ultra-clean UHP 5.0–6.0 carrier gases (He, Ar, N₂, H₂, Zero Air) and chromatographic standards delivering ultra-low baseline noise and extended column/detector lifetimes.',
      'sol.c1B1': 'Helium 6.0, Argon 5.0 & Nitrogen 5.5 with trace H₂O & O₂ < 0.5–1 ppm',
      'sol.c1B2': 'C1–C6 hydrocarbon standards, VOC vapor blends & transformer DGA references',
      'sol.c1B3': 'Welded SS316L-diaphragm UHP regulators preventing atmospheric inward diffusion',
      'sol.c1Btn': 'Explore Lab & UHP Gases',

      'sol.c2Tag': 'ENVIRONMENTAL CEMS & AQMS',
      'sol.c2Title': 'CEMS Stack Monitoring & Analyzer Calibration',
      'sol.c2Desc': 'Certified Zero and Span standards (NO, NO₂, SO₂, CO, O₂, NH₃) engineered to keep continuous emission monitoring systems compliant during daily drift checks and RATA/CGA audits.',
      'sol.c2B1': 'Integrated 3–4 gas CEMS blends in 1 aluminum bottle cutting shelter space by 60%',
      'sol.c2B2': '12–24 month guaranteed shelf stability backed by NIST-traceable COA',
      'sol.c2B3': 'Automated 30–45 day replenishment alerts preventing CEMS data downtime',
      'sol.c2Btn': 'Explore CEMS Calibration Gases',

      'sol.c3Tag': 'HEAVY INDUSTRY, POWER & HSE',
      'sol.c3Title': 'Industrial Plants, High-Voltage GIS & HSE Safety',
      'sol.c3Desc': 'Mission-critical dielectric SF₆ for 110kV–500kV substations, portable 4-gas HSE bump-test mixtures, and high-purity corrosive specialty gases for manufacturing.',
      'sol.c3B1': 'IEC 60376 pure SF₆ & true SF₆-balance SO₂ fault-diagnostic standards',
      'sol.c3B2': 'Lightweight 1L–10L 4-gas HSE cylinders compatible with automated docking stations',
      'sol.c3B3': 'Complete 16-section GHS MSDS documentation for plant EHS compliance audits',
      'sol.c3Btn': 'Explore HSE & Specialty Gases',

      /* Section 5: Advantages & Comparison (#advantages) */
      'adv.eyebrow': 'OPERATIONAL & TECHNO-ECONOMIC ADVANTAGES',
      'adv.h2': 'Key Competitive Advantages',
      'adv.desc': 'Eliminating multi-month overseas shipping delays and shelf-life erosion for reactive calibration mixtures.',
      'adv.b1Metric': '10 – 20 Days',
      'adv.b1Title': 'Fast & Predictable Nationwide Lead Time',
      'adv.b1Desc': 'Cuts lead times by more than half compared to 6–12 week overseas DG shipments, preserving maximum usable cylinder shelf life upon arrival at your site.',
      'adv.b2Metric': '15% – 30%',
      'adv.b2Title': 'Cost Optimization & Aluminum Cylinder Refilling',
      'adv.b2Desc': 'Lowers annual calibration OPEX through streamlined hazardous-goods logistics and certified AA6061 aluminum cylinder inspection, evacuation, and refilling.',
      'adv.b3Metric': 'ppm → % mol',
      'adv.b3Title': 'Custom-Tailored Blending to Exact Analyzer Spans',
      'adv.b3Desc': 'Formulated precisely to 20%, 50%, or 80% Full-Scale of your CEMS bench, GC method, or HSE alarm setpoint rather than rigid catalog-only concentrations.',
      'adv.b4Metric': '100% NIST & GHS',
      'adv.b4Title': 'Serial-Matched COA / MSDS & Regulator Consulting',
      'adv.b4Desc': 'Every bottle ships with an individual NIST-traceable COA, 16-section GHS MSDS, and expert matching of SS316L vs. Brass CGA/DIN regulators.',

      'cmp.title': 'Calibration Gas Supply Benchmark Comparison',
      'cmp.colCriteria': 'Technical & Operational Criterion',
      'cmp.colAltara': 'Altara Gas Solutions',
      'cmp.colImport': 'Traditional Imported Calibration Gases',
      'cmp.r1C': 'Standard Delivery Lead Time',
      'cmp.r1A': '10 – 20 business days nationwide',
      'cmp.r1I': '6 – 12 weeks (subject to sea freight & DG customs clearance)',
      'cmp.r2C': 'Remaining Usable Shelf Life Upon Delivery',
      'cmp.r2A': '~95% – 100% of certified stability period (12 – 24 months)',
      'cmp.r2I': 'Typically loses 2 – 3 months in transit and bonded warehousing',
      'cmp.r3C': 'Total Cost & Aluminum Cylinder Sustainability',
      'cmp.r3A': '15% – 30% cost savings; supports certified cylinder return & refilling',
      'cmp.r3I': 'High DG freight surcharges; single-use disposal burden',
      'cmp.r4C': 'Custom Multi-Component Span Flexibility',
      'cmp.r4A': 'Custom ppm-to-% blending across N₂, Ar, He, Air & SF₆ matrices',
      'cmp.r4I': 'Restricted to stock blends or high MOQ surcharges for custom specs',
      'cmp.r5C': 'Metrological Traceability & Local Field Support',
      'cmp.r5A': 'ISO/IEC 17025 • ISO 17034 • NIST COA + direct CGA/DIN & SS316L support',
      'cmp.r5I': 'Internationally certified, but slow technical RMA & valve adapter support',

      /* Section 6: Testimonials (#testimonials) */
      'test.eyebrow': 'VERIFIED B2B FIELD FEEDBACK',
      'test.h2': 'Client Engineering Experiences',
      'test.desc': 'Perspectives from CEMS instrumentation leads, ISO 17025 laboratory managers, and industrial HSE supervisors.',
      'test.q1': '“Consolidating our daily CEMS span checks into 3-gas NO + CO + SO₂ aluminum cylinders cut shelter bottle clutter in half. Quarterly linearity audits consistently track within ±1.5%, and the 2-week delivery window keeps our automated calibration sequence uninterrupted.”',
      'test.a1Role': 'Lead CEMS Instrumentation Engineer',
      'test.a1Sector': 'Cement & Thermal Power Sector',
      'test.q2': '“The baseline purity on the Helium 6.0 and Nitrogen 5.5 cylinders shows immediately on our GC-MS total-ion chromatograms — zero moisture bleed or ghost hydrocarbon peaks. Every COA states expanded k=2 uncertainty cleanly for our ISO/IEC 17025 audits.”',
      'test.a2Role': 'QA/QC & Analytical Laboratory Manager',
      'test.a2Sector': 'Independent Testing & Materials Analysis Laboratory',
      'test.q3': '“Their metallurgy guidance solved a recurring drift issue for us: pairing H₂S, NH₃, and 4-gas HSE cylinders with proper SS316L C10 and CGA 660 regulators completely eliminated the copper corrosion and ppm adsorption losses we used to experience.”',
      'test.a3Role': 'HSE Instrumentation & Calibration Supervisor',
      'test.a3Sector': 'Gas Processing, Petrochemical & Energy Terminal Sector',

      /* Section 7: Projects (#projects) */
      'proj.eyebrow': 'SECTOR DEPLOYMENT TRACK RECORD',
      'proj.h2': 'Representative Sector Deployments',
      'proj.desc': 'Proven supply architectures spanning UHP carrier gases, CEMS environmental networks, emission metrology labs, and high-voltage substations.',
      'proj.p1Tag': 'INDUSTRIAL & HIGH-TECH PARKS',
      'proj.p1Title': 'UHP Carrier & Process Gas Supply for High-Tech Manufacturing Complexes',
      'proj.p1Desc': 'Scheduled delivery of Argon 5.0, Nitrogen 5.5, Helium 5.0–6.0, and Hydrogen 5.0 supporting semiconductor QC, precision welding, and metallurgical spark-OES.',
      'proj.p1Spec': 'Configuration: 40L/47L Seamless Steel & Dual-Stage SS316L-Diaphragm Panels',

      'proj.p2Tag': 'AUTOMATED CEMS MONITORING NETWORK',
      'proj.p2Title': 'Turnkey Zero & Multi-Gas Span Program for Continuous CEMS Stack Networks',
      'proj.p2Desc': 'Passivated AA6061 aluminum cylinders supplying N₂ Zero and NO/NO₂/SO₂/CO/O₂ blends paired with automated 45-day pre-expiry replenishment scheduling.',
      'proj.p2Spec': 'Configuration: 8L/10L AA6061 Aluminum + Purged SS316L Regulators',

      'proj.p3Tag': 'METROLOGY & EMISSION RESEARCH LABS',
      'proj.p3Title': 'High-Accuracy Gravimetric Gas Standards for Metrology & Exhaust Test Cells',
      'proj.p3Desc': 'ISO 6142-1 gravimetric Propane, CO, CO₂, NOx, and C1–C6 hydrocarbon reference blends certified to ±1.0% (k=2) for engine dynamometers and reference GCs.',
      'proj.p3Spec': 'Configuration: ISO 6142-1 Gravimetric Blends w/ NIST-Traceable COA',

      'proj.p4Tag': 'HIGH-VOLTAGE GIS & CHEMICAL PLANTS',
      'proj.p4Title': 'IEC 60376 SF₆ & 4-Gas HSE Program for High-Voltage Substations & Chemical Complexes',
      'proj.p4Desc': 'Deployment of dielectric SF₆, true SF₆-matrix SO₂ fault standards for 220kV/500kV GIS switchgear, and plant-wide 4-gas HSE docking-station calibration cylinders.',
      'proj.p4Spec': 'Configuration: 99.999% SF₆ + 4L Al SO₂/SF₆ & C10/CGA 660 4-Gas HSE',

      /* Section 8: Insights (#insights) */
      'ins.eyebrow': 'METROLOGY & CHEMICAL SAFETY KNOWLEDGE BASE',
      'ins.h2': 'Calibration Gas Guides & MSDS Safety',
      'ins.desc': 'Practical engineering references for CEMS operators, chromatography analysts, and EHS compliance officers.',
      'ins.readBtn': 'Read Technical Guide',
      'ins.a1Tag': 'CEMS PROTOCOL • 6 MIN READ',
      'ins.a1Title': 'CEMS Zero/Span Calibration Best Practices & Dry-Purge Techniques Against Moisture',
      'ins.a1Excerpt': 'Selecting 80% Full-Scale spans, purging dead-volume air from regulator bonnets to stop NO→NO₂ oxidation, and protecting optical benches.',
      'ins.a2Tag': 'REGULATOR METALLURGY • 5 MIN READ',
      'ins.a2Title': 'Selecting SS316L Stainless Steel vs. C36000 Brass Regulators for Reactive Gases',
      'ins.a2Excerpt': 'Why brass regulators cause up to 30% ppm adsorption drift on H₂S, SO₂, NO, and NH₃, and why welded SS316L diaphragms outperform elastomer seals.',
      'ins.a3Tag': 'GHS SAFETY & STORAGE • 5 MIN READ',
      'ins.a3Title': 'Maintaining 3–5 Bar Residual Pressure in AA6061 Cylinders & Decoding 16-Section MSDS',
      'ins.a3Excerpt': 'Positive-pressure backflow prevention, hydrocarbon dew-point storage temperatures, and interpreting GHS02–GHS09 hazard pictograms.',

      /* Section 9: FAQ (#faq) */
      'faq.eyebrow': 'TECHNICAL & COMMERCIAL Q&A',
      'faq.h2': 'Frequently Asked Technical Questions',
      'faq.desc': 'Key engineering answers on reactive-gas shelf life, aluminum cylinder refilling, k=2 uncertainty, and CGA/DIN valve matching.',

      /* Section 10: Footer & Quick Inquiry (#contact) */
      'foot.tagline': 'Specialized provider of 48 UHP pure gases, single-component standards, and NIST-traceable multi-gas calibration mixtures for laboratories, CEMS monitoring stations, and industrial plants.',
      'foot.coverageLabel': 'Supply Coverage',
      'foot.coverageVal': 'Nationwide Certified Supply & Chemical Storage Network',
      'foot.catTitle': 'Gas Categories (48 SKUs)',
      'foot.quickTitle': 'Quick Navigation',
      'foot.formBadge': 'INTERACTIVE DEMO MODE',
      'foot.formTitle': 'Quick Technical Consultation & RFQ',
      'foot.formDesc': 'Enter your required gas blend — Demo Mode compiles a clean technical RFQ summary ready to send via Email, Zalo, or Hotline.',
      'foot.fName': 'Full Name & Department / Facility',
      'foot.fPhone': 'Phone / Zalo Number',
      'foot.fGas': 'Gas SKU, CAS Number, or Target Blend',
      'foot.fNamePh': 'e.g. Alex Nguyen — CEMS Engineering',
      'foot.fPhonePh': 'e.g. 09xx xxx xxx',
      'foot.fGasPh': 'e.g. ALT-41 (NO/CO/SO2 in N2) 8L Aluminum...',
      'foot.fSubmit': 'Compile Demo RFQ Summary',
      'foot.copyright': '© 2026 Altara Gas Solutions. All rights reserved. Technical Demo Interface — Built to ISO Metrology & GHS Information Compliance.',

      /* Floating Dock */
      'dock.call': 'Call Engineering: 0789 843 819',
      'dock.zalo': 'Zalo Chat: 0789 843 819',
      'dock.search': 'CAS Search (Ctrl+K)',

      /* Modals */
      'modal.close': 'Close',
      'sku.tabSpec': 'Metrological & Material Specifications',
      'sku.components': 'Chemical Composition & CAS Registry',
      'sku.colComp': 'Component',
      'sku.colCas': 'CAS Number',
      'sku.colRange': 'Purity / Certified Range',
      'sku.uncertainty': 'Expanded Uncertainty',
      'sku.balance': 'Balance Matrix & Trace Control',
      'sku.cylinders': 'Cylinder Size Options',
      'sku.alloy': 'Cylinder Metallurgy',
      'sku.pressure': 'Standard Fill Pressure',
      'sku.valve': 'Valve Outlet Standard',
      'sku.regulator': 'Recommended Pressure Regulator',
      'sku.shelfLife': 'Certified Shelf Life',
      'sku.method': 'Certification Analytical Method',
      'sku.safety': 'GHS Hazard Classification & UN Number',
      'sku.apps': 'Primary Industrial & Lab Applications',
      'sku.btnCoa': 'View / Download Printable COA (ISO 17025 / NIST)',
      'sku.btnMsds': 'View / Download 16-Section GHS MSDS',
      'sku.btnQuote': 'Configure RFQ for This SKU',

      /* Command Palette Modal (Ctrl+K) */
      'cmd.title': 'Global 48-SKU Gas, Formula & CAS Command Palette',
      'cmd.placeholder': 'Type CAS number (7782-44-7, 7446-09-5...), formula (SF6, H2S, NO), or ALT-...',
      'cmd.popular': 'Popular quick lookups:',
      'cmd.hint': 'Press ESC to close • Click any SKU to inspect full specs, COA & GHS MSDS',

      /* Demo Quote Modal */
      'qmod.badge': 'DEMO PREVIEW MODE — INTERACTIVE RFQ CONFIGURATOR',
      'qmod.title': 'Configure Technical Request for Quotation (RFQ)',
      'qmod.sub': 'Interactive Demo Mode (zero external background tracking): configure cylinder size and regulator metallurgy to generate a structured RFQ ready for 1-click dispatch.',
      'qmod.skuLabel': 'Select Gas SKU (All 48 Certified Items)',
      'qmod.concLabel': 'Target Concentration / Purity Grade',
      'qmod.concPh': 'e.g. NO 200 ppm, CO 500 ppm, SO2 200 ppm in N2 (or UHP 5.0)',
      'qmod.cylLabel': 'Cylinder Volume & Metallurgy',
      'qmod.qtyLabel': 'Estimated Quantity (Cylinders)',
      'qmod.regLabel': 'Pressure Regulator Option',
      'qmod.regNone': 'Gas Cylinder Only (Compatible regulator already on site)',
      'qmod.regSS': 'Include Full SS316L Dual-Stage Regulator (Recommended for reactive / ppm gases)',
      'qmod.regBrass': 'Include Chrome-Brass w/ SS316L Diaphragm Regulator (For inert / UHP gases)',
      'qmod.regFlow': 'Include SS316L 0.5 LPM Fixed-Flow / Demand-Flow Regulator (For portable HSE monitors)',
      'qmod.contactName': 'Contact Name & Engineering Role',
      'qmod.contactPhone': 'Phone / Zalo Number',
      'qmod.contactEmail': 'Work Email for Quotation & Sample COA',
      'qmod.generateBtn': 'Generate Technical RFQ Summary',
      'qmod.previewTitle': 'Configured Technical RFQ Summary (Demo Preview)',
      'qmod.sendMail': 'Email to sale@altara.com.vn',
      'qmod.sendZalo': 'Chat on Zalo 0789 843 819',
      'qmod.callNow': 'Call Hotline 0789 843 819',
      'qmod.copyBtn': 'Copy RFQ Text',
      'qmod.copied': 'Copied!'
    }
  };

  /* 4-Stage Interactive Metrology Walkthrough Slides */
  var WALKTHROUGH_STAGES = [
    {
      step: '01',
      telemetry: 'VACUUM: 6.5 × 10⁻⁴ mbar | BAKE-OUT: 75°C | ALLOY: AA6061-T6 PASSIVATED',
      titleVi: 'Giai Đoạn 01 — Hút Chân Không Sâu < 10⁻³ mbar & Thụ Động Hóa Nội Bề Mặt',
      titleEn: 'Stage 01 — High-Vacuum Bake-Out (< 10⁻³ mbar) & Internal Passivation',
      descVi: 'Toàn bộ vỏ bình hợp kim nhôm AA6061-T6 được kiểm tra thủy lực, sấy gia nhiệt chân không sâu dưới 10⁻³ mbar nhằm bóc tách triệt để phân tử H₂O bám trên vi mao quản thành bình. Đối với các mã khí hoạt tính (NO, NO₂, SO₂, H₂S, NH₃), lớp thụ động hóa trơ hóa học ngăn hoàn toàn phản ứng hấp phụ làm tụt nồng độ ppm.',
      descEn: 'AA6061-T6 aluminum cylinders undergo hydrostatic verification and thermal vacuum bake-out below 10⁻³ mbar to desorb trace moisture monolayers. Proprietary chemical passivation seals active metal sites, preventing ppm wall adsorption for NO, NO₂, SO₂, H₂S, and NH₃.',
      metricsVi: ['Áp suất chân không đích: < 10⁻³ mbar', 'Điểm sương khí purge nền: < -75°C (< 1 ppm H₂O)', 'Tương thích van: CGA 660 / CGA 330 / C10 SS316L'],
      metricsEn: ['Target Evacuation Vacuum: < 10⁻³ mbar', 'Purge Baseline Dew Point: < -75°C (< 1 ppm H₂O)', 'Valve Integrity: CGA 660 / CGA 330 / C10 SS316L']
    },
    {
      step: '02',
      telemetry: 'STANDARD: ISO 6142-1 | MASS RESOLUTION: ±0.1 mg | HOMOGENIZATION: 360° ROLL',
      titleVi: 'Giai Đoạn 02 — Pha Trộn Trọng Lượng Sơ Cấp ISO 6142-1 & Lăn Đồng Nhất Pha',
      titleEn: 'Stage 02 — ISO 6142-1 Gravimetric Mass Blending & Rolling Homogenization',
      descVi: 'Từng cấu tử tinh khiết hoặc hỗn hợp mẹ (Pre-mix) được nạp định lượng trực tiếp trên hệ cân khối lượng điện tử độ phân giải vi lượng theo tiêu chuẩn quốc tế ISO 6142-1. Sau khi nạp khí nền UHP (N₂, Ar, He, SF₆), bình được đưa lên giàn lăn trộn ngang để triệt tiêu hoàn toàn hiện tượng phân tầng tỷ trọng.',
      descEn: 'Individual pure components and pre-mixtures are metered directly on high-capacity mass comparators in strict accordance with ISO 6142-1. Following UHP balance filling, cylinders undergo automated horizontal rolling homogenization to eliminate density stratification.',
      metricsVi: ['Phương pháp chuẩn gốc: ISO 6142-1 Gravimetric', 'Tính toán điểm sương Hydrocarbon: Tránh ngưng tụ pha lỏng', 'Kiểm soát an toàn cháy nổ: Tuân thủ giới hạn Tci ISO 10156'],
      metricsEn: ['Primary Method: ISO 6142-1 Gravimetric Preparation', 'Dew-Point Modeling: Zero liquid-phase HC condensation', 'Flammability Envelope: ISO 10156 Tci/LOC verified']
    },
    {
      step: '03',
      telemetry: 'ACCREDITATION: ISO/IEC 17025 & ISO 17034 | TRACEABILITY: NIST SRM | k = 2 (95% CL)',
      titleVi: 'Giai Đoạn 03 — Phân Tích Sắc Ký GC-TCD / GC-FID / FTIR & Cấp Chứng Chỉ COA NIST',
      titleEn: 'Stage 03 — GC-TCD / GC-FID / FTIR Assay & NIST-Traceable COA Issuance',
      descVi: 'Sau thời gian ổn định cân bằng nhiệt động, từng bình khí được phân tích kiểm chứng độc lập trên hệ thống GC-TCD, GC-FID, GC-PDHID, quang phổ FTIR hoặc huỳnh quang/hóa phát quang đối chiếu với chuẩn tham chiếu liên kết NIST. Chỉ các bình khớp sai số trọng lượng & phân tích mới được cấp COA chính thức.',
      descEn: 'After thermodynamic stabilization, every cylinder is independently verified via GC-TCD, GC-FID, GC-PDHID, FTIR, or CLD/UV analyzers calibrated against NIST-traceable reference materials. Dual agreement between gravimetric and analytical values is mandatory for COA release.',
      metricsVi: ['Độ không đảm bảo đo mở rộng: ±1.0% – ±2.0% (k=2)', 'Hệ thống quản lý: ISO/IEC 17025:2017 & ISO 17034:2017', 'Truy xuất nguồn gốc: Theo từng số Serial vỏ bình riêng biệt'],
      metricsEn: ['Expanded Uncertainty: ±1.0% – ±2.0% rel. (k=2)', 'Quality Framework: ISO/IEC 17025:2017 & ISO 17034:2017', 'Serial Traceability: Individual COA per cylinder serial']
    },
    {
      step: '04',
      telemetry: 'LEAK RATE: < 10⁻⁷ mbar·L/s | DOCS: 16-SEC GHS MSDS | ALERT: T-45 DAYS',
      titleVi: 'Giai Đoạn 04 — Kiểm Định Rò Rỉ Đầu Van, Niêm Phong GHS & Nhắc Lịch Tái Hiệu Chuẩn',
      titleEn: 'Stage 04 — Valve Leak Testing, GHS Packaging & 30–45 Day Replenishment Alert',
      descVi: 'Đầu van được kiểm tra độ kín chân không/Helium nghiêm ngặt, bọc màng niêm phong chống bụi ẩm, lắp mũ chụp chống va đập, dán nhãn nhận diện GHS song ngữ kèm hồ sơ MSDS 16 mục. Hệ thống quản lý vòng đời tự động nhắc lịch khách hàng trước khi hết hạn ổn định 30–45 ngày.',
      descEn: 'Cylinder valves pass high-sensitivity leak verification before shrink-sealing, cap installation, and GHS hazard labeling with a 16-section MSDS packet. Automated lifecycle tracking notifies your engineering team 30–45 days prior to expiry.',
      metricsVi: ['Thời gian giao hàng tiêu chuẩn: 10 – 20 ngày toàn quốc', 'Khuyến nghị vận hành: Giữ áp suất dư dương 3 – 5 bar', 'Chương trình bền vững: Thu hồi kiểm định & tái nạp bình nhôm'],
      metricsEn: ['Standard Lead Time: 10 – 20 days nationwide', 'Operating Rule: Maintain 3 – 5 bar positive residual pressure', 'Sustainability: Certified aluminum cylinder return & refill']
    }
  ];

  /* 3 Technical Articles for Interactive Reader Modal */
  var ARTICLES = [
    {
      id: 'guide-cems',
      tagVi: 'QUY TRÌNH HIỆU CHUẨN TRẠM CEMS',
      tagEn: 'CEMS CALIBRATION PROTOCOL',
      readTimeVi: '6 phút đọc • Tiêu chuẩn vận hành CEMS',
      readTimeEn: '6 min read • CEMS Engineering Practice',
      titleVi: 'Quy Trình Hiệu Chuẩn Zero / Span Trạm CEMS & Kỹ Thuật Xả Purge Chống Ẩm Đường Ống',
      titleEn: 'CEMS Zero/Span Calibration Best Practices & Dry-Purge Techniques Against Moisture',
      relatedGroup: 'multigas',
      sectionsVi: [
        {
          h: '1. Nguyên tắc chọn điểm nồng độ Span (70% – 80% Full-Scale)',
          p: 'Trong hệ thống quan trắc khí thải tự động liên tục (CEMS), bình khí chuẩn Span nên được pha trộn ở mức 70%–80% dải đo tối đa (Full-Scale) đã cài đặt trên máy phân tích đối với hiệu chuẩn hàng ngày (Daily Drift Check). Khi thực hiện kiểm tra độ tuyến tính định kỳ (Linearity / CGA), bộ 3 mức nồng độ tiêu chuẩn gồm Low (20%–30% FS), Mid (50%–60% FS) và High (80%–90% FS) kết hợp cùng bình N₂ Zero Gas (ALT-20).'
        },
        {
          h: '2. Nguy cơ oxy hóa NO → NO₂ do không khí chết trong bầu van giảm áp',
          p: 'Khi lắp van giảm áp mới vào bình khí chuẩn NO / N₂ (ALT-15 hoặc ALT-41), khoang áp cao của van luôn chứa một lượng nhỏ không khí tự nhiên (~20.9% O₂ và hơi ẩm). Nếu mở thẳng khí chuẩn đi vào máy phân tích mà không xả đuổi (Purge), O₂ tồn dư sẽ phản ứng tức thì với NO tạo thành NO₂, làm kết quả đọc NO bị hụt từ 5%–15% trong nhiều ngày đầu và gây ăn mòn màng van khi có ẩm.'
        },
        {
          h: '3. Quy trình 4 bước Purge đường ống chuẩn xác tại Shelter CEMS',
          p: 'Bước 1: Siết kín đầu nối CGA 660 với gioăng PTFE sạch, khóa van đầu ra của Regulator. Bước 2: Mở nhẹ van cổ bình rồi đóng lại ngay, sau đó xả bỏ khí qua van Purge Tee ra đường thoát khí an toàn; lặp lại chu kỳ nén–xả (Cycle Purge) 3–5 lần. Bước 3: Điều chỉnh áp suất thứ cấp đúng khuyến nghị của tủ CEMS (thường 0.5 – 1.5 bar) và lưu lượng chuẩn (0.5 – 1.5 L/phút). Bước 4: Chờ tín hiệu T90 ổn định hoàn toàn trước khi nhấn xác nhận hệ số Span.'
        }
      ],
      sectionsEn: [
        {
          h: '1. Selecting Optimal Span Concentrations (70% – 80% Full-Scale)',
          p: 'For continuous emission monitoring systems (CEMS), daily automated Span drift cylinders should be formulated at 70%–80% of the analyzer configured Full-Scale (FS) range. For quarterly linearity and Cylinder Gas Audits (CGA), a 3-point set covering Low (20%–30% FS), Mid (50%–60% FS), and High (80%–90% FS) is paired with certified N₂ Zero Gas (ALT-20).'
        },
        {
          h: '2. Preventing Dead-Volume Air Oxidation (NO → NO₂)',
          p: 'Whenever a regulator is mounted onto an NO/N₂ cylinder (ALT-15 or ALT-41), ambient air (~20.9% O₂ plus moisture) is trapped inside the high-pressure inlet cavity. Opening the cylinder directly into the sample line oxidizes NO into NO₂, depressing reported NO readings by 5%–15% and forming corrosive nitric acid traces if moisture is present.'
        },
        {
          h: '3. 4-Step Cycle-Purge Protocol in CEMS Shelters',
          p: 'Step 1: Torque the CGA 660 connection cleanly with an uncontaminated PTFE washer and keep the outlet isolation valve closed. Step 2: Pressurize the regulator body briefly, close the cylinder valve, and vent trapped air via the cross-purge assembly; repeat 3–5 pressurize-vent cycles. Step 3: Set secondary delivery pressure (typically 0.5–1.5 bar) and analyzer sample flow (0.5–1.5 LPM). Step 4: Allow full T90 stabilization before locking the Span factor.'
        }
      ]
    },
    {
      id: 'guide-regulator',
      tagVi: 'VẬT LIỆU VAN GIẢM ÁP',
      tagEn: 'REGULATOR METALLURGY',
      readTimeVi: '5 phút đọc • Tương thích hóa học',
      readTimeEn: '5 min read • Chemical Compatibility',
      titleVi: 'Cách Chọn Van Giảm Áp Inox SS316L vs Đồng Thau C36000 Theo Từng Nhóm Khí Hoạt Tính',
      titleEn: 'Selecting SS316L Stainless Steel vs. C36000 Brass Regulators for Reactive Gases',
      relatedGroup: 'n2-single',
      sectionsVi: [
        {
          h: '1. Khi nào dùng được van Đồng thau mạ Chrome (C36000 Brass)?',
          p: 'Van giảm áp thân Đồng thau mạ Chrome kết hợp màng ngăn Inox SS316L (Welded SS316L Diaphragm) là lựa chọn kinh tế và hiệu quả cao cho các khí trơ, khí tinh khiết không ăn mòn (N₂, Ar, He, O₂ đã tẩy dầu ASTM G93, CO₂, H₂, CH₄ và các Hydrocarbon C2–C5 trong nền N₂). Tuy nhiên, tuyệt đối tránh loại van công nghiệp thông thường dùng màng cao su Neoprene/EPDM vì cao su sẽ nhả tạp chất VOCs và thẩm thấu O₂/ẩm ngược vào dòng khí UHP.'
        },
        {
          h: '2. Nhóm khí bắt buộc dùng 100% Inox SS316L (hoặc Monel 400)',
          p: 'Đối với khí có tính axit, lưu huỳnh hoặc kiềm phân cực mạnh như H₂S, SO₂, NO, NO₂, NH₃ ở nồng độ ppm (cũng như hỗn hợp 3-khí CEMS và 4-khí HSE có chứa H₂S), hợp kim Đồng sẽ phản ứng hóa học bề mặt tạo lớp muối sunfua/nitrat hoặc phức đồng–amoniac. Hệ quả là nồng độ khí đi ra khỏi van bị hấp phụ mất từ 15%–40% trong 15 phút đầu hiệu chuẩn, thậm chí gây kẹt cứng kim van. Bắt buộc sử dụng thân và màng 100% Inox SS316L đánh bóng điện hóa kèm gioăng PTFE.'
        },
        {
          h: '3. Lựa chọn van hai cấp (Dual-Stage) vs Van lưu lượng cố định (Fixed/Demand Flow)',
          p: 'Tủ phân tích CEMS cố định và máy sắc ký GC cần van giảm áp hai cấp (Dual-Stage) để giữ áp suất đầu ra phẳng tuyệt đối ngay cả khi áp suất trong bình giảm từ 150 bar xuống 10 bar. Ngược lại, các bình nhôm 1L–2L hiệu chuẩn máy đo cầm tay HSE (ALT-48) nên dùng van SS316L Fixed-Flow 0.5 LPM hoặc Demand-Flow tự mở theo lực hút bơm của trạm Auto-Docking.'
        }
      ],
      sectionsEn: [
        {
          h: '1. Where Chrome-Plated Brass (w/ SS316L Diaphragm) Excels',
          p: 'High-purity chrome-plated C36000 brass regulators equipped with a metal SS316L diaphragm are ideal and cost-effective for non-corrosive UHP gases and non-reactive mixtures (N₂, Ar, He, ASTM G93 O₂-cleaned Oxygen, CO₂, H₂, CH₄, and C2–C5 alkanes). Always avoid general-purpose industrial regulators with elastomer (Neoprene/Buna-N) diaphragms, which outgas VOCs and allow atmospheric moisture ingress.'
        },
        {
          h: '2. Mandatory Full SS316L (or Monel 400) Reactive Species',
          p: 'Reactive sulfur, nitrogen-oxide, and polar alkaline gases — including ppm-level H₂S, SO₂, NO, NO₂, NH₃, 3-gas CEMS blends, and H₂S-bearing 4-gas HSE standards — chemically attack copper alloys. Using a brass regulator causes severe adsorption losses (15%–40% depressed span readings) and progressive seat corrosion. Always specify 100% electropolished SS316L wetted parts with virgin PTFE seals (and Monel 400 + dry N₂ purge for pure Cl₂ or HF).'
        },
        {
          h: '3. Dual-Stage Analytical vs. Demand-Flow Portable Regulation',
          p: 'Continuous GC instruments and CEMS racks require Dual-Stage regulators to eliminate supply-pressure-effect drift as cylinder pressure decays from 150 bar down to 10 bar. Conversely, portable 1L–2L HSE cylinders (ALT-48) pair best with SS316L 0.5 LPM Fixed-Flow or Demand-Flow regulators matched to automated docking stations.'
        }
      ]
    },
    {
      id: 'guide-msds',
      tagVi: 'AN TOÀN KHO KHÍ & GHS MSDS',
      tagEn: 'CYLINDER STORAGE & GHS MSDS',
      readTimeVi: '5 phút đọc • Quy chuẩn HSE',
      readTimeEn: '5 min read • EHS Compliance',
      titleVi: 'Quy Tắc Duy Trì Áp Suất Dư 3–5 Bar Bình Nhôm AA6061 & Cách Đọc Nhanh MSDS 16 Mục',
      titleEn: 'Maintaining 3–5 Bar Residual Pressure in AA6061 Cylinders & Decoding 16-Section MSDS',
      relatedGroup: 'pure-industrial',
      sectionsVi: [
        {
          h: '1. Tuyệt đối không xả cạn bình về 0 bar — Quy tắc áp suất dư 3 – 5 bar',
          p: 'Khi sử dụng gần hết bình khí chuẩn hoặc khí tinh khiết UHP, kỹ sư vận hành cần ngừng khai thác và khóa chặt van cổ bình khi đồng hồ cao áp chỉ còn 3 – 5 bar (khoảng 50 – 75 psi). Duy trì áp suất dương giúp ngăn tuyệt đối không khí ẩm và bụi bẩn từ môi trường ngoài xâm nhập ngược vào lòng bình nhôm thụ động hóa AA6061, giữ nguyên độ sạch để bình đủ điều kiện kiểm định tái nạp an toàn.'
        },
        {
          h: '2. Kiểm soát nhiệt độ kho bảo quản & Điểm sương Hydrocarbon',
          p: 'Kho lưu trữ bình khí cần khô thoáng, có mái che nắng trực tiếp (nhiệt độ bề mặt bình < 50°C), xích neo chống đổ từng bình ở vị trí 2/3 chiều cao và tách khu vực khí dễ cháy (GHS02) cách khí oxy hóa (GHS03) tối thiểu 6 mét hoặc tường ngăn cháy. Đặc biệt với hỗn hợp chứa Hydrocarbon C4–C6 (Butane, Pentane, Cyclohexane), cần giữ bình ở nhiệt độ phòng ≥ 15°C–18°C để tránh ngưng tụ pha lỏng làm sai lệch nồng độ pha hơi.'
        },
        {
          h: '3. 4 Mục trọng yếu cần tra cứu ngay trên Bảng MSDS 16 Mục chuẩn GHS',
          p: 'Trên mỗi hồ sơ MSDS 16 mục đi kèm bình khí Altara Gas Solutions, cán bộ HSE cần lưu ý nhanh: Mục 2 (Nhận diện nguy hại & hình đồ GHS02–GHS09, câu cảnh báo H/P); Mục 7 & 8 (Điều kiện thông gió kho, ngưỡng tiếp xúc nghề nghiệp TWA/STEL và trang bị PPE/SCBA); Mục 10 (Tính tương thích vật liệu & chất cần tránh — ví dụ O₂ kỵ dầu mỡ, NH₃ kỵ đồng); và Mục 14 (Mã vận chuyển hàng nguy hiểm UN Number & Class 2.1 / 2.2 / 2.3).'
        }
      ],
      sectionsEn: [
        {
          h: '1. Never Bleed a Cylinder to Zero — The 3 to 5 Bar Positive-Pressure Rule',
          p: 'Retire UHP and calibration cylinders from service while 3–5 bar (50–75 psig) of positive residual pressure remains, closing the main cylinder valve tightly. Positive internal pressure prevents ambient humidity and airborne contaminants from back-streaming into the passivated AA6061 internal surface — protecting calibration integrity and qualifying the cylinder for economical re-evacuation and refilling.'
        },
        {
          h: '2. Storage Restraints, Segregation & Hydrocarbon Dew-Point Limits',
          p: 'Store cylinders upright in ventilated, shaded racks (< 50°C) chained at two-thirds height with valve protection caps installed during transit. Segregate flammable gases (GHS02) from oxidizers (GHS03) by at least 6 meters or a fire-rated barrier. For C4–C6 hydrocarbon vapor standards (Butane, Pentane, Cyclohexane), maintain storage temperatures ≥ 15°C–18°C so heavier components never condense out of the gas phase.'
        },
        {
          h: '3. Four Critical Checkpoints in Your 16-Section GHS MSDS',
          p: 'Every Altara Gas Solutions shipment includes a 16-section GHS MSDS. Field EHS teams should prioritize: Section 2 (GHS02–GHS09 pictograms & H/P statements); Sections 7 & 8 (Ventilation, occupational exposure limits TWA/STEL, and SCBA/PPE rules); Section 10 (Material incompatibilities — e.g., zero oil for O₂, zero copper for NH₃); and Section 14 (UN Dangerous Goods Number & ADR/IMDG Class 2.1 / 2.2 / 2.3).'
        }
      ]
    }
  ];

  /* 6 Technical FAQ Items */
  var FAQS = [
    {
      qVi: '1. Thời hạn ổn định nồng độ (Shelf-life) của bình khí chuẩn là bao lâu?',
      qEn: '1. What is the certified shelf-life stability of Altara calibration gases?',
      aVi: 'Thời hạn ổn định được ghi rõ trên chứng chỉ COA của từng bình dựa trên bản chất hóa học của cấu tử: 24 tháng đối với khí tinh khiết UHP (N₂, Ar, He, O₂, H₂) và các hỗn hợp khí bền (CO, CO₂, CH₄, C₂H₆, C₃H₈, O₂/N₂, H₂/Ar); 12 tháng đối với các hỗn hợp khí hoạt tính nồng độ thấp ppm (NO, NO₂, SO₂, H₂S, NH₃ và tổ hợp 3-khí CEMS / 4-khí HSE) được nạp trong vỏ bình hợp kim nhôm thụ động hóa AA6061.',
      aEn: 'Certified shelf-life depends on component reactivity and is stated on every individual COA: 24 months for UHP pure gases (N₂, Ar, He, O₂, H₂) and chemically stable mixtures (CO, CO₂, CH₄, C₂–C5 alkanes, O₂/N₂, H₂/Ar); 12 months for reactive ppm standards (NO, NO₂, SO₂, H₂S, NH₃, 3-gas CEMS, and 4-gas HSE blends) filled in passivated AA6061-T6 aluminum cylinders.'
    },
    {
      qVi: '2. Vỏ bình nhôm AA6061 sau khi dùng hết có kiểm định và tái nạp lại được không?',
      qEn: '2. Can empty AA6061 aluminum calibration cylinders be returned and refilled?',
      aVi: 'Hoàn toàn được cho các dòng bình nhôm có van nạp lại tiêu chuẩn (2L, 4L, 5L, 8L, 10L, 15L) còn trong hạn kiểm định an toàn chịu áp lực và được người dùng duy trì áp suất dư dương 3–5 bar (không bị hở van lọt ẩm hoặc dầu bẩn). Giải pháp thu hồi – hút chân không sâu < 10⁻³ mbar – tái nạp giúp doanh nghiệp tiết kiệm 15%–30% chi phí và giảm phế thải vỏ bình kim loại.',
      aEn: 'Yes. Refillable AA6061 aluminum cylinders (2L, 4L, 5L, 8L, 10L, 15L) within their hydrostatic test validity and returned with 3–5 bar positive residual pressure qualify for inspection, < 10⁻³ mbar vacuum bake-out, and precision refilling — cutting recurring costs by 15%–30% while eliminating cylinder disposal waste.'
    },
    {
      qVi: '3. Độ không đảm bảo đo ±1% – ±2% (k=2) trên chứng chỉ COA có ý nghĩa gì?',
      qEn: '3. What does ±1% – ±2% expanded uncertainty (k=2) on the COA mean?',
      aVi: 'Đây là độ không đảm bảo đo mở rộng tương ứng mức độ tin cậy khoảng 95% (hệ số phủ k=2) kết hợp giữa cân khối lượng sơ cấp ISO 6142-1 và phép đo kiểm chứng sắc ký/quang phổ theo ISO/IEC 17025 & ISO 17034 liên kết chuẩn NIST. Ví dụ bình chuẩn NO danh định 200.0 ppm có độ không đảm bảo ±1.5% (k=2) nghĩa là giá trị chứng nhận thực nằm trong khoảng ±3.0 ppm với độ tin cậy 95%.',
      aEn: 'Expanded analytical uncertainty at coverage factor k=2 represents a ~95% confidence interval combining ISO 6142-1 primary gravimetric weighing uncertainty and ISO/IEC 17025 & ISO 17034 analytical verification traceable to NIST reference materials. For example, a 200.0 ppm NO blend certified at ±1.5% rel. (k=2) guarantees true concentration within ±3.0 ppm.'
    },
    {
      qVi: '4. Làm sao chọn đúng chuẩn ren đầu van (CGA / DIN / C10) khớp với van giảm áp hiện có?',
      qEn: '4. How do we match cylinder valve connections (CGA / DIN / C10) to our existing regulators?',
      aVi: 'Mỗi nhóm khí sử dụng chuẩn ren chống lắp nhầm an toàn riêng (ví dụ: CGA 580 cho N₂/Ar/He, CGA 540 cho O₂, CGA 350 ren ngược cho H₂/CO/CH₄, CGA 660/330 Inox cho NO/SO₂/H₂S, CGA 590 cho SF₆/Air, và ren C10 5/8"-18 UNF cho bình 1L–2L HSE). Khi gửi yêu cầu báo giá, chỉ cần chụp mã van giảm áp hiện có, kỹ sư Altara sẽ lắp đúng chuẩn đầu van CGA hoặc DIN 477 tương thích 100%.',
      aEn: 'Each gas hazard class uses non-interchangeable safety outlet threads (e.g., CGA 580 for N₂/Ar/He, CGA 540 for O₂, Left-Hand CGA 350 for H₂/CO/HC, SS316L CGA 660/330 for NO/SO₂/H₂S, CGA 590 for SF₆/Zero Air, and C10 5/8"-18 UNF for 1L–2L HSE bottles). Share your existing regulator model or photo during RFQ and our engineers will fit the exact CGA or DIN 477 valve.'
    },
    {
      qVi: '5. Tiến độ giao hàng 10 – 20 ngày áp dụng như thế nào cho các công thức pha trộn riêng?',
      qEn: '5. Does the 10–20 day delivery window apply to custom-blended multi-gas concentrations?',
      aVi: 'Tiến độ 10 – 20 ngày làm việc áp dụng cho cả danh mục khí tinh khiết UHP lẫn các hỗn hợp khí chuẩn đơn và đa thành phần pha trộn theo nồng độ đặt riêng của từng trạm CEMS hoặc phòng Lab trên toàn quốc — nhanh hơn đáng kể so với chu kỳ 6–12 tuần của hàng nhập khẩu đơn lẻ và đi kèm dịch vụ nhắc lịch đặt hàng trước hạn 30–45 ngày.',
      aEn: 'Yes. Our 10–20 business day nationwide delivery window covers both UHP pure gases and custom-specified ppm/% gravimetric single- or multi-component calibration blends — dramatically outperforming 6–12 week overseas import lead times, reinforced by proactive 30–45 day pre-expiry renewal alerts.'
    },
    {
      qVi: '6. Mỗi lô giao hàng đi kèm những hồ sơ chất lượng và an toàn hóa chất nào?',
      qEn: '6. What quality and chemical safety documentation ships with every cylinder?',
      aVi: '100% bình khí bàn giao đều đi kèm: (1) Chứng chỉ phân tích chất lượng (COA) bản gốc trùng khớp số Serial bình, thể hiện nồng độ thực tế, độ không đảm bảo đo (k=2), hạn dùng và tính liên kết chuẩn NIST / ISO/IEC 17025 / ISO 17034; (2) Bảng dữ liệu an toàn hóa chất MSDS đầy đủ 16 mục theo chuẩn GHS cùng nhãn cảnh báo dán trực tiếp trên thân bình. Bạn có thể xem & tải ngay bản mẫu COA và MSDS của từng mã trong mục Sản phẩm trên website này.',
      aEn: 'Every cylinder ships with: (1) A serial-matched Certificate of Analysis (COA) stating certified values, expanded k=2 uncertainty, expiration date, and ISO/IEC 17025 / ISO 17034 / NIST traceability; and (2) A full 16-section GHS Safety Data Sheet (MSDS) plus compliant cylinder GHS hazard labeling. You can preview and download clean sample COA and MSDS documents for any of our 48 SKUs right from the catalog.'
    }
  ];

  global.ALTARA_I18N = I18N;
  global.ALTARA_WALKTHROUGH = WALKTHROUGH_STAGES;
  global.ALTARA_ARTICLES = ARTICLES;
  global.ALTARA_FAQS = FAQS;
})(window);
