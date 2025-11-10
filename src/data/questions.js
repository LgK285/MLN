// Dữ liệu câu hỏi phân loại theo chủ đề - Cạnh tranh & Độc quyền
export const questionCategories = [
  { id: 'tong-quan', name: 'Tổng quan chủ đề', icon: '📘' },
  { id: 'phan-1', name: 'Phần 1: Cạnh tranh & độc quyền', icon: '1️⃣' },
  { id: 'phan-2', name: 'Phần 2: Lý luận V.I. Lênin', icon: '2️⃣' },
  { id: 'phan-3', name: 'Phần 3: Biểu hiện mới & vai trò', icon: '3️⃣' },
]

export const theoryQuestions = {
  'tong-quan': [
    {
      id: 1,
      question: 'Chủ đề: Cạnh tranh và độc quyền trong nền kinh tế thị trường',
      answer: 'Đây là chủ đề tổng quát bao gồm khái niệm, cơ chế và tác động của độc quyền trong nền kinh tế thị trường; lý luận của V.I. Lênin về độc quyền và độc quyền nhà nước; các biểu hiện mới của độc quyền, độc quyền nhà nước trong thời đại ngày nay và vai trò lịch sử của chủ nghĩa tư bản.'
    },
    {
      id: 2,
      question: 'Bao quát nội dung (3 phần lớn)',
      answer: [
        '1) Cạnh tranh ở cấp độ độc quyền trong nền kinh tế thị trường.',
        '2) Lý luận của V.I. Lênin về đặc điểm kinh tế của độc quyền và độc quyền nhà nước trong nền kinh tế thị trường tư bản.',
        '3) Biểu hiện mới của độc quyền, độc quyền nhà nước trong điều kiện ngày nay; vai trò lịch sử của chủ nghĩa tư bản.'
      ].join('\n')
    },
  ],
  'phan-1': [
    {
      id: 1,
      question: '1. Cạnh tranh ở cấp độ độc quyền trong nền kinh tế thị trường',
      answer: 'Trình bày bản chất cạnh tranh khi các tổ chức độc quyền chi phối: hình thành giá cả độc quyền, lợi nhuận độc quyền và tác động đến cấu trúc thị trường, doanh nghiệp và người tiêu dùng.'
    },
    {
      id: 2,
      question: '1.1. Độc quyền, độc quyền nhà nước và tác động của độc quyền',
      answer: 'Độc quyền là sự liên minh của các doanh nghiệp lớn có khả năng thâu tóm sản xuất – tiêu thụ một số hàng hóa và định ra giá cả độc quyền để thu lợi nhuận độc quyền cao. Độc quyền nhà nước là hình thức nhà nước nắm giữ vị thế độc quyền ở các lĩnh vực then chốt nhằm tạo sức mạnh vật chất bảo đảm ổn định chế độ trong những điều kiện lịch sử nhất định.'
    },
    {
      id: 3,
      question: '1.1.1. Nguyên nhân hình thành độc quyền',
      answer: [
        'Một là: Sự phát triển của lực lượng sản xuất và khoa học – kỹ thuật thúc đẩy hình thành các xí nghiệp lớn, tạo tiền đề cho tổ chức độc quyền.',
        'Thứ hai: Do cạnh tranh – doanh nghiệp nhỏ hợp nhất hoặc bị loại bỏ.',
        'Thứ ba: Tác động của khủng hoảng và sự phát triển của hệ thống tín dụng tạo điều kiện tập trung tư bản.'
      ].join('\n- ')
    },
    {
      id: 4,
      question: '1.1.1.b. Độc quyền nhà nước – nguyên nhân và bản chất',
      answer: [
        'Bản chất: Nhà nước nắm giữ vị thế độc quyền, duy trì sức mạnh các tổ chức độc quyền ở lĩnh vực then chốt để ổn định kinh tế – xã hội.',
        'Nguyên nhân hình thành:',
        '• Thứ nhất: Tích tụ và tập trung tư bản/sản xuất ngày càng lớn → đòi hỏi điều tiết xã hội, kế hoạch hóa tập trung.',
        '• Thứ hai: Phân công lao động xã hội phát triển → xuất hiện ngành mới cần đầu tư lớn, thu hồi vốn chậm, ít lợi nhuận.',
        '• Thứ ba: Sự thống trị độc quyền làm nảy sinh mâu thuẫn tư bản – vô sản → nhà nước can thiệp để xoa dịu.',
        '• Thứ tư: Mở rộng quan hệ kinh tế đối ngoại → bảo hộ tư bản, tạo môi trường quốc tế thuận lợi.'
      ].join('\n')
    },
    {
      id: 5,
      question: '1.1.2. Tác động của độc quyền trong nền kinh tế thị trường',
      answer: [
        'Tác động tích cực:',
        '1) Tạo điều kiện cho nghiên cứu – phát triển khoa học kỹ thuật.',
        '2) Nâng cao năng suất lao động và năng lực cạnh tranh.',
        '3) Tạo sức mạnh kinh tế thúc đẩy hiện đại hóa.',
        'Tác động tiêu cực:',
        '1) Thiệt hại cho người tiêu dùng và xã hội do giá cả độc quyền.',
        '2) Có thể kìm hãm tiến bộ kỹ thuật và phát triển kinh tế – xã hội.',
        '3) Tăng phân hóa giàu nghèo.'
      ].join('\n')
    },
    {
      id: 6,
      question: '1.2. Quan hệ cạnh tranh trong trạng thái độc quyền',
      answer: [
        '• Tổ chức độc quyền ↔ Xí nghiệp ngoài độc quyền.',
        '• Tổ chức độc quyền ↔ Tổ chức độc quyền.',
        '• Nội bộ tổ chức độc quyền ↔ Nội bộ tổ chức độc quyền.'
      ].join('\n')
    },
  ],
  'phan-2': [
    {
      id: 1,
      question: '2. Lý luận của V.I. Lênin về đặc điểm kinh tế của độc quyền',
      answer: 'Lênin phân tích đặc trưng kinh tế của giai đoạn chủ nghĩa tư bản độc quyền và độc quyền nhà nước: tích tụ – tập trung tư bản, tư bản tài chính, xuất khẩu tư bản, phân chia thị trường thế giới và kéo theo sự phân định lãnh thổ ảnh hưởng.'
    },
    {
      id: 2,
      question: '2.1. Các tổ chức độc quyền có quy mô tích lũy và tập trung tư bản lớn',
      answer: [
        'Các hình thức tổ chức độc quyền:',
        '1) Conglomerate.',
        '2) Consortium: Liên minh đa ngành, hiệp nghị giữa ngân hàng và công nghiệp để triển khai nghiệp vụ tài chính lớn (thường do ngân hàng độc quyền đứng đầu).',
        '3) Trust: Thống nhất sản xuất và lưu thông dưới hội đồng quản trị; cổ đông hưởng lợi theo cổ phần (Mỹ là nơi hình thành mạnh).',
        '4) Syndicate: Độc quyền khâu lưu thông; mua bán do một ban quản trị, mục tiêu thống nhất đầu mối để bán đắt – mua rẻ (phát triển ở Pháp).',
        '5) Cartel: Liên minh độc quyền về giá cả, phân chia thị trường, sản lượng… các thành viên vẫn độc lập sản xuất – lưu thông; liên minh kém vững chắc.'
      ].join('\n')
    },
    {
      id: 3,
      question: '2.1.2. Sức mạnh tổ chức độc quyền do tư bản tài chính chi phối',
      answer: 'Nguồn gốc tư bản tài chính: song song tích tụ – tập trung trong công nghiệp là tích tụ – tập trung tư bản trong ngân hàng; hợp nhất hình thành các tổ chức độc quyền ngân hàng chi phối nền kinh tế.'
    },
    {
      id: 4,
      question: '2.1.3. Xuất khẩu tư bản trở thành phổ biến',
      answer: [
        'Xuất khẩu hàng hóa là đặc điểm của giai đoạn tự do cạnh tranh; xuất khẩu tư bản là đặc điểm của giai đoạn độc quyền.',
        'Xuất khẩu tư bản: xuất khẩu giá trị (đầu tư ra nước ngoài) nhằm chiếm đoạt giá trị thặng dư và lợi nhuận ở nước nhập khẩu tư bản.'
      ].join('\n')
    },
    {
      id: 5,
      question: '2.1.4. Phân chia thị trường thế giới giữa các tập đoàn độc quyền',
      answer: [
        'Thực chất: phân chia thị trường tiêu thụ, nguồn nguyên liệu và địa bàn đầu tư.',
        'Biểu hiện mới: ngoài tổ chức độc quyền quốc gia còn có các quốc gia tư bản (phát triển và đang phát triển) tham gia; hình thành các liên minh và khối liên kết khu vực.'
      ].join('\n')
    },
    {
      id: 6,
      question: '2.1.5. Lôi kéo chính phủ phân định lãnh thổ ảnh hưởng',
      answer: 'Chủ nghĩa tư bản phát triển càng cao, nguyên liệu càng khan hiếm, cạnh tranh càng gay gắt → cuộc đấu tranh chiếm thuộc địa và phân chia lãnh thổ càng quyết liệt hơn.'
    },
    {
      id: 7,
      question: '2.2. Đặc điểm của độc quyền nhà nước trong chủ nghĩa tư bản',
      answer: 'Gồm (1) sự kết hợp nhân sự giữa tổ chức độc quyền và nhà nước; (2) sự hình thành – phát triển sở hữu độc quyền nhà nước; (3) hệ thống điều tiết kinh tế của nhà nước tư sản.'
    },
    {
      id: 8,
      question: '2.2.1. Sự kết hợp về nhân sự giữa tổ chức độc quyền và nhà nước',
      answer: [
        'Ví dụ: Liên đoàn công nghiệp Italia, Tổ chức liên hợp công nghệ Đức, Liên đoàn công thương Anh.',
        'Sự kết hợp chi phối đường lối kinh tế – chính trị, mang lại lợi ích cho tư bản độc quyền.'
      ].join('\n')
    },
    {
      id: 9,
      question: '2.2.2. Sở hữu độc quyền nhà nước: hình thức và chức năng',
      answer: [
        'Khái niệm: sở hữu tập thể của giai cấp tư bản độc quyền nhằm ủng hộ và phục vụ lợi ích của tư bản độc quyền; sự kết hợp giữa sở hữu nhà nước và sở hữu tư bản độc quyền.',
        'Hình thức: động sản, bất động sản, doanh nghiệp nhà nước (đặc biệt hạ tầng KT-XH).',
        'Chức năng:',
        '1) Mở rộng sản xuất TBCN, bảo đảm địa bàn cho phát triển tư bản.',
        '2) Giải phóng tư bản khỏi các ngành ít lãi để đầu tư vào ngành hiệu quả.',
        '3) Làm chỗ dựa kinh tế cho nhà nước điều tiết quá trình kinh tế phục vụ lợi ích tư bản độc quyền.'
      ].join('\n')
    },
    {
      id: 10,
      question: '2.2.3. Hệ thống điều tiết kinh tế của nhà nước tư sản',
      answer: [
        'Là tổng thể các thiết chế, thể chế kinh tế có khả năng điều tiết vận động của toàn bộ nền kinh tế theo lợi ích tư bản độc quyền.',
        'Chính sách: chống khủng hoảng chu kỳ, chống lạm phát, thúc đẩy tăng trưởng, bảo đảm an sinh xã hội, kinh tế đối ngoại.',
        'Công cụ: ngân sách, thuế, hệ thống tiền tệ – tín dụng, doanh nghiệp nhà nước.'
      ].join('\n')
    },
  ],
  'phan-3': [
    {
      id: 1,
      question: '3. Biểu hiện mới của độc quyền, độc quyền nhà nước và vai trò lịch sử của CNTB',
      answer: 'Khái quát các biểu hiện mới trong thời đại toàn cầu hóa và đánh giá vai trò lịch sử của chủ nghĩa tư bản.'
    },
    {
      id: 2,
      question: '3.1. Biểu hiện mới của tích tụ và tập trung tư bản',
      answer: 'Xuất hiện các công ty độc quyền xuyên quốc gia bên cạnh sự phát triển của doanh nghiệp vừa và nhỏ; hình thành các tổ chức độc quyền mới như Concern và Conglomerate.'
    },
    {
      id: 3,
      question: '3.1.2. Vai trò mới của tư bản tài chính trong tập đoàn độc quyền',
      answer: 'Tư bản tài chính hiện diện ở nhiều lĩnh vực: thị trường chứng khoán, giải trí, thể thao, dịch vụ quân sự, tín dụng… trong nước và quốc tế.'
    },
    {
      id: 4,
      question: '3.1.3. Những biểu hiện mới của xuất khẩu tư bản',
      answer: [
        '• Các nước tư bản phát triển xuất khẩu tư bản lẫn nhau (nhất là các ngành công nghệ cao).',
        '• Chủ thể xuất khẩu chủ yếu là các công ty xuyên quốc gia (FDI).',
        '• Hình thức chủ yếu: kết hợp xuất khẩu hàng hóa với xuất khẩu tư bản.',
        '• Giảm áp đặt kiểu thực dân, đề cao nguyên tắc cùng có lợi.'
      ].join('\n')
    },
    {
      id: 5,
      question: '3.1.4. Biểu hiện mới của phân chia thị trường thế giới giữa các liên minh',
      answer: 'Hai xu hướng nổi bật: toàn cầu hóa và khu vực hóa.'
    },
    {
      id: 6,
      question: '3.1.5. Phân chia lãnh thổ ảnh hưởng dưới chi phối của tập đoàn độc quyền',
      answer: [
        'Diễn ra dưới hình thức mới: các quốc gia dùng chiến lược “biên giới mềm”, bành trướng biên giới kinh tế.',
        'Nguy cơ chạy đua vũ trang, xung đột và “chiến tranh lạnh” dạng mới vẫn tiềm ẩn.'
      ].join('\n')
    },
    {
      id: 7,
      question: '3.2. Những biểu hiện mới của độc quyền nhà nước',
      answer: [
        'Cơ chế nhân sự: thể chế đa nguyên, phân quyền phổ biến; cơ chế thỏa hiệp để cùng tồn tại.',
        'Sở hữu nhà nước: chi tiêu ngân sách thuộc quyền lập pháp; hành pháp bị giới hạn bởi luật.',
        'Công cụ điều tiết: chính phủ nghị viện vận hành như “công ty cổ phần” theo logic tư bản.'
      ].join('\n')
    },
    {
      id: 8,
      question: '3.3. Vai trò lịch sử của chủ nghĩa tư bản: tích cực và giới hạn',
      answer: [
        'Tích cực: thúc đẩy lực lượng sản xuất phát triển nhanh; chuyển sản xuất nhỏ → sản xuất hiện đại; thực hiện xã hội hóa sản xuất.',
        'Giới hạn: mục tiêu vì lợi ích thiểu số tư sản; tham gia gây chiến tranh/xung đột; phân hóa giàu nghèo ngày càng sâu sắc.'
      ].join('\n')
    },
  ],
}

// Không sử dụng phần ôn tập trong phạm vi yêu cầu này
export const practiceQuestions = []
