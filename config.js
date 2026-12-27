/*
 * ============================================================
 *  CẤU HÌNH TẬP TRUNG — TÚI THƠM THẢO MỘC HÚT ẨM – KHỬ MÙI
 *  Mọi thông tin thương hiệu, giá, liên hệ, API Google Sheets,
 *  khảo sát và minh chứng đều sửa tại ĐÂY (không cần đụng HTML).
 * ============================================================
 */
window.SITE_CONFIG = {
  brand: {
    name: "Túi Thơm Thảo Mộc",
    shortName: "Thảo Mộc",
    subtitle: "Hút ẩm – Khử mùi",
    tagline: "Dự án Khởi nghiệp Xanh • Thảo mộc tự nhiên",
    slogan: "Mang hương thơm lan toả cộng đồng",
    competition: "Cuộc thi Học sinh sinh viên với ý tưởng khởi nghiệp lần thứ IX (2026–2027)",
    stampText: "Dự án lần IX · 2026–2027",
    school: "Trường THCS Vạn Phú – Phân hiệu Vạn Thọ",
    locality: "Xã Vạn Phú, tỉnh Thái Nguyên",
    advisor: "Đang cập nhật",
    address: "Xã Vạn Phú, tỉnh Thái Nguyên",
  },

  contact: {
    phoneDisplay: "0346 761 380",
    phoneRaw: "0346761380",
    zaloUrl: "https://zalo.me/0346761380",
    email: "phanvietk42cttt@gmail.com",
    facebookUrl: "https://www.facebook.com/nguyenphuonghoachuyenquanaonu/",
    facebookName: "Túi Thảo Mộc Hút Ẩm Khử Mùi",
    hours: "Luôn sẵn sàng hỗ trợ qua Zalo và điện thoại",
    qrImage: "assets/qr.png",
    qrCaption: "Quét mã truy cập website tuithomthaomoc.pages.dev",
  },

  /*
   * Dán URL Web App từ Google Apps Script (xem web_hoa/gas/SETUP_GOOGLE_SHEETS.md)
   * Khi để trống "", website vẫn cho phép xem thử và gửi đơn nhanh qua Zalo.
   */
  apiUrl: "",

  /*
   * Video showcase (2 tab). Nếu dán youtubeId (VD: "dQw4w9WgXcQ"),
   * web sẽ tự chuyển sang trình phát YouTube lazy-load để nhẹ hơn nữa.
   */
  videos: [
    {
      id: "pitch",
      label: "Giới thiệu dự án",
      title: "Bài thuyết trình dự án Túi Thơm Thảo Mộc Hút Ẩm – Khử Mùi",
      description: "Tổng quan ý tưởng, nguồn nguyên liệu đồi chè địa phương, quá trình phối trộn trong phòng thực hành và nhóm học sinh thực hiện.",
      src: "assets/video/thuyet-trinh.mp4",
      poster: "assets/img/poster-thuyet-trinh.jpg",
      youtubeId: "",
      duration: "2:55",
    },
    {
      id: "process",
      label: "Hành trình nguyên liệu",
      title: "Từ đồi chè xanh đến túi thơm thảo mộc hoàn chỉnh",
      description: "Những khoảnh khắc thực tế do nhóm ghi lại: thu hái lá chè, cân đo nguyên liệu, đóng túi, cô thầy góp ý và thử nghiệm trên ô tô.",
      src: "assets/video/quy-trinh.mp4",
      poster: "assets/img/poster-quy-trinh.jpg",
      youtubeId: "",
      duration: "0:28",
    },
  ],

  /*
   * 4 phân loại sản phẩm / combo.
   * price: số nguyên VNĐ (0 = "Liên hệ báo giá").
   * isEstimatedPrice: true sẽ hiển thị nhãn "(Giá dự kiến)".
   */
  products: [
    {
      id: "tui-le",
      name: "Túi lẻ tiêu chuẩn",
      badge: "Phổ biến",
      shortDesc: "Túi vải be thắt ruy-băng đỏ điểm hoa nhỏ hoặc túi vải xám nắp gập cúc vàng — gọn xinh treo tủ đồ, bàn làm việc.",
      price: 20000,
      isEstimatedPrice: false,
      unit: "túi",
      image: "assets/img/sku-standard-v3.jpg",
      imageAlt: "Cận cảnh mẫu túi thật: túi vải be thắt ruy-băng đỏ hoa nhỏ, túi xám cúc vàng và túi lưới bố báo ẩm có tem QR",
      specs: {
        "Thành phần": "Lá chè, sả, quế, hoa hồi, than hoạt tính, hạt hút ẩm",
        "Bao bì": "Túi rút dây vải be thắt ruy-băng đỏ hoặc túi vải xám cúc vàng",
        "Không gian dùng": "Tủ quần áo, ngăn kéo, giày dép, balo, bàn làm việc",
        "Khối lượng": "18 g thảo mộc khô / túi (8 g trà xanh, 6 g sả, 3 g quế, 1 g hoa hồi)",
        "Hạn dùng": "Phơi nắng tái sinh theo màu chỉ thị ẩm (cập nhật chi tiết)",
      },
    },
    {
      id: "tui-cua-so",
      name: "Túi cửa sổ báo ẩm",
      badge: "Theo dõi trực quan",
      shortDesc: "Túi lưới organza viền bố vàng hoặc xanh rêu, nhìn thẳng thẻ chỉ thị độ ẩm 4 chấm xanh bên trong.",
      price: 20000,
      isEstimatedPrice: false,
      unit: "túi",
      image: "assets/img/hand-window-sq-v3.jpg",
      imageAlt: "Tay cầm túi lưới bố trong suốt lộ thẻ chỉ thị độ ẩm 4 chấm xanh và tem QR thật",
      specs: {
        "Thành phần": "Thảo mộc khô, than hoạt tính, hạt hút ẩm, thẻ chỉ thị độ ẩm",
        "Bao bì": "Túi rút dây viền bố/xanh rêu, mặt lưới trong suốt toàn thân",
        "Điểm khác biệt": "Nhìn rõ thẻ báo ẩm 4 chấm đổi màu ngay trong túi để kịp phơi sấy",
        "Khối lượng": "18 g thảo mộc khô / túi (8 g trà xanh, 6 g sả, 3 g quế, 1 g hoa hồi)",
        "Bảo quản": "Tránh ngâm nước trực tiếp, phơi nơi thoáng mát định kỳ",
      },
    },
    {
      id: "combo-4",
      name: "Combo 4 túi tiết kiệm",
      badge: "Dùng cả nhà",
      shortDesc: "Phối trọn bộ các dáng túi thực tế: lưới xanh rêu, trắng kem, lưới bố báo ẩm, túi be ruy-băng đỏ và xám cúc vàng.",
      price: 80000,
      isEstimatedPrice: false,
      unit: "combo",
      image: "assets/img/poster-hero-v3.jpg",
      imageAlt: "Poster Túi thơm thảo mộc Hút ẩm – Khử mùi cùng 5 mẫu túi thật, 4 lợi ích và 4 thành phần chính",
      specs: {
        "Quy cách": "Set 4 túi thảo mộc phối đa dạng màu và kiểu dáng thực tế",
        "Phù hợp": "Gia đình, ký túc xá, văn phòng nhỏ hoặc dùng thử nhiều góc phòng",
        "Thành phần": "Thảo mộc tự nhiên phối lớp hút ẩm – khử mùi an toàn",
        "Khối lượng": "18 g thảo mộc khô / túi (8 g trà xanh, 6 g sả, 3 g quế, 1 g hoa hồi)",
        "Ưu đãi": "Đồng giá 20.000đ/túi — hỗ trợ báo giá tốt khi đặt số lượng nhiều qua Zalo",
      },
    },
    {
      id: "hop-qua",
      name: "Hộp quà tặng thảo mộc",
      badge: "Quà biếu xanh",
      shortDesc: "Hộp cứng màu đen nắp gập lót giấy rơm, trọn bộ các mẫu túi thơm thật kèm quế thanh, hoa hồi và tem QR.",
      price: 0,
      isEstimatedPrice: false,
      priceNote: "Tuỳ số túi trong hộp · 20.000đ/túi",
      unit: "hộp",
      image: "assets/img/sku-giftbox-v2.jpg",
      imageAlt: "Hộp quà đen nắp gập lót giấy rơm chứa các mẫu túi thơm thực tế kèm thanh quế, hoa hồi và lá chè",
      specs: {
        "Quy cách": "Hộp quà đen cứng lót giấy rơm, nắp dán tem QR dự án",
        "Phù hợp": "Quà tặng thầy cô, bạn bè, đối tác, sự kiện sống xanh",
        "Tùy chỉnh": "Nhận kèm thiệp/tem QR dự án theo yêu cầu số lượng",
        "Khối lượng": "18 g thảo mộc khô / túi (8 g trà xanh, 6 g sả, 3 g quế, 1 g hoa hồi)",
        "Thời gian chuẩn bị": "Liên hệ Zalo để chốt số lượng và lịch giao",
      },
    },
  ],

  /*
   * 5 bước phối trộn và hoàn thiện sản phẩm (mục 2.5 hồ sơ dự án, ảnh gốc từ Google Drive).
   */
  processSteps: [
    {
      num: "01",
      title: "Cân nguyên liệu",
      short: "8 g trà xanh khô, 6 g sả khô, 3 g quế khô, 1 g hoa hồi khô (tổng 18 g/túi).",
      detail: "Cân riêng trà xanh khô 8 g, sả khô 6 g, quế khô 3 g và hoa hồi khô 1 g. Tổng khối lượng thảo mộc cho một túi là 18 g.",
      tip: "Dùng cân điện tử và cốc sạch riêng cho từng nguyên liệu để đảm bảo tỉ lệ mùi hương ổn định.",
      image: "assets/img/step-1-v4.jpg",
    },
    {
      num: "02",
      title: "Phối trộn thảo mộc",
      short: "Trộn nhẹ tay trong bát hoặc khay sạch, khô để phân bố đồng đều.",
      detail: "Cho các nguyên liệu đã cân vào bát hoặc khay sạch, khô; trộn nhẹ tay để phân bố tương đối đồng đều.",
      tip: "Giữ dụng cụ thật khô ráo để thảo mộc không hút ẩm sớm trước khi đóng túi.",
      image: "assets/img/step-2-v4.jpg",
    },
    {
      num: "03",
      title: "Đóng ngăn thảo mộc",
      short: "Cho hỗn hợp 18 g vào túi lót vải thoáng khí, buộc hoặc may kín miệng.",
      detail: "Cho hỗn hợp 18 g vào túi lót bằng vải thoáng khí, buộc hoặc may kín miệng túi để tránh rơi vãi.",
      tip: "Kiểm tra đường may và nút buộc để vụn thảo mộc không lọt ra ngoài khi treo hoặc di chuyển.",
      image: "assets/img/step-3-v4.jpg",
    },
    {
      num: "04",
      title: "Lắp các bộ phận riêng",
      short: "Than hoạt tính riêng, ngăn thảo mộc, gói hút ẩm nguyên bao bì và thẻ báo ẩm.",
      detail: "Đặt lõi than hoạt tính trong túi riêng; trà xanh, sả, quế và hoa hồi vào ngăn thảo mộc có khả năng trao đổi không khí; đặt gói hút ẩm còn nguyên bao bì của nhà sản xuất vào ngăn riêng; gắn thẻ chỉ báo độ ẩm ở vị trí có thể quan sát.",
      tip: "Không mở, cắt hoặc làm rách gói hút ẩm.",
      image: "assets/img/step-4-v4.jpg",
    },
    {
      num: "05",
      title: "Lắp ráp túi ngoài và hoàn thiện",
      short: "Đưa vào đúng ngăn thiết kế, kiểm tra đường may, nắp và độ chắc chắn.",
      detail: "Đưa các bộ phận vào đúng ngăn đã thiết kế, kiểm tra đường may, nắp và độ chắc chắn của từng ngăn. Bảo đảm các vật liệu không bị lẫn vào nhau khi sử dụng.",
      tip: "Sắp xếp thẻ chỉ báo độ ẩm quay ra mặt lưới để người dùng quan sát dễ dàng.",
      image: "assets/img/step-5-v4.jpg",
    },
  ],

  /*
   * Khảo sát dự án. Đã thiết kế sẵn khung bảng & biểu đồ theo web mẫu.
   * Khi có % chi tiết từ Phụ lục 1, chỉ cần điền percent & count thật cho từng dòng và đổi hasData: true.
   */
  survey: {
    hasData: false,
    title: "Khảo sát nhu cầu và đánh giá sản phẩm",
    sampleSize: 200,
    audience: "Học sinh và phụ huynh",
    tableLabel: "Bảng 4.1 · Khung tiêu chí tổng hợp từ khảo sát thực tế",
    note: "Nhóm đã triển khai khảo sát 200 học sinh và phụ huynh (Phụ lục 1). Số liệu phần trăm và số phiếu chi tiết từng tiêu chí đang được hoàn thiện tổng hợp trước khi công bố chính thức.",
    insightTitle: "Nhận định trọng tâm",
    insight: "Kết quả khảo sát 200 học sinh và phụ huynh tại Trường THCS Vạn Phú – Phân hiệu Vạn Thọ tập trung đánh giá 5 yếu tố: mùi hương thảo mộc, khả năng hút ẩm – khử mùi, tính trực quan của thẻ báo ẩm, bao bì tái sử dụng và mức giá 20.000đ/túi. Khi số liệu Phụ lục 1 được nhập chính thức, biểu đồ thanh sẽ tự động hiển thị tỷ lệ thực tế.",
    kpis: [
      { value: "200", label: "Người tham gia khảo sát (học sinh và phụ huynh)" },
      { value: "5", label: "Tiêu chí đánh giá sản phẩm cốt lõi" },
      { value: "20.000đ", label: "Mức giá niêm yết mỗi túi thảo mộc" },
    ],
    rows: [
      { label: "Ưa chuộng hương thơm thảo mộc dịu nhẹ (trà xanh, sả, quế, hồi)", percent: null, count: null },
      { label: "Đánh giá tốt khả năng hút ẩm và khử mùi ở không gian nhỏ", percent: null, count: null },
      { label: "Thấy tiện lợi với thẻ chỉ thị độ ẩm giúp biết lúc cần phơi sấy", percent: null, count: null },
      { label: "Cho rằng mức giá 20.000đ / túi là hợp lý, dễ tiếp cận", percent: null, count: null },
      { label: "Sẵn sàng giới thiệu sản phẩm cho bạn bè và gia đình", percent: null, count: null },
    ],
  },

  /*
   * Minh chứng giấy tờ cuộc thi. Để image: "" nếu chưa chụp ảnh tài liệu thật.
   */
  showProofSection: true,
  proofs: [
    {
      title: "Phiếu đặt hàng và phản hồi",
      subtitle: "Mẫu biểu minh họa — bấm để xem phóng to",
      status: "Mẫu biểu minh họa",
      image: "assets/img/proof-order.jpg",
    },
    {
      title: "Phiếu giao nhận sản phẩm",
      subtitle: "Đối chiếu số lượng và người nhận (mẫu biểu minh họa)",
      status: "Mẫu biểu minh họa",
      image: "assets/img/proof-delivery.jpg",
    },
    {
      title: "Hồ sơ và báo cáo cuộc thi",
      subtitle: "Bìa mẫu tài liệu cuộc thi lần IX (2026–2027)",
      status: "Mẫu biểu minh họa",
      image: "assets/img/proof-report.jpg",
    },
  ],

  milestones: [
    { time: "Giai đoạn 1", title: "Khảo sát và chọn nguyên liệu", desc: "Tìm nguồn lá chè, sả, quế, hồi địa phương và thử nghiệm lớp hút ẩm." },
    { time: "Giai đoạn 2", title: "Hoàn thiện mẫu và thử nghiệm", desc: "Phối trộn tại phòng thực hành, đóng túi cửa sổ báo ẩm và lấy góp ý." },
    { time: "Giai đoạn 3", title: "Ra mắt Fanpage và dự thi lần IX", desc: "Giới thiệu sản phẩm tới cộng đồng, tối ưu hộp quà và website đặt hàng." },
  ],

  /*
   * 5 thành viên chính thức (đọc trực tiếp từ video thuyết trình gốc)
   */
  team: [
    {
      name: "Cao Bảo Nhi",
      role: "Trưởng nhóm",
      lead: true,
      photo: "assets/img/member-1-v6.jpg",
    },
    {
      name: "Vũ Ngọc Bảo Trâm",
      role: "Thành viên",
      lead: false,
      photo: "assets/img/member-2-v6.jpg",
    },
    {
      name: "Vũ Thị Thanh Thảo",
      role: "Thành viên",
      lead: false,
      photo: "assets/img/member-3-v6.jpg",
    },
    {
      name: "Nguyễn Anh Thơ",
      role: "Thành viên",
      lead: false,
      photo: "assets/img/member-4-v6.jpg",
    },
    {
      name: "Trần Phương Thảo",
      role: "Thành viên",
      lead: false,
      photo: "assets/img/member-5-v6.jpg",
    },
  ],

  /*
   * Thư viện ảnh thật (từ video gốc + Google Drive Full HD)
   */
  gallery: [
    { src: "assets/img/poster-wide-v3.jpg", tag: "Trọn bộ 5 mẫu", caption: "Đủ 5 kiểu dáng thực tế cùng hộp đựng sản phẩm và bảng gỗ thông điệp" },
    { src: "assets/img/poster-hero-v3.jpg", tag: "Poster tổng hợp", caption: "Túi thơm thảo mộc Hút ẩm – Khử mùi cùng 4 lợi ích và 4 thành phần chính" },
    { src: "assets/img/hand-window-v3.jpg", tag: "Cận cảnh thật", caption: "Tay cầm túi lưới bố trong suốt lộ thẻ chỉ thị độ ẩm 4 chấm xanh và tem QR" },
    { src: "assets/img/wardrobe-shoes-v3.jpg", tag: "Ứng dụng thật", caption: "Túi lưới xanh rêu treo thực tế trong tủ quần áo và kệ giày gỗ" },
    { src: "assets/img/desk-bgh-v3.jpg", tag: "Góc làm việc", caption: "Túi be thắt ruy-băng đỏ hoa nhỏ đặt trên bàn làm việc cạnh laptop và chậu cây" },
    { src: "assets/img/real-herbs-labeled-v4.jpg", tag: "Nguyên liệu khô", caption: "Phân loại sẵn lá trà xanh, hoa hồi, quế chi, sả khô và vỏ bưởi khô" },
    { src: "assets/img/real-giftbox-v4.jpg", tag: "Hộp quà mở nắp", caption: "Hộp quà đen hoàn thiện chứa các mẫu túi thật và tem QR dự án" },
    { src: "assets/img/real-box-original.jpg", tag: "Hộp quà thật", caption: "Hộp quà đen nắp gập dán tem lớn Túi Thơm Thảo Mộc có mã QR" },
    { src: "assets/img/real-lifestyle-lake.jpg", tag: "Ngoại cảnh", caption: "Nhóm mang đủ các mẫu túi thơm ra hồ chụp ảnh giới thiệu dự án" },
    { src: "assets/img/real-lifestyle-road.jpg", tag: "Ngoại cảnh", caption: "Các thành viên cùng kiểm tra túi mẫu trên đường làng đầy nắng" },
    { src: "assets/img/real-tea-hill.jpg", tag: "Nguồn nguyên liệu", caption: "Đồi chè xanh địa phương — nguồn lá chè xanh của dự án" },
    { src: "assets/img/real-picking-2.jpg", tag: "Thu hái", caption: "Nhóm trực tiếp hái lá chè xanh ngoài đồi" },
    { src: "assets/img/real-ingredients.jpg", tag: "Thành phần", caption: "Sả tươi, lá chè, quế, hoa hồi, than hoạt tính, hạt hút ẩm và thẻ chỉ thị độ ẩm" },
    { src: "assets/img/real-tea-leaves.jpg", tag: "Thảo mộc", caption: "Cận cảnh lá chè xanh trước khi sơ chế" },
    { src: "assets/img/real-lab-weigh.jpg", tag: "Thực hành", caption: "Cân đo tỉ lệ nguyên liệu tại phòng thực hành" },
    { src: "assets/img/real-lab-mix.jpg", tag: "Phối trộn", caption: "Thử nghiệm phối trộn từng công thức mùi hương" },
    { src: "assets/img/real-lab-pouch.jpg", tag: "Đóng gói", caption: "Đóng thảo mộc vào túi vải xanh rêu có ô cửa sổ" },
    { src: "assets/img/real-teacher-1.jpg", tag: "Đánh giá", caption: "Cô giáo trực tiếp kiểm tra mẫu túi thơm hoàn thiện" },
    { src: "assets/img/real-car-test.jpg", tag: "Trải nghiệm", caption: "Dùng thử túi thơm thảo mộc trong không gian ô tô" },
    { src: "assets/img/real-picking-1.jpg", tag: "Thu hái", caption: "Chọn những búp và lá chè non sạch" },
    { src: "assets/img/real-picking-3.jpg", tag: "Thu hái", caption: "Không khí làm việc nhóm tại đồi chè" },
    { src: "assets/img/real-display-table.jpg", tag: "Trưng bày", caption: "Bàn giới thiệu các mẫu túi và tem QR dự án" },
    { src: "assets/img/real-pack-box.jpg", tag: "Hộp quà", caption: "Chuẩn bị hộp quà đen lót giấy rơm thủ công" },
    { src: "assets/img/real-lab-test.jpg", tag: "Kiểm thử", caption: "Kiểm tra đồng đều nhiều mẫu thử song song" },
    { src: "assets/img/real-research.jpg", tag: "Ghi chép", caption: "Tổng hợp số liệu, tài liệu và phương án cải tiến" },
    { src: "assets/img/real-teacher-2.jpg", tag: "Góp ý", caption: "Thầy giáo xem thử và nhận xét mẫu túi" },
    { src: "assets/img/real-yard-check.jpg", tag: "Hoạt động", caption: "Kiểm tra thảo mộc trong khuôn viên trường" },
    { src: "assets/img/real-team-intro.jpg", tag: "Đội ngũ", caption: "5 thành viên dự án bên bàn trưng bày sản phẩm" },
    { src: "assets/img/real-team-wave.jpg", tag: "Dự án xanh", caption: "Cả nhóm cùng thành phẩm túi lẻ và hộp quà" },
  ],
};
