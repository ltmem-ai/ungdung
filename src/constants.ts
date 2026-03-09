export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Ngày 30/4/1975 đánh dấu sự kiện lịch sử trọng đại nào của dân tộc Việt Nam?",
    options: [
      "Chiến thắng Điện Biên Phủ",
      "Giải phóng miền Nam, thống nhất đất nước",
      "Cách mạng Tháng Tám thành công",
      "Ký kết Hiệp định Paris"
    ],
    correctAnswer: 1,
    explanation: "Ngày 30/4/1975 là ngày miền Nam hoàn toàn giải phóng, non sông thu về một mối."
  },
  {
    id: 2,
    question: "Chiếc xe tăng đầu tiên húc đổ cổng chính Dinh Độc Lập vào trưa ngày 30/4/1975 mang số hiệu bao nhiêu?",
    options: [
      "Xe tăng 390",
      "Xe tăng 843",
      "Xe tăng 545",
      "Xe tăng 722"
    ],
    correctAnswer: 0,
    explanation: "Xe tăng 390 do Trung úy Vũ Đăng Toàn chỉ huy là chiếc xe đầu tiên húc đổ cổng chính Dinh Độc Lập."
  },
  {
    id: 3,
    question: "Ai là người đã cắm lá cờ giải phóng trên nóc Dinh Độc Lập vào lúc 11 giờ 30 phút ngày 30/4/1975?",
    options: [
      "Bùi Quang Thận",
      "Vũ Đăng Toàn",
      "Nguyễn Văn Tập",
      "Ngô Sỹ Nguyên"
    ],
    correctAnswer: 0,
    explanation: "Đại úy Bùi Quang Thận là người đã cắm lá cờ cách mạng trên nóc Dinh Độc Lập."
  },
  {
    id: 4,
    question: "Chiến dịch cuối cùng giải phóng miền Nam có tên gọi là gì?",
    options: [
      "Chiến dịch Tây Nguyên",
      "Chiến dịch Huế - Đà Nẵng",
      "Chiến dịch Hồ Chí Minh",
      "Chiến dịch Đường 9 - Nam Lào"
    ],
    correctAnswer: 2,
    explanation: "Chiến dịch Hồ Chí Minh (từ 26/4 đến 30/4/1975) là chiến dịch quyết định thắng lợi hoàn toàn."
  },
  {
    id: 5,
    question: "Tổng thống cuối cùng của chế độ Việt Nam Cộng hòa là ai?",
    options: [
      "Nguyễn Văn Thiệu",
      "Trần Văn Hương",
      "Dương Văn Minh",
      "Nguyễn Cao Kỳ"
    ],
    correctAnswer: 2,
    explanation: "Dương Văn Minh là Tổng thống cuối cùng, người đã đọc lời tuyên bố đầu hàng không điều kiện."
  },
  {
    id: 6,
    question: "Chiến dịch Hồ Chí Minh bắt đầu vào ngày nào?",
    options: [
      "20/4/1975",
      "26/4/1975",
      "28/4/1975",
      "30/4/1975"
    ],
    correctAnswer: 1,
    explanation: "Chiến dịch Hồ Chí Minh chính thức bắt đầu vào lúc 17 giờ ngày 26/4/1975."
  },
  {
    id: 7,
    question: "Trước khi mang tên 'Dinh Độc Lập', tòa nhà này có tên gọi là gì?",
    options: [
      "Dinh Gia Long",
      "Dinh Norodom",
      "Dinh Thống Nhất",
      "Dinh Toàn Quyền"
    ],
    correctAnswer: 1,
    explanation: "Dinh Norodom là tên gọi ban đầu của Dinh Độc Lập khi được người Pháp xây dựng."
  },
  {
    id: 8,
    question: "Bài hát nổi tiếng nào thường được vang lên trong ngày kỷ niệm 30/4?",
    options: [
      "Tiến quân ca",
      "Như có Bác Hồ trong ngày vui đại thắng",
      "Giải phóng miền Nam",
      "Mùa xuân trên Thành phố Hồ Chí Minh"
    ],
    correctAnswer: 1,
    explanation: "Bài hát 'Như có Bác Hồ trong ngày vui đại thắng' của nhạc sĩ Phạm Tuyên đã trở thành biểu tượng của ngày vui thống nhất."
  },
  {
    id: 9,
    question: "Thành phố Sài Gòn - Gia Định chính thức được đổi tên thành Thành phố Hồ Chí Minh vào năm nào?",
    options: [
      "1975",
      "1976",
      "1977",
      "1980"
    ],
    correctAnswer: 1,
    explanation: "Tại kỳ họp thứ nhất Quốc hội khóa VI (tháng 7/1976), Quốc hội đã quyết định đổi tên Sài Gòn - Gia Định thành Thành phố Hồ Chí Minh."
  },
  {
    id: 10,
    question: "Ý nghĩa to lớn nhất của đại thắng mùa Xuân 1975 là gì?",
    options: [
      "Kết thúc 21 năm kháng chiến chống Mỹ",
      "Mở ra kỷ nguyên độc lập, thống nhất và đi lên CNXH",
      "Đập tan bộ máy chính quyền tay sai",
      "Cả 3 phương án trên"
    ],
    correctAnswer: 3,
    explanation: "Đại thắng mùa Xuân 1975 mang ý nghĩa tổng hợp: kết thúc chiến tranh, thống nhất đất nước và mở ra kỷ nguyên mới."
  }
];
