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
    school: "Đang cập nhật",
    locality: "Đang cập nhật",
    advisor: "Đang cập nhật",
    address: "Đang cập nhật",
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
      price: 0,
      isEstimatedPrice: true,
      unit: "túi",
      image: "assets/img/sku-standard-v2.jpg",
      imageAlt: "Túi thơm thảo mộc vải be thắt ruy-băng đỏ điểm hoa nhỏ và túi vải xám nắp gập cúc vàng",
      specs: {
        "Thành phần": "Lá chè, sả, quế, hoa hồi, than hoạt tính, hạt hút ẩm silica gel",
        "Bao bì": "Túi rút dây vải be thắt ruy-băng đỏ hoặc túi vải xám cúc vàng",
        "Không gian dùng": "Tủ quần áo, ngăn kéo, giày dép, balo, bàn làm việc",
        "Khối lượng": "Đang cập nhật theo quy cách chuẩn",
        "Hạn dùng": "Phơi nắng tái sinh theo màu chỉ thị ẩm (cập nhật chi tiết)",
      },
    },
    {
      id: "tui-cua-so",
      name: "Túi cửa sổ báo ẩm",
      badge: "Theo dõi trực quan",
      shortDesc: "Túi lưới organza viền bố vàng hoặc xanh rêu, nhìn thẳng thẻ chỉ thị độ ẩm 4 chấm xanh bên trong.",
      price: 0,
      isEstimatedPrice: true,
      unit: "túi",
      image: "assets/img/sku-window-v2.jpg",
      imageAlt: "Hai túi thơm cửa sổ lưới bố vàng và xanh rêu lộ thẻ chỉ thị độ ẩm 4 chấm xanh bên trong",
      specs: {
        "Thành phần": "Thảo mộc khô, than hoạt tính, hạt silica gel, thẻ chỉ thị độ ẩm",
        "Bao bì": "Túi rút dây viền bố/xanh rêu, mặt lưới trong suốt toàn thân",
        "Điểm khác biệt": "Nhìn rõ thẻ báo ẩm 4 chấm đổi màu ngay trong túi để kịp phơi sấy",
        "Khối lượng": "Đang cập nhật theo quy cách chuẩn",
        "Bảo quản": "Tránh ngâm nước trực tiếp, phơi nơi thoáng mát định kỳ",
      },
    },
    {
      id: "combo-4",
      name: "Combo 4 túi tiết kiệm",
      badge: "Dùng cả nhà",
      shortDesc: "Phối trọn bộ các dáng túi thực tế: lưới xanh rêu, trắng kem, lưới bố báo ẩm, túi be ruy-băng đỏ và xám cúc vàng.",
      price: 0,
      isEstimatedPrice: true,
      unit: "combo",
      image: "assets/img/sku-combo-v2.jpg",
      imageAlt: "Năm mẫu túi thơm thảo mộc thực tế xếp hàng dưới nắng gồm lưới xanh, trắng kem, lưới bố, be ruy-băng đỏ và xám cúc vàng",
      specs: {
        "Quy cách": "Set túi thảo mộc phối đa dạng màu và kiểu dáng thực tế",
        "Phù hợp": "Gia đình, ký túc xá, văn phòng nhỏ hoặc dùng thử nhiều góc phòng",
        "Thành phần": "Thảo mộc tự nhiên phối lớp hút ẩm – khử mùi an toàn",
        "Khối lượng": "Đang cập nhật theo quy cách chuẩn",
        "Ưu đãi": "Hỗ trợ báo giá tốt khi đặt số lượng nhiều qua Zalo",
      },
    },
    {
      id: "hop-qua",
      name: "Hộp quà tặng thảo mộc",
      badge: "Quà biếu xanh",
      shortDesc: "Hộp cứng màu đen nắp gập lót giấy rơm, trọn bộ các mẫu túi thơm thật kèm quế thanh, hoa hồi và tem QR.",
      price: 0,
      isEstimatedPrice: true,
      unit: "hộp",
      image: "assets/img/sku-giftbox-v2.jpg",
      imageAlt: "Hộp quà đen nắp gập lót giấy rơm chứa các mẫu túi thơm thực tế kèm thanh quế, hoa hồi và lá chè",
      specs: {
        "Quy cách": "Hộp quà đen cứng lót giấy rơm, nắp dán tem QR dự án",
        "Phù hợp": "Quà tặng thầy cô, bạn bè, đối tác, sự kiện sống xanh",
        "Tùy chỉnh": "Nhận kèm thiệp/tem QR dự án theo yêu cầu số lượng",
        "Khối lượng": "Đang cập nhật theo quy cách chuẩn",
        "Thời gian chuẩn bị": "Liên hệ Zalo để chốt số lượng và lịch giao",
      },
    },
  ],

  /*
   * 8 bước quy trình sản xuất (ảnh thật từ video & Google Drive).
   * Có thể cập nhật chi tiết định lượng/thời gian khi nhóm chốt hồ sơ.
   */
  processSteps: [
    {
      num: "01",
      title: "Thu hái lá chè và sả tươi",
      short: "Tận nguồn chè xanh địa phương, chọn lá nguyên vẹn sạch.",
      detail: "Nhóm trực tiếp ra đồi chè chọn lá chè tươi kết hợp sả tươi, đảm bảo nguồn thảo mộc sạch và gần gũi với địa phương.",
      tip: "Ưu tiên hái lúc sáng ráo sương để lá giữ tinh dầu thơm dịu.",
      image: "assets/img/real-picking-2.jpg",
    },
    {
      num: "02",
      title: "Phân loại và chuẩn bị nguyên liệu",
      short: "Tách riêng lá chè, sả, quế thanh, hoa hồi, than và silica gel.",
      detail: "Bốn nhóm nguyên liệu được kiểm tra sạch sẽ: sả tươi, lá chè xanh, thanh quế – hoa hồi và lớp hút ẩm gồm than hoạt tính, hạt silica gel kèm thẻ chỉ thị độ ẩm.",
      tip: "Nguyên liệu không ẩm mốc giúp mùi thơm tự nhiên, bền hơn.",
      image: "assets/img/real-ingredients.jpg",
    },
    {
      num: "03",
      title: "Rửa sạch và phơi sấy khô",
      short: "Làm sạch thảo mộc rồi phơi ráo/sấy ở nhiệt độ phù hợp.",
      detail: "Thảo mộc sau khi rửa sạch được để ráo và phơi/sấy khô để giảm ẩm nội tại, giữ trọn mùi thơm dễ chịu khi đóng túi.",
      tip: "Tránh sấy quá gắt làm bay mất tinh dầu lá chè và sả.",
      image: "assets/img/real-wash-dry.jpg",
    },
    {
      num: "04",
      title: "Cân định lượng trong phòng thực hành",
      short: "Đo tỉ lệ thảo mộc và lớp hút ẩm đồng đều cho từng túi.",
      detail: "Tại phòng thực hành của trường, nhóm cân thử nhiều tỉ lệ giữa lá chè, quế, hồi, sả, than hoạt tính và silica gel để tìm công thức dễ chịu nhất.",
      tip: "Ghi chép từng mẻ thử để dễ so sánh độ lưu hương và độ hút ẩm.",
      image: "assets/img/real-lab-weigh.jpg",
    },
    {
      num: "05",
      title: "Phối trộn và thử nghiệm mùi hương",
      short: "Trộn đều hỗn hợp thảo mộc khô với lớp than khử mùi.",
      detail: "Quế và hoa hồi tạo nốt hương ấm áp, lá chè và sả cho cảm giác thanh mát, than hoạt tính hỗ trợ hấp phụ mùi hôi trong không gian kín.",
      tip: "Kiểm tra trực tiếp cùng thầy cô trước khi nhân rộng mẫu.",
      image: "assets/img/real-lab-mix.jpg",
    },
    {
      num: "06",
      title: "Đóng túi vải và gắn thẻ báo ẩm",
      short: "Cho hỗn hợp vào túi vải bố/cửa sổ trong kèm thẻ chỉ thị độ ẩm.",
      detail: "Tùy dòng sản phẩm, nhóm đóng túi rút dây vải bố mộc hoặc túi cửa sổ trong có cúc bấm và đặt thẻ chỉ thị màu ẩm ở vị trí dễ nhìn.",
      tip: "Vải thưa dệt tự nhiên giúp hương khuếch tán đều mà không rơi vụn.",
      image: "assets/img/real-lab-pouch.jpg",
    },
    {
      num: "07",
      title: "Thử nghiệm thực tế và ghi nhận góp ý",
      short: "Trải nghiệm trên bàn làm việc, tủ đồ, ô tô và xin phản hồi.",
      detail: "Sản phẩm mẫu được gửi thầy cô và người dùng thực tế đánh giá mùi hương, kích thước túi và tính tiện lợi khi treo trên xe hơi.",
      tip: "Mỗi góp ý được nhóm ghi vào sổ nghiên cứu để cải tiến bản tiếp theo.",
      image: "assets/img/real-teacher-1.jpg",
    },
    {
      num: "08",
      title: "Đóng hộp quà và gắn tem QR",
      short: "Sắp xếp vào hộp quà giấy rơm, kiểm tra cuối trước khi giao.",
      detail: "Hộp quà nắp gập được lót giấy rơm bảo vệ, đặt túi thơm ngay ngắn cùng tem QR dẫn tới thông tin dự án và kênh đặt hàng.",
      tip: "Bảo quản nơi khô thoáng trước khi tới tay khách hàng.",
      image: "assets/img/real-pack-box.jpg",
    },
  ],

  /*
   * Khảo sát dự án. Khi có số liệu thật, sửa hasData: true và điền sampleSize + rows.
   * Ví dụ row: { label: "Hài lòng với mùi hương tự nhiên", percent: 92, count: 37 }
   */
  survey: {
    hasData: false,
    title: "Kết quả khảo sát người dùng",
    sampleSize: 0,
    note: "Nhóm đang tổng hợp số liệu khảo sát thực tế từ giáo viên, phụ huynh và học sinh. Biểu đồ sẽ tự động hiển thị ngay khi bạn cập nhật survey.hasData = true trong config.js.",
    rows: [],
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
      role: "Trưởng nhóm · Kĩ thuật sản phẩm",
      lead: true,
      photo: "assets/img/member-1.jpg",
    },
    {
      name: "Vũ Ngọc Bảo Trâm",
      role: "Phụ trách tài chính",
      lead: false,
      photo: "assets/img/member-2.jpg",
    },
    {
      name: "Vũ Thị Thanh Thảo",
      role: "Nghiên cứu pháp lí",
      lead: false,
      photo: "assets/img/member-3.jpg",
    },
    {
      name: "Nguyễn Anh Thơ",
      role: "Truyền thông Marketing và Phát triển SP",
      lead: false,
      photo: "assets/img/member-4.jpg",
    },
    {
      name: "Trần Phương Thảo",
      role: "Truyền thông Marketing và Phát triển SP",
      lead: false,
      photo: "assets/img/member-5.jpg",
    },
  ],

  /*
   * Thư viện ảnh thật (từ video gốc + Google Drive Full HD)
   */
  gallery: [
    { src: "assets/img/real-grass-5bags.jpg", tag: "Ảnh chụp thật", caption: "Năm mẫu túi thơm thảo mộc thực tế dưới nắng sớm giữa vườn xanh" },
    { src: "assets/img/real-lineup-original.jpg", tag: "Trọn bộ 5 mẫu", caption: "Đủ 5 kiểu dáng thực tế: lưới xanh rêu, trắng kem, lưới bố, be ruy-băng đỏ và xám cúc vàng" },
    { src: "assets/img/real-hand-window.jpg", tag: "Cận cảnh thật", caption: "Túi lưới bố trong suốt lộ thẻ chỉ thị độ ẩm 4 chấm xanh và tem QR" },
    { src: "assets/img/real-wardrobe-shoes.jpg", tag: "Ứng dụng thật", caption: "Túi lưới xanh rêu treo thực tế trong tủ quần áo và kệ giày" },
    { src: "assets/img/real-box-original.jpg", tag: "Hộp quà thật", caption: "Hộp quà đen nắp gập dán tem lớn Túi Thơm Thảo Mộc có mã QR" },
    { src: "assets/img/real-lifestyle-lake.jpg", tag: "Ngoại cảnh", caption: "Nhóm mang đủ các mẫu túi thơm ra hồ chụp ảnh giới thiệu dự án" },
    { src: "assets/img/real-lifestyle-road.jpg", tag: "Ngoại cảnh", caption: "Các thành viên cùng kiểm tra túi mẫu trên đường làng đầy nắng" },
    { src: "assets/img/real-desk-bgh.jpg", tag: "Góc làm việc", caption: "Túi be thắt ruy-băng đỏ hoa nhỏ đặt tại bàn làm việc và góp ý dự án" },
    { src: "assets/img/real-tea-hill.jpg", tag: "Nguồn nguyên liệu", caption: "Đồi chè xanh địa phương — nguồn lá chè tươi của dự án" },
    { src: "assets/img/real-picking-2.jpg", tag: "Thu hái", caption: "Nhóm trực tiếp hái lá chè tươi ngoài đồi" },
    { src: "assets/img/real-ingredients.jpg", tag: "Thành phần", caption: "Sả tươi, lá chè, quế, hoa hồi, than hoạt tính, silica gel và thẻ chỉ thị độ ẩm" },
    { src: "assets/img/real-tea-leaves.jpg", tag: "Thảo mộc", caption: "Cận cảnh lá chè tươi trước khi sơ chế" },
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
