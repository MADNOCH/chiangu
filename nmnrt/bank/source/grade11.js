// Ngân hàng câu hỏi
const questionBank = {
    mcKQTDCCHNL: {
        level1: [
            {
                question: "MB-KQCHVCNL-L1-001. Trao đổi chất và chuyển hóa năng lượng giúp gì cho sinh vật?",
                options: ["A. Giúp sinh vật mất năng lượng.",
                    "B. Giúp sinh vật tồn tại và phát triển.",
                    "C. Giúp sinh vật sống gần nhau hơn.",
                    "D. Giúp sinh vật sống xa nhau hơn."],
                answer: 1
            },
            {
                question: "MB-KQCHVCNL-L1-002. Sinh vật có thể tồn tại, sinh trưởng, phát triển và thích nghi với môi trường sống nhờ có",
                options: ["A. Trao đổi chất và sinh sản.", "B. Chuyển hóa năng lượng.", "C.  Trao đổi chất và chuyển hóa năng lượng.", "D. Trao đổi chất và cảm ứng."],
                answer: 2
            },
            {
                question: "MB-KQCHVCNL-L1-003. Mọi cơ thể sống đều không ngừng trao đổi chất và chuyển hóa năng lượng với môi trường, khi quá trình này dừng lại thì",
                options: ["A. Sinh vật sẽ sinh trưởng.", "B. Sinh vật sẽ phát triển.", "C. Sinh vật sẽ chết.", "D. Sinh vật sẽ vận động và sinh sản."],
                answer: 2
            },
            {
                question: "MB-KQCHVCNL-L1-004. Ví dụ về việc thu nhận các chất từ môi trường là",
                options: ["A. Lá cây hấp thụ ánh sáng.", "B. Chuyển hóa tinh bột thành glucose.", "C. Quá trình quang hợp.", "D. Các chất không sử dụng được sẽ bị đào thải khỏi cơ thể."],
                answer: 0
            },
            {
                question: "MB-KQCHVCNL-L1-005. Các chất không được tế bào và cơ thể sử dụng sẽ được",
                options: ["Tái hấp thu.", "B. Đào thải.", "C. Điều hòa.", "D. Tích lũy để sử dụng."],
                answer: 1
            },
            {
                question: "MB-KQCHVCNL-L1-006. Từ quá trình chuyển hóa vật chất và năng lượng trong sinh giới",
                options: ["A. Một phần năng lượng được các sinh vật dự trữ, một phần sử dung cho các hoạt động sống, còn lại được thải vào môi trường ở dạng nhiệt.", "B.   Hai phần năng lượng được các sinh vật dự trữ, một phần sử dung cho các hoạt động sống, còn lại được chuyển thành cơ năng.", "C. Một phần năng lượng được các sinh vật dự trữ, hai phần sử dung cho các hoạt động sống, còn lại được thải vào môi trường ở dạng nhiệt.", "D. Một phần năng lượng được các sinh vật dự trữ, một phần sử dung cho các hoạt động sống, còn lại được chuyển thành cơ năng."],
                answer: 0
            },
            {
                question: "MB-KQCHVCNL-L1-007. Quá trình trao đổi chất và chuyển hóa năng lượng luôn có sự … mật thiết với nhau.",
                options: ["A. Gắn bó.", "B. Độc lập.", "C. Tách rời.", "D. Liên kết một phần."],
                answer: 0
            },
            {
                question: "MB-KQCHVCNL-L1-008. Sinh vật tự dưỡng gồm",
                options: ["A. Quang tự dưỡng và hóa tự dưỡng.", "B. Nhiệt tự dưỡng và ánh sáng tự dưỡng.", "C. Tiêu thụ và phân giải.", "D. Ánh sáng tự dưỡng và quang tự dưỡng."],
                answer: 0
            },
            {
                question: "MB-KQCHVCNL-L1-009. Sinh vật nào dưới đây có khả năng tự dưỡng?",
                options: ["A.  Bò.", "B. Gà.", "C. Vi khuẩn lam.", "D. Hổ."],
                answer: 2
            },
            {
                question: "MB-KQCHVCNL-L1-010. Dị dưỡng là sinh vật",
                options: ["A. Có khả năng tổng hợp chất vô cơ thành chất hữu cơ.", "B. Có khả năng tổng hợp chất hữu cơ từ những chất hữu cơ có sẵn.", "C. Có khả năng tổng hợp chất dinh dưỡng thông qua quang hợp.", "D. Không có khả năng tổng hợp chất hữu cơ từ chất hữu cơ có sẵn."],
                answer: 1
            },
            {
                question: "MB-KQCHVCNL-L1-011. Ở thực vật và động vật đều có chung quá trình nào sau đây để tạo ra năng lượng?",
                options: ["A. Hô hấp.",
                    "B. Quang hợp.",
                    "C. Dị dưỡng.",
                    "D. Tự dưỡng."],
                answer: 0
            },
            {
                question: "MB-KQCHVCNL-L1-012. Nguồn năng lượng chủ yếu cung cấp cho sinh giới là?",
                options: ["A. ATP.",
                    "B. Nhiệt năng.",
                    "C. Động năng.",
                    "D. Quang năng."],
                answer: 3
            },
            // Thêm các câu hỏi MC KQ về TĐC và CHNL level 1 khác...
        ],
        level2: [
            {
                question: "MB-KQCHVCNL-L2-001. Điền vào chỗ trống: Các chất dinh dưỡng đã thu nhận được vận chuyển đến từng … thông qua hệ mạch ở thực vật và … ở động vật.",

                options: ["A. Ti thể - hệ tuần hoàn.", "B. Tế bào chất – hệ tuần hoàn.", "C. Tế bào – ti thể.", "D. Tế bào – hệ tuần hoàn."],
                answer: 3
            },
            {
                question: "MB-KQCHVCNL-L2-002. Cơ thể người lấy từ môi trường oxygen, nước và thức ăn để chuyển hóa thành năng lượng tích lũy ở dạng",

                options: ["A. ATP.", "B. ADP.", "C. Vô cơ.", "D. Nhiệt."],
                answer: 0
            },
            {
                question: "MB-KQCHVCNL-L2-003. Tất cả các cơ thể sống đều là hệ thống mở, luôn diễn ra … quá trình trao đổi chất và năng lượng với môi trường.",

                options: ["A. Sau.", "B. Trước.", "C. Đồng thời.", "D. Chậm hơn."],
                answer: 2
            },
            {
                question: "MB-KQCHVCNL-L2-004. Sinh vật dị dưỡng thường được phân thành",

                options: ["A.  Sinh vật tiêu thụ và sinh vật phân giải.", "B. Sinh vật hóa tổng hợp và sinh vật quang tổng hợp.", "C. Thực vật và động vật.", "D. Sinh vật ăn thực vật và sinh vật ăn động vật."],
                answer: 0
            },
            {
                question: "MB-KQCHVCNL-L2-005. Sinh vật tự dưỡng đóng vai trò",

                options: ["A. Là sinh vật sản xuất, chế biến nguyên liệu và năng lượng cho các sinh vật khác.", "B. Là sinh vật sản xuất, cung cấp nguyên liệu và năng lượng cho các sinh vật khác.", "C. Là sinh vật tiêu thụ, chế biến nguyên liệu và năng lượng cho các sinh vật khác.", "D. Là sinh vật tiêu thụ, cung cấp nguyên liệu và năng lượng cho các sinh vật khác."],
                answer: 1
            },


            // Thêm các câu hỏi MC KQ về TĐC và CHNL level 2 khác...
        ],
        level3: [

            {
                question: "MB-KQCHVCNL-L3-001. Sinh vật không cần trao đổi chất mà vẫn có thể sống được, ví dụ như lá cây, nó không cần ăn thịt mà vẫn có thể sống”. Điều này đúng hay sai?",
                options: ["A. Không kết luận được điều gì.",
                    "B. Điều này đúng.",
                    "C. Sai, vì lá cây không sống.",
                    "D. Sai, vì lá cây có chất dinh dưỡng từ cây nuôi."],
                answer: 3
            },


            // Thêm các câu hỏi MC KQ về TĐC và CHNL level 3 khác...
        ]
    },
    mcTDNVK: {
        level1: [
            {
                question: "MB-TĐNVK-L1-001. Thực vật trên cạn hấp thu nước và khoáng từ đất chủ yếu qua rễ nhờ các",
                options: ["A. tế bào biểu bì của hầu hết các cơ quan.", "B. rễ phụ.", "C. vòi hút.", "D. lông hút."],
                answer: 3
            },
            {
                question: "MB-TĐNVK-L1-002. Nước được vận chuyển ở thân chủ yếu",
                options: ["A. Qua mạch rây theo chiều từ trên xuống.", "B. Từ mạch gỗ sang mạch rây.", "C. Từ mạch rây sang mạch gỗ.", "D. Qua mạch gỗ."],
                answer: 3
            },
            {
                question: "MB-TĐNVK-L1-003. Cơ quan thoát hơi nước chủ yếu ở cây là",
                options: ["A. rễ.", "B. thân.", "C. lá.", "D. cành."],
                answer: 2
            },
            {
                "question": "MB-TĐNVK-L1-004. Rễ cây trên cạn hấp thụ nước và ion khoáng chủ yếu qua thành phần cấu tạo nào của rễ?",
                "options": [
                    "A. Đỉnh sinh trưởng.",
                    "B. Miền lông hút.",
                    "C. Miền sinh trưởng.",
                    "D. Rễ chính."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-005. Bộ phận giúp thực hiện quá trình thoát hơi nước ở lá là",
                "options": [
                    "A. Tế bào lông hút. ",
                    "B. Khí khổng. ",
                    "C. Xylem. ",
                    "D. Phloem."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-006. Bộ phận giúp thực hiện quá trình vận chuyển nước trong thân là",
                "options": [
                    "A. Tế bào lông hút.",
                    "B. Khí khổng.",
                    "C. Mạch dẫn.",
                    "D. Cuticle."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-007. Bộ phận giúp thực hiện quá trình vận chuyển nước và muối khoáng từ rễ lên lá là",
                "options": [
                    "A. Tế bào lông hút. ",
                    "B. Xylem. ",
                    "C. Phloem. ",
                    "D. Cuticle."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-008. Bộ phận giúp thực hiện quá trình vận chuyển nước và chất hữu cơ từ lá xuống các bộ phận khác của cây là",
                "options": [
                    "A. Tế bào lông hút. ",
                    "B. Xylem. ",
                    "C. Phloem. ",
                    "D. Cuticle."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-009. Nước trong cây có dạng chính là",
                "options": [
                    "A. nước liên kết.",
                    "B. nước tự do.",
                    "C. nước liên kết và tự do.",
                    "D. nước cứng."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-010. Nước tồn tại ở những trạng thái nào?",
                "options": [
                    "A. Thể rắn và thể lỏng.",
                    "B. Thể rắn và thể khí.",
                    "C. Thể lỏng và thể khí.",
                    "D. Thể rắn, thể lỏng và thể khí."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-011. Nước trên Trái Đất chiếm khoảng",
                "options": [
                    "A. 30% diện tích bề mặt.",
                    "B. 50% diện tích bề mặt.",
                    "C. 70% diện tích bề mặt.",
                    "D. 90% diện tích bề mặt."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-012. Nước liên kết có vai trò",
                "options": [
                    "A. làm tăng quá trình trao đổi chất diễn ra trong cơ thể.",
                    "B. làm giảm nhiệt độ của cơ thể khi thoát hơi nước.",
                    "C. làm tăng độ nhớt của chất nguyên sinh.",
                    "D. đảm bảo độ bền vững của hệ thống keo trong chất nguyên sinh của tế bào."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-013. Lông hút có vai trò chủ yếu là",
                "options": [
                    "A. lách vào bề mặt đất hút nước và muối khoáng cho cây.",
                    "B. bám vào kẽ đất làm cho cây đứng vững chắc. ",
                    "C. lách vào kẽ đất hở giúp cho rễ lấy được oxygen để hô hấp.",
                    "D. tế bào kéo dài thành lông, lách vào nhiều kẽ đất làm cho bộ rễ lan rộng."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-014. Vòng đai Caspari có vai trò",
                "options": [
                    "A. điều chỉnh dòng vận chuyển vào trung trụ.",
                    "B. điều chỉnh sự đóng mở của khí khổng.",
                    "C. điều chỉnh quá trình quang hợp của cây.",
                    "D. điều chỉnh hoạt động hô hấp của rễ."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-015. Thực vật lấy nước chủ yếu bằng cơ chế",
                "options": [
                    "A. hoạt tải.",
                    "B. thẩm thấu.",
                    "C. khuếch tán.",
                    "D. ẩm bào."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-016. Sự xâm nhập của nước vào tế bào lông hút theo cơ chế",
                "options": [
                    "A. chủ động.",
                    "B. thẩm thấu.",
                    "C. tốn năng lượng.",
                    "D. nhờ các bơm ion."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-017. Nước được vận chuyển từ tế bào lông hút vào bó mạch gỗ của rễ theo con đường nào?",
                "options": [
                    "A. Qua các tế bào sống.",
                    "B. Qua gian bào và qua các tế bào sống.",
                    "C. Qua chất nguyên sinh và không bào.",
                    "D. Qua gian bào và thành tế bào."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-018. Quá trình hấp thụ các ion khoáng ở rễ theo các hình thức cơ bản nào?",
                "options": [
                    "A. Khuếch tán và thẩm thấu.",
                    "B. Bị động và chủ động.",
                    "C. Cùng chiều và ngược chiều nồng độ.",
                    "D. Điện li và hút bám trao đổi."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-019. Tế bào mạch gỗ của cây gồm",
                "options": [
                    "A. quản bào và tế bào nội bì.",
                    "B. quản bào và tế bào lông hút.",
                    "C. quản bào và mạch ống.",
                    "D. quản bào và tế bào biểu bì."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-020. Khác với mạch rây, mạch gỗ có cấu tạo",
                "options": [
                    "A. gồm các tế bào chết.",
                    "B. gồm các tế bào sống nối thông với nhau.",
                    "C. gồm các tế bào sống và các tế bào chết.",
                    "D. gồm nhiều lớp tế bào có vách dày."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-021. Thành phần chủ yếu của dịch mạch gỗ là",
                "options": [
                    "A. glucose và tinh bột.",
                    "B. các chất dự trữ.",
                    "C. nước và tinh bột.",
                    "D. nước và ion khoáng."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-022. Các tế bào ở mạch rây là",
                "options": [
                    "A. các tế bào sống.",
                    "B. các tế bào chết.",
                    "C. các tế bào non.",
                    "D. các tế bào già."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-023. Chất tan được vận chuyển chủ yếu trong hệ mạch rây là",
                "options": [
                    "A. fructose.",
                    "B. glucose.",
                    "C. saccharose.",
                    "D. ion khoáng."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-024. Động lực chủ yếu của sự vận chuyển các chất trong mạch libe (mạch rây) là",
                "options": [
                    "A. sức hút của trọng lực.",
                    "B. sự chênh lệch áp suất thẩm thấu giữa các tế bào sản xuất và tiêu thụ saccharose.",
                    "C. sự chênh lệch nồng độ giữa các tế bào phần vỏ và phần ruột.",
                    "D. lực liên kết giữa dòng chất lỏng với thành mạch."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-025. Vai trò quan trọng nhất của thoát hơi nước là",
                "options": [
                    "A. giảm nhiệt độ bề mặt lá.",
                    "B. để mở khí khổng.",
                    "C. để hút khoáng.",
                    "D. để có động lực hút nước."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-026. Thoát hơi nước qua lá theo những con đường nào?",
                "options": [
                    "A. Qua khí khổng là chủ yếu và qua cuticle là thứ yếu.",
                    "B. Qua khí khổng là thứ yếu và qua cuticle là chủ yếu.",
                    "C. Qua mạch gỗ là chủ yếu và qua mạch rây là thứ yếu.",
                    "D. Qua mạch gỗ là thứ yếu và qua mạch rây là chủ yếu."
                ],
                "answer": 0,
                "image": null
            },
            {
                question: "MB-TĐNVK-L1-027. Dinh dưỡng ở thực vật là quá trình",

                options: ["A. hấp thụ nước, chất khoáng và dị hóa chúng thành chất sống của cơ thể thực vật.", "B. hấp thụ nước, chất khoáng và đồng hóa chúng thành chất sống của cơ thể thực vật.", "C. đào thải thụ nước, chất khoáng và dị hóa chúng thành chất sống của cơ thể thực vật.", "D. đào thải nước, chất khoáng và đồng hóa chúng thành chất sống của cơ thể thực vật."],
                answer: 1
            },
            {
                question: "MB-TĐNVK-L1-028. Nguyên tố nào sau đây là nguyên tố đa lượng?",

                options: ["A. Ca.", "B. Cl.", "C. Fe.", "D. Mo."],
                answer: 0
            },
            {
                question: "MB-TĐNVK-L1-029. Nguyên tố nào sau đây là nguyên tố vi lượng?",

                options: ["A. Zn.", "B. Mg.", "C. K.", "D. S."],
                answer: 0
            },
            {
                question: "MB-TĐNVK-L1-030. Quá trình trao đổi nước và khoáng ở thực vật diễn ra theo các giai đoạn nào?",

                options: ["A. Hấp thụ nước ở rễ → thoát hơi nước ở lá → vận chuyển nước ở thân.", "B. Hấp thụ nước ở rễ → vận chuyển nước ở thân → thoát hơi nước ở lá.", "C. Vận chuyển nước ở thân → thoát hơi nước ở lá → hấp thụ nước ở rễ.", "D. Vận chuyển nước ở thân → hấp thụ nước ở rễ → thoát hơi nước ở lá"],
                answer: 1
            },
            {
                question: "MB-TĐNVK-L1-031. Rễ hấp thu khoáng ở tế bào lông hút theo cơ chế:",
                options: ["A. thẩm thấu.", "B. chủ động.", "C. thụ động.", "D. chủ động và thụ động."],
                answer: 3
            },
            {
                question: "MB-TĐNVK-L1-032. Thực vật hấp thụ Nitơ dưới dạng nào?",
                options: ["A. N₂", "B. NO₃<sup>-</sup>", "C. NO₃<sup>-</sup> và NH₄<sup>+</sup>", "D. NO₃<sup>-</sup> và N₂"],
                answer: 2
            },
            {
                "question": "MB-TĐNVK-L1-033. Quá trình khử nitrate sẽ tạo ra ion khoáng nào?",
                "options": [
                    "A. Amonium.",
                    "B. Sulfate.",
                    "C. Sulfide.",
                    "D. Phosphate."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-034. Có bao nhiêu điều kiện dưới đây để quá trình có định nitrogen khi quyển có thể xảy ra? </br>1. Có các lục khử mạnh.</br>2. Được cung cấp năng lượng ATP.</br>3. Có sự tham gia của enzyme nitrogenase.</br>4. Thực hiện trong điều kiện kị khí.",
                "options": [
                    "A. 1.",
                    "B. 2.",
                    "C. 3.",
                    "D. 4."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-035. Cây cấn dùng nitrogen nào để hình thành các amino acid?",
                "options": [
                    "A. NO<sup>-</sup>.",
                    "B. NH₄<sup>+</sup>.",
                    "C. NO₂<sup>-</sup>.",
                    "D. N₂."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-036. Xác động, thực vật phải trải qua quá trình biến đổi nào cây mới sử dụng được nguồn nitrogen?",
                "options": [
                    "A. Quá trình nitrate hóa và phản nitrate hóa.",
                    "B. Quá trình amonium hóa và phản nitrate hóa.",
                    "C. Quá trình amonium hóa và nitrate hóa.",
                    "D. Quá trình có định nitrogen."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-037. Thực vật chỉ hấp thu dưỡng chất dạng nitrogen trong đất bằng hệ rễ là",
                "options": [
                    "A. Nitrogen nitrate (NO₃<sup>-</sup>), nitrogen amonium (NH₄<sup>+</sup>).",
                    "B. Nitrogen nitrate (NO₃<sup>-</sup>.).",
                    "C. Dạng nitrogen tự do trong khí quyển (N₂).",
                    "D. Nitrogen nitrite (NO₂<sup>-</sup>.)."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-038. Hấp thụ nước theo cơ chế thụ động của rễ là",
                "options": [
                    "A. hấp thụ sử dụng rất ít nguồn năng lượng ATP.",
                    "B. hấp thụ nước nhưng không hấp thụ ion khoáng.",
                    "C. hấp thụ không phụ thuộc vào áp suất thẩm thấu.",
                    "D. hấp thụ với các chất di chuyển theo thang nồng độ."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-039. Tham gia trực tiếp vào quá trình trao đổi chất, thiếu nó cây sẽ chết và nó không thể thay thế bởi bất kì nguyên tố nào khác. Đó là những mô tả về nguyên tố",
                "options": [
                    "A. vi lượng.",
                    "B. đa lượng.",
                    "C. phát sinh hữu cơ.",
                    "D. dinh dưỡng thiết yếu."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-040. Cố định nitrogen khí quyển là quá trình",
                "options": [
                    "A. biến nitrogen phân tử trong không khí thành các hợp chất giống đạm vô cơ.",
                    "B. biến nitrogen phân tử trong không khí thành đạm dễ tiêu trong đất, nhờ can thiệp của con người.",
                    "C. biến nitrogen phân tử trong không khí thành nitrogen tự do trong đất, nhờ tia lửa điện.",
                    "D. biến nitrogen trong không khí thành đạm dễ tiêu trong đất nhờ các loại vi khuẩn cố định đạm."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-041. Cân bằng nước là",
                "options": [
                    "A. tương quan giữa lượng nước cây hấp thụ vào so với lượng nước thoát ra của cây.",
                    "B. tương quan giữa lượng nước tưới vào cho đất so với lượng nước thoát ra của cây.",
                    "C. tương quan giữa lượng nước thoát ra so với lượng nước hút vào.",
                    "D. tương quan giữa lượng nước làm sản phẩm so với lượng nước thải ra qua quang hợp."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-042. Bón phân hợp lí là",
                "options": [
                    "A. sau khi thu hoạch phải bổ sung lượng phân cần thiết cho đất.",
                    "B. bón đúng lúc, đúng loại, đúng cách và đúng liều lượng.",
                    "C. phải bón đủ cho cây ba loại nguyên tố quan trọng là N, P, K.",
                    "D. phải bón thường xuyên cho cây."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-043 [THPTQG2025]. Quá trình khử nitrate trong cơ thể thực vật là quá trình biến đổi",
                "options": [
                    "A. NO₃<sup>-</sup> thành NH₄<sup>+</sup>.",
                    "B. NO₃<sup>-</sup> thành N₂.",
                    "C. N₂ thành NO₃<sup>-</sup>.",
                    "D. NH₄<sup>+</sup> thành NO₃<sup>-</sup>."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L1-044. Rễ cây trên cạn hấp thụ khoáng từ đất theo cơ chế nào?",
                "options": [
                    "A. Thụ động và thẩm tách.",
                    "B. Chủ động và thẩm thấu.",
                    "C. Thẩm thấu và thẩm tách.",
                    "D. Thụ động và chủ động."
                ],
                "answer": 3,

            },
        ],
        level2: [
            {
                question: "MB-TĐNVK-L2-001. Khi nói về quá trình vận chuyển các chất trong cây, phát biểu nào sau đây là đúng?",

                options: ["A.  Vận chuyển trong mạch gỗ là chủ động, còn mạch rây là bị động.", "B.  Dòng mạch gỗ luôn vận chuyển các chất vô cơ, dòng mạch rây luôn vận chuyển các chất hữu cơ.", "C.  Mạch gỗ vận chuyển glucose, còn mạch rây vận chuyển các chất hữu cơ khác.", "D. Mạch gỗ vận chuyển các chất từ rễ lên lá, mạch rây vận chuyển các chất từ lá xuống rễ."],
                answer: 3
            },
            {
                question: "MB-TĐNVK-L2-002. Trong mạch rây, dịch mạch rây có thể di chuyển:",

                options: ["A. chỉ theo 1 hướng.", "B. theo 2 hướng.", "C. theo 3 hướng.", "D. theo 4 hướng."],
                answer: 1
            },
            {
                question: "MB-TĐNVK-L2-003. Lượng nước thoát qua bề mặt lá phụ thuộc vào",

                options: ["A. Độ dày tầng cutin và lượng nước rễ hút vào.", "B. Độ dày tầng cutin và diện tích lá.", "C. Lượng nước rễ hút vào và diện tích lá.", "D. Số lượng chất diệp lục có trong lá."],
                answer: 1
            },
            {
                question: "MB-TĐNVK-L2-004. Khi tế bào mất nước sẽ có hiện tượng gì ở tế bào khí khổng?",

                options: ["A. thành mỏng hết căng ra làm cho thành dày duỗi thẳng, khí khổng đóng lại.", "B. thành dày căng ra làm cho thành mỏng cong theo, khí khổng đóng lại.", "C. thành dày căng ra làm cho thành mỏng co lại, khí khổng đóng lại.", "D. thành mỏng căng ra làm cho thành dày duỗi thẳng, khí khổng khép lại."],
                answer: 0
            },
            {
                question: "MB-TĐNVK-L2-005. Điền vào chỗ trống: Cân bằng nước trong cơ thể thực vật đạt được khi lượng nước cây hấp thu vào … lượng nước thoát ra.",

                options: ["A. bằng.", "B. bằng hoặc nhỏ hơn.", "C. bằng hoặc lớn hơn.", "D. lớn hơn hoặc nhỏ hơn."],
                answer: 2
            },
            {
                question: "MB-TĐNVK-L2-006. Hiện tượng mất cân bằng nước xảy ra biểu hiện bằng triệu chứng nào ở cây?",

                options: ["A. Héo ở lá và thân non.", "B. Thay đổi màu lá và thân non.", "C. Lá căng bóng.", "D. Rễ cây bị đứt đoạn."],
                answer: 0
            },
            {
                question: "MB-TĐNVK-L2-007. Trong các thí nghiệm sau đây, thí nghiệm nào sau đây chứng minh quá trình thoát hơi nước ở lá?",
                image: "/media/Grade11/Thoathoinuocola.png",
                options: ["A. Thí nghiệm 1.", "B. Thí nghiệm 3.", "C.Thí nghiệm 4.", "D.Thí nghiệm 2."],
                answer: 2
            },
            {
                "question": "MB-TĐNVK-L2-008. Điều nào sau đây là đúng khi nói về các loại rễ của cây?",
                "options": [
                    "A. Rễ cọc và rễ chùm đều có một rễ chính to, khỏe.",
                    "B. Rễ cọc và rễ chùm đều có nhiều rễ phụ mọc ra từ gốc thân. ",
                    "C. Rễ cọc có một rễ chính và nhiều rễ phụ, rễ chùm chỉ có các rễ nhỏ mọc ra từ gốc thân.",
                    "D. Rễ chùm có một rễ chính và nhiều rễ phụ, rễ cọc chỉ có các rễ nhỏ mọc ra từ gốc thân."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-009. Đặc điểm nào là đúng khi nói về quá trình trao đổi nước?",
                "options": [
                    "A. Quãng đường hấp thụ nước ở rễ là ngắn, vận chuyển nước ở thân là dài còn thoát hơi nước ở lá là rất ngắn.",
                    "B. Nước chỉ có thể đi từ đất vào rễ, từ rễ qua thân lên lá và từ lá đi rao ngoài không khí. ",
                    "C. Quá trình hấp thụ nước, vận chuyển nước và thoát hơi nước đều thực hiện với hai thành phần là nước và muối khoáng.",
                    "D. Cây sẽ phát triển tươi tốt nếu lượng nước lấy vào ít hơn lượng nước thoát ra."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-010. Sự xâm nhập của nước vào tế bào lông hút theo cơ chế",
                "options": [
                    "A. Thẩm thấu.",
                    "B. Chủ động. ",
                    "C. Nhờ các bơm ion.",
                    "D. Biến dạng màng."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-011. Sự hấp thụ ion khoáng thụ động của tế bào rễ cây phụ thuộc vào",
                "options": [
                    "A. hoạt động trao đổi chất.",
                    "B. chênh lệch nồng độ ion.",
                    "C. cung cấp năng lượng.",
                    "D. kích thước của rễ."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-012. Điều nào sau đây <b>không</b> đúng với vai trò của dạng nước tự do?",
                "options": [
                    "A. Tham gia vào quá trình trao đổi chất.",
                    "B. Làm giảm độ nhớt của chất nguyên sinh.",
                    "C. Giúp cho quá trình trao đổi chất diễn ra bình thường trong cơ thể.",
                    "D. Làm dung môi giúp giảm nhiệt độ khi thoát hơi nước."
                ],
                "answer": 1,
                "image": null
            },

            {
                "question": "MB-TĐNVK-L2-013. Trong các bộ phận của rễ, bộ phận nào quan trọng trong việc thực hiện chức năng hút nước nhất?",
                "options": [
                    "A. Miền lông hút vì chúng hút nước và muối khoáng cho cây.",
                    "B. Miền sinh trưởng làm cho rễ dài ra.",
                    "C. Chóp rễ giúp che chở cho rễ.",
                    "D. Miền trưởng thành bao gồm các tế bào rễ đã già."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-014. Đặc điểm cấu tạo của tế bào lông hút ở rễ cây phù hợp với chức năng hấp thụ nước là",
                "options": [
                    "A. thành tế bào dày, có thấm cuticle, chỉ có một không bào trung tâm lớn.",
                    "B. thành tế bào dày, không thấm cuticle, chỉ có một không bào trung tâm lớn.",
                    "C. thành tế bào mỏng, không thấm cuticle, chỉ có một không bào trung tâm nhỏ.",
                    "D. thành tế bào mỏng, không thấm cuticle, chỉ có một không bào trung tâm lớn."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-015. Khi nói về đặc điểm của tế bào lông hút liên quan đến quá trình hấp thụ nước ở rễ, phát biểu nào sau đây là không đúng?",
                "options": [
                    "A. Chỉ có một không bào trung tâm lớn.",
                    "B. Thành tế bào mỏng, không thấm cuticle.",
                    "C. Có nhiều không bào lớn.",
                    "D. Áp suất thẩm thấu rất cao do rễ hô hấp mạnh."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-016. Nhiều loài thực vật không có lông hút thì hấp thụ nước và các chất bằng cách nào?",
                "options": [
                    "A. Cây thủy sinh hấp thụ các chất bằng toàn bộ bề mặt của cơ thể.",
                    "B. Một số thực vật cạn hấp thụ các chất nhờ nấm rễ.",
                    "C. Nhờ rễ chính.",
                    "D. Cây thủy sinh hấp thụ các chất bằng toàn bộ cơ thể còn một số cây trên cạn hấp thụ nhờ nấm rễ."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-017. Một số loài cây gỗ lớn (thông, sồi) rễ không có lông hút nhưng chúng vẫn lấy được nước và muối khoáng nhờ",
                "options": [
                    "A. hấp thu trực tiếp qua biểu bì của rễ.",
                    "B. hình thành rễ phụ.",
                    "C. hệ lá hấp thụ nước trực tiếp.",
                    "D. chúng cộng sinh với một loại nấm hình thành nấm rễ."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-018. Trước khi vào mạch gỗ, nước và chất khoáng hòa tan trong đất phải đi qua tế bào nào đầu tiên?",
                "options": [
                    "A. Khí khổng.",
                    "B. Tế bào nội bì.",
                    "C. Tế bào lông hút.",
                    "D. Tế bào biểu bì."
                ],
                "answer": 2,
                "image": null
            },



            {
                "question": "MB-TĐNVK-L2-019. Áp suất rễ được thể hiện qua hiện tượng",
                "options": [
                    "A. rỉ nhựa và ứ giọt.",
                    "B. rỉ nhựa.",
                    "C. thoát hơi nước.",
                    "D. ứ giọt."
                ],
                "answer": 0,
                "image": null
            },

            {
                "question": "MB-TĐNVK-L2-020. Đặc điểm cấu tạo nào của tế bào khí khổng giúp khí khổng đóng mở thuận lợi?",
                "options": [
                    "A. Vách trong của tế bào dày, mép ngoài mỏng.",
                    "B. Vách trong và vách ngoài của tế bào đều rất dày.",
                    "C. Vách trong và vách ngoài của tế bào đều rất mỏng.",
                    "D. Vách trong của tế bào rất mỏng, vách ngoài dày."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-021. Khi tế bào khí khổng no nước thì",
                "options": [
                    "A. thành mỏng hết căng ra làm cho thành dày duỗi thẳng, khí khổng mở ra.",
                    "B. thành dày căng ra làm cho thành mỏng cong theo, khí khổng mở ra.",
                    "C. thành dày căng ra làm cho thành mỏng co lại, khí khổng mở ra.",
                    "D. thành mỏng căng ra làm cho thành dày căng theo, khí khổng mở ra."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-022. Con đường thoát hơi nước qua khí khổng có đặc điểm là",
                "options": [
                    "A. vận tốc lớn, được điều chỉnh bằng việc đóng mở khí khổng.",
                    "B. vận tốc nhỏ, được điều chỉnh bằng việc đóng mở khí khổng.",
                    "C. vận tốc lớn, không được điều chỉnh bằng việc đóng mở khí khổng.",
                    "D. vận tốc nhỏ, không được điều chỉnh bằng việc đóng mở khí khổng."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-023. Vai trò nào sau đây không phải là vai trò của quá trình thoát hơi nước?",
                "options": [
                    "A. Kích thích quá trình quang hợp và hô hấp diễn ra với tốc độ bình thường.",
                    "B. Tạo ra trạng thái hơi thiếu nước của mô, tạo điều kiện cho quá trình trao đổi chất diễn ra mạnh mẽ.",
                    "C. Là động lực bên trên của quá trình hút và vận chuyển nước.",
                    "D. Tránh sự đốt nóng lá cây bởi ánh sáng mặt trời."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-024. Con đường thoát hơi nước qua bề mặt lá (qua cuticle) có đặc điểm",
                "options": [
                    "A. tổng lượng nước lớn, không được điều chỉnh bằng việc đóng mở khí khổng.",
                    "B. tổng lượng nước nhỏ, không được điều chỉnh bằng việc đóng mở khí khổng.",
                    "C. tổng lượng nước lớn, được điều chỉnh bằng việc đóng mở khí khổng.",
                    "D. tổng lượng nước nhỏ, được điều chỉnh bằng việc đóng mở khí khổng."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-025. Phát biểu nào dưới đây là đúng về hiện tượng ứ giọt ở thực vật?",
                "options": [
                    "A. Ứ giọt xuất hiện ở mọi loài thực vật.",
                    "B. Rễ hấp thụ nhiều nước và thoát hơi nước kém gây ra hiện tượng ứ giọt.",
                    "C. Ứ giọt xảy ra khi nhiệt độ không khí tương đối thấp.",
                    "D. Chất lỏng hình thành từ hiện tượng ứ giọt là nhựa cây."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-026. Độ ẩm không khí càng thấp thì sự thoát hơi nước sẽ",
                "options": [
                    "A. không thay đổi.",
                    "B. càng yếu.",
                    "C. ngừng hẳn.",
                    "D. càng mạnh."
                ],
                "answer": 3,
                "image": null
            },
            {
                question: "MB-TĐNVK-L2-027. Phát biểu nào sau đây là sai khi nói về nguyên tố khoáng?",

                options: ["A. Trong thành phần cấu tạo của thực vật có hơn 50 nguyên tố, nhưng chỉ có khoảng 17 nguyên tố được xem là thiết yếu đối với cây.", "B. Khi thiếu nguyên tố khoáng thiết yếu, cây vẫn hoàn thành được chu kì sống của mình.", "C. Có hai loại nguyên tố khoáng là nguyên tố đa lượng và nguyên tố vi lượng.", "D. Nguyên tố khoáng có 2 vai trò chính là cấu trúc nên các thành phần của tế bào và điều tiết quá trình sinh lí."],
                answer: 1
            },
            {
                question: "MB-TĐNVK-L2-028. Mô tả nào sau đây là đúng về cơ chế hấp thụ khoáng thụ động ở rễ?",

                options: ["A. Chất khoáng hòa tan trong đất khuếch tán từ đất (nơi có nồng độ chất khoáng cao) vào rễ (nơi có nồng độ chất khoáng thấp).", "B. Chất khoáng được vận chuyển từ đất vào rễ ngược chiều gradient nồng độ, nhờ các chất mang được hoạt hóa bằng năng lượng.", "C. Chất khoáng được vận chuyển từ rễ vào đất ngược chiều gradient nồng độ, nhờ các chất mang được hoạt hóa bằng năng lượng.", "D. Chất khoáng hòa tan trong đất khuếch tán từ đất (nơi có nồng độ chất khoáng thấp) vào rễ (nơi có nồng độ chất khoáng cao)."],
                answer: 0
            },
            {
                question: "MB-TĐNVK-L2-029. Mô tả nào sau đây là đúng về cơ chế hấp thụ khoáng chủ động ở rễ?",

                options: ["A. Chất khoáng hòa tan trong đất khuếch tán từ đất (nơi có nồng độ chất khoáng cao) vào rễ (nơi có nồng độ chất khoáng thấp).", "B. Chất khoáng được vận chuyển từ đất vào rễ ngược chiều gradient nồng độ, nhờ các chất mang được hoạt hóa bằng năng lượng.", "C. Chất khoáng được vận chuyển từ rễ vào đất ngược chiều gradient nồng độ, nhờ các chất mang được hoạt hóa bằng năng lượng.", "D. Chất khoáng hòa tan trong đất khuếch tán từ đất (nơi có nồng độ chất khoáng thấp) vào rễ (nơi có nồng độ chất khoáng cao)."],
                answer: 1
            },
            {
                question: "MB-TĐNVK-L2-030. Chọn phát biểu sai khi nói về sự ảnh hưởng của ánh sáng đến hoạt động trao đổi nước và dinh dưỡng khoáng ở thực vật.",

                options: ["A. Ánh sáng thúc đẩy khí khổng đóng.", "B. Ánh sáng làm tăng tốc độ thoát hơi nước ở lá.", "C. Ánh sáng tạo động lực cho quá trình hấp thụ, vận chuyển nước ở rễ và thân.", "D. Ánh sáng tạo động lực cho quá trình hấp thụ, vận chuyển chất khoáng ở rễ và thân."],
                answer: 0
            },
            {
                "question": "MB-TĐNVK-L2-031. Điều kiện nào sau đây giúp quá trình có định nitrogen khí quyển để được xây ra là sai?",
                "options": [
                    "A. Môi trường giàu oxygen.",
                    "B. Sự có mật độ của enzyme nitrogenase.",
                    "C. Nguồn năng lượng ATP.",
                    "D. Có các lực khử mạnh."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-032. Vi khuẩn phản nitrate hóa tham gia vào quá trình nào dưới đây?",
                "options": [
                    "A. Chuyển hóa nitrate thành nitrite.",
                    "B. Chuyển hóa nitrate thành nitrogen phân tử.",
                    "C. Chuyển hóa nitrate thành amonium.",
                    "D. Chuyển hóa nitrate thành amide."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-033. Ý nào dưới đây không đúng với sự hấp thụ thụ động các ion khoáng ở rễ?",
                "options": [
                    "A. Các ion khoáng hòa tan trong nước và vào rễ theo dòng nước.",
                    "B. Các ion khoáng hút bám trao đổi trên bề mặt của keo đất và trên bề mặt rễ trao đổi với nhau khi có sự tiếp xúc giữa rễ và dung dịch đất (hút bám trao đổi).",
                    "C. Các ion khoáng thẩm thấu theo sự chênh lệch nồng độ từ thấp đến cao.",
                    "D. Các ion khoáng khuếch tán theo sự chênh lệch nồng độ từ cao đến thấp."
                ],
                "answer": 2,
                "image": null
            },

            {
                "question": "MB-TĐNVK-L2-034. Ý nào sau đây không phải là hấp thụ bị động chất khoáng?",
                "options": [
                    "A. Nhờ có tính thấm chọn lọc, chất khoáng đi từ nơi có nồng độ thấp ở đất sang nơi có nồng độ cao.",
                    "B. Các ion khoáng khuếch tán từ nơi có nồng độ cao ở đất sang rễ có nồng độ dịch bào thấp hơn.",
                    "C. Các ion khoáng hòa tan trong nước đi vào rễ theo dòng nước.",
                    "D. Hút bám trao đổi giữa tế bào rễ với keo đất."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-035. Quá trình hấp thụ chủ động ion khoáng có đặc điểm nào?",
                "options": [
                    "A. Chất tan đi từ nơi có nồng độ thấp của đất vào môi trường có nồng độ cao của rễ, cần năng lượng.",
                    "B. Chất tan đi từ nơi có nồng độ thấp của đất vào tế bào rễ có nồng độ cao, không cần năng lượng.",
                    "C. Chất tan đi từ nơi có nồng độ cao sang môi trường có nồng độ thấp là tế bào rễ.",
                    "D. Dù môi trường đất có nồng độ cao hay thấp so với tế bào lông hút nhưng nếu là ion cần thiết đều được tế bào lông hút lấy vào."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-036. Sự xâm nhập chất khoáng chủ động sẽ không diễn ra nếu không có",
                "options": [
                    "A. gradient nồng độ chất tan.",
                    "B. hiệu điện thế màng.",
                    "C. năng lượng.",
                    "D. trao đổi chất của tế bào."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-037. Quá trình hút khoáng phụ thuộc chặt chẽ vào quá trình hô hấp vì",
                "options": [
                    "A. hô hấp tạo ra nước để thoát hơi nước.",
                    "B. hô hấp cung cấp năng lượng cho sự hút khoáng chủ động.",
                    "C. sản phẩm trung gian của quá trình hô hấp làm tăng nồng độ dịch bào.",
                    "D. hô hấp thải CO₂ giúp tế bào không bị đầu độc."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-038. Nồng độ K<sup>+</sup> trong cây là 0,1%, trong đất là 0,3%. Cây sẽ nhận K<sup>+</sup> bằng cách nào?",
                "options": [
                    "A. Hấp thụ chủ động.",
                    "B. Hấp thụ thụ động.",
                    "C. Thẩm thấu.",
                    "D. Khuếch tán."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-039. Thành phần nào của tế bào thực vật hạn chế sự hút nước theo cơ chế thẩm thấu?",
                "options": [
                    "A. Thành tế bào.",
                    "B. Không bào.",
                    "C. Keo nguyên sinh.",
                    "D. Lưới nội chất."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-040. Các nguyên tố vi lượng cần cho cây với một lượng nhỏ, nhưng có vai trò quan trọng vì",
                "options": [
                    "A. chúng hoạt hóa các enzyme.",
                    "B. chúng được tích lũy trong hạt.",
                    "C. chúng cần cho một số pha sinh trưởng.",
                    "D. chúng có trong cấu trúc của tất cả các bào quan."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L2-041. Để xác định vai trò của Mg với sinh trưởng và phát triển của cây ngô, người ta trồng cây trong",
                "options": [
                    "A. chậu đất và bổ sung chất dinh dưỡng có Mg.",
                    "A. chậu đất và bổ sung chất dinh dưỡng có Mg.",
                    "C. dung dịch dinh dưỡng nhưng không có Mg.",
                    "D. dung dịch thiếu dinh dưỡng nhưng có Mg."
                ],
                "answer": 2,
                "image": null
            },


            {
                "question": "MB-TĐNVK-L2-042. Xác động, thực vật phải trải qua quá trình biến đổi nào thì cây mới sử dụng được?",
                "options": [
                    "A. Quá trình nitrate hóa và phản nitrate hóa.",
                    "B. Quá trình amon hóa và phản nitrate hóa.",
                    "C. Quá trình amon hóa và nitrate hóa.",
                    "D. Quá trình cố định đạm."
                ],
                "answer": 2,
                "image": null
            },
            // Thêm các câu hỏi MC TĐNVK level 2 khác...
        ],
        level3: [
            {
                question: "MB-TĐNVK-L3-001. Vì sao rễ hấp thụ được nước từ trong đất?",
                options: ["A. Do dịch tế bào biểu bì lông hút của rễ có nồng độ chất tan cao hơn so với dịch trong đất, nghĩa là ưu trương hơn so với dịch trong đất, nên nước sẽ di chuyển từ đất vào tế bào lông hút.", "B. Do dịch tế bào biểu bì lông hút của rễ có nồng độ chất tan thấp hơn so với dịch trong đất, nghĩa là nhược trương hơn so với dịch trong đất, nên nước sẽ di chuyển từ đất vào tế bào lông hút.", "C. Do dịch tế bào biểu bì lông hút của rễ có nồng độ chất tan thấp hơn so với dịch trong đất, nghĩa là ưu trương hơn so với dịch trong đất, nên nước sẽ di chuyển từ đất vào tế bào lông hút.", "D. Do dịch tế bào biểu bì lông hút của rễ có nồng độ chất tan cao hơn so với dịch trong đất, nghĩa là nhược trương hơn so với dịch trong đất, nên nước sẽ di chuyển từ đất vào tế bào lông hút."],
                answer: 0
            },
            {
                question: "MB-TĐNVK-L3-002. Trong một thí nghiệm chứng minh dòng mạch gỗ và dòng mạch rây, người ta tiến hành tiêm vào mạch rây thuộc phần giữa thân của một cây đang phát triển mạnh một dung dịch màu đỏ; đồng thời, một dung dịch màu vàng được tiêm vào mạch gỗ của thân ở cùng độ cao. Hiện tượng nào dưới đây có xu hướng xảy ra sau khoảng một ngày?",
                options: ["A. Ngọn cây (phần xa mặt đất nhất) chỉ có thuốc nhuộm đỏ, còn chóp rễ (phần sâu nhất dưới đất) chỉ có thuốc nhuộm vàng.", "B. Ngọn cây chỉ có thuốc nhuộm vàng; chóp rễ chỉ có thuốc nhuộm đỏ.", "C. Ngọn cây có cả thuốc nhuộm đỏ và vàng; chóp rễ chỉ có thuốc nhuộm đỏ.", "D. Ngọn cây chỉ có thuốc nhuộm đỏ; chóp rễ có cả thuốc nhuộm đỏ và vàng."],
                answer: 2
            },
            {
                question: "MB-TĐNVK-L3-003. Trong sản xuất, người ta thường ủ ấm gốc cây bằng rơm rạ. Mục đích của việc làm này là gì?",
                image: "/media/Grade11/urom.png",
                options: ["A. Để hạn chế ảnh hưởng của nhiệt độ cao đến khả năng hút nước và chất khoáng của hệ rễ.", "B. Để hạn chế ảnh hưởng của nhiệt độ thấp đến khả năng hút nước và chất khoáng của hệ rễ.", "C. Để hạn chế ảnh hưởng của lượng nước đến khả năng hút chất khoáng của hệ rễ.", "D. Để hạn chế ảnh hưởng của lượng chất khoáng đến khả năng hút nước của hệ rễ."],
                answer: 1
            },
            {
                question: "MB-TĐNVK-L3-004. Phản ứng nào sau đây không phải là phản ứng của thực vật để chống chịu với điều kiện bất lợi gây ra trạng thái mất cân bằng nước?",

                options: ["A. Lá biến thành gai.", "B. Lá có lớp lông phủ trên bề mặt.", "C. Khí khổng nằm sâu dưới biểu bì lá.", "D. Tăng số lượng khí khổng trên bề mặt lá."],
                answer: 3
            },
            {
                "question": "MB-TĐNVK-L3-005. Dịch tế bào lông hút của rễ ưu trương hơn so với dung dịch đất do",
                "options": [
                    "A. quá trình thoát hơi nước ở lá và nồng độ chất tan trong lông hút cao.",
                    "B. quá trình thoát hơi nước ở lá và nồng độ chất tan trong lông hút thấp.",
                    "C. nồng độ chất tan trong lông hút cao hơn nồng độ chất tan trong dung dịch đất.",
                    "D. nồng độ chất tan trong dung dịch đất cao hơn nồng độ chất tan trong lông hút."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L3-006. Chúng ta nên tưới nước cho cây vào thời điểm nào?",
                "options": [
                    "A. Tưới buổi trưa khi trời mát. ",
                    "B. Tưới buổi sáng hoặc buổi chiều khi trời mát. ",
                    "C. Tưới buổi trưa khi trời nắng nóng. ",
                    "D. Tưới buổi sáng hoặc buổi chiều khi trời nắng nóng."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L3-007. Tác dụng chính của kĩ thuật nhổ cây con đem cấy là gì?",
                "options": [
                    "A. Bố trí thời gian thích hợp để cấy.",
                    "B. Tận dụng được đất gieo khi ruộng cấy chưa chuẩn bị kịp.",
                    "C. Không phải tỉa bỏ bớt cây con sẽ tiết kiệm được giống.",
                    "D. Làm đứt chóp rễ và miền sinh trưởng kích thích sự ra rễ con để hút nhiều nước và muối khoáng."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L3-008. Trong nghề trồng lúa nước, việc nhổ cây mạ đem cấy sẽ giúp cây mạ phát triển nhanh hơn so với việc gieo thẳng. Nguyên nhân là vì",
                "options": [
                    "A. tận dụng đất khi chưa gieo cấy.",
                    "B. bố trí được thời gian thích hợp để cấy.",
                    "C. kích thích ra rễ con, tăng cường hấp thu nước và muối khoáng.",
                    "D. tiết kiệm được cây giống vì không phải bỏ bớt cây con."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L3-009. Trong một thí nghiệm chứng minh dòng mạch gỗ và dòng mạch rây, người ta tiêm vào mạch rây thuộc phần giữa thân của một cây đang phát triển mạnh một dung dịch màu đỏ. Đồng thời, một dung dịch màu vàng được tiêm vào mạch gỗ của thân ở cùng độ cao. Hiện tượng nào dưới đây có xu hướng xảy ra sau khoảng thời gian một ngày?\n ",
                "options": [
                    "A. Ngọn cây chỉ có thuốc nhuộm đỏ còn chóp rễ chỉ có thuốc nhuộm vàng.",
                    "B. Ngọn cây chỉ có thuốc nhuộm vàng còn chóp rễ chỉ có thuốc nhuộm đỏ.",
                    "C. Ngọn cây có cả thuốc nhuộm đỏ và vàng còn chóp rễ chỉ có thuốc nhuộm đỏ.",
                    "D. Ngọn cây chỉ có thuốc nhuộm đỏ còn chóp rễ có cả thuốc nhuộm đỏ và vàng."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L3-010. Một lá cây có khối lượng 0,15g. Sau 15 phút thoát hơi nước, khối lượng lá giảm mất 0,08g. Xác định cường độ thoát hơi nước của lá cây biết rằng diện tích lá là 0,5 dm<sup>2</sup>.",
                "options": [
                    "A. 0,009 g/ dm<sup>2</sup>/ giờ.",
                    "B. 0,56 g/ dm<sup>2</sup>/ giờ.",
                    "C. 0,64 g/ dm<sup>2</sup>/ giờ.",
                    "D. 0,01 g/ dm<sup>2</sup>/ giờ."
                ],
                "answer": 2,
                "image": null
            },
            {
                question: "MB-TĐNVK-L3-011. Phát biểu nào sau đây là đúng về vai trò của Magnesium (Mg) đối với thực vật?",
                options: ["A. Thành phần của thành tế bào, hoạt hóa enzyme thủy phân ATP và phospholipid.", "B. Thành phần của diệp lục, tham gia hoạt hóa enzyme liên quan đến sự vận chuyển gốc phosphate.", "C. Thành phần của nucleic acid, phospholipid, ATP và một số coenzyme.", "D. Thành phần của cytochrome, hoạt hóa enzyme của quá trình tổng hợp diệp lục."],
                answer: 1
            },
            {
                question: "MB-TĐNVK-L3-012. Phát biểu nào sau đây là đúng về vai trò của Calcium (CA. đối với thực vật?",
                options: ["A. Thành phần của thành tế bào, hoạt hóa enzyme thủy phân ATP và phospholipid.", "B.  Thành phần của diệp lục, tham gia hoạt hóa enzyme liên quan đến sự vận chuyển gốc phosphate.", "C. Thành phần của nucleic acid, phospholipid, ATP và một số coenzyme.", "D. Thành phần của cytochrome, hoạt hóa enzyme của quá trình tổng hợp diệp lục."],
                answer: 0
            },
            {
                question: "MB-TĐNVK-L3-013. Phát biểu nào sau đây là đúng về vai trò của Phosphorus (P) đối với thực vật?",
                options: ["A. Thành phần của thành tế bào, hoạt hóa enzyme thủy phân ATP và phospholipid.", "B. Thành phần của diệp lục, tham gia hoạt hóa enzyme liên quan đến sự vận chuyển gốc phosphate.", "C. Thành phần của nucleic acid, phospholipid, ATP và một số coenzyme.", "D. Thành phần của cytochrome, hoạt hóa enzyme của quá trình tổng hợp diệp lục."],
                answer: 2
            },
            {
                question: "MB-TĐNVK-L3-014. Vì sao trao đổi khoáng đi kèm với trao đổi nước?",
                options: ["A. Vì nguyên tố khoáng không tan trong nước.", "B.  Vì nguyên tố khoáng vận chuyển theo con đường khác cùng chiều với vận chuyển nước.", "C. Vì nguyên tố khoáng hòa tan trong nước.", "D. Vì nguyên tố khoáng vận chuyển theo con đường khác ngược chiều với vận chuyển nước."],
                answer: 2
            },
            {
                "question": "MB-TĐNVK-L3-015. Bón phân quá liều lượng sẽ làm cho cây chết vì",
                "options": [
                    "A. làm cho cây nóng và héo lá.",
                    "B. các nguyên tố khoáng vào tế bào nhiều làm mất ổn định thành phần chất nguyên sinh.",
                    "C. nồng độ dịch đất cao hơn dịch bào nên tế bào lông hút không hút được nước bằng cách thẩm thấu.",
                    "D. Thành phần khoáng chất làm mất ổn định tính chất lí hóa của hệ thống keo."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L3-016. Vì sao khi trồng cây người ta lại thường xuyên xới đất ở gốc cây cho tơi xốp?",
                "options": [
                    "A. Tạo điều kiện cho sinh vật đất hoạt động.",
                    "B. Giúp cây lấy nước dễ dàng hơn.",
                    "C. Tạo độ thoáng giúp rễ cây hô hấp tốt.",
                    "D. Giảm sự xói mòn và rửa trôi đất."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L3-017. Một trong các biện pháp hữu hiệu nhất để hạn chế xảy ra quá trình chuyển hóa nitrate thành nitrogen phân tử (NO₃ thành N₂) là",
                "options": [
                    "A. làm đất kĩ, tơi xốp và thoáng khí.",
                    "B. bón phân vi lượng thích hợp.",
                    "C. giữ độ ẩm vừa phải và thường xuyên cho đất.",
                    "D. khử chua cho đất."
                ],
                "answer": 0,
                "image": null
            },


            {
                "question": "MB-TĐNVK-L3-018. Cách nhận biết rõ rệt nhất thời điểm cần bón phân là",
                "options": [
                    "A. căn cứ vào dấu hiệu bên ngoài của quả mới ra.",
                    "B. căn cứ vào dấu hiệu bên ngoài của gốc cây.",
                    "C. căn cứ vào dấu hiệu bên ngoài của vỏ cây.",
                    "D. căn cứ vào dấu hiệu bên ngoài của lá cây."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-TĐNVK-L3-019. Khi thấy cây có hiện tượng vàng lá do thiếu chất dinh dưỡng, ta nên phun hay bón chất nào sau đây để lá xanh trở lại?",
                "options": [
                    "A. Ca₂<sup>+</sup>.",
                    "B. Fe₃<sup>+</sup>.",
                    "C. Mg₂<sup>+</sup>.",
                    "D. Cu₂<sup>+</sup>."
                ],
                "answer": 2,
                "image": null
            },

            // Thêm các câu hỏi MC TĐNVK level 3 khác...
        ]
    },
    // Quang hợp ở thực vật
    mcQHOTV: {
        level1: [
            {
                question: "MB-QHOTV-L2-001. Hình sau mô tả một thí nghiệm về quá trình quang hợp. Bọt khí xuất hiện trong bình thủy tinh là khí nào sau đây?",
                image: "/media/Grade11/3405.jpg",
                options: ["A. CO₂.",
                    "B. O₂.",
                    "C. H₂.",
                    "D. N₂."],
                answer: 1
            },

            {
                "question": "MB-QHOTV-L1-002. Bảo quan thực hiện chức năng quang hợp là",
                "options": [
                    "A. diệp lục.",
                    "B. lục lạp.",
                    "C. thylakoid.",
                    "D. lá cây."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-003. Đặc điểm của nhóm thực vật CAM là",
                "options": [
                    "A. thực vật thủy sinh như rong đuôi chó, sen, súng,...",
                    "B. thực vật sống ở vùng khí hậu ôn hòa như các loài rau, đậu, lúa, khoai,...",
                    "C. các thực vật có rễ khí sinh như đước, sanh,...",
                    "D. thực vật ưa hạn sống ở sa mạc như dứa, xương rồng, thuốc bỏng, cây mọng nước,..."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-004. Mô giậu có đặc điểm",
                "options": [
                    "A. bao gồm các tế bào xếp dãn cách nhau, không chứa lục lạp.",
                    "B. bao gồm các tế bào xếp sát nhau, chứa nhiều lục lạp.",
                    "C. bao gồm các tế bào xếp sát nhau, chứa ít lục lạp.",
                    "D. bao gồm các tế bào xếp dãn cách nhau, chứa nhiều lục lạp."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-005. Phần thịt lá nằm liền sát lớp biểu bì trên gồm các",
                "options": [
                    "A. tế bào mô giậu.",
                    "B. khí khổng.",
                    "C. tầng cuticle.",
                    "D. tế bào bao bó mạch."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-006. Bào quan thực hiện quá trình quang hợp ở cây xanh là",
                "options": [
                    "A. không bào.",
                    "B. ribosome.",
                    "C. lục lạp.",
                    "D. ti thể."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-007. Sắc tố nào sau đây thuộc nhóm sắc tố chính?",
                "options": [
                    "D. Chlorophyll và carotenoid.",
                    "C. Chlorophyll a và phicobilin.",
                    "B. Chlorophyll a và xanthophyll.",
                    "A. Chlorophyll a và chlorophyll b."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-008. Pha tối xảy ra tại cấu trúc nào của lục lạp?",
                "options": [
                    "A. Màng lục lạp.",
                    "B. Stroma.",
                    "C. Grana.",
                    "D. Thylakoid."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-009. Nhóm thực vật C₃ được phân bố ở",
                "options": [
                    "A. hầu khắp mọi nơi trên Trái Đất.",
                    "B. ở vùng ôn đới và á nhiệt đới.",
                    "C. ở vùng nhiệt đới.",
                    "D. ở vùng sa mạc."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-010. Chu trình C₃ diễn ra ở các loài cây",
                "options": [
                    "A. xương rồng, thanh long, dứa.",
                    "B. mía, ngô, rau dền, kê.",
                    "C. lúa, khoai, sắn, đậu.",
                    "D. xương rồng, mía, cam."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-011. Chu trình C₃ diễn ra thuận lợi trong những điều kiện nào?",
                "options": [
                    "A. cường độ ánh sáng, nhiệt độ, oxygen bình thường, nồng độ carbonic cao.",
                    "B. cường độ ánh sáng, nhiệt độ, nồng độ carbonic, oxygen bình thường.",
                    "C. cường độ ánh sáng, nhiệt độ, oxygen cao.",
                    "D. cường độ ánh sáng, nhiệt độ, nồng độ carbonic, oxygen thấp."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-012. Nhóm thực vật C₄ được phân bố như thế nào?",
                "options": [
                    "A. Sống ở vùng sa mạc.",
                    "B. Sống ở vùng nhiệt đới.",
                    "C. Chỉ sống ở vùng ôn đới và á nhiệt đới.",
                    "D. Chủ yếu sống ở vùng nhiệt đới và cận nhiệt đới."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-013. Nhóm thực vật C₄ bao gồm các cây",
                "options": [
                    "A. xương rồng, thanh long, dừa.",
                    "B. mía, ngô, rau dền.",
                    "C. cam, bưởi, nhãn.",
                    "D. xương rồng, mía, cam."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-014. Những cây thuộc nhóm thực vật CAM là",
                "options": [
                    "A. lúa, khoai, sắn, đậu.",
                    "B. ngô, mía, cỏ lồng vực, cỏ gấu.",
                    "C. dứa, xương rồng, thuốc bỏng.",
                    "D. lúa, ngô, khoai, sắn, dứa, xương rồng, thuốc bỏng."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-QHOTV-L1-015. Nhóm diệp lục (diệp lục a và B. hấp thụ ánh sáng chủ yếu ở vùng",
                "options": [
                    "A. đỏ cam.",
                    "B. xanh lục.",
                    "C. vàng cam.",
                    "D. xanh tím."
                ],
                "answer": 3,
                "image": null
            },
        ],
        level2: [
            {
                question: "MB-QHOTV-L2-001. Một thí nghiệm sử dụng rong đuôi chồn được bố trí như hình dưới đây. Ống 1 và ống 2 có chiếu sáng; ống 3 và ống 4 đặt trong tối; các điều kiện thí nghiệm khác là như nhau. Ở ống nghiệm nào bọt khí oxygen được tạo ra nhiều nhất?",
                image: "/media/Grade11/rongduoichon.png",
                options: ["A. 1.", "B. 2.", "C. 3.", "D. 4."],
                answer: 0
            },
            {
                question: "MB-QHOTV-L2-002. Có một loại khí được thải ra từ quá trình quang hợp, là một khí rất cần thiết cho việc hô hấp của tế bào.Khí đó là gì?",

                options: ["A. Khí oxygen.", "B. khí hidrogen.", "C. khí cacbon dioxide.", "D. khí nitrogen."],
                answer: 0
            },
            {
                "question": "MB-QHOTV-L2-003. Chất được tách ra khỏi chu trình Calvin để khỏi đầu tổng hợp glucose là",
                "options": [
                    "A. RuDP (ribulose - 1,5 - diphosphate).",
                    "B. APG (phosphoglyceriC acid.",
                    "C. ALPG (aldehyde phosphoglyceriC..",
                    "D. AM (maliC acid."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-QHOTV-L2-004. Vì sao lá cây có màu xanh lục?",
                "options": [
                    "A. Vì diệp lục a hấp thụ ánh sáng màu xanh lục.",
                    "B. Vì diệp lục b không hấp thụ ánh sáng màu xanh lục.",
                    "C. Vì nhóm sắc tố phụ hấp thụ ánh sáng màu xanh lục.",
                    "D. Vì hệ sắc tố không hấp thụ ánh sáng màu xanh lục."
                ],
                "answer": 3,
                "image": null
            },

            {
                "question": "MB-QHOTV-L2-005. Hệ sắc tố quang hợp phân bố ở",
                "options": [
                    "A. chất nền stroma.",
                    "B. xoang thylakoid.",
                    "C. màng thylakoid.",
                    "D. ti thể."
                ],
                "answer": 2,
                "image": null
            },

            {
                "question": "MB-QHOTV-L2-006. Pha sáng của quang hợp là pha chuyển hóa năng lượng của ánh sáng",
                "options": [
                    "A. đã được diệp lục hấp thụ thành năng lượng trong các liên kết hóa học trong ATP.",
                    "B. đã được diệp lục hấp thụ thành năng lượng trong các liên kết hóa học trong ATP và NADPH.",
                    "C. đã được diệp lục hấp thụ thành năng lượng trong các liên kết hóa học trong NADPH.",
                    "D. thành năng lượng trong các liên kết hóa học trong ATP."
                ],
                "answer": 1,
                "image": null
            },

            {
                "question": "MB-QHOTV-L2-007. Những hợp chất mang năng lượng ánh sáng vào pha tối để đồng hóa CO₂ thành carbohydrate là",
                "options": [
                    "A. ATP và NADPH. ",
                    "B. NADPH và O₂. ",
                    "C. H₂O và ATP.",
                    "D. ATP, ADP, ánh sáng."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-QHOTV-L2-008. Sản phẩm đầu tiên trong pha tối của nhóm thực vật C₃ là",
                "options": [
                    "A. Aldehyl phospho glyceric (AlPG).",
                    "B. Ribulose 1,5 diphosphate.",
                    "C. Phosphoglyceric acid (APG).",
                    "D. Oxalo acetic acid (AOA.."
                ],
                "answer": 2,
                "image": null
            },

            {
                "question": "MB-QHOTV-L2-009. Sản phẩm đầu tiên trong pha tối của nhóm thực vật C₄ là",
                "options": [
                    "A. oxalo acetic acid.",
                    "B. phospho gliceric acid.",
                    "C. ribulose 1 phosphate.",
                    "D. ribulose 1-5 diphosphate."
                ],
                "answer": 0,
                "image": null
            },

            {
                "question": "MB-QHOTV-L2-010. Do nguyên nhân nào nhóm thực vật CAM phải cố định CO₂ vào ban đêm?",
                "options": [
                    "A. Vì ban đêm môi trường mới đủ lượng nước cung cấp cho quá trình đồng hóa CO₂.",
                    "B. Vì ban đêm khi trời mát, nhiệt độ hạ thấp thuận lợi cho hoạt động của nhóm thực vật này.",
                    "C. Vì mọi thực vật đều thực hiện pha tối vào ban đêm.",
                    "D. Vì ban đêm, khí khổng mới mở ra, ban ngày khí khổng đóng để tiết kiệm nước."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-QHOTV-L2-011. Cây đang được chiếu sáng để quang hợp đến khi tắt ánh sáng, nồng độ chất nào sẽ tăng trong chu trình Calvin?",
                "options": [
                    "A. C₆H₁₂O₆.",
                    "B. AlPG.",
                    "C. APG.",
                    "D. RiDP."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-QHOTV-L2-012[THPTQG2025]. Chất nào sau đây là một trong những nguyên liệu đầu tiên được sử dụng trong chu trình Calvin của quá trình quang hợp ở thực vật C₃?",
                "options": [
                    "A. NADP<sup>+</sup>.",
                    "B. NAD<sup>+</sup>.",
                    "C. CO₂.",
                    "D. O₂."
                ],
                "answer": 2,
                "image": null
            },
            // Thêm các câu hỏi Quang hợp ở thực vật level 2 khác...
        ],
        level3: [
            {
                "question": "TB-QHOTV-L3-001. Quang hợp quyết định bao nhiêu phần trăm số năng suất cây trồng?",
                "options": [
                    "A. Quang hợp quyết định 90 - 95% năng suất của cây trồng.",
                    "B. Quang hợp quyết định 80 - 85% năng suất của cây trồng.",
                    "C. Quang hợp quyết định 60 - 65% năng suất của cây trồng.",
                    "D. Quang hợp quyết định 70 - 75% năng suất của cây trồng."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "TB-QHOTV-L3-002. Ở thực vật, phương trình tổng quát của quá trình quang hợp được viết như thế nào?",
                "options": [
                    "A. C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + Q.",
                    "B. 6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O.",
                    "C. C₆H₁₂O₆ + 6 CO₂ → 6 O₂ + 6 H₂O + Q.",
                    "D. 6 O₂ + 6 H₂O + Q → C₆H₁₂O₆ + 6 CO₂."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "TB-QHOTV-L3-003. Quá trình hô hấp sáng là quá trình",
                "options": [
                    "A. hấp thụ O₂ và giải phóng CO₂ ngoài sáng.",
                    "B. hấp thụ CO₂ và giải phóng O₂ trong bóng tối.",
                    "C. hấp thụ CO₂ và giải phóng O₂ ngoài sáng.",
                    "D. hấp thụ O₂ và giải phóng CO₂ trong bóng tối."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-QHOTV-L3-004. Sự hấp thụ carbonic và độ đóng mở khí không trong một ngày đêm ở một loài thực vật được biểu hiện ở trong đồ thị. Loài thực vật này thuộc nhóm nào?",
                "options": [
                    "A. Thực vật C₃.",
                    "B. Thực vật C₄.",
                    "C. Thực vật CAM.",
                    "D. Thực vật sống ở vùng cực."
                ],
                "answer": 2,
                image: "/media/Grade11/hapthucarbonic.png",
            },

            // Thêm các câu hỏi Quang hợp ở thực vật level 3 khác...
        ]
    },
    // Hô hấp ở thực vật
    mcHHOTV: {
        level1: [
            {
                "question": "MB-HHOTV-L1-001. Có bao nhiêu phản tử CO₂ được tạo thành khi 2 acetyl CoA tham gia vào chu trình Krebs?",
                "options": [
                    "A. 2.",
                    "B. 3.",
                    "C. 4.",
                    "D. 6."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-HHOTV-L1-002. Các giai đoạn của hô hấp tế bào diễn ra theo trật tự nào?",
                "options": [
                    "A. Chuỗi truyền electron hô hấp → chu trình Krebs → đường phân.",
                    "B. Đường phân → chuỗi truyền electron hô hấp → chu trình Krebs.",
                    "C. Chu trình Krebs → đường phân → chuỗi truyền electron hô hấp.",
                    "D. Đường phân → chu trình Krebs → chuỗi truyền electron hô hấp."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-HHOTV-L1-003. Sản phẩm của quá trình lên men rượu là",
                "options": [
                    "A. Lactic acid.",
                    "B. Acetic acid.",
                    "C. Ethanol.",
                    "D. Nucleic acid."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-HHOTV-L1-004. Hô hấp là quá trình",
                "options": [
                    "A. Oxy hóa các hợp chất hữu cơ thành CO₂ và H₂O, đồng thời giải phóng năng lượng cần thiết cho các hoạt động sống của cơ thể.",
                    "B. Oxy hóa các hợp chất hữu cơ thành O₂ và H₂O, đồng thời giải phóng năng lượng cần thiết cho các hoạt động sống của cơ thể.",
                    "C. Khử hóa các hợp chất hữu cơ thành CO₂ và H₂O, đồng thời giải phóng năng lượng cần thiết cho các hoạt động sống của cơ thể.",
                    "D. Khử các hợp chất hữu cơ thành CO₂ và H₂O, đồng thời giải phóng năng lượng cần thiết cho các hoạt động sống của cơ thể."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-HHOTV-L1-005. Các giai đoạn của hô hấp tế bào diễn ra theo trật tự nào?",
                "options": [
                    "A. Chu trình Krebs → Đường phân → Chuối truyền electron hô hấp.",
                    "B. Đường phân → Chuỗi truyền electron hô hấp → Chu trình Krebs.",
                    "C. Đường phân → Chu trình Krebs → Chuỗi truyền electron hô hấp.",
                    "D. Chuỗi truyền electron hô hấp → Chu trình Krebs → Đường phân."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-HHOTV-L1-006. Nhiệt độ tối đa cho hô hấp ở trong khoảng",
                "options": [
                    "A. 35<sup>o</sup>C - 40<sup>o</sup>C.",
                    "B. 40<sup>o</sup>C - 45<sup>o</sup>C.",
                    "C. 30<sup>o</sup>C - 35<sup>o</sup>C.",
                    "D. 45<sup>o</sup>C - 50<sup>o</sup>C."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-HHOTV-L1-007. Vai trò quan trọng nhất của hô hấp đối với cây trồng là gì?",
                "options": [
                    "A. Cung cấp năng lượng cho cây.",
                    "B. Tăng khả năng chống chịu.",
                    "C. Tạo ra các sản phẩm trung gian.",
                    "D. Miễn dịch cho cây."
                ],
                "answer": 0,
                "image": null
            },

            {
                "question": "MB-HHOTV-L1-008. Quá trình hô hấp sáng là quá trình",
                "options": [
                    "A. Hấp thụ CO₂ và giải phóng O₂ trong bóng tối.",
                    "B. Hấp thụ CO₂ và giải phóng O₂ ngoài sáng.",
                    "C. Hấp thụ O₂ và giải phóng CO₂ trong bóng tối.",
                    "D. Hấp thụ O₂ và giải phóng CO₂ ngoài sáng."
                ],
                "answer": 3,
                "image": null
            },

            // Thêm các câu hỏi Hô hấp ở thực vật level 1 khác...
        ],
        level2: [
            {
                "question": "MB-HHOTV-L2-001. Trong quá trình hô hấp ở thực vật, chuỗi chuyển electron xảy ra ở đâu?",
                "options": [
                    "A. Màng ngoài của ti thể.",
                    "B. Màng trong của ti thể.",
                    "C. Tế bào chất.",
                    "D. Màng sinh chất."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-HHOTV-L2-002. Giai đoạn nào chung cho quá trình lên men và hô hấp hiếu khí?",
                "options": [
                    "A. Chu trình Krebs.",
                    "B. Chuỗi chuyển điện tử (electron).",
                    "C. Đường phân.",
                    "D. Tổng hợp acetyl CoA."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-HHOTV-L2-003. Nơi diễn ra sự hô hấp mạnh nhất ở thực vật là",
                "options": [
                    "A. Rễ.",
                    "B. Thân.",
                    "C. Lá.",
                    "D. Quả."
                ],
                "answer": 0,
                "image": null
            },

            {
                "question": "MB-HHOTV-L2-004. Giai đoạn nào chung cho quá trình lên men và hô hấp hiếu khí?",
                "options": [
                    "A. Chu trình Krebs.",
                    "B. Chuỗi chuyền điện tử electron.",
                    "C. Đường phân.",
                    "D. Tổng hợp acetyl – CoA."
                ],
                "answer": 2,
                "image": null
            },


            // Thêm các câu hỏi Hô hấp ở thực vật level 2 khác...
        ],
        level3: [
            {
                "question": "MB-HHOTV-L3-001. Có bao nhiêu phân tử pyruvic acid được hình thành từ 1 phân tử glucose bị phân giải trong đường phân?",
                "options": [
                    "A. 4 phân tử",
                    "B. 6 phân tử",
                    "C. 1 phân tử",
                    "D. 2 phân tử"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-HHOTV-L3-002. Có bao nhiêu phân tử ATP được hình thành từ 1 phân tử glucozo bị phân giải trong quá trình hô hấp hiếu khí?",
                "options": [
                    "A. 2 phân tử.",
                    "B. 14 phân tử.",
                    "C. 26 phân tử.",
                    "D. 36 - 38 phân tử."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-HHOTV-L3-003. Chuỗi truyền electron tạo ra",
                "options": [
                    "A. 32 ATP.",
                    "B. 34 ATP.",
                    "C. 36 ATP.",
                    "D. 38 ATP."
                ],
                "answer": 1,
                "image": null
            },

            {
                "question": "MB-HHOTV-L3-004. Phân giải kị khí (lên men) từ pyruvic acid tạo ra",
                "options": [
                    "A. chỉ rượu ethylic.",
                    "B. rượu ethylic hoặc lactic acid.",
                    "C. chỉ lactic acid.",
                    "D. đồng thời rượu ethylic và lactic acid."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-HHOTV-L3-005. Đồ thị mô tả ảnh hưởng của cường độ ánh sáng đến cường độ hô hấp và cường độ quang hợp của một loài thực vật. Trên đồ thị, điểm bù ánh sáng và điểm bão hòa ánh sáng lần lượt là",
                "options": [
                    "A. Điểm 2, 3.",
                    "B. Điểm 1, 5.",
                    "C. Điểm 4, 5.",
                    "D. Điểm 3, 4."
                ],
                "answer": 2,
                image: "/media/Grade11/bubaohoaas.png",
            },
            {
                "question": "MB-HHOTV-L3-006. Cây cà chua trồng trên cạn khi bị ngập úng lâu ngày sẽ chết, nguyên nhân chủ yếu dẫn tới hiện tượng này là do",
                "options": [
                    "A. rễ cây thiếu oxygen, tế bào rễ chuyển sang phân giải kị khí, tích tụ chất độc hại gây chết tế bào.",
                    "B. rễ cây thừa oxygen, quá trình hô hấp hiểu khí trong tế bào diễn ra mạnh gây mất năng lượng.",
                    "C. rễ cây hút quá nhiều nước, quá trình thoát hơi nước không kịp dẫ tới cây bị thừa nước.",
                    "D. rễ cây hút quá nhiều khoáng gây mất cân bằng áp suất thẩm thấu dẫn tới làm chết tế bào."
                ],
                "answer": 0,

            },
            // Thêm các câu hỏi Hô hấp ở thực vật level 3 khác...
        ]
    },
    // Dinh dưỡng và tiêu hóa ở động vật
    mcDDVTHDV: {
        level1: [
            {
                "question": "MB-DDVTHOĐV-L1-001. Tiêu hóa là quá trình",
                "options": [
                    "A. làm biến đổi thức ăn thành các chất hữu cơ.",
                    "B. biến đổi các chất đơn giản thành các chất phức tạp đặc trưng cho cơ thể.",
                    "C. biến đổi thức ăn thành các chất dinh dưỡng và tạo ra năng lượng ATP.",
                    "D. biến đổi các chất dinh dưỡng trong thức ăn thành những chất đơn giản cơ thể hấp thụ được."
                ],
                "answer": 3,
                "image": null
            },

            {
                "question": "MB-DDVTHOĐV-L1-002. Dịch mật có vai trò quan trọng trong tiêu hóa và hấp thụ chất nào sau đây?",
                "options": [
                    "A. Protein.",
                    "B. Tinh bột chín.",
                    "C. Lipid.",
                    "D. Tinh bột sống."
                ],
                "answer": 2,
                "image": null
            },


            {
                "question": "MB-DDVTHOĐV-L1-003. Diều ở các động vật được hình thành từ bộ phận nào của ống tiêu hóa?",
                "options": [
                    "A. Tuyến nước bọt.",
                    "B. Khoang miệng.",
                    "C. Dạ dày.",
                    "D. Thực quản."
                ],
                "answer": 3,
                "image": null
            },



            {
                "question": "MB-DDVTHOĐV-L1-004. Sự tiến hóa của các hình thức tiêu hóa diễn ra như thế nào?",
                "options": [
                    "A. Tiêu hóa nội bào → Tiêu hóa nội bào kết hợp với ngoại bào → Tiêu hóa ngoại bào.",
                    "B. Tiêu hóa nội bào → Tiêu hóa nội bào kết hợp với ngoại bào → Tiêu hóa nội bào.",
                    "C. Tiêu hóa nội bào → Tiêu hóa ngoại bào → Tiêu hóa nội bào kết hợp với ngoại bào.",
                    "D. Tiêu hóa nội bào kết hợp với ngoại bào → Tiêu hóa nội bào → Tiêu hóa ngoại bào."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L1-005. Ở động vật đơn bào, thức ăn được tiêu hóa bằng hình thức",
                "options": [
                    "A. tiêu hóa nội bào.",
                    "B. tiêu hóa ngoại bào.",
                    "C. tiêu hóa ngoại bào và nội bào.",
                    "D. túi tiêu hóa."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L1-006. Ở tiêu hóa nội bào, thức ăn được tiêu hóa trong",
                "options": [
                    "A. không bào tiêu hóa.",
                    "B. túi tiêu hóa.",
                    "C. ống tiêu hóa.",
                    "D. không bao tiêu hóa sau đó đến túi tiêu hóa."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L1-007. Trong ống tiêu hóa của người, các cơ quan tiêu hóa được sắp theo thứ tự",
                "options": [
                    "A. miệng → ruột non → dạ dày → hầu → ruột già → hậu môn.",
                    "B. miệng → thực quản → dạ dày → ruột non → ruột già → hậu môn.",
                    "C. miệng → ruột non → thực quản → dạ dày → ruột già → hậu môn.",
                    "D. miệng → dạ dày → ruột non → thực quản → ruột già → hậu môn."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L1-008. Dịch mật có vai trò quan trọng trong việc tiêu hóa và hấp thụ chất nào sau đây?",
                "options": [
                    "A. Protein.",
                    "B. Tinh bột chín.",
                    "C. Lipid.",
                    "D. Tinh bột sống."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L1-009. Những động vật nào sau đây dạ dày có 4 ngăn?",
                "options": [
                    "A. Trâu, dê, cừu.",
                    "B. Ngựa, thỏ, chuột, trâu.",
                    "C. Ngựa, thỏ, chuột.",
                    "D. Ngựa, thỏ, chuột, cừu, trâu."
                ],
                "answer": 0,
                "image": null
            },



            {
                "question": "MB-DDVTHOĐV-L1-010. Ở động vật chưa có cơ quan tiêu hóa thì",
                "options": [
                    "A. thức ăn được tiêu hóa ngoại bào.",
                    "B. thức ăn được tiêu hóa nội bào.",
                    "C. thức ăn được tiêu hóa ngoại bào và tiêu hóa nội bào.",
                    "D. một số thức ăn tiêu hóa nội bào, còn lại tiêu hóa ngoại bào."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L1-011. Ở động vật có ống tiêu hóa",
                "options": [
                    "A. thức ăn được tiêu hóa ngoại bào.",
                    "B. thức ăn được tiêu hóa nội bào.",
                    "C. thức ăn được tiêu hóa ngoại bào và tiêu hóa nội bào.",
                    "D. một số thức ăn tiêu hóa nội bào, còn lại tiêu hóa ngoại bào."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L1-012. Ở động vật có túi tiêu hóa, thức ăn được tiêu hóa",
                "options": [
                    "A. nội bào nhờ enzyme thủy phân những chất dinh dưỡng phức tạp thành những chất đơn giản mà cơ thể hấp thụ được.",
                    "B. ngoại bào, nhờ sự co bóp của lòng túi mà những chất dinh dưỡng phức tạp được chuyển hóa thành những chất đơn giản.",
                    "C. ngoại bào (nhờ enzyme thủy phân chất dinh dưỡng phức tạp trong lòng túi) và nội bào.",
                    "D. ngoại bào nhờ enzyme thủy phân chất dinh dưỡng phức tạp trong lòng túi."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L1-013. Động vật nào sau đây có manh tràng phát triển?",
                "options": [
                    "A. Ngựa.",
                    "B. Chó.",
                    "C. Lợn.",
                    "D. Hổ."
                ],
                "answer": 0,
                "image": null
            },
            // Thêm các câu hỏi Dinh dưỡng và tiêu hóa ở động vật level 1 khác...
        ],
        level2: [
            {
                "question": "MB-DDVTHOĐV-L2-001. Trong mề gà, thường có những hạt sỏi nhỏ. Tác dụng của các viên sỏi nay là",
                "options": [
                    "A. cung cấp một số nguyên tố vi lượng cho gà.",
                    "B. tăng hiệu quả tiêu hóa hóa học.",
                    "C. tăng hiệu quả tiêu hóa cơ học.",
                    "D. giảm hiệu quả tiêu hóa hóa học."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L2-002. Các lông ruột và các lông cực nhỏ nằm trên các nếp gấp của niêm mạc ruột có tác dụng",
                "options": [
                    "A. làm tăng nhu động ruột.",
                    "B. làm tăng bề mặt hấp thụ.",
                    "C. tạo điều kiện thuận lợi cho tiêu hóa hóa học.",
                    "D. tạo điều kiện cho tiêu hóa cơ học."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L2-003. Điều không đúng với ưu thế của ống tiêu hóa so với túi tiêu hóa là",
                "options": [
                    "A. dịch tiêu hóa không bị hòa loãng.",
                    "B. dịch tiêu hóa được hòa loãng.",
                    "C. ống tiêu hóa phân hóa thành các bộ phận khác nhau tạo cho sự chuyên hóa về chức năng.",
                    "D. có sự kết hợp giữa tiêu hóa hóa học và tiêu hóa cơ học."
                ],
                "answer": 1,
                "image": null
            },

            {
                "question": "MB-DDVTHOĐV-L2-004. Các bộ phận tiêu hóa ở người vừa diễn ra tiêu hóa cơ học, vừa diễn ra tiêu hóa hóa học là",
                "options": [
                    "A. miệng, dạ dày, ruột non.",
                    "B. miệng, thực quản, dạ dày.",
                    "C. thực quản, dạ dày, ruột non.",
                    "D. dạ dày, ruột non, ruột già."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L2-005. Đặc điểm tiêu hóa ở thú ăn thịt là",
                "options": [
                    "A. vừa nhai vừa xé nhỏ thức ăn.",
                    "B. dùng răng cắt, xé nhỏ thức ăn và nuốt.",
                    "C. nhai thức ăn trước khi nuốt.",
                    "D. chỉ nuốt thức ăn."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-DDVTHOĐV-L2-006. Các nếp gấp của niêm mạc ruột, trên đó có các lông ruột và các lông cực nhỏ có tác dụng",
                "options": [
                    "A. làm tăng nhu động ruột.",
                    "B. làm tăng bề mặt hấp thụ.",
                    "C. tạo điều kiện thuận lợi cho tiêu hóa hóa học.",
                    "D. tạo điều kiện cho tiêu hóa cơ học."
                ],
                "answer": 1,
                "image": null
            },



            // Thêm các câu hỏi Dinh dưỡng và tiêu hóa ở động vật level 2 khác...
        ],
        level3: [
            {
                "question": "MB-DDVTHOĐV-L3-001. Điểm khác nhau về bộ hàm và độ dài ruột ở thú ăn thịt so với thú ăn thực vật là răng nanh và răng hàm trước",
                "options": [
                    "A. không sắc nhọn bằng; ruột dài hơn.",
                    "B. sắc nhọn hơn; ruột ngắn hơn.",
                    "C. không sắc nhọn bằng; ruột ngắn hơn.",
                    "D. sắc nhọn hơn; ruột dài hơn."
                ],
                "answer": 1,
                "image": null
            },

            // Thêm các câu hỏi Dinh dưỡng và tiêu hóa ở động vật level 3 khác...
        ]
    },
    // Hô hấp ở động vật
    mcHHODV: {
        level1: [
            {
                question: "MB-HHOĐV-L1-001. Động vật trao đổi khí vừa qua phổi vừa qua da là",

                options: ["A. Ếch đồng.", "B. Cá sấu.", "C. Châu chấu.", "D. Lươn."],
                answer: 0
            },
            {
                "question": "MB-HHOĐV-L1-002. Động vật đơn bào hay đa bào có tổ chức thấp (ruột khoang, giun tròn, giun dẹp) có hình thức hô hấp như thế nào?",
                "options": [
                    "A. Hô hấp bằng mang.",
                    "B. Hô hấp bằng phổi.",
                    "C. Hô hấp bằng hệ thống ống khí.",
                    "D. Hô hấp qua bề mặt cơ thể."
                ],
                "answer": 3,
                "image": null
            },

            {
                "question": "MB-HHOĐV-L1-003. Côn trùng có hình thức hô hấp nào?",
                "options": [
                    "A. Hô hấp bằng hệ thống ống khí.",
                    "B. Hô hấp bằng mang.",
                    "C. Hô hấp bằng phổi.",
                    "D. Hô hấp qua bề mặt cơ thể."
                ],
                "answer": 0,
                "image": null
            },



            {
                "question": "MB-HHOĐV-L1-004. Các loại thân mềm (trai, ốC. và giáp xác (tôm, cuA. sống trong nước có hình thức hô hấp như thế nào?",
                "options": [
                    "A. Hô hấp bằng phổi.",
                    "B. Hô hấp bằng hệ thống ống khí.",
                    "C. Hô hấp qua bề mặt cơ thể.",
                    "D. Hô hấp bằng mang."
                ],
                "answer": 3,
                "image": null
            },

            {
                "question": "MB-HHOĐV-L1-005. Nhóm động vật nào sau đây trao đổi khí qua cả phổi và da?",
                "options": [
                    "A. Giun đất.",
                    "B. Lưỡng cư.",
                    "C. Bò sát.",
                    "D. Côn trùng."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-HHOĐV-L1-006. Nội dung nào sau đây không có trong các nội dung của thông điệp “5K” của Bộ Y tế giúp phòng tránh dịch viêm đường hô hấp cấp do virus Corona chủng mới (COVID-19) gây ra?",
                "options": [
                    "A. Không tụ tập.",
                    "B. Khẩu trang.",
                    "C. Không hút thuốc lá.",
                    "D. Khử khuẩn."
                ],
                "answer": 2,
                "image": null
            },

            // Thêm các câu hỏi Hô hấp ở động vật level 1 khác...
        ],
        level2: [
            {
                "question": "MB-HHOĐV-L2-001. Vì sao nồng độ O₂ khi thở ra thấp hơn so với hít vào phổi?",
                "options": [
                    "A. Vì một lượng O₂ còn lưu giữ trong phế nang.",
                    "B. Vì một lượng O₂ còn lưu giữ trong phế quản. ",
                    "C. Vì một lượng O₂ đã oxy hoá các chất trong cơ thể.",
                    "D. Vì một lượng O₂ đã khuếch tán vào máu trước khi ra khỏi phổi."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-HHOĐV-L2-002. Nếu bắt giun đất để lên mặt đất khô ráo giun sẽ nhanh chết vì",
                "options": [
                    "A. Thay đổi môi trường sống, giun là động vật đa bào bậc thấp không thích nghi được.",
                    "B. Khi sống ở mặt đất khô ráo da giun bị ánh nắng chiếu vào hơi nước trong cơ thể giun thoát ra ngoài → giun nhanh chết vì thiếu nước.",
                    "C. Khi da giun đất bị khô thì O₂ và CO₂ không khuếch tán qua da được.",
                    "D. Ở mặt đất khô nồng độ O₂ ở cạn cao hơn ở nước nên giun không hô hấp được."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-HHOĐV-L2-003. Phổi của chim có cấu tạo khác với phổi của thú ở đặc điểm nào?",
                "options": [
                    "A. Phế quản phân nhánh nhiều.",
                    "B. Khí quản dài.",
                    "C. Có nhiều phế nang.",
                    "D. Có nhiều túi khí."
                ],
                "answer": 3,
                "image": null
            },

            {
                "question": "MB-HHOĐV-L2-004. Đặc điểm thích nghi nào giúp cho bề mặt trao đổi khí của động vật ở cạn không bị khô?",
                "options": [
                    "A. Chúng có nhiều mao mạch.",
                    "B. Cơ quan hô hấp thường nằm sâu trong khoang cơ thể.",
                    "C. Chúng chỉ sống ở nơi ấm ướt.",
                    "D. Có bề mặt mỏng."
                ],
                "answer": 1,
                "image": null
            },

            // Thêm các câu hỏi Hô hấp ở động vật level 2 khác...
        ],
        level3: [
            {
                "question": "MB-HHOĐV-L3-001. Vì sao động vật có phổi không hô hấp dưới nước được?",
                "options": [
                    "A. Vì phổi không hấp thu được O₂ trong nước.",
                    "B. Vì phổi không thải được CO₂ trong nước.",
                    "C. Vì nước tràn vào đường dẫn khí cản trở lưu thông khí.",
                    "D. Vì cấu tạo phổi không phù hợp với việc hô hấp trong nước."
                ],
                "answer": 2,
                "image": null
            },

            // Thêm các câu hỏi Hô hấp ở động vật level 3 khác...
        ]
    },
    mcTHODV: {
        level1: [
            {
                "question": "MB-THOĐV-L1-001. Ở hệ tuần hoàn kín, máu được phân phối trong cơ thể như thế nào?",
                "options": [
                    "A. máu điều hòa và phân phối nhanh đến các cơ quan.",
                    "B. máu không được điều hòa và được phân phối nhanh đến các cơ quan.",
                    "C. máu được điều hòa và được phân phối chậm đến các cơ quan.",
                    "D. máu không được điều hòa và được phân phối chậm đến các cơ quan."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-002. Trật tự đúng về đường đi của máu trong hệ tuần hoàn hở là",
                "options": [
                    "A. Tìm → Động mạch → khoang cơ thể → trao đổi chất với tế bào → hỗn hợp máu - dịch mô → tĩnh mạch → tim.",
                    "B. Tim → động mạch → trao đổi chất với tế bào → hỗn hợp máu → dịch mô → khoang cơ thể → tĩnh mạch → tim.",
                    "C. Tim → động mạch → hỗn hợp máu - dịch mô → khoang cơ thể → trao đổi chất với tế bào → tĩnh mạch → tim.",
                    "D. tim → động mạch → quang cơ thể → hỗn hợp máu - dịch mô → tĩnh mạch → tim."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-003. Trong hệ tuần hoàn mở, máu chảy trong động mạch dưới áp lực",
                "options": [
                    "A. cao, Tốc độ máu chảy nhanh.",
                    "B. thấp, tốc độ máu chảy chậm.",
                    "C. thấp, tốc độ máu chảy nhanh.",
                    "D. cao, tốc độ máu chạy chậm."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-004. Trật tự đúng về đường đi của máu trong hệ tuần hoàn kín là",
                "options": [
                    "A. Tim → Động mạch → tĩnh mạch → mao mạch → tim.",
                    "B. Tim → động mạch → mao mạch → tĩnh mạch → tim.",
                    "C. Tim → mao mạch → động mạch → tĩnh mạch → tim.",
                    "D. Tim → động mạch → mao mạch → động mạch → tim."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-005. Máu trao đổi chất với tế bào qua thành",
                "options": [
                    "A. tĩnh mạch và mao mạch.",
                    "B. mao mạch.",
                    "C. động mạch và mao mạch.",
                    "D. động mạch và tĩnh mạch."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-006. Hệ tuần hoàn kép chỉ có ở",
                "options": [
                    "A. lưỡng cư và bò sát.",
                    "B. lưỡng cư, bò sát, chim và thú.",
                    "C. mực ống, bạch tuộc, giun đốt và chân đầu.",
                    "D. mực ống, bạch tuộc, giun đốt, chân đầu và cá."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-007. Đường đi của máu trong vòng tuần hoàn nhỏ diễn ra theo trật tự:",
                "options": [
                    "A. Tim → Động mạch giàu O₂ → mao mạch → tĩnh mạch giàu CO₂ → tim.",
                    "C. Tim → động mạch ít O₂ → mao mạch→ tĩnh mạch có ít CO₂ → tim.",
                    "B. Tim → động mạch giàu CO₂ → mao mạch→ tĩnh mạch giàu O₂ → tim. ",
                    "D. Tim → động mạch giàu O₂ → mao mạch→ tĩnh mạch có ít CO₂ → tim."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-008. Trong hệ tuần hoàn kín",
                "options": [
                    "A. máu lưu thông liên tục trong mạch kín.",
                    "B. tốc độ máu chạy chậm, máu không đi xa được.",
                    "C. máu chảy trong động mạch với áp lực thấp hoặc trung bình.",
                    "D. màu đến các cơ quan chậm nên đáp ứng được nhu cầu trao đổi khí và trao đổi chất."
                ],
                "answer": 0,
                "image": null
            },

            {
                "question": "MB-THOĐV-L1-009. Ở người trưởng thành, nhịp tim thường vào khoảng",
                "options": [
                    "A. 95 lần/phút.",
                    "B. 85 lần/phút.",
                    "C. 75 lần/phút.",
                    "D. 65 lần/phút."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-010. Trong hệ mạch, huyết áp giảm dần từ",
                "options": [
                    "A. Động mạch → tiểu động mạch → mao mạch → tiểu tĩnh mạch → tĩnh mạch.",
                    "B. Tĩnh mạch → tiểu tĩnh mạch → mao mạch → tiểu động mạch → động mạch.",
                    "C. Động mạch → tiểu tĩnh mạch → mao mạch → tiểu động mạch → tĩnh mạch.",
                    "D. Mao mạch → tiểu động mạch → động mạch → tĩnh mạch → tiểu tĩnh mạch."
                ],
                "answer": 0,
                "image": null
            },


            {
                "question": "MB-THOĐV-L1-011. Ở người trưởng thành, mỗi chu kì tim kéo dài",
                "options": [
                    "A. 0,1 giây; trong đó tâm nhĩ co 0,2 giây, tâm thất co 0,3 giây, thời gian dãn chung là 0,5 giây.",
                    "B. 0,8 giây; trong đó tâm nhĩ co 0,1 giây, tâm thất co 0,3 giây, thời gian dãn chung là 0,4 giây.",
                    "C. 0,12 giây; trong đó tâm nhĩ co 0,2 giây, tâm thất co 0,4 giây, thời gian dãn chung là 0,6 giây.",
                    "D. 0,6 giây; trong đó tâm nhĩ co 0,1 giây, tâm thất co 0,2 giây, thời gian dãn chung là 0,6 giây."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-012. Động vật nào sau đây có tim 2 ngăn?",
                "options": [
                    "A. Thỏ.",
                    "B. Mèo.",
                    "C. Ếch đồng.",
                    "D. Cá chép."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-013. Động vật nào sau đây có tim 3 ngăn?",
                "options": [
                    "A. Thỏ.",
                    "B. Mèo.",
                    "C. Ếch đồng.",
                    "D. Cá chép."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-THOĐV-L1-014. Thói quen nào sau đây có lợi cho người bị huyết áp cao?",
                "options": [
                    "A. Thường xuyên ăn thức ăn có nhiều dầu mỡ.",
                    "B. Thường xuyên ăn thức ăn có nồng độ NaCl cao.",
                    "C. Thường xuyên tập thể dục một cách khoa học.",
                    "D. Thường xuyên thức khuya và làm việc căng thẳng."
                ],
                "answer": 2,
                "image": null
            },


            // Thêm các câu hỏi MG level 1 khác...
        ],
        level2: [
            {
                "question": "MB-THOĐV-L2-001. Trong thí nghiệm mổ lộ tim ếch, người ta nhỏ dung dịch Adrenalin 1/100000 và dung dịch acetylcholin nhằm mục đích",
                "options": [
                    "A. Duy trì hoạt động của tim ếch.",
                    "B. Làm thay đổi nhịp tim và sức co tim.",
                    "C. Tim hoạt động đều đặn hơn.",
                    "D. Làm tăng tính ma sát của bề mặt tim với kẹp tim để dễ dàng đo điện tim đồ."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB-THOĐV-L2-002. Khi nói về mối liên hệ giữa nhịp tim và khối lượng cơ thể, phát biểu nào sau đây là đúng?",
                "options": [
                    "A. Động vật càng lớn nhịp tim càng nhanh và ngược lại.",
                    "B. Động vật càng lớn nhịp tim càng ổn định.",
                    "C. Động vật càng nhỏ nhịp tim càng nhanh và ngược lại.",
                    "D. Động vật càng nhỏ nhịp tim càng chậm và ngược lại."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-THOĐV-L2-003. Bệnh nhân bị hở van nhĩ thất (van nối giữa tâm nhĩ với tâm thất) sẽ dễ bị suy tim. Nguyên nhân chính là do",
                "options": [
                    "A. Khi tâm thất co sẽ đẩy một phần máu chảy ngược lên tâm nhĩ, làm cho lượng máu chảy vào động mạch vành giảm nên lượng máu nuôi tim giảm.",
                    "B. Khi bị hở van tim thì sẽ dẫn tới làm tăng nhịp tim rút ngắn thời gian nghỉ của tim.",
                    "C. Khi tâm thất co sẽ đẩy một phần máu chảy ngược lên tâm nhĩ làm cho máu cung cấp trực tiếp cho thành tâm thất giảm, nên tâm thất bị thiếu dinh dưỡng và oxygen.",
                    "D. Khi tâm thất co sẽ đẩy một phần máu chảy ngược lên tâm nhĩ ngăn cản tâm nhĩ nhận máu từ tĩnh mạch về phổi làm cho tim thiếu oxygen để hoạt động."
                ],
                "answer": 1,
                "image": null
            },

            {
                "question": "MB-THOĐV-L2-004. Cơ tim hoạt động theo quy luật “tất cả hoặc không có gì” có nghĩa là, khi kích thích ở cường độ dưới ngưỡng",
                "options": [
                    "A. cơ tim không co bóp nhưng khi kích thích với cường độ tới ngưỡng, cơ tim co tối đa.",
                    "B. cơ tim co bóp nhẹ nhưng khi kích thích với cường độ tới ngưỡng, cơ tim co tối đa.",
                    "C. cơ tim không co bóp nhưng khi kích thích với cường độ tới ngưỡng, cơ tim co bóp bình thường.",
                    "D. cơ tim không co bóp nhưng khi kích thích với cường độ trên ngưỡng, cơ tim không co bóp."
                ],
                "answer": 0,
                "image": null
            },




            {
                "question": "MB-THOĐV-L2-005. Ở mao mạch, máu chảy chậm hơn ở động mạch vì",
                "options": [
                    "A. Tổng tiết diện của mao mạch lớn.",
                    "B. Mao mạch thường ở gần tim.",
                    "C. Số lượng mao mạch ít hơn.",
                    "D. Áp lực co bóp của tim tăng."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB-THOĐV-L2-006. Trong một chu kì tim, tâm thất luôn co sau tâm nhĩ. Nguyên nhân là vì",
                "options": [
                    "A. Đợi máu từ tâm nhĩ đổ xuống để tống máu vào động mạch.",
                    "B. Thành tâm thất dày hơn nên co chậm hơn.",
                    "C. Hoạt động của hệ dẫn truyền tim.",
                    "D. Các tĩnh mạch đổ máu về tâm nhĩ gây co tâm nhĩ trước sau đó mới đến co tâm thất."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-THOĐV-L2-007. Phát biểu nào sau đây đúng khi nói về hệ tuần hoàn của người?",
                "options": [
                    "A. Khi máu từ tim đến các cơ quan, máu sẽ đi ra từ tâm thất trái.",
                    "B. Trong hệ dẫn truyền tim, bó His có khả năng tự phát ra xung điện.",
                    "C. Tĩnh mạch giàu ôxi cung cấp cho các tế bào hô hấp.",
                    "D. Trong hệ mạch, huyết áp thấp nhất ở mao mạch."
                ],
                "answer": 0,
                "image": null
            },
            // Thêm các câu hỏi MG level 2 khác...
        ],
        level3: [
            {
                "question": "MB-THOĐV-L3-001. Một người sống ở vùng núi cao và một người sống ở đồng bằng cùng thi đấu thể thao ở vùng đồng bằng. Khi nói về hoạt động của tim, phổi của người này khi đang thi đấu, phát biểu nào sau đây là đúng?",
                "options": [
                    "A. Hoạt động của tim, phổi hai người này đều tăng mạnh.",
                    "B. Hoạt động của tim, phổi của hai người đều giảm mạnh.",
                    "C. Người sống ở vùng cao có nhịp tim và tần số hô hấp thấp hơn người sống ở vùng đồng bằng.",
                    "D. Người sống ở vùng đồng bằng có nhịp tim và tần số hô hấp thấp hơn người sống ở vùng cao."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-THOĐV-L3-002. Ở một người bình thường không bị bệnh về tim, hàm lượng oxygen trong máu động mạch chủ là 19ml/ 100ml máu và trong tĩnh mạch chủ là 14ml/ 100ml máu. Trong 1 phút, người này tiêu thụ 250 ml oxygen nếu nhịp tim 80 lần /phút thì năng suất tim (thể tích máu tống đi trong 1 lần co tim) của người này là bao nhiêu?\n ",
                "options": [
                    "A. 16,4 ml.",
                    "B. 75 ml.",
                    "C. 62,5 ml.",
                    "D. 22,3 ml."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB-THOĐV-L3-003. Ở người già, khi huyết áp cao dễ bị xuất huyết não vì",
                "options": [
                    "A. Mạch bị xơ cứng, máu bị ứ đọng, đặc biệt các mạch ở não, khi huyết áp cao dễ làm vỡ mạch.",
                    "B. Mạch bị xơ cứng, tính đàn hồi kém, đặc biệt ở não, khi huyết áp cao dễ làm vỡ mạch.",
                    "C. Mạch bị xơ cứng nên không co bóp được, đặc biệt ở não, khi huyết áp cao dễ làm vỡ mạch.",
                    "D. Thành mạch dày lên, tính đàn hồi kém, đặc biệt là ở não, khi huyết áp cao dễ làm vỡ mạch."
                ],
                "answer": 1,
                "image": null
            },

            // Thêm các câu hỏi MG level 3 khác...
        ]
    },
    mcMDONDV: {
        level1: [
            {
                question: "MB-MDOĐV-L1-001. Miễn dịch là",

                options: ["A. cơ thể phản ứng một cách kịch liệt với môi trường xung quanh.",
                    "B. khả năng cơ thể chống lại các tác nhân gây bệnh, đảm bảo cho cơ thể khỏe mạnh, không mắc bệnh.",
                    "C. khả năng tự miễn nhiễm với mọi bệnh tật của cơ thể.",
                    "D. khả năng của cơ thể cần được bổ sung các chất để chống lại tác nhân gây hại."],
                answer: 1
            },
            {
                question: "MB-MDOĐV-L1-002. Hệ miễn dịch gồm:",

                options: ["A. miễn dịch hoàn toàn và bán hoàn toàn.",
                    "B. miễn dịch đặc hiệu và không đặc hiệu.",
                    "C. miễn dịch tự phát và miễn dịch nhân tạo.",
                    "D. miễn dịch cơ thể và miễn dịch môi trường."],
                answer: 1
            },
            {
                question: "MB-MDOĐV-L1-003. Kháng nguyên là",

                options: ["A. phần tử cơ thể sinh ra gây ra đáp ứng miễn dịch không đặc hiệu.",
                    "B. phần tử ngoại lai gây ra đáp ứng miễn dịch không đặc hiệu.",
                    "C. phần tử cơ thể sinh ra gây ra đáp ứng miễn dịch đặc hiệu.",
                    "D. phần tử ngoại lai gây ra đáp ứng miễn dịch đặc hiệu."],
                answer: 3
            },
            // Thêm các câu hỏi MDONDV level 1 khác...
        ],
        level2: [
            {
                question: "MB-MDOĐV-L2-001. Hàng rào bảo vệ vật lí và hóa học, thực bào, viêm, sốt, … là phương thức bảo vệ cơ thể của miễn dịch loại nào?",

                options: ["A. Miễn dịch đặc hiệu.",
                    "B. Miễn dịch không đặc hiệu.",
                    "C. Miễn dịch bán bảo toàn.",
                    "D. Miễn dịch môi trường."],
                answer: 1
            },
            {
                question: "MB-MDOĐV-L2-002. Tiêm chủng Vaccine chủ động tạo ra",

                options: ["A. đáp ứng miễn dịch.",
                    "B. thụ động miễn dịch.",
                    "C. phản ứng sốc phản vệ.",
                    "D. kháng nguyên cho cơ thể."],
                answer: 0
            },
            {
                question: "MB-MDOĐV-L2-003. Sốc phản vệ xảy ra khi nào?",

                options: ["A. Khi các đại thực bào đang tiêu diệt các kháng nguyên.",
                    "B. Khi kháng nguyên bắt đầu đi vào cơ thể.",
                    "C. Khi dị nguyên gây giải phóng lượng lớn histamin trên diện rộng.",
                    "D. Khi các kháng thể đang ngăn chặn các kháng nguyên xâm nhập."],
                answer: 2
            },
            {
                question: "MB-MDOĐV-L2-004. Điều nào sau đây đúng về hệ thống miễn dịch?",

                options: ["A. Viêm khớp là một bệnh tự miễn dịch.",
                    "B. Dị ứng có thể được chữa khỏi bằng thuốc kháng sinh.",
                    "C. Bệnh đa xơ cứng là do dị ứng.",
                    "D. Vaccin có thể chữa một số bệnh nhiễm virus thông thường."],
                answer: 0
            },
            // Thêm các câu hỏi MDONDV level 2 khác...
        ],
        level3: [
            {
                question: "MB-MDOĐV-L3-001. Một bệnh nhân nam 19 tuổi và mẹ của anh ấy đến phòng cấp cứu, cả hai với buồn nôn, nôn và rối loạn thị giác. Các bác sĩ ghi chú lịch sử của họ rằng họ cả hai đều có đậu xanh đóng hộp có vị lạ. Khả năng nào sau đây nên được bác sĩ xem xét?",
                options: ["A. Loạn dưỡng cơ Duchenne.",
                    "B. Bệnh xơ cứng teo cơ bên.",
                    "C. Ngộ độc thịt.",
                    "D. Bệnh nhược cơ."],
                answer: 2
            },
            // Thêm các câu hỏi MDONDV level 3 khác...
        ]
    },
    mcBTVCBNM: {
        level1: [
            {
                question: "MB-BTVCBNM-L1-001. Cơ qaun bài tiết ra nước tiểu là",

                options: ["A. Hệ tiêu hóa.", "B. Da.", "C. Phổi.", "D. Thận."],
                answer: 3
            },
            {
                question: "MB-BTVCBNM-L1-002. Bài tiết là",

                options: ["A. quá trình mà thận hoạt động đơn lẻ để bài tiết nước tiểu.",
                    "B. quá trình loại bỏ ra khỏi cơ thể các chất sinh ra từ quá trình chuyển hóa mà cơ thể không sử dụng, các chất độc hại, các chất dư thừa.",
                    "C. là khả năng của cơ thể đẩy chất độc ra ngoài.",
                    "D. là quá trình mà cơ thể tiếp nhận thức ăn đầu vào và thải ra chất cặn bã."],
                answer: 1
            },

            {
                question: "MB-BTVCBNM-L1-003. Cơ quan bài tiết ra mồ hôi là",

                options: ["A. Da.", "B. Hệ tuần hoàn.", "C. Thận.", "D. Phổi."],
                answer: 0
            },
            {
                question: "MB-BTVCBNM-L1-004. Sản phẩm bài tiết chính của phổi là",

                options: ["A. Oxygen.", "B. Urea.", "C. Bilirubin.", "D. Carbonic."],
                answer: 3
            },
            {
                question: "MB-BTVCBNM-L1-005. Nội môi là",

                options: ["A. môi trường bên ngoài cơ thể được tạo bởi huyết tương, huyết thanh và hồng cầu.",
                    "B. môi trường bên trong cơ thể được tạo ra bởi máu, bạch huyết và dịch mô.",
                    "C. môi trường bên trong cơ thể được tạo ra bởi mao mạch, động mạch, tĩnh mạch.",
                    "D. môi trường bên ngoài cơ thể được tạo bởi huyết tương, bạch cầu và hồng cầu."],
                answer: 1
            },
            {
                question: "MB-BTVCBNM-L1-006. Cân bằng nội môi là",

                options: ["A. môi trường bên ngoài cơ thể được tạo bởi huyết tương, huyết thanh và hồng cầu.",
                    "B. môi trường bên trong cơ thể được tạo ra bởi máu, bạch huyết và dịch mô.",
                    "C. môi trường bên trong cơ thể được tạo ra bởi mao mạch, động mạch, tĩnh mạch.",
                    "D. môi trường bên ngoài cơ thể được tạo bởi huyết tương, bạch cầu và hồng cầu."],
                answer: 1
            },
            {
                question: "MB-BTVCBNM-L1-007. Môi trường trong cơ thể tác động ngược đến bộ phận tiếp nhận kích thích và truyền đến bộ phận điều khiển được gọi là",

                options: ["A. Liên hệ ngược.",
                    "B. Vòng tuần hoàn.",
                    "C. Hệ nội tiết.",
                    "D. Môi trường nội môi."],
                answer: 0
            },
            {
                question: "MB-BTVCBNM-L1-008. Cân bằng nội môi là duy trì sự ổn định của môi trường trong:",

                options: ["A. tế bào.",
                    "B. mô.",
                    "C. cơ thể.",
                    "D. cơ quan."],
                answer: 2
            },


            // Thêm các câu hỏi BTVCBNM level 1 khác...
        ],
        level2: [
            {
                question: "MB-BTVCBNM-L2-001. Phát biểu nào sau đây đúng về cân bằng nội môi ở người?",

                options: ["A. trạng thái cân bằng tĩnh, các chỉ số của môi trường trong cơ thể có xu hướng thay đổi và dao động xung quanh một giá trị nhất định.",
                    "B. trạng thái cân bằng động, các chỉ số của môi trường trong cơ thể có xu hướng thay đổi và dao động xung quanh một giá trị nhất định.",
                    "C. trạng thái cân bằng tĩnh, các chỉ số của môi trường trong cơ thể có xu hướng thay đổi và dao động xung quanh nhiều giá trị.",
                    "D. trạng thái cân bằng động, các chỉ số của môi trường trong cơ thể có xu hướng thay đổi và dao động xung quanh nhiều giá trị."],
                answer: 1
            },
            {
                question: "MB-BTVCBNM-L2-002. Dị ứng là",

                options: ["A. phản ứng đồng điệu của cơ thể đối với kháng nguyên thể định (cơ thể quá mẫn cảm với kháng thể).",
                    "B. phản ứng đồng điệu của cơ thể đối với kháng nguyên nhất định (cơ thể quá mẫn cảm với kháng nguyên).",
                    "C. phản ứng quá mức của cơ thể đối với kháng thể nhất định (cơ thể quá mẫn cảm với kháng thể).",
                    "D. phản ứng quá mức của cơ thể đối với kháng nguyên nhất định (cơ thể quá mẫn cảm với kháng nguyên)."],
                answer: 3
            },
            {
                question: "MB-BTVCBNM-L2-003. Những bênh liên quan trực tiếp đến thân là",

                options: ["A. xơ vữa động mạch.",
                    "B. sỏi thận, sa thận, suy thận.",
                    "C. ung thư tuyến giáp.",
                    "D. đột quỵ."],
                answer: 1
            },
            {
                question: "MB-BTVCBNM-L2-004. Cơ chế duy trì cân bằng nội môi diễn ra theo trật tự nào?",

                options: ["A. Bộ phận tiếp nhận kích thích → Bộ phận điều khiển → Bộ phận thực hiện → Bộ phận trả lời kích thích.",
                    "B. Bộ phận điều khiển → Bộ phận tiếp nhận kích thích → Bộ phận thực hiện → Bộ phận trả lời kích thích.",
                    "C. Bộ phận tiếp nhận kích thích → Bộ phận thực hiện → Bộ phận điều khiển → Bộ phận trả lời kích thích.",
                    "D. Bộ phận thực hiện → Bộ phận tiếp nhận kích thích → Bộ phận điều khiển → Bộ phận trả lời kích thích."],
                answer: 0
            },
            {
                question: "MB-BTVCBNM-L2-005. Vai trò chính của quá trình bài tiết là",

                options: ["A. làm cho môi trường trong cơ thể ổn định.",
                    "B. thanh lọc cơ thê, loại bỏ chất dinh dưỡng dư thừa.",
                    "C. đảm bảo các chất dinh dưỡng trong cơ thể luôn được đổi mới.",
                    "D. giúp giảm cân."],
                answer: 0
            },
            {
                question: "MB-BTVCBNM-L2-006. Chất nào sau đây ít có khả năng được tìm thấy nhất trong dịch lọc cầu thận?",

                options: ["A. nước.",
                    "B. glucose và amino acid.",
                    "C. protein huyết tương.",
                    "D. urea."],
                answer: 2
            },
            {
                question: "MB-BTVCBNM-L2-007. Bộ phận tiếp nhận kich thích trong cơ chế duy trì cân bằng nội môi là",

                options: ["A. Trung ương thần kinh hoặc tuyến nội tiết.",
                    "B. các cơ quan dinh dưỡng như: thận, gan, tim, mạch máu.",
                    "C. thụ thể hoặc cơ quan thụ cảm.",
                    "D. cơ quan sinh sản."],
                answer: 2
            },
            {
                question: "MB-BTVCBNM-L2-008. Trật tự đúng về cơ chế duy trì huyết áp là",

                options: ["A. huyết áp bình thường → thụ thể áp lực mạch máu → trung khu điều hòa tim mạch ở hành não → tim giảm nhịp và giảm lực co bóp, mạch máu dãn → huyết áp tăng cao → thụ thể áp lực ở mạch máu.",
                    "B. huyết áp tăng cao → trung khu điều hòa tim mạch ở hành não → thụ thể áp lực mạch máu → tim giảm nhịp và giảm lực co bóp, mạch máu dãn → huyết áp bình thường → thụ thể áp lực ở mạch máu.",
                    "C. huyết áp tăng cao → thụ thể áp lực mạch máu → trung khu điều hòa tim mạch ở hành não → tim giảm nhịp và giảm lực co bóp, mạch máu dãn → huyết áp bình thường→ thụ thể áp lực ở mạch máu.",
                    "D. huyết áp tăng cao → thụ thể áp lực mạch máu → trung khu điều hòa tim mạch ở hành não → thụ thể áp lực ở mạch máu→ tim giảm nhịp và giảm lực co bóp, mạch máu dãn → huyết áp bình thường."],
                answer: 2
            },
            {
                question: "MB-BTVCBNM-L2-009. Cơ quan nào dưới đây không tham gia vào hoạt động bài tiết?",

                options: ["A. Ruột già.",
                    "B. Phổi.",
                    "C. Thận.",
                    "D. Da."],
                answer: 0
            },

            // Thêm các câu hỏi BTVCBNM level 2 khác...
        ],
        level3: [
            {
                question: "MB-BTVCBNM-L3-001. Khi hàm lượng glucose trong máu tăng, cơ chế điều hòa diễn ra theo trật tự",

                options: ["A. tuyến tụy → insulin → gan và tế bào cơ thể → glucose trong máu giảm.",
                    "B. gan → insulin → tuyến tụy và tế bào cơ thể → glucose trong máu giảm.",
                    "C. gan → tuyến tụy và tế bào cơ thể → insulin → glucose trong máu giảm.",
                    "D. tuyến tụy → insulin → gan → tế bào cơ thể → glucose trong máu giảm."],
                answer: 0
            },
            {
                question: "MB-BTVCBNM-L3-002. Khi hàm lượng glucose trong máu tăng, cơ chế điều hòa diễn ra theo trật tự",

                options: ["A. tuyến tụy → insulin → gan và tế bào cơ thể → glucose trong máu giảm.",
                    "B. gan → insulin → tuyến tụy và tế bào cơ thể → glucose trong máu giảm.",
                    "C. gan → tuyến tụy và tế bào cơ thể → insulin → glucose trong máu giảm.",
                    "D. tuyến tụy → insulin → gan → tế bào cơ thể → glucose trong máu giảm."],
                answer: 0
            },

            // Thêm các câu hỏi BTVCBNM level 3 khác...
        ]
    },
    mcKQCUOSV: {
        level1: [
            {
                "question": "MB_KQCUOSV_L1_001. Cảm ứng ở động vật và thực vật ở loài nào nhanh hơn?",
                "options": ["A. Thực vật.",
                    "B. Động vật.",
                    "C. Như nhau.",
                    "D. Không so sánh được."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB_KQCUOSV_L1_002. Cây nắp ấm bắt mồi giống với hiện tượng nào sau đây?",
                "options": ["A. Cây trinh nữ cụp lá.",
                    "B. Con mèo chơi với một con mèo khác.",
                    "C. Con hổ nhìn thấy con mồi và đuổi theo.",
                    "D. Cây đào bị gió thổi bay hết hoa."],
                "answer": 0,
                "type": "recognition"
            },
            {
                "question": "MB_KQCUOSV_L1_003. Đâu là một ví dụ về cảm ứng ở thực vật?",
                "options": ["A. Cây xương rồng biến lá thành gai để giảm thoát hơi nước.",
                    "B. Chạm tây vào cây trinh nữ (cây xấu hổ), lá sẽ cụp xuống.",
                    "C. Cây hoa mộc bị gió thổi bay hoa.",
                    "D. Cây phong lan có thể sống trên thân cây cau."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB_KQCUOSV_L1_004. Bộ phận nào tham gia cảm ứng ở động vật?",
                "options": ["A. Tất cả những bộ phận có dây thần kinh và cung phản xạ.",
                    "B. Chân, tay, mặt.",
                    "C. Chỉ chân và tay.",
                    "D. Mọi bộ phận."],
                "answer": 0,
                "type": "recognition"
            },
            {
                "question": "MB_KQCUOSV_L1_005. Đâu là ví dụ về cảm ứng của động vật?",
                "options": ["A. Buổi sáng con chó thức dậy.",
                    "B. Khi chạm tay vào con giun nó sẽ co và xoắn mình lại.",
                    "C. Buổi chiều tà con gà khó nhìn thấy vật xung quanh.",
                    "D. Con mèo thích ngồi gần đống lửa vào mùa đông."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB_KQCUOSV_L1_006. Cảm ứng ở động vật có đặc điểm:",
                "options": ["A. diễn ra nhanh, dễ nhận ra.",
                    "B. diễn ra nhanh, khó nhận ra.",
                    "C. diễn ra chậm, khó nhận ra.",
                    "D. diễn ra chậm, dễ nhận ra."],
                "answer": 0,
                "type": "recognition"
            },
            {
                "question": "MB_KQCUOSV_L1_007. Các tác nhân của môi trường tác động đến cơ thể sinh vật được gọi là",
                "options": ["A. các hoạt động cảm ứng.",
                    "B. các kích thích.",
                    "C. các điều kiện thích nghi.",
                    "D. các phản ứng chuỗi."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB_KQCUOSV_L1_008. Cảm ứng ở thực vật có đặc điểm:",
                "options": ["A. diễn ra chậm, khó nhận ra.",
                    "B. diễn ra chậm, dễ nhận ra.",
                    "C. diễn ra nhanh, dễ nhận ra.",
                    "D. diễn ra nhanh, khó nhận ra."],
                "answer": 0,
                "type": "recognition"
            },

            // Thêm các câu hỏi KQCUOSV level 1 khác...
        ],
        level2: [
            {
                "question": "MB_KQCUOSV_L2_001. Cơ chết của cảm ứng có các giai đoạn nào?",
                "options": ["A. Thu nhận kích thích → dẫn truyền kích thích → lưu trữ thông tin → trả lời kích thích.",
                    "B. Thu nhận kích thích → dẫn truyền kích thích → nhân đôi thông tin → trả lời kích thích.",
                    "C. Thu nhận kích thích → dẫn truyền kích thích → xử lí thông tin → trả lời kích thích.",
                    "D. Thu nhận kích thích → bảo quản kích thích → xử lí thông tin → trả lời kích thích."],
                "answer": 2,
                "type": "understanding"
            },

            // Thêm các câu hỏi KQCUOSV level 2 khác...
        ],

        level3: [
            {
                "question": "MB_KQCUOSV_L3_001. Chuột nhìn thấy mèo thì bỏ chạy. Ở đây, kích thích chính là gì?",
                "options": ["A. Mèo.",
                    "B. Sợ hãi.",
                    "C. Âm thanh.",
                    "D. Mùi cơ thể."],
                "answer": 0,
                "type": "application"
            },
            {
                "question": "MB_KQCUOSV_L3_002. Vào mùa đông, cây bàng rụng lá. Phản ứng ở đây là",
                "options": ["A. Nhiệt độ.",
                    "B. Cây bàng.",
                    "C. Rụng lá.",
                    "D. Mùa đông."],
                "answer": 2,
                "type": "application"
            },
            {
                "question": "MB_KQCUOSV_L3_003. Đâu là phản ứng của việc chó vẫy đuôi khi nghe tiếng chân người quen là",
                "options": ["A. Con chó.",
                    "B. Âm thanh.",
                    "C. Tiếng gọi.",
                    "D. Chó vẫy đuôi."],
                "answer": 3,
                "type": "application"
            },
            {
                "question": "MB_KQCUOSV_L3_004. Kích thích chính của việc khi tham gia giao thông, nhìn thấy tín hiệu đèn đỏ thì người tham gia giao thông dừng xe lại là",
                "options": ["A. lòng đường.",
                    "B. đèn giao thông chuyển màu đỏ.",
                    "C. phương tiện giao thông.",
                    "D. cái đèn."],
                "answer": 1,
                "type": "application"
            },
            {
                "question": "MB_KQCUOSV_L3_005. Hiện tượng cảm ứng những con vịt bỏ chạy khi bị người xua đuổi thuộc loại kích thích nào?",
                "options": ["A. Ánh sáng.",
                    "B. Con người.",
                    "C. Âm thanh.",
                    "D. Giá đỡ."],
                "answer": 2,
                "type": "application"
            },
            {
                "question": "MB_KQCUOSV_L3_006. Hiện tượng cảm ứng những con vịt bỏ chạy khi bị người xua đuổi thuộc loại kích thích nào?",
                "options": ["A. Ánh sáng.",
                    "B. Con người.",
                    "C. Âm thanh.",
                    "D. Giá đỡ."],
                "answer": 3,
                "type": "application"
            },
            {
                "question": "MB_KQCUOSV_L3_007. Phản ứng nào sau đây thuộc loại kích thích ánh sáng?",
                "options": ["A. Khi chạy nhảy thì toát mồ hôi.",
                    "B. Thân cây bám vào giá thể.",
                    "C. Rễ cây tìm nước có trong đất.",
                    "D. Ngọn cây hướng về phía có ánh sáng."],
                "answer": 3,
                "type": "application"
            },
            {
                "question": "MB_KQCUOSV_L3_008. Biết rằng, hiện tượng khép lá ở cây xấu hổ (cây trinh nữ) khi có tác động cơ học từ môi trường và hiện tượng khép lá ở cây me vào ban đêm. Ý kiến thứ nhất cho rằng hiện tượng khép lá ở hai loài cây này là giống nhau, ý kiến thứ hai lại cho rằng hiện tượng khép lá ở hai loài cây có bản chất khác nhau. Hãy giải thích về tác nhân kích thích của hiện tượng này?",
                "options": ["A. Ở cây xấu hổ: Tiếp xúc cơ học; Ở cây me: Độ ẩm.",
                    "B. Ở cây xấu hổ: Tiếp xúc cơ học; Ở cây me: Nhiệt độ, ánh sáng.",
                    "C. Ở cây xấu hổ: Nhiệt độ, ánh sáng; Ở cây me: Tiếp xúc cơ học.",
                    "D. Ở cây xấu hổ: Độ ẩm; Ở cây me: Tiếp xúc cơ học."],
                "answer": 1,
                "type": "application"
            },
            {
                "question": "MB_KQCUOSV_L3_009. Ý nghĩa của viếc trả lời kích thích cây bàng rụng lá vào mùa đông là",
                "options": ["A. giúp cây bàng hạn chế diện tiếp tiếp xúc với nhiệt độ cao, tăng sự thoát hơi nước, … từ đó giúp bảo vệ cây trước tác động xấu của nhiệt độ thấp.",
                    "B. giúp cây bàng hạn chế diện tiếp tiếp xúc với nhiệt độ thấp, tăng sự thoát hơi nước, … từ đó giúp bảo vệ cây trước tác động xấu của nhiệt độ thấp.",
                    "C. giúp cây bàng hạn chế diện tiếp tiếp xúc với nhiệt độ thấp, hạn chế sự thoát hơi nước, … từ đó giúp bảo vệ cây trước tác động xấu của nhiệt độ thấp.",
                    "D. giúp cây bàng hạn chế diện tiếp tiếp xúc với nhiệt độ cao, hạn chế sự thoát hơi nước, … từ đó giúp bảo vệ cây trước tác động xấu của nhiệt độ thấp."],
                "answer": 2,
                "type": "application"
            },
            {
                "question": "MB_KQCUOSV_L3_010. Người thực vật – tức là mất khả năng đáp ứng và nhận thức do rối loạn quá mức chức năng của các bán cầu não nhưng không rối loạn chức năng của gian não và thân não. Vậy những người như vậy còn phản xạ được không?",
                "options": ["A. Có, nhưng chỉ phản xạ qua suy nghĩ.",
                    "B. Không phản ứng được.",
                    "C. Không thể kết luận.",
                    "D. Có, ví dụ như chớp mắt và phản ứng khác."],
                "answer": 3,
                "type": "application"
            },
            // Thêm các câu hỏi KQCUOSV level 3 khác...
        ]
    },
    mcCUOTV: {
        level1: [
            {
                "question": "MB-CUOTV-L1-001. Khả năng của thực vật phản ứng đối với kích thích gọi là",
                "options": ["A. tính cảm ứng.", "B. tính hướng sáng.", "C. tính hướng động.", "D. tính thích nghi."],
                "answer": 0,
                "type": "application"
            },
            { "question": "MB-CUOTV-L1-002. Hướng động là hình thức phản ứng của cơ quan thực vật đối với:", "options": ["A. tác nhân kích thích từ một hướng.", "B. tác nhân kích thích từ hai hướng.", "C. tác nhân kích thích từ ba hướng.", "D. tác nhân kích thích không định hướng."], "answer": 0, "type": "application" },
            { "question": "MB-CUOTV-L1-003. Ứng động là hình thức phản ứng của thực vật trước:", "options": ["A. một tác nhân kích thích có định hướng.", "B. các tác nhân kích thích.", "C. một tác nhân kích thích không định hướng.", "D. các tác nhân kích thích có định hướng."], "answer": 2, "type": "recognition" },
            { "question": "MB-CUOTV-L1-004. Hiện tượng rễ cây đam sâu vào lòng đất là do tác động chủ yếu của:", "options": ["A. nguồn nước.", "B. trọng lực.", "C. ánh sáng.", "D. hóa chất."], "answer": 1, "type": "recognition" },
            {
                "question": "MB-CUOTV-L1-005. Cảm ứng ở thực vật là gì?",
                "options": ["A. Là sự tiếp nhận của thực vật đối với các kích thích từ môi trường.",
                    "B. Là sự tiếp nhận và phản ứng của thực vật đối với các kích thích từ môi trường.",
                    "C. Là sự phản ứng của thực vật đối với các kích thích từ môi trường.",
                    "D. Là sự tiếp nhận của thực vật đối với các kích thích trong cơ thể."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB-CUOTV-L1-006. Trong cây, bộ phận có nhiều kiểu hướng động là",
                "options": ["A. hoa.",
                    "B. thân.",
                    "C. lá.",
                    "D. rễ."],
                "answer": 3,
                "type": "recognition"
            },
            {
                "question": "MB-CUOTV-L1-007. Đâu là vai trò của cảm ứng đối với thực vật?",
                "options": ["A. Làm cho chúng đột biến.",
                    "B. làm cho chúng tiến hóa ngược.",
                    "C. làm cho chúng tiến hóa vượt bậc.",
                    "D. tự vệ cho chính chúng."],
                "answer": 3,
                "type": "recognition"
            },
            {
                "question": "MB-CUOTV-L1-008. Sự đóng mở của khí khổng là ứng động",
                "options": ["A. sinh trưởng.",
                    "B. không sinh trưởng.",
                    "C. ứng động tổn thương.",
                    "D. tiếp xúc."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB-CUOTV-L1-009. Các kiểu hướng động âm ở rễ là",
                "options": ["A. hướng đất, hướng sáng.",
                    "B. hướng sáng, hướng hoá.",
                    "C. hướng sáng, hướng nước.",
                    "D. hướng nước, hướng hoá."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB-CUOTV-L1-010. Có các hình thức cảm ứng nào ở thực vật?",
                "options": ["A. Vận động cảm ứng; Vận động định hướng.",
                    "B. Vận động cảm ứng; Vận động không gian.",
                    "C. Vận động định hướng; Vận động thời gian.",
                    "D. Vận động không gian; Vận động thời gian."],
                "answer": 0,
                "type": "recognition"
            },
            {
                "question": "MB-CUOTV-L1-011. Các dây leo cuốn quanh cây gỗ là nhờ kiểu hướng động nào?",
                "options": ["A. Hướng sáng.",
                    "B. Hướng đất.",
                    "C. Hướng nước.",
                    "D. Hướng tiếp xúc."],
                "answer": 3,
                "type": "recognition"
            },
            {
                "question": "MB-CUOTV-L1-012. Loại hướng động nào sau đây là hướng động âm?",
                "options": ["A. Hướng sáng của thân.",
                    "B. Hướng sáng của rễ.",
                    "C. Hướng trọng lực của rễ.",
                    "D. Hướng nước của rễ."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB-CUOTV-L1-013. Hai kiểu hướng động chính là",
                "options": ["A. hướng động dương (sinh trưởng hướng tới nguồn kích thích) và hương động âm (sinh trưởng tránh xa nguồn kích thích).",
                    "B. hướng động dương (sinh trưởng tránh xa nguồn kích thích) và hương động âm (sinh trưởng hướng tới nguồn kích thích).",
                    "C. hướng động dương (sinh trưởng hướng về phía có ánh sáng) và hương động âm (sinh trưởng về trọng lực).",
                    "D. hướng động dương (sinh trưởng hướng tới nước) và hương động âm (sinh trưởng hướng tới đất)."],
                "answer": 0,
                "type": "recognition"
            },
            {
                "question": "MB-CUOTV-L1-014. Hiện tượng rễ cây sinh trưởng về phía có nguồn dinh dưỡng thuộc hình thức hướng động nào?",
                "options": ["A. Tính hướng tiếp xúc.",
                    "B. Tính hướng sáng.",
                    "C. Tính hướng hoá.",
                    "D. Tính hướng nước."],
                "answer": 2,
                "type": "recognition"
            },

            // Thêm các câu hỏi CUOTV level 1 khác...
        ],
        level2: [

            {
                "question": "MB-CUOTV-L2-001. Ứng động và hướng động ở thực vật giống nhau ở đặc điểm nào dưới đây?",
                "options": ["A. Đều phản ứng lại những kích thích về hướng.",
                    "B. Đều phản ứng lại những kích thích từ một hướng.",
                    "C. Chủ yếu liên quan đến sức trương nước của tế bào.",
                    "D. Đều là phản ứng thích nghi để tồn tại và phát triển."],
                "answer": 3,
                "type": "understanding"
            },
            {
                "question": "MB-CUOTV-L2-002. Thân cây uốn cong về phía nguồn sáng là ví dụ về",
                "options": ["A. tính hướng sáng.",
                    "B. tính hướng đất.",
                    "C.tính hướng nước.",
                    "D. tính hướng hóa."],
                "answer": 0,
                "type": "understanding"
            },
            {
                "question": "MB-CUOTV-L2-003. Rễ cây luôn hướng về nguồn nước là vì dụ về",
                "options": ["A. tính hướng sáng.",
                    "B. tính hướng đất.",
                    "C. tính hướng nước.",
                    "D. tính hướng hóa."],
                "answer": 2,
                "type": "understanding"
            },

            {
                "question": "MB-CUOTV-L2-004. Ở thực vật không tồn tại dạng ứng động sau đây?",
                "options": ["A. Hướng hóa âm.",
                    "B. Hướng trọng lực âm.",
                    "C. Hướng sáng dương.",
                    "D. Hướng nước âm."],
                "answer": 3,
                "type": "recognition"
            },
            {
                "question": "MB-CUOTV-L2-005. Hiện tượng nào sau đây là ứng động sinh trưởng?",
                "options": ["A. Khí khổng đóng mở.",
                    "B. Hoa mười giờ nở vào buổi sáng.",
                    "C. Cây bàng rụng lá vào mùa đông.",
                    "D. Lá cây trinh nữ cụp lại khi va chạm."],
                "answer": 1,
                "type": "understanding"
            },
            {
                "question": "MB-CUOTV-L2-006. Ứng động là hình thức phản ứng của cây trước",
                "options": ["A. nhiều tác nhân kích thích.",
                    "B. tác nhân kích thích lúc có hướng, khi vô hướng.",
                    "C. tác nhân kích thích không ổn định.",
                    "D. tác nhân kích thích không định hướng."],
                "answer": 3,
                "type": "understanding"
            },
            {
                "question": "MB-CUOTV-L2-007. Hướng động là hình thức phản ứng của cơ quan thực vật đối với",
                "options": ["A. tác nhân kích thích từ một hướng.",
                    "B. sự phân giải sắc tố.",
                    "C. đóng khí khổng.",
                    "D. sự thay đổi hàm lượng nucleic acid."],
                "answer": 0,
                "type": "understanding"
            },
            {
                "question": "MB-CUOTV-L2-008. Vào rừng nhiệt đới ta gặp rất nhiều dây leo quấn quanh những cây gỗ lớn để vươn lên cao, đó là kết quả của",
                "options": ["A. hướng sáng.",
                    "B. hướng trọng lực âm.",
                    "C. hướng tiếp xúc.",
                    "D. hướng trọng lực dương."],
                "answer": 2,
                "type": "understanding"
            },
            {
                "question": "MB-CUOTV-L2-009. Sự vận động bắt mồi của cây gọng vó là kết hợp của:",
                "options": ["A. ứng động tiếp xúc và hóa ứng động.",
                    "B. quang ứng động và điện ứng động.",
                    "C. nhiệt ứng động và thủy ứng động.",
                    "D. ứng động tổn thương."],
                "answer": 0,
                "type": "understanding"
            },
            {
                "question": "MB-CUOTV-L2-010. Sự uốn cong ở cây là do sự sinh trưởng:",
                "options": ["A. không đều của hai phía cơ quan, trong đó các tế bào tại phía được tiếp xúc sinh trưởng nhanh hơn làm cho cơ quan uốn cong về phía tiếp xúc.",
                    "B. đều của hai phía cơ quan, trong đó các tế bào tại phía không được tiếp xúc sinh trưởng nhanh hơn làm cho cơ quan uốn cong về phía tiếp xúc.",
                    "C. không đều của hai phía cơ quan, trong đó các tế bào tại phái không được tiếp xúc sinh trưởng nhanh hơn làm cho cơ quan uốn cong về phía tiếp xúc.",
                    "D. không đều của hai phía cơ quan, trong đó các tế bào tại phía không được tiếp xúc sinh trưởng chậm hơn làm cho cơ quan uốn cong về phía tiếp xúc."],
                "answer": 2,
                "type": "understanding"
            },

            // Thêm các câu hỏi CUOTV level 2 khác...
        ],
        level3: [

            {
                "question": "MB-CUOTV-L3-001. Dạng ứng động nào dưới đây sẽ làm thay đổi hướng phát triển của tế bào thân cây và ngọn cây?",
                "options": ["A. Hướng nước.",
                    "B. Hướng sáng.",
                    "C. Hướng hóa.",
                    "D. Hướng tiếp xúc."],
                "answer": 1,
                "type": "applycation"
            },
            {
                "question": "MB-CUOTV-L3-002. Bạn Minh trồng một số hạt nảy mầm trong chậu. Minh đặt cái chậu vào một hộp các-tông được mở từ một phía. Minh giữ chiếc hộp theo cách mà mặt mở của chiếc hộp đối diện với ánh sáng mặt trời gần cửa sổ của anh ta. Sau 2-3 ngày, Minh quan sát thấy chồi uốn cong về phía ánh sáng. Đây là ví dụ của kiểu hướng động nào?",
                "options": ["A. Hướng sáng.",
                    "B. Hướng hóa.",
                    "C. Hướng tối.",
                    "D. Hướng nước."],
                "answer": 0,
                "type": "applycation"
            },
            {
                "question": "MB-CUOTV-L3-003. Hoa của cây bồ công anh nở ra lúc sáng và cụp lại lúc chạng vạng tối, là ví dụ về",
                "options": ["A. hướng sáng dương dưới tác động của ánh sáng.",
                    "B. ứng động không sinh trưởng dưới tác động của ánh sáng.",
                    "C. ứng động sinh trưởng dưới tác động của nhiệt độ.",
                    "D. ứng động sinh trưởng dưới tác động của ánh sáng."],
                "answer": 3,
                "type": "applycation"
            },
            {
                "question": "MB-CUOTV-L3-004. Nghiên cứu ảnh hướng của ảnh sáng đối với sự sinh trưởng của thực vật, người ta làm thi nghiệm: Gieo một số hạt thóc vào chậu và đặt hên cạnh một bóng điện sáng. Sau vài ngày có hiện tượng cây mọc cong về phía nguồn sáng. Phân tích tế bào thì thấy lượng auxin ở phía không được chiếu sáng cao hơn phía đổi diện. Có thể giải thích",
                "options": ["A. auxin kìm hãm sự sinh trưởng của tế bào.",
                    "B. auxin được tổng hợp đã tập trung nhiều hơn ở phía thiếu ánh sáng và kích thích các tế bào dài ra.",
                    "C. ở phía được chiếu sáng, cây quang hợp mạnh nên sinh trưởng nhanh hơn.",
                    "D. auxin có tính hướng sáng âm nên tập trung ở phía tối."],
                "answer": 1,
                "type": "applycation"
            },

            // Thêm các câu hỏi CUOTV level 3 khác...
        ]
    },
    mcCUODV: {
        level1: [
            {
                "question": "MB-CUOĐV-L1-001. Phản xạ là cảm ứng có ở",
                "options": ["A. tất cả các động vật.", "B. động vật có hệ thần kinh.", "C. động vật đơn bào.", "D. động vật không xương sống."], "answer": 1, "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-002. Hai thành phần chính của bao myelin là",
                "options": ["A. protein và nucleic acid.",
                    "B. protein và lipid.",
                    "C. protein và glucide.",
                    "D. glucide và lipid."],
                "answer": 1,
                "type": "recognition"
            },

            {
                "question": "MB-CUOĐV-L1-003. Tập tính có ý nghĩa",
                "options": ["A. giúp động vật khoẻ mạnh hơn.",
                    "B. giúp động vật kiếm thức ăn dễ hơn.",
                    "C. giúp động vật sinh trưởng.",
                    "D. giúp động vật thích nghi hơn với điều kiện sống."],
                "answer": 3, "type": "recognition"
            },


            {
                "question": "MB-CUOĐV-L1-004. Ở tế bào thần kinh, bào quan nào dưới đây đóng vai trò đặc biệt quan trọng trong truyền tin qua synapse?",
                "options": ["A. Không bào", "B. Nhân xám.", "C. Ti thể.", "D. Bộ máy Golgi."], "answer": 2, "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-005. Đặc điểm nào dưới đây <b>không</b> phải là đặc điểm của tập tính bẩm sinh?",
                "options": ["A. Sinh ra đã có.",
                    "B. Di truyền qua các thế hệ.",
                    "C. Bao gồm các phản xạ không điều kiện.",
                    "D. Mang tính cá thể."],
                "answer": 3,
                "type": "application"
            },
            {
                "question": "MB-CUOTV-L1-006. Động vật có hệ thần kinh dạng lưới khi bị kích thích thì",
                "options": ["A. di chuyển đi chỗ khác.",
                    "B. co ở phần cơ thể bị kích thích.",
                    "C. duỗi thẳng cơ thể.",
                    "D. co toàn bộ cơ thể."],
                "answer": 3,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-007. Tế bào thần kinh còn được gọi là",
                "options": ["A. synapse.",
                    "B. neuron.",
                    "C. myelin.",
                    "D. ranvier."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-008. Với ngành chân khớp, hạch ở phần nào phát triển hơn so với các hạch khác và chi phối các hoạt động phức tạp của cơ thể?",
                "options": ["A. Hạch ở lưng.",
                    "B. Hạch ở bụng.",
                    "C. Hạch đầu.",
                    "D. Hạch ở các chi."],
                "answer": 2,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-009. Chất mà động vật tiết ra ngoài môi trường và ảnh hưởng đến hành vi của những cá thể khác cùng loài là",
                "options": ["A. hormone.",
                    "B. pheromone.",
                    "C. chất dẫn truyền thần kinh.",
                    "D. enzyme."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-010. Các đoạn nhỏ trên sợi trục không được bao myelin bao bọc gọi là các",
                "options": ["A. synapse.",
                    "B. chùy synapse.",
                    "C. sợi nhánh.",
                    "D. eo Ranvier."],
                "answer": 3,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-011. Chức năng của neuron là",
                "options": ["A. tiếp nhận kích thích, tạo ra xung thần kinh và truyền xung thần kinh ra toàn cơ thể.",
                    "B. tiếp nhận kích thích, tạo ra xung thần kinh và truyền xung thần kinh đến neuron khác hoặc tế bào khác.",
                    "C. tiếp nhận xung thần kinh, tạo các kích thích và dẫn truyền đến neuron khác hoặc tế bào khác.",
                    "D. tiếp nhận xung thần kinh, tạo các kích thích và dẫn truyền ra toàn cơ thể."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-012. Điện thế hoạt động được hình thành qua các giai đoạn theo trình tự",
                "options": ["A. điện thế nghỉ → khử cực → đảo cực.",
                    "B. khử cực → đảo cực → tái phân cực.",
                    "C. đảo cực → khử cực → tái phân cực.",
                    "D. khử cực → đảo cực → điện thế nghỉ."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-013. Trên sợi trục thần kinh, khoảng cách giữa các bao myelin được gọi là",
                "options": ["A. synapse.",
                    "B. chuỳ synapse.",
                    "C. eo Ranvier.",
                    "D. thụ thể."],
                "answer": 2,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-014. Synapse là",
                "options": ["A. đơn vị cấu tạo và chức năng của hệ thần kinh.",
                    "B. một loại chất chuyển giao thần kinh.",
                    "C. đơn vị liên kết giữa tế bào thần kinh với tế bào thần kinh hoặc giữa tế bào thần kinh với tế bào khác.",
                    "D. diện tiếp xúc giữa tế bào thần kinh với tế bào thần kinh hoặc giữa tế bào thần kinh với tế bào khác."],
                "answer": 3,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-015. Loại synapse nào phổ biến ở động vật trong các loại synapse dưới đây?",
                "options": ["A. synapse xung thần kinh.",
                    "B. synapse sinh học.",
                    "C. synapse hóa học.",
                    "D. synapse điện."],
                "answer": 2,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-016. Thụ thể tiếp nhận chất trung gian hóa học nằm ở",
                "options": ["A. màng trước synapse",
                    "B. khe synapse.",
                    "C. chùy synapse.",
                    "D. màng sau synapse."],
                "answer": 3,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-017. Tập tính là",
                "options": ["A. những động tác của động vật trả lời lại các kích thích.",
                    "B. chuỗi các hoạt động của động vật trả lời lại các kích thích.",
                    "C. những suy nghĩ của động vật trả lời lại các kích thích.",
                    "D. những biểu hiện của động vật trả lời lại các kích thích."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-018. Tập tính của động vật không có vai trò nào sau đây?",
                "options": ["A. Tăng khả năng sinh tồn của động vật.",
                    "B. Đảm bảo cho sự thành công sinh sản.",
                    "C. Đảm bảo cho động vật phát triển.",
                    "D. Tăng số lượng con trong mỗi lần sinh sản."],
                "answer": 3,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-019. Tập tính ở động vật được chia thành các loại",
                "options": ["A. bẩm sinh, học được, hỗn hợp.",
                    "B. bẩm sinh, hỗn hợp.",
                    "C. học được, hỗn hợp.",
                    "D. tự nhiên, nhân tạo."],
                "answer": 0,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-020. Tập tính bẩm sinh có đặc điểm là",
                "options": ["A. sinh ra đã có, di truyền từ bố mẹ, đặc trưng cho loài.",
                    "B. sinh ra vài tháng sau mới có, di truyền từ bố mẹ, đặc trưng cho loài.",
                    "C. sinh ra đã có, không di truyền từ bố mẹ, không đặc trưng cho loài.",
                    "D. là tập tính học được từ bố mẹ."],
                "answer": 0,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-021. Tập tính học được là",
                "options": ["A. sinh ra sau vài ngày là có, học hỏi từ bố mẹ.",
                    "B. hình thành trong quá trình sống của cá thể, thông qua học tập và rút kinh nghiệm.",
                    "C. không phải là một hành động hay chuỗi hành động được quyết định bởi quá trình điều kiện hóa.",
                    "D. luôn có thể phân biệt rạch ròi được với tập tính bẩm sinh."],
                "answer": 1,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-022. Tập tính học được ở động vật có chung các đặc điểm",
                "options": ["A. suốt đời không đổi.",
                    "B. sinh ra đã có.",
                    "C. được truyền từ đời trước sang đời sau.",
                    "D. phải học trong đời sống mới có được."],
                "answer": 3,
                "type": "recognition"
            },
            {
                "question": "MB-CUOĐV-L1-023. Cơ sở của tập tính là",
                "options": ["A. phản xạ.",
                    "B. cơ quan cảm thụ.",
                    "C. thần kinh cảm giác.",
                    "D. thần kinh vận động."],
                "answer": 3,
                "type": "recognition"
            },
            // Thêm các câu hỏi MG level 1 khác...
        ],
        level2: [
            {
                "question": "MB-CUOĐV-L2-001. Phản xạ nào dưới đây là phân xạ không điều kiện?",
                "options": ["A. Chảy nước miếng khi nhận thấy qủa me.",
                    "B. Nghe thấy tiếng sấm thì bịt lấy hai tai.",
                    "C. Môi tím tái khi trời giá rét.",
                    "D. Khép cửa sổ khi thấy gió lùa."],
                "answer": 2,
                "type": "understanding"
            },
            { "question": "MB-CUOĐV-L2-002. Ở thú, loại ion nào dưới đây tham gia vào cơ chế hình thành điện thế nghỉ?", "options": ["A. K<sup>+</sup>.", "B. H<sup>+</sup>.", "C. Ba<sup>2+</sup>.", "D. Pb<sup>2+</sup>."], "answer": 0, "type": "understanding" },
            {
                "question": "MB-CUOĐV-L2-003. Phát biểu nào dưới đây về điện thế hoạt động là đúng?",
                "options": ["A. Chỉ xuất hiện ở trang thai nghỉ ngơi.",
                    "B. Chỉ xuất hiện khi có kích thích.",
                    "C. Xuất hiện không phụ thuộc vào sự có mất của tác nhân kích thích.",
                    "D. Luôn tồn tại trong các tế bào ở mọi thời điểm."],
                "answer": 1,
                "type": "understanding"
            },
            {
                "question": "MB-CUOĐV-L2-004. Mức độ chính xác của cảm ứng ở động vật đa bào phụ thuộc vào",
                "options": ["A. số lượng tế bào trong cơ thể.",
                    "B. mức độ tiến hóa của tổ chức thần kinh.",
                    "C. khối lượng cơ thể.",
                    "D. kích thước cơ thể."],
                "answer": 1,
                "type": "understanding"
            },
            {
                "question": "MB-CUOĐV-L2-005. Cảm ứng ở động vật nhanh và chính xác là nhờ",
                "options": ["A. động vật có hệ thần kinh và sống di động.",
                    "B. động vật có khả năng di chuyển.",
                    "C. động vật có kích thước lớn.",
                    "D. chúng thuộc nhóm động vật bậc cao."],
                "answer": 0,
                "type": "understanding"
            },
            {
                "question": "MB-CUOĐV-L2-006. Cảm ứng ở động vật khác cảm ứng ở thực vật là",
                "options": ["A. cảm ứng ở động vật nhanh hơn, dễ nhận thấy hơn.",
                    "B. cảm ứng ở động vật chậm hơn, khó nhận thấy hơn.",
                    "C. hình thức phản ứng ở động vật kém đa dạng hơn.",
                    "D. mức độ phản ứng ở động vật kém chính xác hơn."],
                "answer": 0,
                "type": "understanding"
            },
            {
                "question": "MB-CUOĐV-L2-007. Ở một số loài chim, chim đực đậu trên cành cây cao và cất tiếng hót thông báo cho các con chim đực khác cùng loài biết khu vực này đã có chủ. Hiện tượng này minh hoạ cho loại tập tính nào ở động vật?",
                "options": ["A. Tập tính kiếm ăn.",
                    "B. Tập tính bảo vệ lãnh thổ.",
                    "C. Tập tính xã hội.",
                    "D. Tập tính di cư."],
                "answer": 1,
                "type": "understanding"
            },
            {
                "question": "MB-CUOĐV-L2-008. Khi học tập trải nghiệm tại trung tâm bảo tồn rùa tại vườn quốc gia Cúc Phương, một học sinh đã thả một hòn đá nhỏ vào cạnh con rùa, rùa sẽ rụt đầu và chân vào mai. Lặp lại hành động thả đá nhiều lần thì rùa không rụt đầu và chân vào mai nữa. Hình thức học tập nào của động vật được mô tả trong ví dụ trên?",
                "options": ["A. Bắt chước.",
                    "B. Quen nhờn.",
                    "C. Học nhận biết không gian.",
                    "D. Học liên hệ."],
                "answer": 1,
                "type": "understanding"
            },
            {
                "question": "MB-CUOĐV-L2-009. Phương án nào dưới đây mô tả tập tính học được?",
                "options": ["A. Nhện giăng tơ.",
                    "B. Ong bắp cày đẻ trứng vào rệp.",
                    "C. Em bé bú mẹ.",
                    "D. Đứa trẻ tập bơi."],
                "answer": 3,
                "type": "understanding"
            },
            {
                "question": "MB-CUOĐV-L2-010. Điều kiện hoá hành động là kiểu liên kết.",
                "options": ["A. các hành vi và các kích thích sau đó động vật chủ động lặp lại các hành vi này.",
                    "B. một hành vi của động vật với một phần thưởng hoặc phạt, sau đó động vật chủ động lặp lại.",
                    "C. một hành vi và một kích thích sau đó động vật chủ động lặp lại các hành vi này.",
                    "D. hai hành vi với nhau mà sau đó động vật chủ động lặp lại các hành vi này."],
                "answer": 1,
                "type": "understanding"
            },
            // Thêm các câu hỏi MG level 2 khác...
        ],
        level3: [
            {
                "question": "MB-CUOĐV-L3-001. Quá trình truyền tin qua synapse được thể hiện qua sơ đồ nào sau đây?",
                "options": ["A. Khe synapse → Màng trước synapse → Chùy synapse → Màng sau synapse",
                    "B. Màng trước synapse → Chùy synapse → Khe synapse → Màng sau synapse.",
                    "C. Màng trước synapse → Khe synapse → Chùy synapse → Màng sau synapse",
                    "D. Chùy synapse → Màng trước synapse → Khe synapse → Màng sau synapse"],
                "answer": 3,
                "type": "applycation"
            },


            // Thêm các câu hỏi MG level 3 khác...
        ]
    },
    mcKQSTVPT: {
        level1: [
            {
                "question": "MB-KQVSTVPT-L1-001. Một thí nghiệm được thực hiện theo các bước dưới đây: <br/>Bước 1: Trồng vài đậu xanh đang nảy mầm vào chậu chứa đất ẩm.</br>Bước 2: Để nơi có ánh sáng và tưới hằng ngày.<br/>Bước 3: Theo dõi và dùng thước đo chiều dài thân cây sau 3 ngày, 6 ngày, 9 ngày.<br/>Bước 4: Nhận xét kết quả và rút ra kết luận.<br/>Thí nghiệm được thực hiện nhằm mục đích gì?",
                "options": ["A. Chứng minh cây có sự sinh sản.",
                    "B. Chứng minh cây có sự sinh trưởng.",
                    "C. Chứng minh cây có sự phát triển.",
                    "D. Chứng minh cây có sự cảm ứng."],
                "answer": 1,
            },


            // Thêm các câu hỏi KQ về ST và PT level 1 khác...
        ],
        level2: [
            {
                "question": "MB-KQVSTVPT-L2-001. Trong vòng đời của cây cam, các giai đoạn được liệt kê theo đúng thứ tự là",
                "options": ["A. Hạt nảy mầm → Cây con → Cây trưởng thành → Ra hoa kết quả.",
                    "B. Hạt nảy mầm → Ra hoa kết quả → Cây con → Cây trưởng thành.",
                    "C. Ra hoa kết quả → Cây con → Cây trưởng thành → Cây trưởng thành.",
                    "D. Hạt nảy mầm → Cây con → Ra hoa kết quả → Cây trưởng thành."],
                "answer": 0,
            },


            // Thêm các câu hỏi KQ về ST và PT level 2 khác...
        ],
        level3: [
            {
                "question": "MB-KQVSTVPT-L3-001. Khi trời rét, động vật biến nhiệt trưởng thành và phát triển chậm vì thân nhiệt giảm làm cho sự chuyển hóa trong cơ thể",
                "options": ["A. giảm dẫn tới hạn chế tiêu thụ năng lượng.",
                    "B. tăng tạo nhiều năng lượng để chống rét.",
                    "C. giảm để quá trình sinh sản tăng.",
                    "D. tăng để quá trình sinh sản giảm."],
                "answer": 0,
            },


            // Thêm các câu hỏi KQ về ST và PT level 3 khác...
        ],
    },
    mcSTPTOTV: {
        level1: [
            { "question": "MB-STPTOTV-L1-001. Trong cơ thể thực vật, hormone nào dưới đây thuộc nhóm hormone ức chế sinh trưởng?", "options": ["A. Cytokinin.", "B. Auxin.", "C. Gibberellin.", "D. Abscisic acid."], "answer": 3 },
            { "question": "MB-STPTOTV-L1-002. Nhóm nào dưới đây gồm những hormone kích thích sinh trưởng?", "options": ["A. Auxin, Gibberellin, Cytokinin.", "B. Auxin, Abscisic acid, Cytokinin.", "C. Auxin, Gibberellin, Ethylene.", "D. Ethylene, Gibberellin, acid abscisic."], "answer": 0 },
            { "question": "MB-STPTOTV-L1-003. Ở thực vật, hormone nào dưới đây có vai trò làm đóng mở khí khổng?", "options": ["A. Abscisic acid.", "B. Auxin.", "C. Ethylene.", "D. Cytokinin."], "answer": 0 },
            { "question": "MB-STPTOTV-L1-004. Ở thực vật, hormone nào dưới đây tác động đến tính hướng sáng và hướng trọng lực?", "options": ["A. Abscisic acid.", "B. Auxin.", "C. Ethylene.", "D. Cytokinin."], "answer": 1 },


            // Thêm các câu hỏi STPTOTV level 1 khác...
        ],
        level2: [
            { "question": "MB-STPTOTV-L2-001. Đối với chồi bên, cặp hormone nào dưới đây có tác dụng sinh lí trái ngược nhau?", "options": ["A. Auxin và Gibberellin", "B. Auxin và Cytokinin", "C. Gibberellin và Cytokinin", "D. Ethylene và Abscisic acid"], "answer": 1 },
            { "question": "MB-STPTOTV-L2-002. Loại hormone thực vật nào có tác dụng ức chế sự rụng của quả và lá?", "options": ["A. Gibberellin", "B. Cytokinin", "C. Auxin", "D. Ethylene"], "answer": 2 },
            { "question": "MB-STPTOTV-L2-003. Hormone nào dưới đây được sản sinh nhiều trong thời gian rụng lá, khi hoa già?", "options": ["A. Auxin", "B. Gibberellin", "C. Ethylene", "D. Cytokinin"], "answer": 2 },
            { "question": "MB-STPTOTV-L2-004. Kết quả của quá trình sinh trưởng ở thực vật là làm cho:", "options": ["A. cây ra hoa và tạo quả.", "B. cây lớn lên.", "C. cây ngừng sinh trưởng.", "D. cây ngừng phát triển."], "answer": 1 },

            // Thêm các câu hỏi STPTOTV level 2 khác...
        ],
        level3: [
            { "question": "MB-STPTOTV-L3-001. Để thúc hạt này mầm sớm, người ta sử dụng loại hormone nào sau đây?", "options": ["A. Gibberellin", "B. Auxin", "C. Cytokinin", "D. Abscisic acid"], "answer": 0 },
            { "question": "MB-STPTOTV-L3-002. Tác động sinh lí của nhóm hormone nào dưới đây góp phần tạo quả không hạt?", "options": ["A. Auxin và Gibberellin.", "B. Auxin, Cytokinin.", "C. Auxin, Ethylene.", "D. Gibberellin, Abscisic acid."], "answer": 0 },
            { "question": "MB-STPTOTV-L3-003. Kết quả của sinh trưởng sơ cấp ở cây là", "options": ["A. tăng đường kính thân.", "B. tăng chiều dài thân và rễ.", "C. tăng chiều dài thân.", "D. tăng kích thước của lá."], "answer": 1 },
            {
                "question": "MB-STPTOTV-L3-004. Trong quá trình sinh trưởng ở các loài thực vật như lúa, ngô, tre, ... đường kính thân của chúng hầu như không có sự gia tăng kích thước bề ngang. Hiện tượng trên là do nguyên nhân nào sau đây?",
                "options": ["A. Các loài thực vật trên không có quá trình sinh trưởng sơ cấp.",
                    "B. Các loài thực vật trên chỉ có mô phân sinh lóng, không có mô phân sinh đình.",
                    "C. Các loài thực vật trên không có mô phân sinh bên.",
                    "D. Các loài thực vật trên có mô phân sinh bên hoạt động mạnh hơn mô phân sinh lóng."],
                "answer": 2
            },

            // Thêm các câu hỏi STPTOTV level 3 khác...
        ]
    },

    mcSTPTDV: {
        level1: [
            { "question": "MB-STVPTOĐV-L1-001. ...", "options": ["A. acetylcholine và noradrenaline.", "B. adrenaline và noradrenaline.", "C. dopamine và serotonin.", "D. serotonin và adrenaline."], "answer": 0 },


            // Thêm các câu hỏi ST và PT ở ĐV level 1 khác...
        ],
        level2: [
            {
                "question": "MB-STVPTOĐV-L2-001. Ở người, hormone sinh trưởng (GH) được tiết ra từ",
                "options": ["A. tuyến tụy.", "B. tuyến trên thận.", "C. tuyến giáp.", "D. tuyến yên."],
                "answer": 3
            },

            {
                "question": "MB-STVPTOĐV-L2-002. Hai loại hormone quan trọng nhất trong sự điều hòa sinh trưởng ở người là",
                "options": ["A. LH và tyrosine.", "B. LH và FSH.", "C. GH và tyrosine.", "D. TSH và GH."],
                "answer": 2
            },

            { "question": "MB-STVPTOĐV-L2-003. Ở nam giới, hormone nào dưới đây làm tăng mạnh quá trình tổng hợp protein, giúp phát triển cơ bắp?", "options": ["A. Oestrogen.", "B. Testosterol.", "C. Progesterol.", "D. Insullin."], "answer": 1 },
            { "question": "MB-STVPTOĐV-L2-004. Trong giai đoạn dậy thì ở người, hormone nào dưới đây không có vai trò thúc đẩy sự phát triển của xương?", "options": ["A. Insullin.", "B. Oestrogen.", "C. Testosterol.", "D. GH."], "answer": 0 },
            { "question": "MB-STVPTOĐV-L2-005. Thiếu loại vitamin nào dưới đây sẽ gây bệnh còi xương, chậm lớn ở động vật và người?", "options": ["A. Vitamin A.", "B. Vitamin E.", "C. Vitamin D.", "D. Vitamin K."], "answer": 2 },
            { "question": "MB-STVPTOĐV-L2-006. Hormone nào dưới đây vừa tăng tổng hợp protein, vừa kích thích phát triển xương?", "options": ["A. Testosterol.", "B. Oestrogen.", "C. Insullin.", "D. Calcitonin."], "answer": 0 },
            {
                "question": "<p>MB-STVPTOĐV-L2-007. Cho các thông tin sau:</p><p>(1) các tế bào của phôi phân hóa tạo thành các cơ quan của sâu bướm.</p><p>(2) hợp tử phân chia nhiều lần để tạo phôi.</p><p>(3) ấu trùng trải qua nhiều lần lột xác trở thành con trưởng thành.</p><p>(4) ấu trùng có hình thái, cấu tạo và sinh lí rất khác với con trưởng thành.</p><p>(5) Sự khác biệt về hình thái và cấu tạo của ấu trùng giữa các lần lột xác là rất nhỏ.</p><p>(6) các tế bào của phôi phân hóa tạo thành các cơ quan của ấu trùng.</p><p>Thông tin đúng về biến thái hoàn toàn và biến thái không hoàn toàn là:</p>",
                "options": ["A. biến thái hoàn toàn: (1), (3), (4); Biến thái không hoàn toàn: (1), (2), (5), (6).",
                    "B. biến thái hoàn toàn: (1), (2), (4); Biến thái không hoàn toàn: (2), (3), (5), (6).",
                    "C. biến thái hoàn toàn: (1), (5), (6); Biến thái không hoàn toàn: (1), (2), (3), (5).",
                    "D. biến thái hoàn toàn: (2), (4), (5); Biến thái không hoàn toàn: (1), (3), (4), (6)."],
                "answer": 1,
            },


            // Thêm các câu hỏi ST và PT ở ĐV level 2 khác...
        ],
        level3: [
            {
                "question": "MB-STVPTOĐV-L3-001. Sinh trưởng là",
                "options": ["A. quá trình tăng lên về số lượng và khối lượng tế bào.",
                    "B. quá trình tăng lên về khối lượng và kích thước tế bào.",
                    "C. quá trình tăng lên về kích thước tế bào.",
                    "D. quá trình tăng lên về số lượng, khối lượng và kích thước tế bào."],
                "answer": 3
            },
            {
                "question": "MB-STVPTOĐV-L3-002. Ở động vật, thiếu vitamin D sẽ",
                "options": ["A. làm giảm sự tạo máu ở tủy xương.",
                    "B. làm giảm sự phát triển của xương.",
                    "C. làm chậm lớn và gây yếu.",
                    "D. ảnh hưởng đến phân hóa giới tính."],
                "answer": 1
            },
            {
                "question": "MB-STVPTOĐV-L3-003. Oestrogen là một trong những:",
                "options": ["A. hormone sinh dục cái.",
                    "B. hormone sinh dục đực.",
                    "C. hormone sinh trưởng.",
                    "D. hormone tuyến giáp."], "answer": 0
            },
            {
                "question": "MB-STVPTOĐV-L3-004. Testosterol là một trong những:",
                "options": ["A. hormone sinh dục cái.",
                    "B. hormone sinh dục đực.",
                    "C. hormone sinh trưởng.",
                    "D. hormone tuyến yên."],
                "answer": 1
            },
            {
                "question": "MB-STVPTOĐV-L3-005. Sinh trưởng và phát triến ở động vật gồm:",
                "options": ["A. sinh trưởng và phát triến không qua biến thái.",
                    "B. sinh trưởng và phát triến qua biến thái.",
                    "C. sinh trưởng và sinh sản vô tính.",
                    "D. sinh trưởng, phát triến không qua biến thái và qua biến thái."],
                "answer": 3
            },


            // Thêm các câu hỏi ST và PT ở ĐV level 3 khác...
        ]
    },
    mcKQSSSV: {
        level1: [
            { "question": "MB-SSOSV-L1-001. Sinh sản là", "options": ["A. quá trình tạo ra những cá thể mới.", "B. quá trình cơ thể lớn lên và sinh sản.", "C. quá trình tạo ra những sinh vật mới.", "D. quá trình phân chia tế bào."], "answer": 0 },
            { "question": "MB-SSOSV-L1-002. Thụ tinh là quá trình:", "options": ["A. hợp nhất hai giao tử đơn bội đực và cái.", "B. hợp nhất con đực với con cái.", "C. hình thành giao tử đực và cái.", "D. phát triển của phôi thai."], "answer": 0 },
            { "question": "MB-SSOSV-L1-003. Sinh sản gồm các hình thức:", "options": ["A. sinh sản sinh dưỡng và sinh sản phân đôi.", "B. sinh sản phân đôi và sinh sản hữu tính.", "C. sinh sản vô tính và trinh sản.", "D. sinh sản hữu tính và sinh sản vô tính."], "answer": 3, "image": null },
            { "question": "MB-SSOSV-L1-004. Sinh sản hữu tính gồm:", "options": ["A. quá trình giảm phân và nguyên phân.", "B. quá trình nhân đôi vả phân li.", "C. quá trình giảm phân và thụ tinh", "D. quá trình nguyên phân và thụ tinh."], "answer": 2, "image": null },
            { "question": "MB-SSOSV-L1-005. Sinh sản hữu tính là hình thức sinh sản:", "options": ["A. chỉ cần một cá thể.", "B. cần có hai cá thể trở lên.", "C. có sự kết hợp giữa giao tử đực và giao tử cái.", "D. không có sự kết hợp giữa giao tử đực và giao tử cái."], "answer": 2, "image": null },
            { "question": " MB-SSOSV-L1-006. Thụ tinh gồm các hình thức:", "options": ["A. thụ tinh ngoài và thụ tinh trong.", "B. thụ tinh chéo và tự thụ tinh.", "C. thụ tinh trong và thụ tinh chéo.", "D. tự thụ tinh và thụ tinh ngoài."], "answer": 0 },


            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 1 khác...
        ],
        level2: [
            { "question": "MB-SSOSV-L2-001. Tinh trùng (giao tử đực) thường có bộ nhiễm sắc thể:", "options": ["A. đơn bội (n).", "B. lưỡng bội (2n).", "C. tam bội (3n).", "D. tứ bội (4n)."], "answer": 1 },
            { "question": "MB-SSOSV-L2-002. Trứng (giao tử cái) thường có bộ nhiễm sắc thể:", "options": ["A. đơn bội (n).", "B. lưỡng bội (2n).", "C. tam bội (3n).", "D. tứ bội (4n)."], "answer": 1 },
            { "question": "MB-SSOSV-L2-003. Hợp tử thường có bộ nhiễm sắc thể:", "options": ["A. đơn bội (n).", "B. lưỡng bội (2n).", "C. tam bội (3n).", "D. tứ bội (4n)."], "answer": 1 },


            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 2 khác...
        ],
        level3: [
            {
                question: "...",
                options: ["A. dự đoán được quần xã tiên phong và quần xã cuối cùng.",
                    "B. nắm được lịch sử phát triển của quần xã.",
                    "C. xây dựng kế hoạch bảo vệ và khai thác hợp lí nguồn tài nguyên, khắc phục những biến đổi bất lợi của môi trường.",
                    "D. đề ra các biện pháp kĩ thuật trong trồng trọt và chăn nuôi."],
                answer: 2
            },

            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 3 khác...
        ]
    },
    mcSSOTV: {
        level1: [
            {
                question: "...",

                options: ["A. Đảm bảo giữ ấm cho các sinh vật.",
                    "B. Dòng năng lượng qua hệ sinh thái theo một chiều và cuối cùng bị tiêu biến ở dạng nhiệt.",
                    "C. Giúp loại bỏ chất độc ra khỏi hệ sinh thái.",
                    "D. Chất dinh dưỡng và các phân tử duy trì sự sống có nguồn cung cấp hạn chế nên cần được tái tạo lại liên tục."],
                answer: 3
            },

            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 1 khác...
        ],
        level2: [
            { "question": "MB-SSOTV-L2-001. Các loài thực vật có hình thức sinh sản sinh dưỡng giống nhau là", "options": ["A. Khoai tây, khoai lang.", "B. Trường sinh, cỏ gấu.", "C. Gừng, dong riềng.", "D. Thuốc bỏng, rau má."], "answer": 2 },
            { "question": "MB-SSOTV-L2-002. Dâu tây sinh sản sinh dưỡng bằng:", "options": ["A. rễ củ.", "B. thân rễ.", "C. thân bò.", "D. thân củ."], "answer": 2 },
            { "question": "MB-SSOTV-L2-003. Nhóm nào dưới đây gồm những loài thực vật sinh sinh sản bằng thân rễ?", "options": ["A. Chuối, cam, khoai tây.", "B. Gừng, sen, cỏ tranh.", "C. Dưa hấu, cà chua, vừng.", "D. Khoai lang, bưởi, tía tô."], "answer": 1 },
            { "question": "MB-SSOTV-L2-004. Nhóm nào dưới đây gồm những loài thực vật sinh sinh sản bằng thân củ?", "options": ["A. Chuối, khoai tây.", "B. Khoai lang, khoai môn.", "C. Dưa hấu, bí đỏ.", "D. Cà rốt, cải củ."], "answer": 0 },
            { "question": "MB-SSOTV-L2-005. Phương pháp phân giống vô tính nào dưới đây có hiệu quả đối với mọi loài thực vật?", "options": ["A. Nuôi cây tế bào và mô thực vật.", "B. Chiết cành.", "C. Ghép cành.", "D. Giâm cành."], "answer": 0 },
            { "question": "MB-SSOTV-L2-006. Cây nào dưới đây sinh sinh bằng bào tử?", "options": ["A. Thông.", "B. Lim.", "C. Vàng tâm.", "D. Dương xỉ."], "answer": 3 },
            { "question": "MB-SSOTV-L2-007. Nhóm nào dưới đây gồm những loài thực vật sinh sinh sản bằng thân bò?", "options": ["A. Khoai tây.", "B. Cỏ gấu.", "C. Rau má.", "D. Thuốc bỏng."], "answer": 0 },



            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 2 khác...
        ],
        level3: [
            { "question": "MB-SSOTV-L3-001. Sinh sản có nghĩa như thế nào đối với sống thực vật?", "options": ["A. Làm tăng số lượng cá thể của loài.", "B. Giúp hình thành ở con cái những đặc điểm tiến bộ hơn bố mẹ.", "C. Đảm bảo sự phát triển liên tục của loài.", "D. Làm tăng số lượng cá thể, đảm bảo sự phát triển liên tục của loài."], "answer": 3, "image": null },
            { "question": "MB-SSOTV-L3-002. Sinh sản vô tính ở thực vật có ý nghĩa như thế nào đối với đời sống của nó?", "options": ["A. Giúp duy trì sự tồn tại và phát triển của loài.", "B. Giúp hạn chế sâu bệnh ở cây non.", "C. Giúp tạo ra giống cây trồng mới.", "D. Giúp tăng tuổi thọ cho cây."], "answer": 0, "image": null },
            { "question": "MB-SSOTV-L3-003. Ở thực vật, phương pháp phân giống nào góp phần tạo nhanh giống mới, sạch bệnh, có hiệu quả kinh tế cao?", "options": ["A. Ghép cành.", "B. Nuôi cấy mô.", "C. Giâm cành.", "D. Chiết cành."], "answer": 1 },

            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 3 khác...
        ]
    },
    mcSSODV: {
        level1: [
            { "question": "MB-SSOĐV-L2-001. Ở nữ giới, hormone FSH có vai trò gì?", "options": ["A. Kích thích nang trứng phát triển và tiết ra hormone oestrogen.", "B. Làm trứng chín, rụng và tạo thể vàng.", "C. Kích thích tuyến yên tiết ra hormone LH.", "D. Kích thích vùng dưới đồi tiết ra hormone insullin."], "answer": 0, "image": null },
            { "question": "MB-SSOĐV-L2-002. Ở nam giới, hormone nào trực tiếp kích thích quá trình sinh tinh trùng?", "options": ["A. Testosterol và LH.", "B. Testosterol và FSH.", "C. FSH và LH.", "D. Insulin và glucagon."], "answer": 1, "image": null },
            { "question": "MB-SSOĐV-L2-003. Ở động vật, điều hòa sinh sản chủ yếu là", "options": ["A. điều hòa sinh tinh.", "B. điều hòa sinh trứng.", "C. điều hòa tiết hormone.", "D. điều hòa sinh tinh và sinh trứng."], "answer": 3, "image": null },
            { "question": "MB-SSOĐV-L2-004. Ở động vật, hệ cơ quan nào sau đây đóng vai trò chủ yếu trong quá trình điều hòa sinh tinh và sinh trứng?:", "options": ["A. Hệ tuần hoàn.", "B. Hệ nội tiết.", "C. Hệ tiêu hóa.", "D. Hệ thần kinh."], "answer": 1, "image": null },
            { "question": "MB-SSOĐV-L2-005. Ở động vật, quá trình sinh sản được điều hòa bởi các yếu tố:", "options": ["A. hormone.", "B. phytohormone.", "C. auxin", "D. cytokinin"], "answer": 0, "image": null },
            { "question": "MB-SSOĐV-L2-006. Ở người, hormone GnRH có vai trò gì?", "options": ["A. Kích thích tuyến yên tiết hormone FSH và LH.", "B. Kích thích nang trứng phát triển và tiết ra oestrogen.", "C. Làm nang trứng chín, rụng và tạo thể vàng.", "D. Kích thích quá trình chuyển hóa glucose thành glycogen."], "answer": 0 },


            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 1 khác...
        ],
        level2: [
            { "question": "MB-SSOĐV-L2-001. Ở nữ giới, hormone nào có tác dụng làm trứng chín, rụng và tạo thể vàng?", "options": ["A. FSH.", "B. LH.", "C. GnRH.", "D. TSH."], "answer": 1 },
            { "question": "MB-SSOĐV-L2-002. Ở người, thể vàng tiết ra hormone sinh dục nào?", "options": ["A. Testosterol.", "B. Glucagon.", "C. Progesterol.", "D. Insullin."], "answer": 2 },
            { "question": "MB-SSOĐV-L2-003. Tuyến yên tiết ra nhiều loại hormone, trong đó có 2 loại hormone đóng vai trò quan trọng trong điều hòa sinh sản là", "options": ["A. FSH và LH.", "B. Progesterol và FSH.", "C. Oestrogen và LH.", "D. Cytokinin và oestrogen."], "answer": 0 },
            { "question": "MB-SSOĐV-L2-004. Bộ phận nào của não bộ tham gia trực tiếp vào cơ chế điều hòa sinh tinh và sinh trứng ở người?", "options": ["A. Vùng đồi.", "B. Cuống não.", "C. Củ não sinh tư.", "D. Vùng dưới đồi."], "answer": 3 },



            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 2 khác...
        ],
        level3: [
            {
                question: "...",
                options: ["A. dự đoán được quần xã tiên phong và quần xã cuối cùng.",
                    "B. nắm được lịch sử phát triển của quần xã.",
                    "C. xây dựng kế hoạch bảo vệ và khai thác hợp lí nguồn tài nguyên, khắc phục những biến đổi bất lợi của môi trường.",
                    "D. đề ra các biện pháp kĩ thuật trong trồng trọt và chăn nuôi."],
                answer: 2
            },

            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 3 khác...
        ]
    },
    tfKQTDCCHNL: {
        level1: [

            {
                question: "...",
                statements: [
                    { text: "Sinh vật nhân sơ có gene phân mảnh, gene được cấu tạo bởi các đoạn intron xen kẽ với đoạn exon.", correct: false },
                    {
                        text: "Sinh vật nhân sơ có các gene thường phân bố thành cụm gene có chung một cơ chế điều hòa.", correct: true
                    },
                    {
                        text: "Sinh vật nhân sơ có các gene thường có vùng mã hóa liên tục theo chiều từ 3' đến 5'.", correct: true
                    },
                    { text: "Sinh vật nhân sơ có các gene thường phân bố thành cụm có chung một cơ chế điều hòa, phiên mã chỉ tạo ra một mRNA.", correct: true }
                ]
            },


        ],
        level2: [
            {
                question: "...",
                statements: [
                    {
                        text: "Nhiệt độ cần để tách rời hai mạch của bốn gene là như nhau vì chiều dài bằng nhau.", correct: false
                    },
                    {
                        text: "Gene 1 có số liên kết hydrogen lớn nhất nên có nhiệt độ nóng chảy cao nhất.", correct: true
                    },
                    {
                        text: "Trật tự sắp xếp nhiệt độ nóng chảy từ thấp đến cao là gene 4 → gene 3 → gene 2 → gene 1.", correct: true
                    },
                    { text: "Gene 4 có số liên kết hydrogen của cặp A- T bằng cặp G - C.", correct: false }
                ]
            },

        ],
        level3: [
            {
                question: "...",
                image: "/media/Grade12/Timtrom.png",
                statements: [
                    {
                        text: "Băng điện di 1 không có tác dụng trong cuộc điều tra này.", correct: true
                    },
                    {
                        text: "Băng điện di 2 cho thấy một trong hai người M2 và M3 là thủ phạm.", correct: true
                    },
                    {
                        text: "Khả năng B là con của M1 cao hơn khả năng B là con của M2.", correct: false
                    },
                    { text: "Băng điện di 7 và 10 cho thấy M2 là thủ phạm.", correct: false }
                ]
            },

        ]
    },
    mcMQHCQT: {
        level1: [
            {
                question: "...",

                options: ["A. Đảm bảo giữ ấm cho các sinh vật.",
                    "B. Dòng năng lượng qua hệ sinh thái theo một chiều và cuối cùng bị tiêu biến ở dạng nhiệt.",
                    "C. Giúp loại bỏ chất độc ra khỏi hệ sinh thái.",
                    "D. Chất dinh dưỡng và các phân tử duy trì sự sống có nguồn cung cấp hạn chế nên cần được tái tạo lại liên tục."],
                answer: 3
            },

            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 1 khác...
        ],
        level2: [
            {
                question: "...",

                options: ["A. Quần xã sinh vật có độ đa dạng càng cao thì lưới thức ăn trong quần xã càng phức tạp.",
                    "B. Trong lưới thức ăn, một loài sinh vật có thể là mắt xích của nhiều chuỗi thức ăn.",
                    "C. Lưới thức ăn của quần xã rừng mưa nhiệt đới thường phức tạp hơn lưới thức ăn của quần xã thảo nguyên.",
                    "D. Trong chuỗi thức ăn, bậc dinh dưỡng cao nhất luôn có sinh khối lớn nhất."],
                answer: 3
            },


            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 2 khác...
        ],
        level3: [
            {
                question: "...",
                options: ["A. dự đoán được quần xã tiên phong và quần xã cuối cùng.",
                    "B. nắm được lịch sử phát triển của quần xã.",
                    "C. xây dựng kế hoạch bảo vệ và khai thác hợp lí nguồn tài nguyên, khắc phục những biến đổi bất lợi của môi trường.",
                    "D. đề ra các biện pháp kĩ thuật trong trồng trọt và chăn nuôi."],
                answer: 2
            },

            // Thêm các câu hỏi Hệ sinh thái, sinh quyển và BVMT level 3 khác...
        ]
    },
    tfKQTDCCHNL: {
        level1: [
            {
                question: "...",

                statements: [
                    {
                        text: "Điều hòa hoạt động của gene chính là điều hòa lượng sản phẩm của gene được tạo ra.", correct: true
                    },
                    {
                        text: "Đối với operon Lac ở E.coli thì tín hiệu giúp gene cấu trúc hoạt động là đường lactose.", correct: true
                    },
                    {
                        text: "Gene điều hòa (lacI) là vị trí tiếp xúc với enzyme RNA polymerase để xúc tác quá trình phiên mã của gene cấu trúc.", correct: false
                    },
                    { text: "Số lần phiên mã của gene lacI bằng số lần phiên mã của ba gene cấu trúc trong bất kì môi trường nào.", correct: false }
                ]
            },

        ],
        level2: [
            {
                question: "MB-KQTDCCHNL-L2-001. Lựa chọn các phương án đúng hay sai, khi nói về các dấu hiệu đặc trưng của quá trình trao đổi chất và chuyển hóa năng lượng ở sinh vật:",

                statements: [
                    {
                        text: "Các chất dinh dưỡng và năng lượng từ môi trường sẽ được thu nhận nhờ các cơ quan chuyên biệt.", correct: true
                    },
                    {
                        text: "Chất dinh dưỡng qua hấp thụ sẽ được sử dụng hoàn toàn trực tiếp.", correct: false
                    },
                    {
                        text: "Tế bào không sử dụng các nguyên liệu nhận được để tổng hợp chất hữu cơ tham gia kiến tạo cơ thể và dự trữ năng lượng.", correct: false
                    },
                    { text: "Các chất không được tế bào sử dụng sẽ được tái hấp thu.", correct: false }
                ]
            },

        ],
        level3: [
            {
                question: "...",

                statements: [
                    {
                        text: "Lượng mRNA do gene Z quy định được biểu thị ở đường (2).", correct: false
                    },
                    {
                        text: "Lượng chất được biểu thị ở đường(1) quy định lượng chất được biểu thị ở đường (2).", correct: true
                    },
                    {
                        text: "Từ phút thứ 10, đường (1) đi xuống là do cạn kiệt lactose và sản phẩm của gene Z được biểu thị bởi đường này bị phân giải.", correct: true
                    },
                    {
                        text: "Từ phút thứ 15 trở đi, lượng chất biểu thị ở đường(2) duy trì ổn định.", correct: false
                    }
                ]
            },
        ]
    },
    tfTDNVK: {
        level1: [
            {
                question: "DB-TĐNVMK-L1-001. Nhận định dưới đây là đúng hay sai về vai trò của nước đối với thực vật?",
                statements: [
                    { text: "Nước chiếm một phần rất lớn trong sinh khối tươi của thực vật.", correct: true },
                    {
                        text: "Nước quyết định sự phân bố của thực vật trên Trái Đất.", correct: true
                    },
                    {
                        text: "Thành phần quan trọng của tế bào, tạo môi trường liên kết các cơ quan với nhau.", correct: true
                    },
                    { text: "Nước là thành phần màng tế bào, hoạt hóa enzyme và truyền tín hiệu.", correct: false }
                ]
            },
            {
                question: "DB-TĐNVMK-L1-002. Các phát biểu sau đây là đúng hay sai khi nói về các nguyên tắc bón phân cho cây?",
                image: null,
                statements: [
                    {
                        text: "Cần bón đúng loại phân bón.", correct: true
                    },
                    {
                        text: "Bón phân với liều lượng càng nhiều càng tốt.", correct: false
                    },
                    {
                        text: "Bón phân cần bón đúng thời điểm.", correct: true
                    },
                    { text: "Cần bón phân đúng phương pháp.", correct: true }
                ]
            },
            {
                question: "DB-TĐNVMK-L1-NT-003. Các phát biểu sau đây là đúng hay sai khi nói về quá trình hấp thụ nước ở rễ cây?",
                image: null,
                statements: [
                    {
                        text: "Nước vận chuyển từ đất vào mạch gỗ của cây trên cạn qua bề mặt các tế bào biểu bì của cây", correct: false
                    },
                    {
                        text: "Nước được vận chuyển chủ động từ đất vào lông hút của rễ cây.", correct: false
                    },
                    {
                        text: "Nước vận chuyển từ đất vào mạch gỗ qua chất nguyên sinh, không bào và qua tế bào chất.", correct: true
                    },
                    { text: "Rễ cây chỉ có thể hấp thụ được nước tự do hoặc nước liên kết yếu.", correct: true }
                ]
            },
            {
                question: "DB-TĐNVMK-L1-NT-004. Các phát biểu sau đây là đúng hay sai khi nói về quá trình hấp vận chuyển nước trong thân cây?",
                image: null,
                statements: [
                    {
                        text: "Nước đẩy từ mạch rây của rễ lên mạch rây của thân.", correct: false
                    },
                    {
                        text: "Dịch mạch gỗ chỉ vận chuyển các chất theo một chiều từ lá xuống rễ.", correct: false
                    },
                    {
                        text: "Nước bị đẩy từ rễ lên thân do lực đẩy gọi là áp suất rễ.", correct: true
                    },
                    {
                        text: "Sự thoát hơi nước ở là là động lực đầu trên của dòng mạch gỗ.", correct: true
                    }
                ]
            },
        ],
        level2: [
            {
                question: "MB-TĐNVMK-L2-001. Lựa chọn các phương án đúng hay sai, khi nói về quá trình trao đổi nước ở thực vật?",

                statements: [
                    {
                        text: "Trong giới hạn sinh thái về nhiệt độ, tốc độ hấp thụ nước tỉ lệ thuận với sự tăng nhiệt độ.", correct: true
                    },
                    {
                        text: "Trong giới hạn sinh thái về nhiệt độ, tốc độ hấp thụ khoáng tỉ lệ nghịch với sự tăng nhiệt độ.", correct: false
                    },
                    {
                        text: "Trong giới hạn sinh thái về nhiệt độ, tốc độ hấp thụ nước tỉ lệ nghịch với sự tăng nhiệt độ.", correct: false
                    },
                    { text: "Ở mọi nhiệt độ, tốc độ hấp thụ nước và khoáng tỉ lệ thuận với sự tăng nhiệt độ.", correct: false }
                ]
            },
            {
                question: "MB-TĐNVMK-L2-002. Các phát biểu sau về vai trò của nước là đúng hay sai?",

                statements: [
                    {
                        text: "Nước là thành phần cấu tạo của tế bào.", correct: true
                    },
                    {
                        text: "Nước là dung môi hòa tan các chất, tham gia vào quá trình vận chuyển vật chất trong cây.", correct: true
                    },
                    {
                        text: "Nước điều hòa nhiệt độ của cơ thể thực vật.", correct: true
                    },
                    { text: "Nước là nguyên liệu, môi trường của các phản ứng sinh hóa.", correct: true }
                ]

            },
            {
                question: "MB-TĐNVMK-L2-003. Các phát biểu sau về sự thoát hơi nước ở lá là đúng hay sai?",

                statements: [
                    {
                        text: "Thoát hơi nước qua lớp cuticle là con đường chủ yếu.", correct: false
                    },
                    {
                        text: "Lớp cuticle càng dày thì sự thoát hơi nước càng kém và ngược lại.", correct: true
                    },
                    {
                        text: "Có hai con đường thoát hơi nước qua lá: qua lớp cutin và qua khí khổng.", correct: true
                    },
                    { text: "Khí khổng là một bào quan có hình hạt đậu và tốc độ thoát hơi nước qua khí khổng phụ thuộc độ dày của khí khổng.", correct: false }
                ]

            },
            {
                question: "DB-TĐNVMK-L2-004. Các phát biểu sau về vai trò của nitrogen đối với thực vật là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Tham gia cấu tạo nên các phân tử protein.", correct: true
                    },
                    {
                        text: "Hoạt hóa enzyme và đóng mở khí khổng.", correct: false
                    },
                    {
                        text: "Tham gia cấu tạo nên nucleic acid.", correct: true
                    },
                    { text: "Tham gia cấu tạo nên các phân tử diệp lục.", correct: true }
                ]
            },
            {
                question: "MB-TĐNVMK-L2-005. Các phát biểu sau về nguồn cung cấp nitrogen cho cây dưới đây là đúng hay sai?",

                statements: [
                    {
                        text: "Không khí chứa 78% thể tích là nitrogen, là nguồn cung cấp trực tiếp nitrogen cho cây.", correct: false
                    },
                    {
                        text: "Mặt trời chứa lượng lớn nitrogen cung cấp cho cây.", correct: false
                    },
                    {
                        text: "Xác động thực vật và muối khoáng trong đất là nguồn nitrogen mà cây dễ dàng có thể sử dụng được.", correct: true
                    },
                    { text: "Các vi sinh vật có thể biến đổi nitrogen trong không khí thành các dạng nitrogen mà cây có thể sử dụng được.", correct: true }
                ]

            },
        ],
        level3: [
            {
                question: "DB-TĐNVMK-L3-001. Biểu đồ sau đây nói về mối quan hệ giữ phân bón và năng suất cây trồng. Dựa vào biểu đồ trên, các phát biểu sau đây là đúng hay sai?",
                image: "/media/Grade11/phanbonns.png",
                statements: [
                    {
                        text: "Nếu bón phân lượng quá ít, không đáp ứng đủ nhu cầu dinh dưỡng của cây, gây giảm năng suất cây trồng.", correct: true
                    },
                    {
                        text: "Nếu bón phân với lượng dư thừa có thể tiêu diệt các sinh vật có lợi trong đất và gây ô nhiễm môi trường.", correct: true
                    },
                    {
                        text: "Nếu bón phân lượng cao quá mức có thể gây độc cho cây và làm giảm năng suất cây trồng.", correct: true
                    },
                    { text: "Để nâng cao năng suất cần phải bón phân với liều lượng tối ưu.", correct: true }
                ]
            },
        ]
    },
    tfQHOTV: {
        level1: [
            {
                question: "<p>DB-QHOTV-L1-001. Một bạn học sinh tiến hành thí nghiệm đặt cây rong đuôi chó trong các bình thủy tinh kín đựng nước cất đun sôi để nguội, sao cho cây ngập hoàn toàn trong nước và bổ sung một số điều kiện thí nghiệm khác như mô tả dưới đây:</p><p>- Chiếu sáng với cường độ tối ưu và không đổi: Bình 1 - có; Bình 2 - có; Bình 3 - không.</p><p>Bổ sung NaHCO₃ (nguồn cung cấp CO₂): Bình 1 - có; Bình 2 - không; Bình 3 - có.</p><p>Các bình được giữ ở nhiệt độ 25°C. Nồng độ O₂ và nồng độ NaHCO₃ trong mỗi bình được đo liên tục trong 2 giờ, lần sau cách lần trước 5 phút. Mỗi phát biểu dưới đây là Đúng hay Sai?</p>",
                image: null,
                statements: [
                    {
                        text: "Khi cây rong thí nghiệm tiến hành quang hợp, nồng độ O₂ trong bình thí nghiệm sẽ thay đổi theo thời gian.", correct: true
                    },
                    {
                        text: "Để đánh giá ảnh hưởng của CO₂ đến quang hợp của cây rong, cần so sánh nồng độ O₂ trong bình 1 với nồng độ O₂ trong bình 2.", correct: true
                    },
                    {
                        text: "Theo thời gian, nồng độ O₂ trong bình 2 không đổi còn nồng độ NaHCO₃ trong bình 3 giảm dần.", correct: false
                    },
                    { text: "Nếu tăng nhiệt độ ở các bình lên 30°C thì nồng độ O₂ trong các bình sẽ tăng lên.", correct: false }
                ]
            },

        ],
        level2: [
            {
                question: "DB-QHOTV-L2-001. Dựa trên hình vẽ minh họa về hai pha của quang hợp, mỗi nhận định sau là đúng hay sai?",
                image: "/media/Grade11/psvptquanghop.png",
                statements: [
                    {
                        text: "Chú thích (I) là oxygen được tạo ra từ quang phân li nước, chú thích (II) là NADPH được tạo ra từ pha sáng của quang hợp.", correct: true
                    },
                    {
                        text: "Chú thích (III) là pha tối của quang hợp.", correct: false
                    },
                    {
                        text: "Sản phẩm được tạo ra là ATP và NADPH của pha sáng được sử dụng cho pha tối.", correct: true
                    },
                    {
                        text: "Chú thích (IV) là pha sáng của quang hợp.", correct: false
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB-QHOTV-L3-001. ...",
                image: null,
                statements: [
                    {
                        text: "...", correct: true
                    },
                    {
                        text: "...", correct: true
                    },
                    {
                        text: "...", correct: false
                    },
                    { text: "...", correct: true }
                ]
            },
        ]
    },
    tfHHOTV: {
        level1: [
            {
                question: "DB-HHOTV-L1-001. Để tìm hiểu về quá trình hô hấp ở thực vật, một bạn học sinh đã bố trí thí nghiệm như trong hình vẽ. Mỗi nhận định dưới đây là đúng hay sai?",
                image: "/media/Grade11/thaicarbonic.png",
                statements: [
                    {
                        text: "Thay nước vôi trong ống nghiệm bằng dung dịch Na(OH)₂ thì kết quả thí nghiệm vẫn không thay đổi.", correct: false
                    },
                    {
                        text: "Thí nghiệm chứng minh quá trình hô hấp ở thực vật thải CO₂ .", correct: true
                    },
                    {
                        text: "Thí nghiệm chứng minh oxygen là nguyên liệu của hô hấp.", correct: false
                    },
                    {
                        text: "Thí nghiệm chứng minh nước là sản phẩm và là nguyên liệu của hô hấp.", correct: false
                    }
                ]
            },
            {
                question: "DB-HHOTV-L1-002. Khi nói về hô hấp ở thực vật, mỗi nhận định dưới đây là đúng hay sai?",

                statements: [
                    {
                        text: "A.	Phân giải hiếu khí diễn ra mạnh trong rễ cây khi bị ngập úng.", correct: false
                    },
                    {
                        text: "Hô hấp tạo ra nhiều sản phẩm trung gian cần cho các quá trình chuyển hóa trong cây.", correct: true
                    },
                    {
                        text: "Hạt đang nảy mầm, hoa đang nở thì hoạt động hô hấp diễn ra mạnh.", correct: true
                    },
                    {
                        text: "Hô hấp sáng chỉ có ở thực vật C₃ và gây lãng phí sản phẩm của quang hợp.", correct: true
                    }
                ]
            },
        ],
        level2: [
            {
                question: "DB-HHOTV-L2-001. Để phát hiện hô hấp ở thực vật, bạn Toàn đã thực hiện thí nghiệm như sau. Đặt 2 cốc nước vôi trong vào bình thủy tinh kín. Sau khoảng hai giờ, bạn Toàn thấy một trong 2 cốc thủy tinh (2) có lớp váng trắng đục trên bề mặt. Nhưng bạn Toàn lại quên mất 2 cốc được lấy từ những chuông nào nên đành đánh số thứ tự 1 và 2. Dựa vào kiến thức về hô hấp, mỗi phát biểu sau đây là đúng hay sai?",
                image: "/media/Grade11/bttvoitrong.png",
                statements: [
                    {
                        text: "Oxygen làm nước vôi trong ở cốc [2] xuất hiện váng đục.", correct: false
                    },
                    {
                        text: "Lớp váng đục trong cốc [2] là CaCO₃ kết tủa.", correct: true
                    },
                    {
                        text: "Cốc [1] được lấy từ chuông [A], cốc [2] được lấy từ chuông [B].", correct: false
                    },
                    {
                        text: "Độ ẩm và nhiệt độ chuông [A] cao hơn chuông [B].", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB-HHOTV-L3-001. Người ta giữ khoai tây một tuần trong không khí sạch, sau đó giữ một tuần trong nitrogen sạch, rồi lại giữ một tuần trong không khí sạch. Lượng CO₂ giải phóng ra trong thí nghiệm được biểu diễn ở đồ thị bên. Giải thích kết quả và cho biết mỗi nhận định sau đây đúng hay sai?",
                image: "/media/Grade11/hhhieukikhi.png",
                statements: [
                    {
                        text: "Quá trình hô hấp làm chất lượng nông sản bị giảm.", correct: true
                    },
                    {
                        text: "Ở tuần 1 quá trình hô hấp hiếu khí bình thường.", correct: true
                    },
                    {
                        text: "Ở tuần 2 xảy ra giai đoạn đầu hô hấp kị khí, giai đoạn sau chỉ xảy ra hô hấp hiếu khí.", correct: false
                    },
                    {
                        text: "Ở tuần 3, giai đoạn đầu, các mô có oxygen sẽ đẩy mạnh oxy hóa glucose chuyển thành pyruvic acid tham gia vào chu trình Krebs → có sự tăng cao hàm lượng CO₂ thải ra, sau đó quá trình hô hấp hiếu khí bình thường → lượng CO < sub > 2</sub > ổn định trở lại.", correct: true
                    }
                ]
            },

        ]
    },
    tfDDVTHDV: {
        level1: [
            {
                question: "DB-DDVTHOĐV-L1-001. Mỗi phát biểu dưới đây là đúng hay sai khi nói về dạ dày của thú ăn thực vật?",

                statements: [
                    {
                        text: "Dạ cỏ của trâu, bò bé hơn thú ăn thịt.", correct: false
                    },
                    {
                        text: "Dạ cỏ là nơi biến đổi hóa học chính của dạ dày của động vật ăn thực vật nhai lại.", correct: false
                    },
                    {
                        text: "Dạ dày trâu, bò, hươu, nai, dê, cừu là dạ dày 4 ngăn.", correct: true
                    },
                    {
                        text: "Đường đi của thức ăn trong ống tiêu hóa: Miệng → thực quản → dạ cỏ → dạ tổ ong → thực quản → miệng(nhai kĩ) → thực quản → dạ lá sách → dạ múi khế.", correct: true
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-DDVTHOĐV-L2-001. Khi nói về cấu trúc ruột non để giúp hấp thụ chất dinh dưỡng, mỗi nhận định sau đây đúng hay sai?",

                statements: [
                    {
                        text: "Cấu trúc biểu mô ruột non có chứa các ống dẫn dinh dưỡng để dẫn chất dinh dưỡng sau khi đã được tiêu hóa đi vào máu.", correct: true
                    },
                    {
                        text: "Bên dưới lớp tế bào biểu mô là các lớp cơ giúp co bóp mạnh để đẩy thức ăn trở lại dạ dày.", correct: false
                    },
                    {
                        text: "Các nhung mao của ruột non giúp trộn thức ăn với dịch tụy, dịch mật và dịch ruột để tiêu hóa diễn ra dễ dàng hơn.", correct: true
                    },
                    {
                        text: "Bề mặt ruột non có nhiều nếp gấp giúp tăng diện tích hấp thụ chất dinh dưỡng.", correct: true
                    }
                ]
            },

        ],
        level3: [
            {
                question: "DB-DDVTHOĐV-L3-001. Hình ảnh mô tả các tế bào trong niêm mạc dạ dày và cơ chế của hội chứng Zollinger - Elisson thường biểu hiện bệnh lí loét dạ dày tá tràng với các ổ loét ở vị trí bất thường. Người ta phát hiện ra các u tiết gastrin khu trú ở tụy và thành tá tràng của các bệnh nhân mắc hội chứng này. Mỗi nhận định sau đây đúng hay sai?",

                image: "/media/Grade11/zollingerelisson.png",
                statements: [
                    {
                        text: "Tế bào tiết nhầy: Tiết chất nhầy bôi trơn và lót trong, bảo vệ dạ dày, tế bào chính sản xuất pepsinogen rồi biến đổi thành pepsin là một enzyme có vai trò tiêu hóa carbohydrate.", correct: false
                    },
                    {
                        text: "Tế bào thành sản xuất ra yếu tố nội tại và acid HCl. Yếu tố nội tại giúp hấp thu vitamin B12 ở ruột, tế bào nội tiết (Tế bào G) ở đáy của tuyến dạ dày, tiết ra hormon gastrin có tác dụng kích thích tế bào thành sản xuất HCl.", correct: true
                    },
                    {
                        text: "U tiết Gastrin tiết ra nhiều hoocmon gastrin, gastrin được vận chuyển trong máu đến các tế bào thành dạ dày được tiếp nhận bởi thụ thể gastrin, đồng thời gastrin kích thích các tế bào biểu mô nông sinh ra Histamin.", correct: true
                    },
                    {
                        text: "Gastrin cùng với Histamin và Acetyl- cholin đã hoạt hóa protein kinase → kích hoạt bơm H<sup>+</sup>/K<sup>+</sup> - ATP syntase trên màng tế bào thành → tăng cường tiết HCl vào xoang dạ dày khi nồng độ HCl trong dạ dày cao là một trong những nguyên nhân chính gây loét dạ dày tá tràng.", correct: true
                    }
                ]
            },


        ]
    },

    tfHHODV: {
        level1: [
            {
                question: "DB-HHOĐV-L1-001. Hình ảnh mô tả quá trình trao đổi khí ở Ruồi. Hãy cho biết có mỗi mệnh đề sau là đúng hay sai?",
                image: "/media/Grade11/ruoitho.png",
                statements: [
                    {
                        text: "[4] là luồng khí giàu CO₂ từ ống khí tận đến tế bào.", correct: false
                    },
                    {
                        text: "[3] là luồng khí giàu O₂ từ tế bào đến ống khí tận.", correct: false
                    },
                    {
                        text: "[2] là luồng khí giàu CO₂ từ ống khí lớn ra ngoài môi trường.", correct: true
                    },
                    {
                        text: "[1] là luồng khí giàu O₂ từ môi trường vào ống khí lớn.", correct: true
                    }
                ]
            },
            {
                question: "DB-HHOĐV-L1-002. Khi nói về quá trình hô hấp và mối liên quan của các giai đoạn trong quá trình hô hấp, mỗi phát biểu dưới đây là Đúng hay Sai?",

                statements: [
                    {
                        text: "Ở thú diễn ra theo thứ tự: thông khí (hít vào thở ra), trao đổi khí ở phối, vận chuyển khí O₂ và CO₂, trao đổi khí ở mô và hô hấp tế bào.", correct: true
                    },
                    {
                        text: "Hoạt động hít và và thở ra tạo điều kiện cho trao đổi khí diễn ra liên tục ở phổi và tế bào.", correct: true
                    },
                    {
                        text: "Nếu một trong các giai đoạn hô hấp bị ngừng lại thì cơ thể vẫn tồn tại.", correct: false
                    },
                    {
                        text: "Sự trao đổi khí ở mô và hô hấp tế bào là nguyên nhân bên trong của sự trao đổi khí và sự thở.", correct: true
                    }
                ]
            },
            {
                question: "DB-HHOĐV-L1-003. Khi nói về quá trình trao đổi khí qua bề mặt cơ thể ở thủy tức và giun, mỗi phát biểu dưới đây là Đúng hay Sai?",

                statements: [
                    {
                        text: "Bề mặt trao đổi khí có chưa có mao mạch máu và sắc tố hô hấp.", correct: false
                    },
                    {
                        text: "Khí CO₂ khuếch tán từ trong cơ thể ra ngoài qua da.", correct: true
                    },
                    {
                        text: "Có da mỏng và ẩm ướt giúp khí khuếch tán dễ dàng.", correct: true
                    },
                    {
                        text: "Khí O₂ khuếch tán qua da vào máu, sau đó đi đến các tế bào.", correct: true
                    }
                ]
            },
            {
                question: "DB-HHOĐV-L1-004. Khi nói về quá trình trao đổi khí qua ống khí ở côn trùng, mỗi phát biểu dưới đây là Đúng hay Sai?",

                statements: [
                    {
                        text: "Các ống khí thông với bên ngoài qua mũi.", correct: false
                    },
                    {
                        text: "Bề mặt trao đổi khí nhỏ so với cơ thể.", correct: false
                    },
                    {
                        text: "Ống khí tận là nơi trao đổi khí O₂ và CO₂ với tế bào.", correct: true
                    },
                    {
                        text: "Hệ thống ống khí bao gồm các ống khí lớn phân nhánh thành các ống khí nhỏ dần và ống khí nhỏ nhất là ống khí tận.", correct: true
                    }
                ]
            },
            {
                question: "DB-HHOĐV-L1-005. Khi nói về quá trình trao đổi khí ở mang cá, mỗi phát biểu dưới đây là Đúng hay Sai?",

                statements: [
                    {
                        text: "Mang được cấu gồm nhiều cung mang, một cung mang lại gồm nhiều phiến mang. Nhờ đó tăng hiệu quả trao đổi khí qua mang.", correct: true
                    },
                    {
                        text: "Ở mang cá có hệ thống mao mạch dày đặc chứa máu có sắc tố đỏ.", correct: true
                    },
                    {
                        text: "Cách sắp xếp của mao mạch trong mang giúp cho dòng máu chảy trong mao mạch song song và ngược chiều với dòng nước chảy bên ngoài mao mạch của mang.", correct: true
                    },
                    {
                        text: "Dòng nước chảy hai chiều và gần như liên tục từ miệng qua mang và ngược lại.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-HHOĐV-L2-001. Mỗi nhận định sau là đúng hay sai khi nói về sự hô hấp ở cá chép?",
                image: null,
                statements: [
                    {
                        text: "Các cung mang, các phiên mang xoè ra khi có lực đẩy của nước.", correct: true
                    },
                    {
                        text: "Miệng và nắp mang cùng tham gia vào hoạt động hô hấp.", correct: true
                    },
                    {
                        text: "Cách sắp xếp của các mao mạch trên mang giúp dòng nước qua mang chảy song song cùng chiều với dòng máu.", correct: false
                    },
                    {
                        text: "Hoạt động của miệng và nắp mang làm cho một lượng nước được đẩy qua đẩy lại tiếp xúc với mang nhiều lần giúp cá có thể lấy được 80% lượng oxygen trong nước.", correct: false
                    }
                ]
            },

        ],
        level3: [
            {
                question: "DB-HHOĐV-L3-001. Trong thí nghiệm nghiên cứu về ảnh hưởng của các khí O₂, CO₂, CO đến nhịp tim của chuột, một số bước sau đã được thực hiện:</br>- Bước 1: Xác định vật liệu, phương pháp, bố trí thí nghiệm, kết quả dự kiến.</br>- Bước 2: Chọn các con chuột được 10 tuần tuổi khỏe mạnh, đồng đều về kích thước, khối lượng.Chuẩn bị bốn thí nghiệm có áp suất mỗi loại khí(mmHg) khác nhau được thể hiện ở bảng dưới đây.Trong đó, buồng I chứa không khí tiêu chuẩn (đối chứng).</br>- Bước 3: Đo nhịp tim của chuột bằng thiết bị cảm biến.</br>- Bước 4: Chọn 40 con chuột có nhịp tim tương đương nhau và chia đều thành 4 nhóm.Đưa mỗi nhóm chuột vào từng buồng thí nghiệm.</br>- Bước 5: Sau 15 phút, đo nhịp tim của chuột trong mỗi buồng thí nghiệm.",
                image: "/media/Grade11/TNchuot.png",
                statements: [
                    {
                        text: "Bước 1 thể hiện việc lập kế hoạch nghiên cứu.", correct: true
                    },
                    {
                        text: "Để xác định ảnh hưởng của khí CO, cần tiến hành bước tiếp theo là so sánh kết quả đo nhịp tim của chuột ở buồng II và buồng IV.", correct: false
                    },
                    {
                        text: "Chuột ở buồng III sẽ không có sự sai khác về nhịp tim đo được ở bước 3 và bước 5.", correct: false
                    },
                    {
                        text: "Nếu sử dụng chuột bị hỏng thụ thể hóa học ở cung động mạch chủ và xoang động mạch cảnh làm đối tượng thí nghiệm thì nhịp tim của chuột trong buồng I và buồng II sẽ không có sự sai khác.", correct: true
                    }
                ]
            },
            {
                question: "DB-HHOĐV-L3-002. Hình ảnh sau đây mô tả quá trình trao đổi khí ở chim. Phát biểu nào đúng, phát biểu nào sai?",
                image: "/media/Grade11/chimtho.png",
                statements: [
                    {
                        text: "Khi hít vào và thở ra, các túi khí đều đầy không khí.", correct: false
                    },
                    {
                        text: "Khi thở ra, không khí giàu O₂ từ túi khí sau lên phổi.", correct: true
                    },
                    {
                        text: "Hình [A] là hoạt động thở ra, [B] là hoạt động hít vào.", correct: false
                    },
                    {
                        text: "Khi hít vào, không khí giàu O₂ vào phổi và túi khí trước.", correct: false
                    }
                ]
            },
            {
                question: "DB-HHOĐV-L3-003. Khi giải thích về việc cơ thể động vật bắt buộc phải lấy O₂ từ môi trường và thải CO₂ ra môi trường. Phát biểu nào đúng, phát biểu nào sai?",

                statements: [
                    {
                        text: "O₂ cung cấp cho các hoạt động hô hấp của tế bào ở các mô và cơ quan để sinh ATP. ", correct: true
                    },
                    {
                        text: "CO₂ thải ra ngoài môi trường để đảm bảo cân bằng môi trường bên trong cơ thể.", correct: true
                    },
                    {
                        text: "Sự phân giải chất hữu cơ sinh năng lượng có giải phóng ra O₂ nên phải có sự thải chất sinh ra không sử dụng.", correct: false
                    },
                    {
                        text: "Để phân giải chất hữu cơ sinh năng lượng cung cấp hoạt động sống cơ thể cần có CO₂.", correct: false
                    }
                ]
            },
            {
                question: "DB-HHOĐV-L3-004. Mỗi giải thích dưới đây là Đúng hay Sai khi nói về việc hệ hô hấp của của Chim trao đổi khí với không khí hiệu quả nhất?",

                statements: [
                    {
                        text: "Phổi có hệ thống túi khí và không có phế nang, rất nhiều ống khí rất nhỏ tạo nên là mao mạch khí giúp luồng không khí lưu thông rất tốt mà không có khí cặn tồn đọng lại.", correct: true
                    },
                    {
                        text: "Phổi chim có hiện tượng dòng máu của mao mạch chảy song song và ngược chiều với dòng khí.", correct: true
                    },
                    {
                        text: "Do phổi được tạo thành từ hàng triệu phế nang nên diện tích bề mặt trao đổi khí rất lớn.", correct: false
                    },
                    {
                        text: "Phổi chim có túi khí trước và sau thông với nhau bởi hệ thống ống khí nhỏ.", correct: true
                    }
                ]
            },
            {
                question: "DB-HHOĐV-L3-005. Mỗi nhận định dưới đây là Đúng hay Sai khi nói về nguyên nhân gây ra bệnh hen suyễn?",

                statements: [
                    {
                        text: "Có thể do nhiễm khuẩn hô hấp trên do vi khuẩn, virus.", correct: true
                    },
                    {
                        text: "Có thể do bụi, khói thuốc lá, hóa chất trong không khí.", correct: true
                    },
                    {
                        text: "Có thể do bệnh lí trào ngược dạ dày thực quản.", correct: true
                    },
                    {
                        text: "Có thể do xúc cảm mạnh, stress, mạt nhà.", correct: true
                    }
                ]
            },
            {
                question: "DB-HHOĐV-L3-006. Mỗi nhận định dưới đây là Đúng hay Sai khi nói về nguyên nhân gây ra bệnh phổi tắc nghẽn mãn tính (COPD)?",

                statements: [
                    {
                        text: "Có thể do hút thuốc lá.", correct: true
                    },
                    {
                        text: "Có thể do yếu tố di truyền.", correct: true
                    },
                    {
                        text: "Có thể do thực vật.", correct: false
                    },
                    {
                        text: "Có thể do động vật trực tiếp gây nên.", correct: false
                    }
                ]
            },
            {
                question: "DB-HHOĐV-L3-007. Mỗi nhận định dưới đây là Đúng hay Sai khi giải thích về ô nhiễm không khí và khói thuốc có thể ảnh hưởng tới hô hấp ở người?",

                statements: [
                    {
                        text: "Hoạt động quang hợp cây xanh đã thải ra lượng lớn CO₂ và gây hiệu ứng nhà kính làm trái đất nóng lên gây hại cho người.", correct: false
                    },
                    {
                        text: "Thuốc lá tạo ra 7.000 chất hóa học khi hút thuốc.", correct: true
                    },
                    {
                        text: "Hút thuốc là nguyên nhân chính gây nên ô nhiễm không khí trong nhà, nơi làm việc, trường học, khu vực công cộng.", correct: true
                    },
                    {
                        text: "Các hạt bụi mịn gây ra các vấn ề bệnh đường hô hấp nghiêm trọng như các phản ứng viêm đường hô hấp trên, viêm đường hô hấp dưới, tấn công sau vào mạch máu và quả tim.", correct: true
                    }
                ]
            },

        ]
    },
    tfTHODV: {
        level1: [
            {
                question: "DB-THOĐV-L1-001. Hình bên minh họa cấu tạo của tim ở người và các thành phần của hệ dẫn truyền tim (1, 2, 3, 4). Mỗi phát biểu dưới đây là Đúng hay Sai?",
                image: "/media/Grade11/3715.jpg",
                statements: [
                    {
                        text: "Khi xung điện lan đến thành phần số (4) làm cho tâm nhĩ co.", correct: false
                    },
                    {
                        text: "Hệ dẫn truyền tim hoạt động do sự điều khiển của hệ thần kinh.", correct: false
                    },
                    {
                        text: "Một bệnh nhân bị bệnh tim được lắp máy trợ tim có chức năng phát xung điện cho tim. Máy trợ tim này có chức năng tương tự nút xoang nhĩ trong hệ dẫn truyền tim.", correct: true
                    },
                    {
                        text: "(1) Nút xoang nhĩ; (2) Nút nhĩ thất; (3) Bó His; (4) Mạng lưới Purkinje.", correct: true
                    }
                ]
            },
            {
                question: "DB-THOĐV-L1-002. Mỗi phát biểu dưới đây khi nói về tuần hoàn máu là Đúng hay Sai?",
                image: null,
                statements: [
                    {
                        text: "Tim co dãn tự động theo chu kì là do hoạt động của hệ dẫn truyền tim.", correct: true
                    },
                    {
                        text: "Hệ dẫn truyền tim ở người bao gồm các thành phần sau: Nút xoang nhĩ, nút nhĩ thất, bó His và mạng lưới Purkinje.", correct: true
                    },
                    {
                        text: "Một bệnh nhân bị bệnh tim được lắp máy trợ tim có chức năng phát xung điện cho tim.Máy trợ tim này có chức năng tương tự cấu trúc nút nhĩ thất trong hệ dẫn truyền tim.", correct: false
                    },
                    {
                        text: "Khi nồng độ CO<sup>2</sup> trong máu tăng, tim sẽ đập nhanh và mạnh, mạch giãn ra làm huyết áp tăng và tăng quá trình vận chuyển máu trong mạch.", correct: false
                    }
                ]
            },
            {
                question: "DB-THOĐV-L1-003. Hình dưới đây mô tả vòng tuần hoàn phổi và vòng tuần hoàn hệ thống ở người. Mỗi phát biểu dưới đây là Đúng hay Sai?",
                image: "/media/Grade11/3707.png",
                statements: [
                    {
                        text: "a)	Chức năng của các van tim trong hệ tuần hoàn là điều hòa nhịp tim.", correct: false
                    },
                    {
                        text: "Đường đi của máu từ tâm thất trái đi ra là động mạch chủ.", correct: false
                    },
                    {
                        text: " Máu trong động mạch giàu O₂, máu trong tĩnh mạch giàu CO₂.", correct: false
                    },
                    {
                        text: "Hệ tuần hoàn có nhiệm vụ chính là vận chuyển máu chứa oxygen, chất dinh dưỡng đến các mô và lấy đi các sản phẩm chuyển hóa.", correct: true
                    }
                ]
            },
        ],
        level2: [
            {
                question: "DB-THOĐV-L2-001. Trong một nghiên cứu về sự đáp ứng của hệ tim mạch với sự luyện tập thể dục, một người phụ nữ đáp ứng các tiêu chí nghiên cứu (từ 25 đến 40 tuổi, không dùng thuốc, cân nặng bình thường về chiều cao, huyết áp bình thường) được chọn để nghiên cứu. Các thông số đối chứng (trước luyện tập thể dục) về huyết áp, nhịp tim và Po₂ động mạch và tĩnh mạch; thể tích tâm thu của cô ta được xác định. Sau đó người phụ nữ này đi trên một máy chạy bộ trong thời gian 30 phút với vận tốc 3 dặm/giờ. Huyết áp và nhịp tim của cô được theo dõi liên tục, và Po₂ động mạch và tĩnh mạch của cô được đo vào cuối giai đoạn tập thể dục (Bảng dưới đây). Mỗi nhận định sau là đúng hay sai?",
                image: "/media/Grade11/huyetapcactam.png",
                statements: [
                    {
                        text: "Khi tập luyện thể dục, huyết áp tâm thu của người này được tăng lên và huyết áp tâm trương giảm đi.", correct: false
                    },
                    {
                        text: "Bởi vì cơ thể hoạt động, tim cần gia tăng nhịp để đẩy các chất cần thiết đến với các tế bào nên nhịp tim tăng khi tập luyện thể dục.", correct: false
                    },
                    {
                        text: "Áp suất oxygen ở tĩnh mạch giảm vì tế bào đã sử dụng ít oxygen hơn.", correct: false
                    },
                    {
                        text: "Tập luyện thể dục có thể khiến khoảng huyết áp rộng hơn khiến cho người này dễ đột quỵ.", correct: true
                    }
                ]
            },
            {
                question: "DB-THOĐV-L2-002. Mỗi nhận định sau về hệ tuần hoàn là đúng hay sai?",

                statements: [
                    {
                        text: "Ở thú, máu động mạch luôn giàu O₂.", correct: false
                    },
                    {
                        text: "Ở tim của người, tâm thất trái co tạo áp lực lớn hơn so với tâm thất phải co.", correct: true
                    },
                    {
                        text: "Trong hệ mạch của người, mao mạch có huyết áp nhỏ nhất.", correct: false
                    },
                    {
                        text: "Ở tôm, máu hòa trộn với dịch mô và tiếp xúc trực tiếp với tế bào.", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB-THOĐV-L3-001. Hình sau đây mô tả thời gan thực hiện các pha của một chu kì tim, ô màu sẫm thể hiện thời gian co. Phát biều nào đúng, phát biểu nào sai?",
                image: "/media/Grade11/cacphacktim.png",
                statements: [
                    {
                        text: "Trong một chu kì tim, thời gian nghĩ của tâm thất nhiều hơn tâm nhĩ.", correct: false
                    },
                    {
                        text: "Trong một chu kì tim, tâm nhĩ có thời gian làm việc/thời gian nghỉ là 3/5.", correct: false
                    },
                    {
                        text: "Trong một chu kì tim, thời gian tim nghĩ bằng thời gian hoạt động của tim.", correct: true
                    },
                    {
                        text: "Trong một chu kì tim, tổng thời gian nghĩ và làm việc của tâm nhĩ bằng chu kì tim.", correct: true
                    }
                ]
            },
            {
                question: "DB-THOĐV-L3-002. Điện tâm đồ (Electrocardiogram, ECG) là đồ thị ghi những thay đổi dòng điện tim. ECG gồm các sóng P, Q, R, S, T và các khoảng, đoạn tương ứng với hoạt động của tim. Hình vẽ thể hiện ECG ở trạng thái bình thường của động vật có vú. Một nhà khoa học đã tiến hành thí nghiệm tìm hiểu tác động của thân nhiệt lên ECG của một loài động vật có vú. Kết quả nghiên cứu về khoảng thời gian RR và QT của loài này ở các thân nhiệt khác nhau được thể hiện ở bảng bên dưới. Mỗi nhận định sau là đúng hay sai?",
                image: "/media/Grade11/dientamdo.png",
                statements: [
                    {
                        text: "Thân nhiệt tỉ lệ thuận với khoảng thời gian RR.", correct: true
                    },
                    {
                        text: "Thân nhiệt tỉ lệ nghịch với khoảng thời gian QT.", correct: true
                    },
                    {
                        text: "Khi thân nhiệt tăng lên, cả RR với QT đều có xu hướng giảm.", correct: true
                    },
                    {
                        text: "Điều đó chứng minh, khi thân nhiệt càng tăng thì số nhịp tim ít hơn so với khi thân nhiệt bình thường.", correct: false
                    }
                ]
            },
            {
                question: "DB-THOĐV-L3-003. Hình sau đây minh họa cho cấu tạo của tim và các thành phần của hệ dẫn truyền tim ở người. Mỗi nhận định sau là đúng hay sai?",
                image: "/media/Grade11/3719.png",
                statements: [
                    {
                        text: "Khi tâm nhĩ co thì van động mạch phổi và van nhĩ thất trái mở, khi tâm thất co thì van động mạch chủ và van nhĩ thất phải mở.", correct: false
                    },
                    {
                        text: "Một bệnh nhân bị bệnh tim được lắp máy trợ tim có chức năng phát xung điện cho tim. Máy trợ tim này có chức năng tương tự nút xoang nhĩ trong hệ dẫn truyền tim.", correct: true
                    },
                    {
                        text: "Các chú thích trên hình là các thành phần của hệ dẫn truyền tim: (1) Nút xoang nhĩ, (2) Nhánh bó His, (3) Nút nhĩ thất, (4) Sợi Purkinje và(5) Bó His.", correct: true
                    },
                    {
                        text: "Cơ chế hoạt động của hệ dẫn truyền tim: Nút xoang nhĩ tự phát xung thần kinh, làm tâm nhĩ co, xung thần kinh từ tâm nhĩ truyền đến bó His và các sợi Purkinje làm cho cơ tâm thất co.", correct: false
                    }
                ]
            },
        ]
    },
    tfMDONDV: {
        level1: [
            {
                question: "DB-MDOĐV-L1-001. Ở người và động vật có nhiều cơ chế bảo vệ của cơ thể. Hệ miễn dịch hoạt động hiệu quả với các hàng rào bảo vệ như da, niêm mạc và các tế bào miễn dịch giúp ngăn chặn mầm bệnh. Ngoài ra, nhiều tác nhân gây bệnh không thể tồn tại lâu trong môi trường do điều kiện khắc nghiệt. Bên cạnh đó, hệ vi sinh vật có lợi trên cơ thể cạnh tranh với mầm bệnh, hạn chế cơ hội xâm nhiễm, giúp duy trì sự cân bằng sinh học. Mỗi nhận định sau là đúng hay sai khi nói về nguyên nhân làm cho xác suất xâm nhiễm và gây bệnh của các tác nhân gây bệnh tồn tại trong môi trường tự nhiên trên người và động vật là rất nhỏ?",
                image: null,
                statements: [
                    {
                        text: "Do các tác nhân gây bệnh trong môi trường tự nhiên không có khả năng thích nghi cao.", correct: false
                    },
                    {
                        text: "Do cơ thể người và động vật có khả năng miễn dịch chống lại sự xâm nhiễm và gây bệnh của các tác nhân gây bệnh.", correct: true
                    },
                    {
                        text: "Do cơ thể người và động vật không phù hợp với con đường gây bệnh của các tác nhân gây bệnh trong môi trường tự nhiên.", correct: false
                    },
                    {
                        text: "Do các tác nhân gây bệnh trong môi trường tự nhiên không đủ số lượng (chưa đạt ngưỡng vượt tầm kiểm soát của cơ thể).", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-MDOĐV-L2-001. Sơ đồ mô tả cơ chế diễn ra miễn dịch đặc hiệu. Mỗi mệnh đề sau là đúng hay sai?",
                image: "/media/Grade11/mddichthetebao.png",
                statements: [
                    {
                        text: "Đây là giai đoạn đáp ứng thứ phát của miễn dịch đặc hiệu.", correct: false
                    },
                    {
                        text: "[A] là tế bào trình diện kháng nguyên, [D] là tế bào T hỗ trợ.", correct: true
                    },
                    {
                        text: "[B] là tế bào B, [F] là tế bào B nhớ, [E] là tương bào.", correct: true
                    },
                    {
                        text: "[C] là tế bào T nhớ, [G] là tế bào T.", correct: false
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB-MDOĐV-L3-001. ",
                image: "/media/Grade11/testcovid.png",
                statements: [
                    {
                        text: "Cặp vợ chồng này có thể sinh con bình thường không mắc bệnh Down.", correct: true
                    },
                    {
                        text: "Nếu cặp vợ chồng trong lần mang thai tiếp theo không bị sảy thai, thì chắc chắn sẽ bình thường về mặt kiểu hình.", correct: false
                    },
                    {
                        text: "Giao tử (2) tham gia thụ tinh với giao tử bình thường thì sẽ sinh ra người con mang bất thường về cấu trúc NST dạng cân bằng.", correct: true
                    },
                    {
                        text: "Giao tử (4) và (6) nếu tham gia thụ tinh với giao tử bình thường thì sinh ra người con mắc hội chứng Down còn sống.", correct: false
                    }
                ]
            },

        ]
    },


    tfBTVCBNM: {
        level1: [
            {
                question: "DB-BTVCBNM-L1-001. Mỗi nhận định sau đây là đúng hay sai khi nói về vai trò của hệ bài tiết?",
                image: null,
                statements: [
                    {
                        text: "Giúp loại thải các chất dư thừa làm chúng không chuyển hóa được thành các chất độc hại.", correct: true
                    },
                    {
                        text: "Giúp cơ thể tiếp nhận và tích lũy các chất cần thiết từ môi trường ngoài.", correct: false
                    },
                    {
                        text: "Giúp duy trì nồng độ các chất trong cơ thể ở mức ổn định.", correct: true
                    },
                    {
                        text: "Giúp đào thải các chất độc ra khỏi cơ thể.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L1-002. Việt Nam hiện có khoảng 5 triệu bệnh nhân suy thận. Trong đó, có khoảng 26 000 người suy thận mãn tính giai đoạn cuối. Ngoài ra, mỗi năm có thêm gần 8 000 ca bệnh mắc mới với số người suy thận giai đoạn cuối cần phải chạy thận nhân tạo là khoảng 800 000 người. Khi nói về bệnh suy thận, mỗi phương án dưới đây là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Suy thận làm ứ đọng các chất thải trong máu.", correct: true
                    },
                    {
                        text: "Tiểu đường là nguyên nhân gây ra bệnh suy thận.", correct: true
                    },
                    {
                        text: "Suy thận là tình trạng suy giảm chức năng thận.", correct: true
                    },
                    {
                        text: "Nếu suy thận nặng phải chạy thận hoặc ghép thận.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L1-003. Các phương án dưới đây là đúng hay sai khi nói về nguyên nhân của bệnh suy thận?",
                image: null,
                statements: [
                    {
                        text: "Suy thận do sỏi thận, phì tuyến tiền liệt.", correct: true
                    },
                    {
                        text: "Suy thận do đái tháo đường, lạm dụng bia rượu.", correct: true
                    },
                    {
                        text: "Suy thận do thức khuya, sinh hoạt không khoa học.", correct: true
                    },
                    {
                        text: "Suy thận do béo phì, mỡ máu cao, lạm dụng thuốc.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L1-004. Việt Nam hiện nằm trong vùng có tỉ lệ mắc bệnh sỏi thận và sỏi tiết niệu cao, hay còn gọi là vùng sỏi thế giới. Tỉ lệ mắc sỏi tiết niệu ở Việt Nam từ 2-12%, trong đó riêng sỏi thận chiếm 40%. Với số liệu này, Việt Nam thuộc nhóm nước có tỉ lệ mắc bệnh sỏi thận cao nhất thế giới. Khi nói về bệnh sỏi thận, mỗi phát biểu dưới đây là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Sỏi thận gây cản trở đường lưu thông nước tiểu, gây ngộ độc, đau đớn.", correct: true
                    },
                    {
                        text: "Sỏi có thể xuất hiện ở thận, bàng quang, niệu quản và niệu đạo.", correct: true
                    },
                    {
                        text: "Sỏi có thể do chất thải trong nước tiểu lắng đọng lâu ngày tạo thành.", correct: true
                    },
                    {
                        text: "Sỏi thận rất dễ dẫn tới nhiễm trùng đường tiết niệu.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L1-005. Mỗi nhận định sau đây là đúng hay sai khi nói về biện pháp bảo vệ thận?",
                image: null,
                statements: [
                    {
                        text: "Phải giữ gìn vệ sinh cơ thể và hệ bài tiết.", correct: true
                    },
                    {
                        text: "Không uống quá nhiều rượu bia.", correct: true
                    },
                    {
                        text: "Không lạm dụng các loại thuốc.", correct: true
                    },
                    {
                        text: "Có chế độ ăn hợp lí và uống đủ nước.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L1-006. Mỗi nhận định sau là đúng hay sai khi nói về vai trò của cầu thận?",
                image: null,
                statements: [
                    {
                        text: "Cấu trúc cầu thận hình cầu, không cho bất kì chất nào đi qua.", correct: false
                    },
                    {
                        text: "Ở cầu thận có hệ thống mao mạch dày đặc, thành mỏng dễ trao đổi chất.", correct: true
                    },
                    {
                        text: "Ở cầu thận có động mạch đến lớn còn động mạch đi nhỏ.", correct: true
                    },
                    {
                        text: "Quá trình lọc ở cầu thận giúp duy trì cân bằng nội môi.", correct: true
                    }
                ]
            },
        ],
        level2: [
            {
                question: "DB-BTVCBNM-L2-001. Hình dưới đây mô tả cơ chế điều hòa cân bằng nội môi. Khi nói về sơ đồ này, phát biểu nào Đúng, phát biểu nào Sai?",
                image: "/media/Grade11/ccdhcbnm.png",
                statements: [
                    {
                        text: "Quá trình điều khiển được điều khiển bởi trung ương thần kinh hoặc tuyến nội tiết.", correct: true
                    },
                    {
                        text: "(1) là bộ phận điều khiển, (2) là bộ phận tiếp nhận, (3) là bộ phận thực hiện.", correct: false
                    },
                    {
                        text: "Tín hiệu được truyền từ(2) truyền đến(3) dưới dạng xung thần kinh.", correct: true
                    },
                    {
                        text: "(5) là quá trình đáp ứng ngược đến bộ phận tiếp nhận kích thích.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L2-002. Mỗi nhận định dưới đây là đúng hay sai khi nói về quá trình điều hòa áp suất thẩm thấu ở thận?",

                statements: [
                    {
                        text: "Hormone ADH do vùng dưới đồi sản xuất và được dự trữ ở tuyến yên.", correct: true
                    },
                    {
                        text: "Khi áp suất thẩm thấu của máu tăng, kích thích trung khu điều hòa trao đổi nước gây ra cảm giác khát.", correct: true
                    },
                    {
                        text: "Khi áp suất thẩm thấu của máu tăng, thận tăng cường tái hấp thu nước giúp cân bằng áp suất thẩm thấu.", correct: true
                    },
                    {
                        text: "Khi áp suất thẩm thấu trong máu tăng, ADH tác động lên thận làm tăng đào thải nước ra khỏi máu.", correct: false
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L2-003. Khi nói về cơ chế điều hòa lượng đường trong máu, các phát biểu dưới đây là đúng hay sai?",

                statements: [
                    {
                        text: "Trong sự điều hòa nồng độ glucose trong máu có sự tham gia của hormone insulin và glucagon do gan tiết ra.", correct: false
                    },
                    {
                        text: "Khi lượng glucose trong máu tăng cao, phần glucose thừa sẽ được chuyển hóa thành lipid dự trữ trong các mô mỡ.", correct: true
                    },
                    {
                        text: "Gan là cơ quan chủ yếu tham gia điều hòa lượng đường trong máu, qua đó duy trì áp suất thẩm thấu của máu.", correct: true
                    },
                    {
                        text: "Hormone insulin làm giảm lượng đường trong máu, hormone glucagon làm tăng lượng đường trong máu.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L2-004. Lượng đường trong máu của một người mắc bệnh đái tháo đường và một người không mắc bệnh có cùng khối lượng cơ thể được theo dõi trong khoảng thời gian 12 giờ. Cả hai người đều ăn một bữa giống hệt nhau và thực hiện 1 giờ tập thể dục với cường độ giống nhau. Sử dụng dữ liệu được cung cấp, hãy cho biết các nhận định dưới đây là đúng hay sai?",
                image: "/media/Grade11/btieuduong.png",
                statements: [
                    {
                        text: "A là người bệnh, B là người bình thường.", correct: false
                    },
                    {
                        text: "Hormone X là insulin.", correct: true
                    },
                    {
                        text: "Thời điểm W, cả A và B đều dùng bữa, lượng đường trong máu tăng đột biến ở cả hai người.Thời điểm Y, cả A và B đều bắt đầu tập thể dục nên lượng đường trong mãu giảm.", correct: true
                    },
                    {
                        text: "Hormone mà người B có thể đã nhận được vào thời điểm Z là glucagon.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L2-005. Mỗi nhận định dưới đây là đúng hay sai khi nói về mục đích của việc xét nghiệm sinh hóa máu?",

                statements: [
                    {
                        text: "Xét nghiệm có thể đưa ra những cảnh báo, tư vấn sớm về sức khỏe.", correct: true
                    },
                    {
                        text: "Xét nghiệm có thể đánh giá hoạt động của các cơ quan.", correct: true
                    },
                    {
                        text: "Xét nghiệm có thể kiểm tra các bệnh lí của cơ thể.", correct: true
                    },
                    {
                        text: "Xét nghiệm có thể phát hiện sớm tình trạng mất cân bằng nội môi.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L2-006. Hình dưới là sơ đồ của nephron từ thận của ba loài động vật có vú khác nhau, mỗi nhận định sau đây là đúng hay sai?",
                image: "/media/Grade11/3906.png",
                statements: [
                    {
                        text: "D là quai Henle.", correct: true
                    },
                    {
                        text: "Loài X sống trong nước, do vậy không phải đối phó với tình trạng thiếu nước.Quai Henle ngắn nên khả năng cô đặc nước tiểu giảm, nước tiểu thải ra nhiều.", correct: false
                    },
                    {
                        text: "Loài Y sống trên cạn nên có quai Henle ngắn hơn Z và dài hơn Y.", correct: true
                    },
                    {
                        text: "Loài Z sống ở sa mạc, nơi khan hiếm nước, có quai Henle rất dài, giúp tăng hiệu quả hấp thụ nước, nước tiểu thải ra ít và cô đặc.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L2-007. Lạc đà có thể sống được ở sa mạc, mỗi nhận định sau là đúng hay sai khi nói về đặc điểm giúp lạc đà có thể thích nghi?",

                statements: [
                    {
                        text: "Mỗi lần lạc đà có thể uống được một lượng nước rất lớn.", correct: true
                    },
                    {
                        text: "Lạc đà thường ăn các loại thức ăn tươi, giàu dinh dưỡng, chứa nhiều nước.", correct: false
                    },
                    {
                        text: "Quai Henle và ống góp trong thận lạc đà dài hơn rất nhiều so với ở các loài động vật có vú khác.", correct: true
                    },
                    {
                        text: "Sự hấp thụ nước từ ống tiêu hóa diễn ra rất nhanh giúp hấp thu nước cung cấp cho cơ thể.", correct: false
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L2-008. Khi nói về hệ thống điều hòa cân bằng nội môi, mỗi ý sau đây là đúng hay sai?",

                statements: [
                    {
                        text: "Khi áp suất thẩm thấu của máu tăng, vùng dưới đồi kích thích giảm tiết nước bọt.", correct: true
                    },
                    {
                        text: "Renin do thận tiết ra trực tiếp gây co mạch đến thận, làm giảm áp lực lọc máu ở thận.", correct: false
                    },
                    {
                        text: "ADH do tuyến yên tiết ra có tác dụng kích thích ống lượng xa và ống góp tái hấp thu nước.", correct: false
                    },
                    {
                        text: "Andosteron do tuyến thượng thận tiết ra làm tăng tái hấp thu Na+ kèm theo nước ở ống lượn xa và ống góp.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L2-009. Mỗi nhận định sau là đúng hay sai khi nói về cơ chế giúp điều hòa ổn định nội môi khi cơ thể bị nôn nhiều?",

                statements: [
                    {
                        text: "Gây co các mạch máu đến thận để giảm bài xuất nước.", correct: true
                    },
                    {
                        text: "Tuyến yên tăng cường tiết andosteron và ADH.", correct: true
                    },
                    {
                        text: "Hệ hô hấp giúp duy trì ổn định độ pH bằng cách làm giảm nhịp hô hấp.", correct: true
                    },
                    {
                        text: "Hệ tuần hoàn giúp duy trì huyết áp qua tăng cường hoạt động của tim và huy động máu từ các cơ quan dự trữ.", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB-BTVCBNM-L3-001. Mỗi nhận định dưới đây là đúng hay sai khi nói về cân bằng nội môi?",
                image: null,
                statements: [
                    {
                        text: "Khi các giá trị nội môi được cân bằng thì bộ phận tiếp nhận kích thích sẽ không còn nhận được tín hiệu nào khác nữa.", correct: false
                    },
                    {
                        text: "Khi một bộ phận của hệ thống điều hòa cân bằng nội môi hoạt động không bình thường sẽ sinh ra các bệnh lí khác nhau.", correct: true
                    },
                    {
                        text: "Cân bằng nội môi là trạng thái cân bằng tĩnh vì các chỉ số luôn không đổi.", correct: false
                    },
                    {
                        text: "Ở người khi nhịn thở thì pH máu sẽ giảm và nhịp tim sẽ tăng.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L3-002. Hình dưới đây mô tả quá trình điều hòa áp suất thẩm thấu của thận. Khi nói về quá trình này, mỗi phát biểu dưới đây là đúng hay sai?",
                image: "/media/Grade11/ccdhastt.png",
                statements: [
                    {
                        text: "(B) là hormone ADH được tiết bởi tuyến tụy(A).", correct: false
                    },
                    {
                        text: "(C) là sự tăng thải nước ở ống thận và ống góp.", correct: false
                    },
                    {
                        text: "Thận tham gia điều hòa áp suất thẩm thấu bằng cách tăng thải hoặc hấp thụ nước.", correct: true
                    },
                    {
                        text: "Khi áp suất thẩm thấu máu tăng, trung khu điều hòa trao đổi nước gây cảm giác khát.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L3-003. Glucose là nguồn năng lượng chính của các tế bào, được sản sinh ra từ những loại thực phẩm mà chúng ta tiêu thụ mỗi ngày. Tình trạng thiếu hụt hay dư thừa glucose đều có thể gây ra nhưng vấn đề gây ảnh hưởng nghiêm trọng đến sức khỏe. Chỉ số glucose trong máu hay còn gọi là chỉ số đường huyết. Hàm lượng đường trong máu được xác định thông qua xét nghiệm lượng glucose có trong máu thông qua xét nghiệm trước và sau bữa ăn. Bữa ăn được tính bắt đầu từ thời điểm 0, các nhà khoa học đã lập được đồ thị theo dõi lượng đường glucose máu và các loại hormone được biểu diễn trong hình dưới đây. Mỗi nhận định về kết quả thu được là đúng hay sai?",
                image: "/media/Grade11/dieuhoaglumau.png",
                statements: [
                    {
                        text: "Đường I biểu diễn đồ thị xét nghiệm khi ăn bữa ăn giàu carbohydrate và đường II biểu diễn đồ thị xét nghiệm khi ăn bữa ăn giàu protein.", correct: true
                    },
                    {
                        text: "Hormone A là glucagon, hormone B là insulin.", correct: false
                    },
                    {
                        text: "Tại thời điểm phút 60 sau khi ăn, nồng độ hormone A và B đều tăng ở đường II vì glucagon được tiết ra để đáp ứng nhu cầu năng lượng của cơ quan khác.", correct: true
                    },
                    {
                        text: "Ở trường hợp I, nồng độ hormone B tỉ lệ nghịch với nồng độ glucose trong máu.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L3-004. Bệnh đái tháo đường hay còn gọi là tiểu đường là bệnh rối loạn chuyển hóa đặc trưng với biểu hiện lượng đường ở trong máu luôn ở mức cao hơn so với bình thường. Bệnh sẽ kéo theo hàng loạt bệnh lí khác nhau và là một trong những bệnh lí phổ biến ở Việt Nam. Khi nói về bệnh tiểu đường, mỗi phát biểu dưới đây là đúng hay sai?",
                image: "/media/Grade11/dieuhoaglumau.png",
                statements: [
                    {
                        text: "Bệnh tiểu đường là bệnh lâu năm có thể dẫn đến suy thận.", correct: true
                    },
                    {
                        text: "Tiểu đường có thể gây cao huyết áp, xơ vữa động mạch.", correct: true
                    },
                    {
                        text: "Bệnh tiểu đường do hormone insulin được tiết ra quá nhiều.", correct: false
                    },
                    {
                        text: "Người bệnh tiểu đường khó phẫu thuật do vết thương lâu lành.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L3-005. Hormone ADH của thùy sau tuyến yên và hệ RAA (hệ thống Renin-Angiotensin-Aldosterone) có vai trò trong điều hòa cân bằng điện giải, thể tích máu và huyết áp, có vai trò quan trọng trong điều hòa cân bằng nước và muối của cơ thể. Hình dưới đây thể hiện nồng độ ADH, renin và aldosterone trong máu ở người bình thường (BT) và trong một số trạng thái sinh lí khác nhau ở 4 người A, B, C, D. Cho biết. (1) Hormone ADH hay hormone chống bài niệu được sản xuất ở vùng dưới đồi và được dự trữ ở thùy sau tuyến yên. Hormone ADH điều khiển lượng nước được tái hấp thu ở gan. (2) Renin là một loại hormone quan trọng đảm nhận vai trò kiểm soát huyết áp trong cơ thể. (3) Hormone aldosterone là một trong những loại hormone được sản xuất tại tuyến thượng thận, giữ chức năng duy trì nồng độ sodium và postasium trong máu ở mức độ bình thường nhằm tạo nên sự cân bằng về thể tích máu cũng như huyết áp động mạch. Các nhận định dưới đây là đúng hay sai?",
                image: "/media/Grade11/hormonetietnieu.png",
                statements: [
                    {
                        text: "Người B là người thường xuyên uống nhiều rượu.", correct: true
                    },
                    {
                        text: "Người C là trẻ đi tháo(ỉa chảy).", correct: true
                    },
                    {
                        text: "Người A là người lao động nặng ngoài trời liên tục.", correct: true
                    },
                    {
                        text: "Người D là bệnh nhân có khối u ở vỏ tuyến thượng thận.", correct: false
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L3-006. Trong thí nghiệm về chức năng thận, các học sinh được chia thành hai nhóm A và B. Trước thời điểm thí nghiệm khoảng 1 giờ, một nhóm học sinh được uống một lượng nước như nhau, trong khi nhóm còn lại uống ít hơn một phần ba lượng nước so với nhóm kia. Tại thời điểm bắt đầu thí nghiệm (t = 0 phút), các học sinh ở cả hai nhóm đều uống 500 ml nước. Số liệu đo được thể hiện ở hình dưới đây. Biết rằng, hormone aldosterone là một trong những loại hormone được sản xuất tại tuyến thượng thận, giữ chức năng duy trì nồng độ sodium và potasium trong máu ở mức độ bình thường nhằm tạo nên sự cân bằng về thể tích máu cũng như huyết áp động mạch. Các nhận định dưới đây là đúng hay sai?",
                image: "/media/Grade11/cnthan.png",
                statements: [
                    {
                        text: "Nồng độ aldosteron trong máu hai nhóm học sinh cao nhất ở thời điểm t = 0.", correct: true
                    },
                    {
                        text: "Nhóm A đã uống nhiều nước hơn trước thời điểm thí nghiệm.", correct: false
                    },
                    {
                        text: "Nồng độ aldosterone tỉ lệ nghịch với thể tích của máu.", correct: true
                    },
                    {
                        text: "Từ thời điểm t = 0 đến t = 80, nồng độ Chlor trong máu của nhóm A luôn cao hơn nhóm B.", correct: true
                    }
                ]
            },
            {
                question: "DB-BTVCBNM-L3-007. Khi bệnh nhân được tiêm hormone tuyến cận giáp (PTH: Para Thyroid Hormone) làm một số chỉ số hóa sinh của máu bị thay đổi trong đó tiêu biểu nhất là nồng độ hai ion A và B (mmol/L) như được thể hiện ở biểu đồ dưới đây. Các nhận định là đúng hay sai?",
                image: "/media/Grade11/pth.png",
                statements: [
                    {
                        text: "A là ion calcium, B là phosphate vì PTH làm tăng nồng độ calcium máu, đồng thời làm tăng sự thải ion phosphate ở thận.", correct: true
                    },
                    {
                        text: "Người có chế độ ăn giàu vitamin D liên tục trong thời gian dài có nồng độ PTH trong máu giảm.", correct: true
                    },
                    {
                        text: "Giai đoạn sớm, bệnh nhân không biểu hiện triệu chứng lâm sàng, chỉ khi xét nghiệm máu mới cho thấy tăng PTH và calcium.", correct: true
                    },
                    {
                        text: "Nồng độ calcium, PTH máu cao trong thời gian dài sẽ gây tổn thương lên nhiều cơ quan khác nhau.Tổn thương thận lâu ngày dẫn tới viêm thận, suy thận.Xương bị tiêu dần gây gãy xương bệnh lí, mất vận động.", correct: true
                    }
                ]
            },
        ]
    },

    tfKQCUOSV: {
        level1: [
            {
                question: "...",
                image: null,
                statements: [
                    {
                        text: "...", correct: true
                    },
                    {
                        text: "...", correct: false
                    },
                    {
                        text: "...", correct: true
                    },
                    { text: "...", correct: true }
                ]
            },

        ],
        level2: [
            {
                question: "DB-KQVCUOSV-L2-001. Cảm ứng ở sinh vật là khả năng phản ứng với các kích thích từ môi trường để thích nghi và tồn tại. Ở động vật, cảm ứng diễn ra qua hệ thần kinh và hormone, giúp phản xạ nhanh hoặc điều chỉnh sinh lí. Ở thực vật, cảm ứng thể hiện qua hướng động (cây mọc về phía sáng) và ứng động (cây trinh nữ khép lá khi chạm vào). Cơ chế này giúp sinh vật sinh tồn, tìm thức ăn, tránh nguy hiểm và duy trì cân bằng nội môi. Mỗi phát biểu dưới đây là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Cảm ứng là sự tiếp nhận và phản ứng của sinh vật đối với những thay đổi của môi trường(trong và ngoài), đảm bảo cho sinh vật thích ứng với môi trường sống.", correct: true
                    },
                    {
                        text: "Cảm ứng của thực vật thường diễn ra nhanh, dễ nhận thấy.", correct: false
                    },
                    {
                        text: "Cảm ứng ở động vật diễn ra với tốc độ nhanh và đa dạng.", correct: true
                    },
                    {
                        text: "Mức độ, tính chính xác, hình thức cảm ứng ở động vật thay đổi tuỳ thuộc vào thụ thể tiếp nhận kích thích.", correct: false
                    }
                ]
            },
        ],
        level3: [
            {
                question: "...",
                image: null,
                statements: [
                    {
                        text: "Allele A và A1 có thể có số lượng nucleotide bằng nhau hoặc hơn kém nhau một nucleotide.", correct: true
                    },
                    {
                        text: "Nếu phân tử protein do allele A1 mã hóa có chức năng bị thay đổi thì có thể mang allele A1 là thể đột biến.", correct: true
                    },
                    {
                        text: "Nếu allele A và A1 có số nucleotide bằng nhau thì chuỗi polypeptide do hai allele này mã hóa có thể có số amino acid khác nhau.", correct: true
                    },
                    { text: "Nếu allele A1 là gene trội so với allele A thì thể đột biến có kiểu gene AA.", correct: false }
                ]
            },
        ]
    },
    tfCUOTV: {
        level1: [
            {
                question: "DB-CUOTV-L1-001. Vận động cảm ứng ở sinh vật gồm ba hình thức chính: hướng động, ứng động, và phản xạ. Hướng động là sự sinh trưởng theo hướng tác nhân kích thích, như rễ cây mọc xuống đất theo hướng trọng lực hay thân cây vươn về phía ánh sáng. Ứng động là phản ứng không định hướng, như cây trinh nữ khép lá khi bị chạm vào hoặc hoa tulip nở khi nhiệt độ tăng. Ở động vật, phản xạ là phản ứng nhanh qua hệ thần kinh, giúp cơ thể đáp ứng kịp thời với các kích thích từ môi trường, đảm bảo sinh tồn. Mỗi nhận định sau đây là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Cảm ứng làm cho thực vật khó tận dụng tối đa nguồn sống như nước, ánh sáng, dinh dưỡng khoáng.", correct: false
                    },
                    {
                        text: "Cảm ứng giúp thực vật tự vệ khi gặp kích thích thích bất lợi.", correct: true
                    },
                    {
                        text: "Cảm ứng ở thực vật thường diễn ra nhanh và khó nhận biết bằng mắt thường trong thời gian ngắn.", correct: false
                    },
                    {
                        text: "Cảm ứng giúp thực vật thích ứng tốt hơn với những biến đổi thường xuyên của môi trường sống, tạo điều kiện cho cây sinh trưởng và phát triển bình thường.", correct: true
                    }
                ]
            },
            {
                question: "DB-CUOTV-L1-002. Tính hướng hóa ở thực vật là phản ứng sinh trưởng của cây trước tác nhân hóa học trong môi trường. Rễ cây thường có hướng hóa dương, mọc về phía nguồn dinh dưỡng hoặc nước có ion khoáng. Ngược lại, một số rễ có thể hướng hóa âm, tránh xa chất độc hại. Cơ chế này giúp cây tối ưu hóa việc hấp thụ chất dinh dưỡng, thích nghi với môi trường sống. Mỗi phát biểu sau đây là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Hướng hóa là phản ứng sinh trưởng của cây đối với các chất hóa học.", correct: true
                    },
                    {
                        text: "Tác nhân kích thích gây hướng hóa có thể là acid, kiềm, muối khoáng.", correct: true
                    },
                    {
                        text: "Hướng hóa âm là khi cơ quan của cây sinh trưởng hướng tới nguồn hóa chất.", correct: false
                    },
                    {
                        text: "Hướng hóa dương khi phản ứng sinh trưởng của cây tránh xa hóa chất.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-CUOTV-L2-001. Khi nói đến tính hướng trọng lực ở thực vật: Tính trọng lực ở thực vật là khả năng phản ứng sinh trưởng theo hướng của trọng lực, còn gọi là hướng trọng lực. Rễ cây có hướng trọng lực dương, mọc xuống đất để hút nước và khoáng, trong khi thân và cành có hướng trọng lực âm, mọc lên trên để tiếp nhận ánh sáng. Cơ chế này do auxin phân bố không đều, làm tế bào ở mặt dưới sinh trưởng chậm hơn ở rễ nhưng nhanh hơn ở thân, giúp cây thích nghi với môi trường. Mỗi phát biểu sau đây là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Hướng trọng lực là phản ứng của cây đối với trọng lực.", correct: true
                    },
                    {
                        text: "Đỉnh rễ hướng trọng lực dương, đỉnh thân hướng trọng lực âm.", correct: true
                    },
                    {
                        text: "Rễ cây hướng trọng lực dương, đâm sâu xuống đất giúp cây đứng vững.", correct: true
                    },
                    {
                        text: "Tế bào rễ cây mặt sáng ít auxin hơn tế bào mặt tối của rễ, mà nồng độ auxin tế bào rễ cao làm ức chế, nên tế bào phía tối sinh trưởng kéo dài tế bào nhanh hơn phía sáng.", correct: false
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB-CUOTV-L3-001. Người ta tiến hành một thí nghiệm như sau: <br/>Cây mầm 1: chiếu sáng từ một phía lên bao lá mầm. <br/>Cây mầm 2: cắt bỏ đỉnh ngọn, rồi chiếu sáng từ một phía. <br/>Cây mầm 3: che tối phần bao lá mầm, chiếu sáng từ một phía. <br/>Sau đó, để các cây sinh trưởng bình thường và quan sát hiện tượng. Mỗi nhận định sau đây là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Cây 1 ngọn cây cong về phía ánh sáng do tính hướng sáng.", correct: true
                    },
                    {
                        text: "Cây 2 ngọn cây vẫn mọc thẳng.", correct: true
                    },
                    {
                        text: "Cây 3 ngọn cây cong về phía ánh sáng do tính hướng sáng.", correct: false
                    },
                    {
                        text: "Đỉnh ngọn là nơi tiếp nhận kích thích ánh sáng gây phản ứng hướng sáng ở ngọn cây.", correct: true
                    }
                ]
            },
        ]
    },
    tfCUODV: {
        level1: [
            {
                question: "DB-CUOĐV-L1-001. Hình sau mô tả quá trình truyền tin qua synapse thần kinh, mỗi nhận định sau đây là đúng hay sai về hình này?",
                image: "/media/Grade11/cacbuocttqsn.png",
                statements: [
                    {
                        text: "Giai đoạn (1) là giai đoạn ion Ca₂<sup>+</sup> đi qua kênh protein vào phần hậu synapse.", correct: false
                    },
                    {
                        text: "Số (2) là mô tả các túi synapse có chất trung gian hóa học có thể là acetylcholin.", correct: true
                    },
                    {
                        text: "Giai đoạn (3) mô tả chất trung gian hóa học được phóng thích qua khe synapse.", correct: true
                    },
                    {
                        text: "Giai đoạn (4) nếu không xảy ra thì tín hiệu thần kinh không thể truyền từ neuron này qua neuron khác.", correct: true
                    }
                ]
            },
            {
                question: "DB-CUOĐV-L1-002. Người ta làm thí nghiệm nuôi các chim non trong một vùng rộng lớn mà không có chim bố mẹ. Đến khi trưởng thành, các chim con cũng tha rác và cỏ về một chỗ nhưng chúng không làm được tổ. Mỗi phát biểu sau đây đúng hay sai?",

                statements: [
                    {
                        text: "Sự chăm sóc của con người đã làm mất bản năng làm tổ ở chim.", correct: false
                    },
                    {
                        text: "Tập tính làm tổ được hình thành qua quá trình học tập.", correct: false
                    },
                    {
                        text: "Tập tính làm tổ vừa mang tính bẩm sinh, vừa phải học tập.", correct: true
                    },
                    {
                        text: "Chỉ những cá thể đã qua sinh sản mới biết làm tổ.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-CUOĐV-L2-001. Khi bị kim châm vào ngón tay, ngón tay sẽ co lại. Hiện tượng này được mô tả là một cung phản xạ tự vệ, mỗi phát biểu dưới đây là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Bộ phận tiếp nhận là các tế bào thụ quan ở cơ.", correct: false
                    },
                    {
                        text: "Sợi cảm giác truyền từ bộ phận thụ quan đến các da ở ngón tay.", correct: false
                    },
                    {
                        text: "Bộ phận xử lí thông tin và quyết định hình thức và mức độ phản ứng là trung ương thần kinh, tủy sống.", correct: true
                    },
                    {
                        text: "Sợi vận động truyền từ tủy sống đến các cơ ở ngón tay.", correct: true
                    }
                ]
            },
            {
                question: "DB-CUOĐV-L2-002. Khi nói về tập tính sinh sản: Tập tính sinh sản là những hành vi giúp sinh vật tìm bạn đời, giao phối, bảo vệ trứng hoặc con non để duy trì nòi giống. Ở động vật, tập tính này có thể bao gồm ve vãn, xây tổ, chăm sóc con non hoặc di cư theo mùa để sinh sản. Ví dụ, chim công xòe đuôi thu hút bạn tình, cá hồi bơi ngược dòng đẻ trứng, hay sư tử bảo vệ con non khỏi kẻ săn mồi. Những tập tính này giúp tăng khả năng sống sót của thế hệ sau. Phát biểu nào sau đây đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Phần lớn là tập tính này là bẩm sinh, mang tính bản năng.", correct: true
                    },
                    {
                        text: "Tập tính này thường thể hiện dưới dạng một phản xạ.", correct: false
                    },
                    {
                        text: "Phản xạ khởi đầu là do kích thích của môi trường bên ngoài: thời tiết, ánh sáng, âm thanh, ...tác động vào các giác quan.", correct: true
                    },
                    {
                        text: "Phản xạ khởi đầu là do tác động của các hormone sinh dục gây nên hiện tượng chín sinh dục và chuẩn bị cho sự sinh sản.", correct: true
                    }
                ]
            },
            {
                question: "DB-CUOĐV-L2-003. Giẻ cùi lam <em>(Cyanocitta cristata)</em> là một loài chim thuộc họ quạ, là loài bản địa của Bắc Mỹ. Chúng sống ở khắp miền Đông và Trung Hoa Kỳ và miền Nam Canada, những cá thể sống ở miền Tây có thể di cư. Loài này sinh sản trong các khu rừng rụng lá và rừng tùng bách, và thường gần các khu dân cư. Loài này thường nôn mửa ngay lập tức sau khi ăn phải các con bướm chúa có màu sắc rực rỡ. Sau những kinh nghiệm như vậy, giẻ cùi lam tránh tấn công bướm chúa và những con đom đóm trông tương tự với bướm. Mỗi nhận định sau là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Hình thức học tập quen nhờn ở động vật đã được mô tả trong ví dụ trên.", correct: false
                    },
                    {
                        text: "Có sự liên kết giữa thị giác, vị giác trong hình thức học tập này ở chim giẻ cùi lam.", correct: false
                    },
                    {
                        text: "Hành vi này ở động vật gọi là tập tính in vết.", correct: false
                    },
                    {
                        text: "Hình thức học tập này chỉ có ở động vật có hệ thần kinh phát triển.", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB-CUOĐV-L3-001. Hình ảnh mô tả hệ cung phản xạ của người khi tay chạm vào cây xương rồng, mỗi mệnh đề sau là đúng hay sai?",
                image: "/media/Grade11/chamgaixr.png",
                statements: [
                    {
                        text: "Các số lần lượt là (1) Thụ quan đau ở da; (2) neuron cảm giác, (3) tủy sống, (4) neuron vận động.", correct: true
                    },
                    {
                        text: "Hệ thần kinh trung ương là não bộ, và các dây thần kinh là nơi xử lí thông tin, đưa ra quyết định trả lời kích thích, lưu giữ thông tin.", correct: false
                    },
                    {
                        text: "Hiện tượng co rút tay lại là phản xạ không điều kiện.", correct: true
                    },
                    {
                        text: "Tín hiệu thần kinh được dẫn truyền từ dây thân kinh ngoại biên đến cơ vân bằng synapse nhờ đó tay mới co rút lại.", correct: true
                    }
                ]
            },
            {
                question: "DB-CUOĐV-L3-002. Sự phân loại theo hình thức học tập của động vật ở các nhận định dưới đây là đúng hay sai?",

                statements: [
                    {
                        text: "Quen nhờn là hình thức học tập đơn giản nhất, thường gặp ở động vật có hệ thần kinh chưa phát triển.", correct: true
                    },
                    {
                        text: "In vết là hình thức học tập chỉ xảy ra ở động vật có vú trong giai đoạn trưởng thành.", correct: false
                    },
                    {
                        text: "Một con cá vàng thường không phản ứng khi có tiếng gõ vào thành bể.Sau một thời gian được cho ăn mỗi lần kèm theo tiếng gõ, cá bắt đầu bơi lên mặt nước ngay khi nghe tiếng gõ, dù chưa thấy thức ăn.Trong tình huống này, con cá vàng có hình thức học tập theo kiểu điều kiện hoá đáp ứng.", correct: true
                    },
                    {
                        text: "Một con khỉ con quan sát khỉ mẹ sử dụng đá để đập vỡ quả cứng lấy hạt ăn.Sau vài lần, khỉ con bắt chước hành vi tương tự để lấy thức ăn.Trong tình huống này, khỉ con có hình thức học tập theo kiểu thử sai.", correct: false
                    }
                ]
            },
        ]
    },
    tfKQSTVPT: {
        level1: [
            {
                question: "DB-KQSTVPTOSV-L1-001. Phát biểu về sự sinh trưởng ở cây cam, mỗi nhận định dưới đây là đúng hay sai?",

                statements: [
                    {
                        text: "Từ hạt nảy mầm biến đổi thành cây con.", correct: true
                    },
                    {
                        text: "Từ một quả cam thành hai quả cam.", correct: false
                    },
                    {
                        text: "Từ một cây con ban đầu thành cây trưởng thành.", correct: true
                    },
                    {
                        text: "Từ hạt thành hạt nảy mầm.", correct: true
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-KQSTVPTOSV-L2-001. Hình ảnh mô tả hai loài thực vật, mỗi nhận định sau là đúng hay sai khi nói về sự sinh trưởng của hai loài này?",
                image: "/media/Grade11/trego.png",
                statements: [
                    {
                        text: "Cây 1 là cây một lá mầm có sinh trưởng thứ cấp.", correct: false
                    },
                    {
                        text: "Cây 2 là cây hai lá mầm vừa sinh trưởng thứ cấp, vừa có sinh trưởng sơ cấp.", correct: true
                    },
                    {
                        text: "Sinh trưởng thứ cấp ở cây 2 tham gia vào quá trình tạo ra mạch rây và mạch gỗ.", correct: true
                    },
                    {
                        text: "Cây 2 có ba loại mô phân sinh đỉnh gồm: chồi ngọn, chồi bên và rễ.", correct: true
                    }
                ]
            },

        ],
        level3: [
            {
                question: "DB-KQSTVPTOSV-L3-001. Khi nói về sinh trưởng và phát triển của cây rừng: Sinh trưởng và phát triển của cây rừng là quá trình cây tăng kích thước, phân hóa mô và hoàn thiện cơ quan để thích nghi với môi trường. Sinh trưởng gồm sinh trưởng sơ cấp (tăng chiều dài nhờ mô phân sinh đỉnh) và sinh trưởng thứ cấp (tăng đường kính nhờ mô phân sinh bên). Phát triển gồm các giai đoạn từ nảy mầm, sinh trưởng, ra hoa, tạo quả đến lão hóa. Yếu tố ảnh hưởng đến quá trình này gồm ánh sáng, nước, dinh dưỡng, nhiệt độ và các chất điều hòa sinh trưởng. Mỗi phát biểu nào sau đây là đúng hay sai?",

                statements: [
                    {
                        text: "Sinh trưởng thường diễn ra vào ban ngày, phát triển thường diễn ra vào ban đêm.", correct: false
                    },
                    {
                        text: "Phát triển diễn ra chủ yếu ở giai đoạn cây còn non.", correct: false
                    },
                    {
                        text: "Sinh trưởng tích luỹ vật chất làm điều kiện để cây phát triển.", correct: true
                    },
                    {
                        text: "Phát triển là những biểu hiện cụ thể của quá trình sinh trưởng.", correct: false
                    }
                ]
            },
        ]
    },
    tfSTPTOTV: {
        level1: [
            {
                question: "DB-STVPTOTV-L1-001. Hình dưới mô tả sinh trưởng sơ cấp của cây thân gỗ. Mỗi nhận định dưới đây là đúng hay sai?",
                image: "/media/Grade11/ssscthango.png",
                statements: [
                    {
                        text: "(1) là biểu bì, (2) là vỏ.", correct: true
                    },
                    {
                        text: "(3) là mạch gỗ sơ cấp.", correct: false
                    },
                    {
                        text: "(5) là lõi.", correct: true
                    },
                    {
                        text: "(4) là mạch rây sơ cấp.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-STVPTOTV-L2-001. Hình ảnh mô tả cấu tạo hóa học của gibberillin (GA), khi nói về GA mỗi nhận định sau đây đúng hay sai?",
                image: "/media/Grade11/gibberellin.png",
                statements: [
                    {
                        text: "Tác dụng kích thích hay kìm hãm không phụ thuộc vào nồng độ.", correct: false
                    },
                    {
                        text: "Kích thích sinh trưởng theo chiều dài.", correct: true
                    },
                    {
                        text: "Là một trong hai thành phần của hormone ra hoa - florigen.", correct: true
                    },
                    {
                        text: "Trong phân tử có chứa nguyên tố nitrogen.", correct: false
                    }
                ]
            },

        ],
        level3: [
            {
                question: "DB-STVPTOTV-L3-001. Để nghiên cứu ảnh hưởng của hormone thực vật ảnh hưởng đến sự hình thành chồi ở mô sẹo trong nuôi cấy mô thực vật, người ta tiến hành nuôi mẫu cấy ống số (1) trên môi trường thạch dinh dưỡng có bổ sung hormone auxin và cytokinin, các ống nghiệm (2), (3), (4), (5) lần lượt là các kết quả khác nhau khi thay đổi hàm lượng giữa hai hormone auxin và cytokinin, mỗi nhận định sau đây là đúng hay sai khi nói về thí nghiệm này?",
                image: "/media/Grade11/ncmtebao.png",
                statements: [
                    {
                        text: "Ở ống (2) tỉ lệ auxin lớn hơn cytokinin dẫn đến xuất hiện mô sẹo.", correct: true
                    },
                    {
                        text: "Ở ống (3) cytokinin có lệ cao hơn auxin làm kích thích sự phát triển của rễ.", correct: true
                    },
                    {
                        text: "Ở ống (4) auxin có tỉ lệ cao hơn cytokinin kích thích sự phát triển của chồi bên và tạo sự phân hóa chồi.", correct: false
                    },
                    {
                        text: "Ở ống (5) không có mặt auxin và có một lượng nhỏ cytokinin dẫn đến không sinh trưởng.", correct: true
                    }
                ]
            },
            {
                question: "DB-STVPTOTV-L3-002. Xác định tính đúng, sai của các phát biểu dưới đây về sinh trưởng và phát triển ở thực vật.",

                statements: [
                    {
                        text: "Sinh trưởng của thực vật là quá trình tăng về kích thước, khối lượng cơ thể do tăng số lượng và kích thước tế bào.", correct: true
                    },
                    {
                        text: "Phát triển ở thực vật chỉ xảy ra khi có sự phân hóa tế bào và không liên quan đến sinh trưởng.", correct: false
                    },
                    {
                        text: "Một người trồng cây cảnh cắt ngọn cây dâm bụt để tạo dáng thấp và tán xòe rộng. Sau một thời gian, từ các nách lá mọc ra nhiều chồi bên phát triển thành cành mới. Hiện tượng này phản ánh: việc cắt ngọn kích thích mô phân sinh bên ở chồi nách hoạt động, tạo ra cành mới.", correct: true
                    },
                    {
                        text: "Một nông dân trồng hoa cúc quanh năm để bán. Vào mùa hè, ông sử dụng lưới đen che bớt ánh sáng mỗi ngày để hoa ra đúng dịp lễ. Hiện tượng này liên quan đến: quang chu kì – dùng tương quan độ dài thời gian chiếu sáng và trong tối để điều khiển thời gian ra hoa.", correct: true
                    }
                ]
            },
        ]
    },

    tfSTPTDV: {
        level1: [
            {
                question: "DB-STVPTOĐV-L1-001. Hình sau minh họa sơ đồ phát triển ở châu chấu, mỗi nhận định dưới đây là đúng hay sai?",
                image: "/media/Grade11/vdchauchau.png",
                statements: [
                    {
                        text: "Vòng đời của châu chấu là biến thái hoàn toàn.", correct: false
                    },
                    {
                        text: "Đây là kiểu phát triển gặp ở đa số các loài côn trùng như: châu chấu, cào cào, gián, tôm, ...", correct: true
                    },
                    {
                        text: "Sự khác biệt về cấu tạo và hình thái của ấu trùng giữa các lần lột xác kế tiếp nhau là không lớn.", correct: true
                    },
                    {
                        text: "Ấu trùng và châu chấu trưởng thành, trong ống tiêu hóa có đầy đủ các enzyme tiêu hóa protein, lipid, carbohydrate nhưng thức ăn của chúng lại không giống nhau.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-STVPTOĐV-L2-001. Thiếu folic acid (vitamin B9) gây ảnh hưởng đến con người như sau: folic acid (vitamin B9) rất quan trọng đối với con người, đặc biệt trong quá trình tạo máu, tổng hợp DNA và phát triển hệ thần kinh. Thiếu hụt có thể gây thiếu máu hồng cầu khổng lồ, mệt mỏi, giảm trí nhớ, đặc biệt nguy hiểm với phụ nữ mang thai vì có thể gây dị tật ống thần kinh ở thai nhi. Ngược lại, dư thừa có thể che giấu triệu chứng thiếu vitamin B12, gây tổn thương thần kinh. Mỗi nhận định sau là đúng hay sai?",

                statements: [
                    {
                        text: "Tăng nguy cơ xảy thai.", correct: false
                    },
                    {
                        text: "Tăng nguy cơ mắc dị tật bẩm sinh liên quan đến tim mạch.", correct: false
                    },
                    {
                        text: "Tăng nguy cơ khuyết tật về ống thần kinh, nứt đốt sống, thiếu máu não.", correct: true
                    },
                    {
                        text: "Tăng nguy cơ mắc dị tật bẩm sinh liên quan đến não và tủy sống của thai nhi.", correct: true
                    }
                ]
            },

        ],
        level3: [
            {
                question: "DB-STVPTOĐV-L3-001. Hai đồ thị sau đây mô tả sự biến động các hormone sinh dục ở trong máu của 2 người phụ nữ trưởng thành không bị mắc các bệnh về nội tiết (người A và người B). Hãy cho biết mỗi nhận định sau đây đúng hay sai?",
                image: "/media/Grade11/hormonethaiki.png",
                statements: [
                    {
                        text: "Đường (I) hormone estrogen, Đường (II) hormone progesterone.", correct: true
                    },
                    {
                        text: "Ở người A nồng độ 2 hormone tăng lên cao từ đầu cho đến đến cuối chu kì rụng trứng. Nguyên nhân là do uống thuốc tránh thai có chứa hormone estrogen và progesterone (loại 1 viên khẩn cấp).", correct: false
                    },
                    {
                        text: "Người B: là người mang thai nên nồng độ hai hormone estrogen và progesterone tăng dần từ đầu thai kì và đạt nồng độ cao ở cuối thai kì.", correct: true
                    },
                    {
                        text: "Khi nồng độ hai hormone tăng cao gây ức chế vùng dưới đồi và tuyến yên làm giảm tiết FSH, LH.", correct: true
                    }
                ]
            },
            {
                question: "DB-STVPTOĐV-L3-002. Hình dưới đây (hình A) miêu tả quá trình tiết insulin và cơ chế insulin làm tăng hấp thu glucose vào tế bào. Cơ chế này gồm bốn bước được biểu diễn bởi 4 số được đánh dấu tròn từ 1 đến 4. Bốn bệnh nhân E, G, G, H mỗi người bị rối loạn tại một bước tương ứng là bước 1, 2, 3, 4. Có hai test kiểm tra cho những bệnh nhân này:<p>- Test 1: tách tế bào cơ từ mỗi bệnh nhân và tỉ lệ phần tăm tế bào gắn với insulin ở các nồng độ insulin khác nhau được xác định (hình B).</p><p>- Test 2: mỗi bệnh nhân được tiêm một lượng insulin tương ứng với khối lượng cơ thể và nồng độ glucose trong máu của họ được đo tại các thời điểm khác nhau sau khi tiêm (hình C).</p><p>A - quá trình tiết insulin và cơ chế insulin làm tăng hấp thu glucose vào tế bào.</p><p>B - tỉ lệ phần tăm tế bào gắn với insulin ở các nồng độ insulin khác nhau.</p><p>C - nồng độ glucose trong huyết tương tại các thời điểm khác nhau.</p><p>Xác định mỗi câu sau là đúng hay sai?</p>",
                image: "/media/Grade11/dhdh.png",
                statements: [
                    {
                        text: "Kết quả của Test 1 của bệnh nhân G được chỉ ra ở đường 1.", correct: true
                    },
                    {
                        text: "Đường 2 và 3 tương ứng ghi kết quả của Test 1 và 2 của bệnh nhân F.", correct: true
                    },
                    {
                        text: "Đường 3 ghi kết quả kiểm tra của bệnh nhân E.", correct: false
                    },
                    {
                        text: "Đường 1 và 4 tương ứng ghi kết quả của Test 1 và 2 của bệnh nhân H.", correct: false
                    }
                ]
            },
            {
                question: "DB-STVPTOĐV-L3-003. Trong một thí nghiệm ở người, tiến hành tách các tế bào mô mỡ phân lập ở người khỏe mạnh (BT) và ba người bệnh khác nhau (BN1, BN2, BN3) bị các rối loạn khác nhau trong hoạt động sinh lí của insulin. Các kết quả về sự kết hợp của insulin trên màng tế bào, hoạt động của thụ thể insulin và sự hấp thu glucose vào tế bào của mỗi đối tượng được thể hiện trong bảng sau. Mỗi phát biểu dưới đây là Đúng hay Sai?",
                image: "/media/Grade11/benhinsulin.jpg",
                statements: [
                    {
                        text: "BN 1 có thể là người có miền ngoại bào của thụ thể insulin bị thay đổi.", correct: true
                    },
                    {
                        text: "BN1 có thể là người có tuyến tụy tiết không đủ insulin.", correct: false
                    },
                    {
                        text: "BN2 có thể là người có khiếm khuyết ở thụ thể insulin có miền nội bào bị mất.", correct: true
                    },
                    {
                        text: "BN 3 có thể là người có miền ngoại bào và nội bào của thụ thể insulin vẫn bình thường.", correct: false
                    }
                ]
            },
        ]
    },
    tfKQSSSV: {
        level1: [
            {
                question: "DB-KQSSSV-L1-001. Khi nói về sinh sản hữu tính: Sinh sản hữu tính là hình thức sinh sản có sự kết hợp giữa giao tử đực và giao tử cái để tạo ra hợp tử, phát triển thành cơ thể mới. Quá trình này gồm ba giai đoạn: hình thành giao tử, thụ tinh và phát triển hợp tử. Nhờ sự tái tổ hợp di truyền, sinh sản hữu tính giúp tạo ra thế hệ con có đa dạng di truyền, tăng khả năng thích nghi với môi trường và thúc đẩy tiến hóa của loài. Phát biểu nào đúng, phát biểu nào sai?",

                statements: [
                    {
                        text: "Sinh sản hữu tính cần sự kết hợp giữa giao tử đực và giao tử cái.", correct: true
                    },
                    {
                        text: "Sinh sản hữu tính không tạo ra tổ hợp gen mới.", correct: false
                    },
                    {
                        text: "Sinh sản hữu tính giúp sinh vật thích nghi với sự thay đổi của môi trường sống.", correct: true
                    },
                    {
                        text: "Sinh sản hữu tính không phổ biến bằng sinh sản vô tính.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-KQSSSV-L2-001. Khi nói về sinh sản vô tính ở thực vật: Sinh sản vô tính ở thực vật là hình thức sinh sản không có sự kết hợp giữa giao tử, con cái được tạo ra từ một phần cơ thể mẹ. Quá trình này diễn ra qua bào tử (rêu, dương xỉ) hoặc sinh sản sinh dưỡng (giâm, chiết, ghép, củ, thân rễ). Sinh sản vô tính giúp cây con giữ nguyên đặc tính di truyền của cây mẹ, phát triển nhanh và thích nghi tốt với môi trường ổn định. Phát biểu nào đúng, phát biểu nào sai?",

                statements: [
                    {
                        text: "Diễn ra thông qua các bộ phận như lá, thân, rễ.", correct: true
                    },
                    {
                        text: "Không cần sự thụ phấn hoặc thụ tinh.", correct: true
                    },
                    {
                        text: "Tạo ra các cá thể giống hệt nhau về mặt di truyền.", correct: true
                    },
                    {
                        text: "Luôn tạo ra các cá thể khác biệt hoàn toàn.", correct: false
                    }
                ]
            },

        ],
        level3: [
            {
                question: "DB-KQSSSV-L3-001. Khi nói về vai trò của sinh sản hữu tính: Sinh sản hữu tính giúp tạo ra sự đa dạng di truyền, tăng khả năng thích nghi với môi trường, góp phần vào tiến hóa của loài. Ngoài ra, nó còn giúp duy trì sự ổn định và phát triển quần thể, tạo ra thế hệ mới có đặc điểm tốt hơn, giúp loài tồn tại lâu dài. Phát biểu nào đúng, phát biểu nào sai?",

                statements: [
                    {
                        text: "Tạo ra tổ hợp gen đa dạng giúp thích nghi với môi trường.", correct: true
                    },
                    {
                        text: "Là hình thức sinh sản phổ biến ở tất cả các sinh vật.", correct: false
                    },
                    {
                        text: "Tạo ra các thế hệ con cháu mang đặc điểm của loài.", correct: true
                    },
                    {
                        text: "Không ảnh hưởng đến sự đa dạng sinh học.", correct: false
                    }
                ]
            },
        ]
    },
    tfSSOTV: {
        level1: [
            {
                question: "DB-KQSSSV-L1-001. Khi nói về quá trình sinh sản ở thực vật: Quá trình sinh sản ở thực vật gồm sinh sản vô tính và sinh sản hữu tính. Sinh sản vô tính tạo cây con từ một phần cơ thể mẹ mà không cần giao tử, phổ biến qua bào tử, sinh dưỡng hoặc nuôi cấy mô. Sinh sản hữu tính diễn ra qua thụ phấn, thụ tinh và hình thành hạt, giúp duy trì nòi giống và tạo ra sự đa dạng di truyền, đặc biệt ở thực vật có hoa. Mỗi nhận định sau đây là đúng hay sai?",

                statements: [
                    {
                        text: "Quả được hình thành từ đầu nhị.", correct: false
                    },
                    {
                        text: "Sinh sản bào tử tạo ra thế hệ mới từ bào tử được phát sinh do nguyên phân ở những thực vật có xen kẽ thế hệ thể bào tử thể và giao tử thể.", correct: false
                    },
                    {
                        text: "Tự thụ phấn là sự thụ phấn giữa hạt phấn với nhụy của cùng một hoa hay khác hoa cùng một cây.", correct: true
                    },
                    {
                        text: "Thụ phấn là quá trình vận chuyển hạt phấn từ nhị đến núm nhụy.", correct: true
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-KQSSSV-L2-001. Tomato giống cây lai giữa cà chua và khoai tây có thể được trồng ở ngoài vườn hay trong chậu vào mùa xuân và bắt đầu nhận được những trái cà chua đầu tiên trong thời gian gần đây. Cây gốc khoai tây, ngọn cà chua cho khoảng 500 trái nhờ gốc cây khỏe khoắn. Khi hết mùa, đào cây lên thì người trồng sẽ thu hoạch được những củ khoai tây tròn căng. Tomtato được tạo ra do Paul Hansord, Giám đốc công ty Thompson & Morgan (Anh) thực hiện. Cây Tomtato đã được tạo ra bằng một kĩ thuật trong nhân giống vô tính ở thực vật. Sử dụng dữ liệu trên hãy cho biết mỗi nhận định dưới đây đúng hay sai?",

                statements: [
                    {
                        text: "Kĩ thuật nhân giống vô tính của Paul Hansord là kĩ thuật giâm cành.", correct: true
                    },
                    {
                        text: "Cà chua và khoai tây cùng một họ có tên khoa học là Solanaceae nên rất tương thích cho việc ứng dụng kĩ thuật nhân bản vô tính.", correct: true
                    },
                    {
                        text: "Cây cà chua là cây lấy năng suất vì cho năng suất cao, trong khi đó khoai tây có hệ rễ khỏe, chống chịu điều kiện môi trường tốt.", correct: true
                    },
                    {
                        text: "Cây Tomato này không có sinh sản hữu tính.", correct: false
                    }
                ]
            },

        ],
        level3: [
            {
                question: "DB-KQSSSV-L3-001. Hình dưới mô tả kĩ thuật nhân giống vô tính của thực vật, mỗi nhận định sau đây là đúng hay sai khi nói về kĩ thuật này?",
                image: "/media/Grade11/ghepcay.png",
                statements: [
                    {
                        text: "Hình A mô tả kĩ thuật ghép cành, Hình B mô tả kĩ thuật ghép mắt.", correct: false
                    },
                    {
                        text: "Cây cho cành ghép và cây cho mắt ghép thường là cây có các tính trạng tốt, năng suất cao, chống chịu tốt với môi trường.", correct: true
                    },
                    {
                        text: "Nếu tiếp tục lấy cây 1 và cây 2 làm giống cho các lần ghép tiếp theo thì các cây con vẫn tiếp tục giữ được các tính trạng tốt của cây mẹ ban đầu.", correct: false
                    },
                    {
                        text: "Các bệnh trên cây mẹ, nhất là do virus có thể lây qua cây con qua nhiều thế hệ.", correct: true
                    }
                ]
            },
        ]
    },
    tfSSODV: {
        level1: [
            {
                question: "DB-SSOĐV-L1-001. ...",

                statements: [
                    {
                        text: "Ở lô Y, giai đoạn I có sinh khối thực vật lớn nhất và lượng khoáng thất thoát hằng năm là nhỏ nhất.", correct: true
                    },
                    {
                        text: "Ở lô Y, giai đoạn II có lượng khoáng thất thoát hằng năm tăng làm lượng khoáng trong đất giảm dần.", correct: true
                    },
                    {
                        text: "Ở lô Y, giai đoạn III xảy ra diễn thế nguyên sinh với sinh khối thực vật tăng dần.", correct: false
                    },
                    { text: "Nghiên cứu này cho thấy chặt phá rừng là có thể làm giảm sự thất thoát lượng khoáng trong đất.", correct: false }
                ]
            },

        ],
        level2: [
            {
                question: "DB-SSOĐV-L2-001. Một nữ thanh niên bị bệnh phải cắt bỏ hai buồng trứng. Việc cắt bỏ buồng trứng có thể sẽ gây ra ảnh hưởng, ảnh hưởng nào sau đây đúng hay sai?",

                statements: [
                    {
                        text: "Mất khả năng sinh con.", correct: true
                    },
                    {
                        text: "Chu kì kinh nguyệt không diễn ra.", correct: true
                    },
                    {
                        text: "Xương xốp dễ gây mắc bệnh loãng xương.", correct: true
                    },
                    {
                        text: "Các hormone CinRH, FSH, LH giảm mạnh.", correct: false
                    }
                ]
            },

        ],
        level3: [
            {
                question: "DB-SSOĐV-L3-001. Thuốc tránh thai khẩn cấp được sử dụng cho phụ nữ sau quan hệ tình dục không bảo vệ hoặc gặp sự cố trong việc sử dụng các biện pháp tránh thai khác. Bằng cách sử dụng thuốc tránh thai khẩn cấp trong vòng 3 ngày kể từ ngày quan hệ, bạn có thể giảm đáng kể khả năng có thai. Thuốc tránh thai có 2 loại: Thuốc tránh thai kết hợp: Là thuốc chứa dạng tổng hợp của 2 loại hormone estrogen và progestin; Thuốc tránh thai chỉ chứa progestin: Thuốc chỉ chứa hormone progestin mà không chứa estrogen, còn được gọi là minipill. Thuốc này có thể hữu dụng với trường hợp phụ nữ không thể sử dụng estrogen vì lí do sức khỏe hoặc nguyên nhân khác. Hình mô tả hiệu quả của thuốc tránh thai với thời gian sử dụng trong vòng 72h. Sử dụng dữ liệu trên hãy cho biết mỗi nhận định sau đây đúng hay sai?",
                image: "/media/Grade11/thuoctranhthai.png",
                statements: [
                    {
                        text: "Thời gian vàng hiệu quả khi sử dụng thuốc tránh thai khẩn cấp là trong vòng 24h sau khi quan hệ tình dục không an toàn.", correct: true
                    },
                    {
                        text: "Thuốc tránh thai khẩn cấp có chứa các hormone với liều lượng nhiều hơn thuốc tránh thai hằng ngày.", correct: true
                    },
                    {
                        text: "Cơ chế thuốc tránh thai khẩn cấp đó là sự ức chế liên hệ ngược.", correct: true
                    },
                    {
                        text: "Thuốc tránh thai khẩn cấp chỉ có hiệu quả khi trứng đã thụ tinh, nên khuyến cáo sử dụng thêm các biện pháp an toàn khác trong quan hệ tình dục như bao cao su.", correct: false
                    }
                ]
            },
        ]
    },
    tfMQHCQT: {
        level1: [
            {
                question: "DB-MSNNMQH-L1-001. Sinh học cơ thể nghiên cứu các đặc điểm hình thái, sinh lí và tập tính của sinh vật, giúp ứng dụng vào nhiều lĩnh vực. Trong lâm nghiệp, hiểu biết về đặc điểm sinh học của thực vật rừng giúp nghiên cứu viên bảo vệ và phát triển rừng bền vững. Trong chăn nuôi, sinh học cơ thể giúp kiểm soát dịch bệnh, nâng cao năng suất vật nuôi và tối ưu hóa chế độ dinh dưỡng. Ngoài ra, men vi sinh trong nuôi trồng thủy sản hỗ trợ tiêu hóa, tăng cường miễn dịch và cải thiện chất lượng nước. Mỗi nhận định nào đúng hay sai?",

                statements: [
                    {
                        text: "Nghiên cứu viên lâm nghiệp không cần hiểu biết về đặc điểm sinh học của thực vật rừng.", correct: false
                    },
                    {
                        text: "Sinh học cơ thể giúp con người kiểm soát dịch bệnh trong chăn nuôi.", correct: true
                    },
                    {
                        text: "Kĩ sư chăn nuôi cần áp dụng sinh học cơ thể để tối ưu hóa năng suất vật nuôi.", correct: true
                    },
                    {
                        text: "Sử dụng men vi sinh trong thủy sản là một ví dụ về ứng dụng sinh học cơ thể.", correct: true
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB-MSNNMQH-L2-001. Sinh học cơ thể nghiên cứu về cấu trúc, chức năng và hoạt động sống của sinh vật, giúp ứng dụng trong nông nghiệp, y học, bảo tồn sinh vật và nuôi trồng thủy sản. Công nghệ sinh học có vai trò quan trọng trong cải tạo giống cây trồng, tạo ra các giống năng suất cao, chống chịu tốt. Ngoài ra, bảo vệ động vật quý hiếm là một phần của sinh học cơ thể, giúp bảo tồn đa dạng sinh học. Trong y học, các kỹ thuật viên sẽ thực hiện chẩn đoán, điều trị và nghiên cứu y khoa. Mỗi nhận định sau là đúng hay sai?",

                statements: [
                    {
                        text: "Công nghệ sinh học không liên quan đến việc cải tạo giống cây trồng.", correct: false
                    },
                    {
                        text: "Bảo vệ động vật quý hiếm là một ứng dụng của sinh học cơ thể.", correct: true
                    },
                    {
                        text: "Sinh học cơ thể không có ứng dụng trong ngành nuôi trồng thủy sản.", correct: false
                    },
                    {
                        text: "Kĩ thuật viên y học cần sử dụng kiến thức về sinh học cơ thể trong công việc.", correct: true
                    }
                ]
            },

        ],
        level3: [
            {
                question: "DB-MSNNMQH-L3-001. Để tăng năng suất cây trồng và vật nuôi, cần áp dụng kỹ thuật chọn giống, cải thiện điều kiện sống và sử dụng công nghệ tiên tiến. Đối với cây trồng, cần bón phân hợp lí, tưới tiêu khoa học, phòng trừ sâu bệnh và chọn giống có năng suất cao. Với vật nuôi, cần cung cấp dinh dưỡng đầy đủ, chăm sóc tốt, phòng bệnh và ứng dụng công nghệ chăn nuôi hiện đại. Mỗi nhận định sau là đúng hay sai?",

                statements: [
                    {
                        text: "Để tăng năng suất cho cây trồng cần áp dụng các biện pháp kĩ thuật(bón phân, tưới nước, điều chỉnh nhiệt độ thích hợp, ...).", correct: true
                    },
                    {
                        text: "Để tăng năng suất cho vật nuôi cần học hỏi từ những người có vật nuôi đạt năng suất cao.", correct: true
                    },
                    {
                        text: "Công nghệ chế tạo cơ quan nhân tạo như tim, phổi, thận, da, xương, ... gọi là công nghệ nano.", correct: false
                    },
                    {
                        text: "Cải tiến trong quá trình nuôi trồng thủy sản nhờ áp dụng sinh học cơ thể là dùng mem vi sinh cho ao nuôi.", correct: false
                    }
                ]
            },
        ]
    },
    saKQTDCCHNL: {
        level1: [
            {
                question: "...",
                answer: "2"
            },



        ],
        level2: [
            {
                question: "...",
                answer: "3000"
            },



        ],
        level3: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "36"
            },


        ],
        level4: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "..."
            },


        ],
        level5: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "..."
            },


        ],
    },

    saTDNVK: {
        level1: [
            {
                question: "TB-TĐNVMK-L1-NT1-001. Nêu các vai trò của nước đối với thực vật.",
                answer: "<p>- Nước điều hòa nhiệt độ cơ thể.</p><p>Nước là dung môi hòa tan các chất trong cơ thể.</p><p>- Nước tham gia vào thành phần cấu tạo của tế bào.</p><p>- Nước đảm bảo độ nhớt chất nguyên sinh, độ bền vững của hệ thống keo.</p><p>- Nước là môi trường thuận lợi cho các phản ứng trao đổi chất và tham gia các phản ứng sinh hóa trong cơ thể.</p>"
            },
            {
                question: "TB-TĐNVMK-L1-NT2-002. Trình bày cơ chế hấp thụ nước ở rễ cây.",
                answer: "<p>- Cây hút được nước tự do và liên kết không chặt.</p><p>- Cây hút theo cơ chế thẩm thấu do sự chênh lệch áp suất thẩm thấu (từ nơi có áp suất thẩm thấu thấp → áp suất thẩm thấu cao hay từ nơi có thế nước cao → thế nước thấp hơn hay từ nơi có nồng độ nhược trương → ưu trương).</p>"
            },
            {
                question: "TB-TĐNVMK-L1-NT1-003. Nêu tên hai con đường vận chuyển nước từ đất vào mạch gỗ của rễ.",
                answer: "Con đường qua tế bào sống (symplast) và con đường qua thành tế bào và khe gian bào (apoplast)."
            },
            {
                question: "TB-TĐNVMK-L1-NT2-004. Nêu vai trò của đai Caspari.",
                answer: "Đai Caspari như một đập chắn nước, làm chuyển hướng dòng nước đi từ con đường gian bào sang con đường qua tế bào sống."
            },
            {
                question: "TB-TĐNVMK-L1-NT1-005. Kể tên các tác nhân có ảnh hưởng đến quá trình hấp thụ nước.",
                answer: "Áp suất thẩm thấu của dịch đất; pH của đất; Độ thoáng của đất; Nhiệt độ."
            },
            {
                question: "TB-TĐNVMK-L1-NT6-006. Hiện nay, cây giữ kỉ lục cao nhất thế giới thuộc loài tùng gỗ đỏ ven biển <em>(coastal redwood)</em> mang tên <em>Hyperion</em>. Cụ thể, cây tùng gỗ đỏ cao đến 115, 6m, vượt trội hơn cả công trình Nữ thần Tự do và Tháp đồng hồ Big Ben. Động lực nào mà nước trong cây di chuyển được theo chiều ngược với chiều của trọng lực từ rễ lên đỉnh của những cây gỗ cao như vậy?",
                answer: "Động lực dưới do lực đẩy áp suất rễ; Động lực trung gian do lực liên kết giữa các phân tử nước với nhau và liên kết giữa các phân tử nước với thành mạch; Động lực trên do lực hút của tán lá từ quá trình thoát hơi nước."
            },
            // Thêm các câu hỏi SA level 1 khác...
        ],
        level2: [
            {
                question: "TB-TĐNVMK-L2-001. Khi đo lượng nước thoát ra và lượng nước hút vào của 4 cây cà chua trong cùng một đơn vị thời gian thu được kết quả thể hiện trong biểu đồ. Theo lí thuyết, có mấy cây không bị héo?",
                image: "/media/Grade11/bdthoatnuoc.png",
                answer: "1"
            },
            {
                question: "TB-TĐNVMK-L2-NT4-002. Nêu những đặc điểm hình thái của rễ cây thích nghi với chức năng hấp thụ nước.",
                answer: "<p>- Bộ rễ phát triển rất mạnh về số lượng, kích thước và diện tích.</p><p>- Miền sinh trưởng: có thể sinh các rễ bên.</p><p>- Miền hấp thụ: mang nhiều lông hút (thành mỏng không có cuticle), có một không bào trung tâm lớn, có nhiều ti thể → tạo áp suất thẩm thấu lớn).</p><p>- Miền trưởng thành: nhóm các tế bào phân sinh làm cho rễ dài ra.</p><p>- Chóp rễ: che chở mô phân sinh tận cùng của rễ khỏi bị huỷ hoại.</p>"
            },
            {
                question: "TB-TĐNVMK-L2-NT5-003. Hãy so sánh hai con đường vận chuyển nước từ đất vào mạch gỗ của rễ cây.",
                answer: "<p>- Con đường qua tế bào sống: lọc sạch, vận chuyển ít nước.</p><p>- Con đường qua khe gian bào: lọc không sạch, vận chuyển nhiều nước.</p>"
            },
            {
                question: "TB-TĐNVMK-L2-NT4-004. Phân tích ảnh hưởng của các tác nhân đến quá trình hấp thụ nước ở rễ.",
                answer: "<p>+ Áp suất thẩm thấu của dịch đất: Nếu áp suất thẩm thấu của dịch đất cao hơn áp suất thẩm thấu của dịch tế bào làm lông hút không hấp thụ được nước và ion khoáng.</p><p>+ pH của đất: (quá acid hoặc quá kiềm) tế bào lông hút bị chết làm ảnh hưởng đến quá trình hấp thụ nước và ion khoáng.</p><p>+ Độ thoáng của đất: Đất thiếu oxygen ảnh hưởng đến quá trình hô hấp của rễ cây làm ảnh hưởng đến áp suất thẩm thấu của rễ dẫn tới ảnh hưởng đến quá trình hấp thụ nước và ion khoáng.</p><p>+ Nhiệt độ: Khi nhiệt độ giảm thì các phân tử chuyển động càng yếu → khả năng tạo gel tăng → sức cản của chất nguyên sinh tăng → Rễ cây hút nước giảm.</p>"
            },
            {
                question: "TB-TĐNVMK-L2-TH3-005. Hãy thiết kế thí nghiệm chứng minh rễ cây có vai trò quan trọng trong hấp thụ nước cho cây",
                answer: "Để chứng minh rễ cây hấp thụ nước, hãy so sánh hai cây cùng loại: một cây nguyên rễ đặt trong nước (cây A) và một cây bị cắt bỏ toàn bộ rễ đặt trong nước (cây B). Sau 2-3 ngày, cây A tươi tốt (hấp thụ nước), cây B héo úa (không hấp thụ được nước), chứng minh vai trò quan trọng của rễ."
            },
            {
                question: "TB-TĐNVMK-L2-NT6-005. Những vệ sĩ bờ biển như cây sú, vẹt, đước có khả năng sống được trên vùng ngập mặn. Vậy làm thế nào để các loài cây chịu mặn này có thể hút nước để sinh trưởng và phát triển được?",
                answer: "Không bào trong tế bào lông hút ở các loài cây chịu mặn, có áp suất thẩm thấu rất lớn (nồng độ dịch bào rất cao), hơn cả dịch đất."
            },
            {
                question: "TB-TĐNVMK-L2-VD1-006. Giải thích tác dụng của việc thường xuyên xới đất ở gốc cây, giúp cho đất tơi xốp. Hãy đề xuất các biện pháp kĩ thuật để giúp cây hút được nước dễ dàng hơn.",
                answer: "<p>- Xới đất là công việc làm cho lớp đất trên mặt luống và xung quanh vùng gốc cây được tơi xốp, thông thoáng, không bị dí chặt, có các tác dụng sau:</p><p>+ Xới đất làm cho lớp đất mặt quanh bộ rễ thông thoáng, tơi xốp, tạo điều kiện cho bộ rễ cây trồng phát triển thuận lợi, tăng khả năng hút chất dinh dưỡng và hút nước.</p><p>+ Xới đất góp phần tiêu diệt cỏ dại, hạn chế sự cạnh tranh về dinh dưỡng, nước, ánh sáng của cỏ dại đối với cây trồng.</p><p>+ Xới đất, phá váng khi cây trồng còn nhỏ giúp cho cây sinh trưởng, phát triển nhanh hơn.</p><p>+ Góp phần chuyển hóa nhanh, nhiều các chất dinh dưỡng ở tầng đất mặt để cung cấp cho cây.</p><p>+ Khi bón phân thúc cho các loại cây trồng phải kết hợp với việc xới đất, có tác dụng đảo trộn, vùi lấp kín phân bón; góp phần làm cho phân chuyển hóa nhanh cung cấp dinh dưỡng cho cây, đồng thời hạn chế được sự rửa trôi, xói mòn làm mất phân bón.</p><p>- Vun gốc cho cây là việc đưa một lớp đất tơi xốp lấp cao, kín vào gốc cây. Vun gốc cho cây có các tác dụng sau:</p><p>+ Vun gốc giúp cho cây trồng sinh trưởng phát triển thuận lợi, rễ cây ăn sâu vào đất để hút nước và dinh dưỡng.</p><p>+ Hạn chế hiện tượng cây bị nghiêng đổ khi còn giai đoạn còn non.</p><p>+ Giữ ẩm cho vùng đất để rễ cây hoạt động tốt.</p>"
            },
            {
                question: "TB-TĐNVMK-L2-VD1-007. Tại sao khi trồng cây trong chậu thì cây chậm lớn so với trồng cây trong đất vườn?",
                answer: "Khi ta trồng cây trong chậu, khoảng đất rất hẹp, rễ của cây không thể phát triển nhanh và lan rộng và đâm sâu như cây ở đất vườn, đất trong chậu kém tơi xốp và việc chăm bón cho đất cây trong chậu cũng khó khăn hơn đất vườn nên cây chậm lớn hơn."
            },
            {
                question: "TB-TĐNVMK-L2-VD1-008. Giải thích vì sao trong hệ thống trồng cây thủy canh, rễ được ngập hoàn toàn trong nước suốt trong chu trình sống của nó mà cây không héo và chết, trong khi trồng cây trong đất bị ngập nước lâu ngày thì cây bị chết?",
                answer: "<p>- Lí do chính khiến cây chết không phải do tưới quá nhiều nước mà là do thiếu oxygen. Cây cần oxygen để hô hấp và phần lớn oxygen được hấp thụ qua rễ. Cây ngập nước lâu ngày là do rễ không tiếp xúc với nguồn oxygen.</p><p>- Hệ thống trồng thủy canh phải giải quyết vấn đề này tùy thuộc vào loại hệ thống được sử dụng.Hoặc bằng cách cung cấp oxygen cho nước (bơm khí qua nước) hoặc cho phép một số rễ tiếp xúc với không khí hoặc bằng cách kiểm soát thời gian rễ ngâm trong dung dịch dinh dưỡng và thời gian tiếp xúc với không khí.</p>"
            },
            {
                question: "TB-TĐNVMK-L2-VD1-009. Mùa khô năm 2019 - 2020, Đồng bằng Sông Cửu Long phải hứng chịu một đợt hạn - mặn khốc liệt. Xâm nhập mặn sẽ tác động đến 10 / 13 tỉnh với tổng cộng 71 / 137 đơn vị cấp huyện, thị xã, thành phố trực thuộc ở khu vực Đồng bằng sông Cửu Long. Dự báo, thời gian tới, toàn vùng sẽ có thêm khoảng 332.000 ha lúa Đông - Xuân, 136.000 ha cây ăn quả khả năng bị ảnh hưởng do hạn mặn. Như vậy, hiện tượng xâm nhập mặn đã gây hại cho sự sinh trưởng của cây trồng. Vậy, làm thế nào để “giải độc” cho cây? Khi đọc đoạn thông tin vừa rồi, An và Minh tranh luận với nhau: An cho rằng: Không thế giải độc cho cây vì đa số cây trồng không sống được trên đất ngập mặn. Minh không đồng ý với An nên đã cho rằng, có thể giải độc cho cây trồng bị nhiễm mặn bằng cách rửa mặn gồm hệ thống kênh thoát nước mặn và kênh tưới nước ngọt. Theo em, ý kiến của bạn nào hợp lí ? Tại sao ?",
                answer: "An đúng khi cho rằng mặn gây hại nghiêm trọng, nhưng kết luận không thể giải độc là phiến diện. Thực tế, nhiều mô hình tại ĐBSCL đã chứng minh rằng khi có nước ngọt trở lại và áp dụng đúng kỹ thuật rửa mặn, đất và cây trồng hoàn toàn có thể phục hồi."
            },
            {
                question: "TB-TĐNVMK-L2-TH2-010. Qua những đêm ẩm ướt, vào buổi sáng thường có những giọt nước xuất hiện trên đầu tận cùng của các lá (đặc biệt, thường thấy ở lá cây một lá mầm, cây thân bụi, thân thảo). Nguyên nhân gây nào đã gây nên hiện tượng đó?",
                answer: "Lực đẩy áp suất rễ."
            },
            {
                question: "TB-TĐNVMK-L2-TH2-011. Nhà bác của Nam chuẩn bị xây nhà trên khu đất mới có nhiều loại cây, bác tiến hành dọn dẹp chặt ngang đoạn gần gốc của những cây này.Sau một thời gian, Nam quan sát thấy có nước đọng trên bề mặt vết cắt nhưng Nam không biết nguyên nhân nào gây ra. Hãy giải thích cho Nam hiểu về hiện tượng mà bạn ý đã quan sát được?",
                answer: "Lực đẩy áp suất rễ."
            },
            {
                question: "TB-TĐNVMK-L2-TH2-012. Tỉnh Sơn Đông (Trung Quốc) có cây táo sống mấy trăm năm, thân cây tuy rỗng tới mức một người vào trú mưa được mà cây vẫn ra quả! Vì sao một số cây cổ thụ rỗng thân mà cây vẫn sống được?",
                answer: "Thân cây mỗi năm một to ra, chất gỗ ở giữa thân do ngày càng khó được cung cấp oxygen và chất dinh dưỡng, có thể bị chết dần, phần lõi cây già trở nên vô tác dụng. Mô chết này nếu bị vi khuẩn xâm nhập hoặc nước mưa thấm vào lâu ngày sẽ mục nát, tạo nên lỗ rỗng. Trên một cây, số mạch dẫn nhiều vô kể, nên nếu chỉ một phần bị mất đi, việc vận chuyển nước không bị gián đoạn hoàn toàn, do đó cây già thân rỗng vẫn sinh trưởng như thường."
            },
            {
                question: "TB-TĐNVMK-L2-VD1-013. Nếu bạn mua các cành hoa ngoài chợ, tại sao người bán hoa lại khuyên nên cắt đầu cành hoa ngâm dưới nước và chuyển hoa đến ngay bình hoa trong khi đầu cắt vẫn đẫm nước?",
                answer: "Đẩm bảo dòng nước liên tục, duy trì sự liên kết giữa các phân tử nước với nhau và sự liên kết giữa các phân tử nước với thành mạch."
            },
        ],
        level3: [
            {
                question: "TB-TĐNVMK-L3-TH5-001. Hãy lập kế hoạch, tiến hành thí nghiệm chứng minh vai trò của dòng mạch gỗ và báo cáo kết quả thí nghiệm.",
                answer: "<p>- Chuẩn bị hai cành hoa hồng trắng và hai cốc nước, một cốc nước bình thường và một cốc nước nhỏ thêm mực (đỏ/ xanh) để tạo màu.Cắm mỗi cành hồng trắng vào một cốc nước. Sau khoảng 2 giờ, ta sẽ thấy cành hồng trắng trong cốc nước màu sẽ dần đổi màu gần như màu cốc nước (hơi đỏ hoặc hơi xanh), cành hồng trong cốc còn lại vẫn giữ nguyên màu trắng.</p><p>- Dùng dao nhọn cắt ngang cành hoa bị đổi màu, ta sẽ thấy có các chấm có màu đậm (đỏ / xanh). Quan sát vị trí và hình dang của chấm đó dưới kính lúp sẽ nhận thấy chúng là lát cắt ngang của mạch gỗ. Kết luận: mạch gỗ của thân vận chuyển nước và muối khoáng.</p>"
            },
            {
                question: "<p>TB-TĐNVMK-L3-VD2-002.  Theo https://infonet.vietnamnet.vn đưa tin: Một loạt cây xà cừ cổ thụ dọc đường Láng (Quận Đống Đa, Hà Nội) gần đây bị đẽo vỏ, điều này khiến dư luận không khỏi lo ngại. Theo đó, tất cả những cây từ số nhà 452 đến 954 dọc phố xuất hiện nhiều vết đẽo trên vỏ với đủ các hình dáng từ tròn cho đến vuông với kích thước khác nhau. Thậm chí có những cây, vết khoét sâu vào tận thân cây, để lộ ra cả lớp gỗ bên trong với kích thước 30 x 40 cm. Khi được hỏi thì những người làm việc này cho biết, đi lấy vỏ cây để chữa bệnh ngứa, ghẻ. Có người nói khoét vỏ để treo biển quảng cáo. Họ lấy công khai.</p><p>- Theo em việc làm trên gây những nguy hại gì cho sự sống của cây?</p><p>- Hãy đưa ra những lí lẽ để thuyết phục cho những người dân không nên khoét vỏ gỗ ở thân cây? Đề xuất các biện pháp khắc phục những chỗ vết bị khoét vỏ để bảo vệ sự sống cho cây?</p>",
                answer: "Cây có thể chết do mạch rây bị cắt đứt, không vận chuyển được chất dinh dưỡng tới các bộ phận của cây. Ngoài ra, vi sinh vật có thể xâm nhập làm hại cây. Giải pháp: sử dụng thuốc liền sẹo, tuyên truyền nâng cao nhận thức."
            },

        ],
        level4: [
            {
                question: "TB-TĐNVMK-L4-001. Giải thích tại sao khi bón nhiều phân hóa học thì cây bị héo.",
                answer: "Bón nhiều phân hóa học làm tăng nồng độ chất tan trong đất dẫn tới làm giảm thế nước của đất. Khi thế nước của đất thấp hơn thế nước của tế bào rễ thì rễ cây không hút được nước. Quá trình thoát hơi nước ở lá vẫn diễn ra trong khi quá trình hút nước ở rễ bị giảm hoặc rễ không hút được nước, làm cho cây bị mất nước dẫn tới cây héo."
            },
            {
                question: "TB-TĐNVMK-L4-002. Động lực nào giúp dòng nước và các ion khoáng di chuyển được từ rễ lên lá ở những cây gỗ cao lớn hàng chục mét?",

                answer: "Áp suất rễ - động lực đầu dưới. Lực hút do sự thoát hơi nước ở lá - động lực đầu trên. Lực liên kết giữa các phân tử nước với nhau và giữa phân tử nước với vách mạch gỗ."
            },
            {
                question: "TB-TĐNVMK-L4-003. Vì sao hiện tượng ứ giọt chỉ xảy ra ở những cây bụi thấp và ở những cây thân thảo?",

                answer: "Hiện tượng ứ giọt chỉ xảy ra ở cây thân bụi thấp và ở những cây thân thảo vì những cây này thân thấp nên: áp suất rễ đủ mạnh để đẩy nước từ rễ lên lá gây ra hiện tượng ứ giọt. Ở khoảng cách gần mặt đất, không khí dễ bị bão hòa hơi nước → ức chế sự bay hơi của nước từ lá ra môi trường → nước dễ bị ứ đọng trên lá. Ngoài ra ở lá cây thân thảo có thủy khổng → giữ giọt nước trên đầu lá."
            },
            {
                question: "TB-TĐNVMK-L4-004*. Cây xanh đã thích ứng như thế nào giúp giảm bớt sự mất nước do quá trình thoát hơi nước?",

                answer: "<p>Cây xanh đã có những đặc điểm thích ứng giúp giảm bớt sự mất nước do quá trình thoát hơi nước như sau:</p><p>- Cây trong môi trường khô hạn có lá nhỏ, cutin dày, khí khổng ít và tập trung ở mặt dưới lá tránh ánh nắng trực tiếp.</p><p>- Rụng lá vào mùa khô hoặc thân làm nhiệm vụ quang hợp.</p><p>- Khí khổng đóng vào ban ngày và mở vào ban đêm.</p><p>- Các khí khổng của lá ở vùng khô hạn được giấu kín và che phủ bằng lông tơ mịn tạo thành các túi chống lại sự bốc hơi nước tăng nhanh khi không khí chuyển động.</p>"
            },
            {
                question: "<p>TB-TĐNVMK-L4-005*. Một tế bào nhân tạo có màng thấm chọn lọc đựng 0.03 M saccharose và 0,02 M glucose đặt vào  trong 1 cốc đựng các dung dịch khác nhau: 0,01 M saccharose; 0,01 M glucose và 0,01 M fructose. Điều gì sẽ xảy ra?</p><p>a.Chất tan nào khuếch tán vào trong tế bào?</p><p>b.Chất tan nào khuếch tán ra ngoài tế bào?</p><p>c.Dung dịch nào là ưu trương so với dung dịch kia?</p><p>d.Nước sẽ di chuyển theo hướng nào?</p><p>e.Sau khi đặt tế bào vào cốc, tế bào nhân tạo có thay đổi kích thước không?</p>",

                answer: "<p>a. Fructozo khuếch tán vào trong.</p><p>b.Glucozo khuếch tán ra ngoài.</p><p>c. [dịch bào] là ưu trương so với môi trường.</p><p>d.Nước di chuyển từ ngoài vào trong tế bào.</p><p>e.Tế bào nhân tạo trương căng lên.</p>"
            },
            {
                question: "TB-TĐNVMK-L4-006*. Một  tế bào thực vật có áp suất thẩm thấu 1,9 atm và áp suất trương nước 0,7 atm đem ngâm vào các dung dịch đường có áp suất thẩm thấu (atm): 0,6; 0,8; 1,0; 1,2; 1,4; 1,6; Nêu những hiện tượng vận chuyển nước đối với tế bào trong các dung dịch nêu trên?",

                answer: "<p>Sức hút nước của tế bào thực vật : S = P - T = 1,9 - 0,7 = 1, 2 atm. Vì vậy, Xảy ra 3 trường hợp:</p><p>- TH 1: dung dịch đường có áp suất thẩm thấu = 1, 2: tế bào không hút nước, thể tích không thay đổi.</p><p>- TH 2: dung dịch đường có áp suất thẩm thấu < 1, 2: tế bào hút nước, thể tích tăng.</p><p>- TH 3: dung dịch có áp suất thẩm thấu > 1, 2: tế bào mất nước, co lại.</p>"
            },
            {
                question: "TB-TĐNVMK-L4-007*. Giải thích vì sao các loài cây trên cạn bị ngập úng lâu sẽ chết?",

                answer: "Cây trên cạn khi bị ngập úng, rễ thiếu oxygen, hô hấp kị khí sinh ra các sản phẩm độc hại làm tế bào lông hút chết và không hình thành được lông hút mới nên không hấp thụ được nước, cân bằng nước trong cây bị phá vỡ và cây chết."
            },
            {
                question: "TB-TĐNVMK-L4-008*. Nếu 1 ống mạch gỗ bị tắc, dòng nhựa nguyên trong ống đó có thể tiếp tục đi lên được không? Vì sao hiện tượng ứ giọt chỉ xảy ra ở cây thân bụi và thân thảo?",

                answer: "<p>Nước vẫn tiếp tục đi lên được bằng cách chuyển ngang qua các lỗ bên vào ống bên cạnh và tiếp tục đi lên trên.</p><p>Hiện tượng ứ giọt xảy ra khi nước được đẩy từ rễ lên lá, nhưng do không khí bị bão hòa, nước từ lá không thoát ra ngoài không khí nên ứ đọng thành giọt tại các mép lá.</p><p>Hiện tượng này chỉ xảy ở các cây bụi thấp hoăc cây thân thảo do các cây này thấp, không khí gần mặt đất thường bị bão hòa, mặt khác áp suất rễ đủ mạnh đẩy nước từ rễ lên lá, ứ thành giọt tại các mép lá.</p>"
            },
            {
                question: "TB-TĐNVMK-L4-009*. Trong điều kiện đồng ruộng, trên cùng một loại đất, người ta trồng lanh và lúa mì. Đã xác định: lanh bị héo khi đất có độ ẩm 15%, lúa mì là 18%. Sự khác nhau này có liên quan đến đặc điểm gì của cây?",

                answer: "Phụ thuộc vào khả năng hút nước của cây. Có thể cây lanh có khả năng thoát hơi nước tốt hơn, có bộ rễ lớn hơn, do đó có khả năng hấp thụ nước tốt hơn cây lúa mì."
            },
            {
                question: "TB-TĐNVMK-L4-010*. Người ta trồng cây trong 1 hộp kim loại. Khi cây lớn, người ta không tưới nước. Mặt trên hộp đậy nắp kín để nước không bị bốc hơi. Vậy khi nào cây héo? Lấy 5,16 g đất trong hộp sấy khô ở 100 độ C còn được 4,8 g. Xác định hệ số héo?",

                answer: "<p>- Cây sẽ héo khi không lấy được nước từ đất mặc dù nước trong đất vẫn còn, do nước liên kết với các phân tử keo đất và chủ yếu là do cây không thoát được nước nên động lực trên bằng không. Đây là hiện tượng hạn sinh lí.</p><p>- Hệ số héo chính là lượng nước còn lại trong đất khi cây bị héo.Hệ số héo = 5, 16 - 4, 8 = 0, 36 (g).</p>"
            },
            {
                question: "TB-TĐNVMK-L4-011*. Khi xác định hệ số héo, hình như tất cả thực vật cùng trồng trên 1 loại đất cho 1 kết quả như nhau, chúng không phụ thuộc vào giai đoạn phát triển của cây. Vậy giải thích điều này như thế nào?",

                answer: "Cây cần nước liên tục trong suốt quá trình sống của nó. Vấn đề là khả năng hút nước của cây có thắng được lực liên kết của nước trong đất hay không. Vì vậy, hệ số héo ít phụ thuộc vào loại cây mà phụ thuộc chủ yếu vào loại đất."
            },
            {
                question: "TB-TĐNVMK-L4-012*. Trong canh tác, để cây hút nước được dễ dàng cần chú ý những biện pháp kĩ thuật gì? Tại sao không nên tưới nước cho cây vào buổi trưa?",

                answer: "Hút nước chủ động của rễ cần tiêu thụ ATP. Sự tổng hợp và tiêu thụ ATP liên quan đến các quá trình sinh lí, đặc biệt là quá trình hô hấp. Nên có các biện pháp:<br/>-  Xới đất: đất thoáng khí, rễ hô hấp tốt hơn sẽ cung cấp nhiều năng lượng.<br/>- Làm cỏ: giảm sự cạnh tranh của cỏ.<br/>- Sục bùn: phá vỡ tầng oxy hóa khử của đất, hạn chế sự mất đạm của đất.<br/>Không nên tưới nước cho cây vào buổi trưa vì: <br/>- Buổi trưa, ánh sáng và nhiệt độ cao làm cây hô hấp mạnh và cần nhiều oxygen.Nếu tưới nước làm đất sẽ bị nén chặt nên cây không lấy được oxygen nên phải hô hấp kị khí, năng lượng giảm, đông thời sinhh ra các sản phẩm độc làm cây không hút được nước trong khi lá cây vẫn thoát nước mạnh.<br/>- Mặt khác, những giọt nước đọng lại trên lá như một thấu kính hấp thụ ánh sáng đốt nóng cây làm cây héo.<br/>- Nhiệt độ cao trên mặt đất làm nước tưới bốc thành hơi nóng làm héo lá."
            },
            {
                question: "TB-TĐNVMK-L4-013*. Sau cơn mưa dầm, quá trình thoát hơi nước của cây biến đổi như thế nào? Các cơ chế nào đã làm biến đổi quá trình thoát hơi nước của cây trong điều kiện trên?",

                answer: "Sau cơn mưa dầm, quá trình thoát hơi nước của cây giảm do:<br/>- Sau cơn mưa nhiệt độ giảm, độ ẩm không khí tăng lên.<br/>- Các tế bào biểu bì xung quanh khí khổng trương nước, tăng thể tích, ép lên các tế bào làm khe khí khổng khép lại bị động(phản ứng đóng thủy bị động)."
            },
            {
                question: "TB-TĐNVMK-L4-014*. Hai bình có thể tích như nhau, một bình chứa cát, một bình chứa đất sét có khối lượng như nhau. Cả hai bình đều rót nước cho đến khi bão hòa. Hỏi:<br/>a.Bình nào sẽ cung cấp cho cây nhiều nước hơn?<br/>b.Bình nào có nước dự trữ nhiều hơn?",

                answer: "<br/>a. Dựa theo hệ số héo, bình chứa cát cung cấp nước cho cây nhiều hơn vì khả năng giữ nước của cát kém, rất ít nước liên kết trong bình này.<br/>b.Bình chứa đất sét có nước dự trữ nhiều hơn vì nước liên kết với các keo đất lớn hơn nhưng nước này cây không sử dụng được."
            },
            {
                question: "TB-TĐNVMK-L4-015*. Khi nghiên cứu về cân bằng nước và vấn đề tưới nước hợp lí cho cây trồng.<br/>a.Người ta căn cứ vào áp suất thẩm thấu (P) để xác định cây chịu hạn và cây kém chịu hạn. Hãy nêu nguyên tắc xác định P.<br/>b.Thử nêu một vài phương pháp xác định khả năng thoát hơi nước của cây.<br/>c.Thử nêu một vài phương pháp xác định mật độ khí khổng ở hai mặt lá.",

                answer: "<br/>a. Áp suất thẩm thấu được xác định bằng công thức: P = R.T.C.i. Như vậy, để tính P ta phải xác định C. Đó là nồng độ dịch tế bào. Nguyên tắc xác định P chính là nguyên tắc xác định nồng độ dich tế bào. Nguyên tắc đó là: Không thể xác định trực tiếp nồng độ dịch tế bào mà phải xác định gián tiếp bằng cách so sánh nó với một dung dich đã biết nồng độ. Thường người ta dùng phương pháp co nguyên sinh và phương pháp tỉ trọng dung dịch.<br/>b.Có thể xác định khả năng thoát hơi nước của cây bằng phương pháp cân nhanh hoặc bằng phương pháp sử dụng giấy tẩm CoCl₂.Giấy tẩm CoCl₂ khi ướt có màu hồng, khi khô có màu xanh.Như vậy, khi giấy khô áp vào lá cây, theo thời gian, giấy sẽ chuyển màu hồng.Căn cứ vào thời gian chuyển từ màu xanh sang màu hồng của giấy, có thể xác định khả năng thoát hơi nước của cây.<br/>c.Có thể nêu hai phương pháp xác định mật độ khí khổng ở hai mặt lá:<br/>- Dùng một loại keo nhớt trong suốt phủ lên hai mặt lá một lớp mỏng.Khi lớp keo khô, bóc lớp màng keo ra khỏi lá, soi dưới kính hiển vi, ta sẽ thấy hình của các khí khổng in rõ trên lớp màng keo và có thể xác định được mật độ khí khổng ở mặt trên và mặt dưới lá, thậm chí có thể tính được số lượng khí khổng / mm < sup > 2</sup >.<br/>- Dùng phương pháp áp giấy CoCl < sub > 2</sub > vào mặt trên và mặt dưới lá, rồi tính thời gian làm hồng giấy, ta có thể xác định gián tiếp mật độ khí khổng.Bởi vì thoát hơi nước chủ yếu bằng con đường khí khổng."
            },
            {
                question: "TB-TĐNVMK-L4-016*. Khi nghiên cứu về cân bằng nước và vấn đề tưới nước hợp lí cho cây trồng.<br/>a.Người ta căn cứ vào áp suất thẩm thấu (P) để xác định cây chịu hạn và cây kém chịu hạn. Hãy nêu nguyên tắc xác định P.<br/>b.Thử nêu một vài phương pháp xác định khả năng thoát hơi nước của cây.<br/>c.Thử nêu một vài phương pháp xác định mật độ khí khổng ở hai mặt lá.",

                answer: "<br/>a. Khi tế bào bắt đầu hút nước thì sức căng T xuất hiện, tế bào tiếp tục hút nước thì T tăng dần.<br/>b.Tmax khi tế bào bão hòa nước và khi đó T=P.<br/>c.Khi tế bào mất nước à T giảm, T giảm đến 0 khi tế bào bắt đầu co nguyên sinh.<br/>d.Có, khi đó S = P + T tức S > P nên khi xảy ra hiện tượng xitori: tế bào mất nước một cách đột ngột, không bào co lại nhưng nguyên sinh chất không kịp tách rời khỏi thành tế bào làm thành tế bào lõm vào trong và T xuất hiện với chiều ngược lại, mang dấu âm.<br/>e. T chỉ có thể tăng khi tế bào nhận nước mà không thoát được nước nên T tăng trong các trường hợp sau:<br/>- Đưa cây vào trong bóng tối.<br/>- Bão hòa hơi nước trong không gian trồng cây.<br/>- Tăng hàm lượng AAB làm khí khổng đóng."
            },
            {
                question: "TB-TĐNVMK-L4-017*. Khi nghiên cứu áp suất thẩm thấu của dịch tế bào của một số loài cây người ta thu được số liệu sau:<br/>Rong đuôi chó: 3, 14 atm; Bèo hoa dâu: 3, 49 atm; Cây đậu leo: 10, 23 atm; Cây bí ngô: 9, 63 atm; Phi lao: 19, 68 atm; Cây sơn: 24,08 atm.<br/>a.Em có thể rút ra kết luận gì? Giải thích?<br/>b.Có thể sắp xếp các cây vào các nhóm sinh thái khác nhau như thế nào, tại sao có sự sắp xếp đó?",

                answer: "<br/>a. Kết luận:<br/>+ Áp suất thẩm thấu là một đại lượng biến đổi.<br/>+ Những nhóm cây sinh thái khác nhau thì có P khác nhau.<br/>+ Cây mọc ở đất khô cằn thì có áp suất thẩm thấu của dịch bào lớn, cây thủy sinh thì có áp suất thẩm thấu nhỏ.<br/>- Giải thích: ở những môi trường sinh thái khác nhau, thế nước trong đất khác nhau, cây muốn hút được nước thì phải tạo ra một tiềm năng thẩm thấu lớn hơn tiềm năng thẩm thấu trong đất (P dịch bào > P dịch đất). Vì ở môi trường nước, P môi trường nhỏ nên P dịch bào thấp, còn ở môi trường đất khô cằn, P dịch đất lớn nên P dịch bào lớn.<br/>b. Sắp xếp vào các nhóm sinh thái khác nhau:<br/>- Nhóm cây ẩm sinh: rong đuôi chó, bèo hoa dâu. <br/>- Nhóm cây trung sinh: bí ngô, đậu leo.<br/>- Nhóm cây hạn sinh: phi lao, sơn."
            },
            {
                question: "TB-TĐNVMK-L4-018*. Một cây thuộc loài thực vật ẩm sinh mọc trong đất có nồng độ muối cao, mặc dù đã được tưới nước nhưng cây vẫn bị héo.<br/>a.Cho biết 3 giá trị đo được về thế nước của cây trên là: - 5 atm, - 1 atm, - 8 atm. Hãy sắp xếp các giá trị trên tương ứng với thế nước ở lá, rễ và thân?<br/>b. Để cây không bị héo có thể sử dụng phương pháp nào trong các phương pháp sau là hiệu quả nhất ? Giải thích tại sao? Tăng độ ẩm không khí; Tưới nước tiếp tục cho cây; Phủ một lớp sáp trên bề mặt lá; Đưa cây vào bóng râm.",

                answer: "<br/>a. Nước đi từ nơi có thế nước cao đến nơi có thế nước thấp, cây đang bị héo nên thế nước ở rễ, thân và lá lần lượt là: -8; -5; -1.<br/>b.Sử dụng phương pháp tiếp tục tưới nước cho cây để tăng thế nước cho đất, rửa mặn."
            },
            {
                question: "TB-TĐNVMK-L4-019*. Vì sao khi khí khổng mở thì hơi nước liên tục thoát ra ngoài, còn carbon dioxide đi từ ngoài vào lá. Nêu phương pháp xác định cường độ thoát hơi nước bằng phương pháp cân nhanh.",

                answer: "<br/> Khi khí khổng mở, hơi nước liên tục thoát ra do chênh lệch nồng độ hơi nước trong buồng khí cao (bão hòa) với không khí có nồng độ hơi nước thấp (do ánh sáng, nhiệt độ, gió); CO₂ buồng dưới khí khổng trực tiếp cung cấp cho quang hợp nên nồng độ thấp hơn so với bên ngoài → CO₂ từ ngoài vào.<br/>- Xác định cường độ thoát hơi nước bằng phương pháp cân  nhanh:<br/>I = (P1 - P2).60/T.S (mg/h/dm2)"
            },
            {
                question: "TB-TĐNVMK-L4-020*. Trong các chất hữu cơ do quá trình quang hợp tạo ra, chất nào có vai trò chủ yếu và được xem là chất có hoạt tính thẩm thấu làm tăng áp suất thẩm thấu của tế bào hình hạt đậu? Nêu những biến đổi của tế bào hình hạt đậu khi ở ngoài sáng và khi lá thiếu nước?",

                answer: "<br/> - Ở ngoài sáng, CO₂ được sử dụng cho quá trình quang hợp → CO₂ giảm → pH tăng xúc tác enzim phosphorinase phân giải tinh bột thành đường làm tăng áp suất thẩm thấu nên tế bào hút nước và khí khổng mở.<br/>- Khi lá thiếu nước, AAB được tích lũy lại trong tế bào khí khổng làm ức chế tổng hợp amylase, ngừng thủy phân tinh bột thành đường nên giảm áp suất thẩm thấu, vì vậy khí khổng đóng lại."
            },
            {
                question: "TB-TĐNVMK-L4-021*. Giấy tẩm clorua coban khi ướt có màu hồng, khi khô có màu xanh sáng. Người ta ép giấy tẩm cloruacoban vào 2 mặt lá khoai lang, sau 15p thấy mặt dưới lá có màu hồng, trong khi mặt trên lá phải sau 3h mới có màu hồng. Giải thích kết quả thí nghiệm trên.",

                answer: "Khí khổng lá khoai lang phân bố chủ yếu ở mặt dưới, do đó quá trình thoát hơi nước ở mặt dưới lá mạnh hơn mặt trên lá rất nhiều."
            },
            {
                question: "TB-TĐNVMK-L4-022*. Một cây sống ở vùng đất mặn có áp suất thẩm thấu 10 atm. Để hút được nước đảm bảo cây sống bình thường trong điều kiện đất mặn vào mùa hè nhiệt độ 300C và vào mùa đông 150C, cây phải duy trì nồng độ dịch bào tối thiểu là bao nhiêu?",

                answer: "P = R.T.C.i > 10, từ đó tính C trong điều kiện nhiệt độ khác nhau. Trong đó, Hằng số tuyệt đối R = 0,082 (L.atm/mol.K); Nhiệt độ T (K); Nồng độ dung dịch C (mol/L); Hệ số điện li/Vant Hoff (glucose = 1; NaCl = 2)"
            },
            {
                question: "<p>TB-TĐNVMK-L4-023 [QG2016-1,5 điểm].</p><p>a. Hãy phân biệt hai con đường hấp thu nước ở rễ: con đường vô bào (apoplast) và con đường tế bào (symplast)</p><p>b. Đai caspari và lớp tế bào nội bì có vai trò gì trong sự vận chuyển nước và muối khoáng?</p>",

                answer: "<p>a. Phân biệt hai con đường vô bào và tế bào (kẻ bảng):</p><p>Con đường vô bào: Nước đi qua khoảng trống giữa thành tế bào với màng sinh chất, các khoảng gian bào đến lớp tế bào nội bì thì xuyên qua tế bào này để vào mạch gỗ của rễ; Tốc độ di chuyển của nước nhanh; Các chất khoáng hòa tan không được kiểm soát chặt chẽ.</p><p>Con đường tế bào: Nước đi qua tế bào chất, qua không bào, sợi lien bào, qua tế bào nội bì rồi vào mạch gỗ của rễ; Tốc độ di chuyển của nước chậm do gặp lực cản của keo chất nguyên sinh ưa nước và các chất tan khác; Các chất khoáng hòa tan được kiểm tra bằng tính thấm chọn lọc của màng sinh chất.</p><p>b. Vai trò: Đai caspari được cấu tạo bằng suberin, là chất không thấm nước nên ngăn không cho nước và các chất khoáng hòa tan đi qua phần gian bào. Do vậy, đai caspari cùng lớp tế bào nội bì kiểm soát các chất hòa tan và lượng nước đi vào mạch dẫn, ngăn không cho nước đi ngược trở lại.</p>"
            },
            {
                question: "<p>TB-TĐNVMK-L4-024.</p><p>a. Lấy một lớp tế bào biểu bì từ củ hành tím và ngâm vào dung dịch KNO₃ 10%. Sau vài phút, phần nguyên sinh chất bắt đầu tách dần khỏi thành tế bào và co lại, đó là hiện tượng gì? Giải thích. Khoảng không gian giữa thành tế bào và khối chất nguyên sinh đã bị co lại có chứa thành phần gì hay không? Tại sao?</p><p>b. Sự trao đổi chất của tế bào thực vật bị ảnh hưởng như thế nào khi không bào của tế bào đó bị thủng hay bị vỡ? Giải thích.</p>",

                answer: "<p>a. - Dung dịch muối KNO₃ 10% là dung dịch ưu trương đối với các tế bào thực vật, do đó khi cho các tế bào biểu bì vẩy hành tím vào dung dịch muối thì nước trong các tế bào vảy hành tím sẽ thẩm thấu ra dung dịch muối và gây hiện tượng co nguyên sinh.</p><p>- Thành tế bào thực vật dễ dàng cho nước và muối khoáng đi qua, trong khi màng sinh chất lại có tính thấm chọn lọc. Do đó các tế bào thực vật bị co nguyên sinh khi cho vào dung dịch muối KNO₃ 10%, khoảng trống giữa thành tế bào và khối chất nguyên sinh đã bị co lại sẽ chứa dung dịch muối KNO₃ 10%.</p><p>b.- Không bào của tế bào thực vật là bào quan dự trữ nước, muối khoáng, các sản phẩm của tế bào… Không bào tham gia vào điều hoà áp suất thẩm thấu, do đó giữ vai trò quan trọng trong mọi hoạt động trao đổi chất của tế bào thực vật.</p><p>- Khi không bào bị vỡ hay bị thủng dẫn đến thay đổi pH, không duy trì được áp suất thẩm thấu như bình thường.Đồng thời các loại muối khoáng, enzym và nhiều chất khác giải phóng ra từ không bào sẽ làm rối loạn các quá trình trao đổi chất dẫn đến làm chết tế bào.</p>"
            },
            {
                question: "TB-TĐNVMK-L4-025. a. Áp suất dương trong mạch rây (phloem) được hình thành như thế nào?<br />b.Ở một loài cây có rễ củ, khi ra hoa cây sử dụng tinh bột ở rễ củ thì áp suất dương thay đổi như thế nào trong phloem từ rễ củ đến hoa?",

                answer: "a.- Đường được tạo ra ở nơi nguồn, sau đó được vận chuyển chủ động vào phloem.<br />- Áp suất thẩm thấu trong phloem cao kéo nước từ xylem vào.<br />- Khi nước vào nhiều, áp suất trong lòng mạch rây tăng tạo thành áp suất dương đẩy dòng dịch đến nơi chứa.<br />b. Khi cây ra hoa, sử dụng đường từ thân củ thì áp suất dương lớn nhất ở phloem đầu gần thân củ và giảm dần về phía phloem gần với chồi hoa."
            },
            {
                question: "TB-TĐNVMK-L4-026. a. Ở thực vật, thế nào là cơ quan chứa? cơ quan nguồn? Theo em lá, củ là cơ quan chứa hay cơ quan nguồn?<br />b. Nêu những đặc điểm cấu tạo, hoạt động sinh lí của lông hút phù hợp với chức năng hấp thụ nước.",

                answer: "a. - Cơ quan nguồn là nơi sản xuất chất hữu cơ ( đường) hoặc nơi tạo ra đường nhờ sự phân giải tinh bột.<br />- Cơ quan chứa là nơi dự trữ hoặc sử dụng chất hữu cơ được mang đến từ nơi khác<br />- Lá cây tùy giai đoạn:<br />+ Lá đang lớn là cơ quan chứa<br />+ Lá đã trưởng thành được chiếu sáng đầy đủ là cơ quan nguồn<br />- Củ: tùy theo mùa:<br />+ Mùa hè là cơ quan chứa<br />+ Mùa xuân: là cơ quan nguồn mang đường đến các trồi đang sinh trưởng<br />b. - Thành tế bào mỏng, không thấm cuticle  nên dễ dàng cho nước đi qua.<br />- Chỉ có một không bào trung tâm lớn chiếm gần hết thể tích tế bào à điều hòa áp suất thẩm thấu, tạo lực hút nước.<br />- Hoạt động hô hấp luôn luôn cao nên áp suất thẩm thấu của tế bào lông hút rất lớn nên thường xuyên duy trì sức hút nước lớn."
            },
            {
                question: "TB-TĐNVMK-L4-027. a. Ánh sáng có ảnh hưởng như thế nào đến quá trình trao đổi nước ở thực vật?<br />b. Giải thích tại sao thế nước ở lá lại thấp hơn ở rễ?<br />c. So sánh sự hút nước ở rễ với sự hấp thu nước ở một thẩm thấu kế?",

                answer: "a. - Ánh sáng ảnh hưởng đến hút nước:<br />+ Có ánh sáng cây quang hợp cần có nước sẽ lấy nước từ rễ lên.<br />+ Ánh sáng mạnh tạo lực hút nước liên tục từ đất vào  rễ vào cây lên lá.<br />- Ánh sáng ảnh hưởng đến thoát nước.<br />+ Có ánh sáng lỗ khí mở nên lá thoát hơi nước.<br />+ Có ánh sáng thoát hơi nước tăng, ánh sáng tăng mạnh lỗ khí đóng thoát hơi nước giảm.<br />+ Ánh sáng cung cấp nhiệt cho các phân tử nước bay hơi.<br />b. Thế nước ở lá thấp hơn ở rễ bởi vì nồng độ chất tan trong lá lớn hơn trong tế bào rễ. Tế bào nhu mô có nồng độ chất hòa tan rất cao bởi nước nguyên chất bốc hơi ra ngoài trong quá trình thoát hơi nước. Tế bào rễ có thế nước cao hơn tế bào lá vì nó không bị mất nước tinh khiết.<br />c. * So sánh sự hút nước ở rễ với sự hấp thu nước ở một thẩm thấu kế (kẻ bảng):<br />- Giống nhau: Sức hút = áp suất thẩm thấu – áp suất trương nước. Sức hút diễn ra do sự sai biệt nồng độ hai bên màng thấm (theo thế nước).<br />Khác nhau:<br />Sự hút nước ở tế bào: <br />- Theo thế nước (có thể ngược građien nồng độ).<br />- Không phụ thuộc vào lỗ màng.<br />- Có tính chọn lọc.<br />- Sức hút nước dừng lại khi tế bào no nước dù dịch tế bào vẫn còn cao hơn ngoài môi trường. Tế bào không bị vỡ, khi nước đi ra không biến dạng. <br />Sự hút nước ở thẩm thấu kế: <br />- Theo thế nước(nồng độ thấp → cao).<br />- Phụ thuộc vào lỗ màng.<br />- Không có tính chọn lọc.<br />- Sự hút nước diễn ra đến lúc cân bằng nồng độ chất tan hai bên màng S = P, có thể làm màng bị vỡ, khi nước đi ra thì biến dạng."
            },
            {
                question: "TB-TĐNVMK-L4-028. Đôi khi người trồng táo ở Nhật Bản tạo một vết cắt hình xoắn ốc không gây chết xung quanh vỏ cây táo dự định sẽ loại bỏ sau mùa sinh trưởng. Cách làm này khiến cho quả táo ngọt hơn, tại sao?",

                answer: "Vết cắt theo vòng xoắn có tác dụng cản trở dòng dịch phloem đến các bể chứa của rễ. Do đó nhiều dịch phloem hơn có thể được vận chuyển từ nguồn ở lá đến các bể chứa ở quả làm cho chúng thơm ngọt hơn."
            },
            {
                question: "TB-TĐNVMK-L4-029. Nhỏ một giọt cồn , một giọt benzen lên hai vị trí khác nhau trên mặt lá cây vào các giờ : 5 giờ, 7 giờ, 10 giờ, 12 giờ, 15 giờ, 17 giờ. Nhận thấy: 5giờ: không có dấu vết gì; 7 giờ: có một vết trong ở chỗ nhỏ giọt benzen; 10 giờ: có hai vệt trong ở cả hai chỗ nhỏ giọt cồn và benzen; 12 giờ: Chỉ có một vết trong ở chỗ nhỏ giọt benzen; 15 giờ:  như 10 giờ; 17 giờ : như 5 giờ. Hãy cho biết thí nghiệm này dựa trên nguyên tắc nào và nhằm mục đích gì?",

                answer: "- Nguyên tắc của thí nghiệm này là dựa vào tính thấm khác nhau của các chất hữu cơ phân cực và không phân cực qua tế bào.<br />- Mục đích thí nghiệm là muốn tìm hiểu động thái hoạt động của khí khổng ở các cường độ ánh sáng khác nhau trong ngày."
            },
            {
                question: "TB-TĐNVMK-L4-030. a. Nếu ngâm 1 tế bào thực vật trong nước cất có thế chất tan là –0,7MPa và thế nước là 0MPa, thế áp suất của tế bào là bao nhiêu? Nếu cho tế bào này vào cốc không đậy nắp, một dung dịch có thế nước là -0,4MPa, thế áp suất của tế bào ở trạng thái cân bằng là bao nhiêu?<br />b. Điều gì sẽ xảy ra nếu bạn cho thể nguyên sinh thực vật vào nước cất? Giải thích?<br />c.Thành tế bào có cấu trúc phù hợp với chức năng như thế nào?",

                answer: "- Thế nước ψ (psi) – đơn vị đo MPa (mega pascan), 1 MPa ~ 10 atm.<br />- Nước nguyên chất có ψ = 0 MPa.Cả áp suất và nồng độ chất tan đều có thể tác động lên thế nước: ψ = ψs + ψp<br />(ψs: thế chất tan của dung dịch – luôn âm; ψp: thế áp suất  là áp suất vật lí lên dung dịch – có thể + hoặc -.<br />- Ta có: ψs = -0, 7 MPa; ψ= 0 MPa è ψp= +0, 7.<br />- Cho tế bào vào dd có ψ = -0, 4 MPa è - 0, 4 = -0, 7 + ψp => ψp = 0, 3.<br />b.Thể nguyên sinh (tế bào trần) sẽ vỡ tung vì tế bào chất có nhiều chất tan, nên nước sẽ xâm nhập liên tục vào thể nguyên sinh.<br />c. Thành tế bào được cấu trúc bởi các thành phần như sau:<br />* Bó vi sợi cellulose và xen giữa là các tấm calcium. Vì vậy thành tế bào có cấu trúc bền chắc phù hợp với việc bảo vệ tế bào khỏi các tác động cơ học, tránh ánh sáng trực tiếp, các tác nhân gây bệnh,…<br />* Giữa các bó sợi xenlulôzơ là các cầu nối hydrogen đảm bảo tính linh động của thành tế bào. Vì vậy tế bào có thể sinh trưởng, phân chia dưới tác dụng của hormone sinh trưởng.<br />* Thành tế bào có thể thấm thêm một số chất:<br />+ Lynhin → mô dẫn: bền chắc → thực hiện chức năng dẫn truyền.<br />+ Begin → nhu mô: chức năng chuyển hóa vật chất và năng lượng<br />+ Suberin → hóa bần: tạo chất nguyên sinh ở dạng gel làm tế bào xốp nhẹ thích nghi với môi trường.<br />* Thành tế bào chỉ có nước nên tế bào rất mềm → những cây lấy sợi đay gai và ta có thể ngâm chúng ở trong nước → sợi cellulose → nguyên liệu cho ngành dệt."
            },
            {
                question: "TB-TĐNVMK-L4-031. a. Nếu không có Aquaporin thì sẽ ảnh hưởng ntn lên khả năng của tế bào thực vật trong việc điều chỉnh các điều kiện thẩm thấu mới.<br />b.Giả định rằng một thể đột biến thiếu Aquaporin hoạt động có khối lượng rễ lớn gấp 3 lần khối lượng rễ cây loại hoang dại. Hãy giải thích?",

                answer: "- Các pr vận chuyển là aquaporin làm cho sự khuếch tán được tăng cường nhiều. Đây là các kênh chọn lọc rất phổ biến ở thực vật làm tăng tốc độ khuếch tán nước xuôi theo gradient thế nước.<br />- Tốc độ vận chuyển nước thông qua các pr này được điều chỉnh nhờ sự phosphorin hóa các pr aquaporin, mà các pr này có thể bị kích hoạt do tăng ion Ca2+ tế bào chất hoặc làm giảm pH tế bào chất.Aquaporin cũng có thể tăng cường sự hấp thu CO₂ ở tế bào thực vật.<br />Tế bào vẫn sẽ điều chỉnh các biến đổi trong môi trường thẩm thấu, nhưng các phản ứng này sẽ chậm hơn.Mặc dù aquaporin không ảnh hưởng lên gradient thế nước qua màng, chúng cho phép tiến hành các điều chỉnh thẩm thấu nhanh chóng hơn.<br />b. Khối lượng rễ lớn hơn giúp bù lại tính thấm nước thấp hơn của màng sinh chất."
            },
            {
                question: "TB-TĐNVMK-L4-032. a. Nhân tố nào có ảnh hưởng lên sự lưu thông bằng con đường hợp bào?<br />b. Cầu sinh chất khác với các liên kết hở như thế nào?<br />c. Nếu cây biến đổi di truyền không phản ứng với các protein truyền virus, liệu điều này có phải là phương thức tốt để ngăn chặn sự lan truyền bệnh, giải thích?",

                answer: "a (Campbell tr781). Điện thế giữa các tế bào, pH tế bào chất, cacium tế bào chất và các protein vận động đều có ảnh hưởng lên dòng thông tin qua symplast, như gây ra các biến đổi phát triển về số lượng cầu sinh chất.<br />b (Campbell tr781). Các cầu sinh chất không giống như các mối nối hở, có khả năng truyền ARN, protein và virus từ tế bào này đến tế bào khác.<br />c. Mặc dù phương thức này sẽ ngăn cản sự phát tán virus gây bệnh ra toàn cây, nhưng nó cũng có tác động nghiêm trọng lên sự phát triển của cây."
            },
            {
                question: "TB-TĐNVMK-L4-033. Trong sự trao đổi nước ở cây xanh, sự thoát hơi nước chủ yếu diễn ra ở khí khổng. Nêu cơ chế đóng - mở khí khổng vào ban ngày của cây xanh và ý nghĩa của sự đóng - mở này trong hoạt động sống của cây.",

                answer: "* Về cơ chế:<br />- Khí khổng mở do quang mở chủ động: ban ngày(khi có ánh sáng), ánh sáng tác động vào lục lạp hình thành các chất hữu cơ tích luỹ trong không bào Þ tạo áp suất thẩm thấu, hấp thụ nước, làm mở khí khổng.<br />- Khí khổng đóng do thủy đóng chủ động: một phần hay toàn bộ tuỳ thuộc vào mức độ thiếu nước.<br />+ Sự thiếu nước có thể do: đất thiếu nước, vận chuyển nước trong mạch gỗ không kịp hoặc thoát hơi nước quá mạnh.<br />+ Sự thiếu nước còn do absisic acid hình thành ở rễ và ở lá kéo K+ ra khỏi tế bào khí khổng, gây mất nước làm khí khổng khép lại.<br />Khí khổng khép còn do ánh sáng quá mạnh vào ban trưa, gió, độ ẩm …<br />- Riêng ở thực vật CAM, ban ngày lỗ khí khổng đóng<br />*Về ý nghĩa: Đóng khí khổng là phản ứng tự vệ tránh tổn thương khi thiếu nước; mở khí khổng tạo sức hút kéo nhựa nguyên(dòng nước và chất khoáng) đi lên (thí sinh có thể viết: hơi nước thoát ra khi khí khổng mở và khí CO₂  liên tục đi vào dùng cho quang hợp)"
            },
            {
                question: "TB-TĐNVMK-L4-034. Nêu các lực giúp dòng nước trong mạch gỗ được vận chuyển liên tục từ rễ lên lá cây.",

                answer: "- Lực đẩy do áp suất rễ.<br />- Lực liên kết giữa các phân tử nước với nhau và với thành mạch gỗ.<br />- Lực hút do quá trình thoát hơi nước ở lá."
            },
            {
                question: "TB-TĐNVMK-L4-035. Nghiên cứu vai trò của các nguyên tố dinh dưỡng khoáng đối với sự sinh trưởng của một loài thực vật thân thảo ở cạn, sau 20 ngày theo dõi thí nghiệm, từ số liệu thu được người ta xây dựng đồ thị sau. Sự hấp thu ion nào bị ảnh hưởng mạnh khi lượng ATP do tế bào lông hút tạo ra giảm? Giải thích.",
                image: "/media/Grade11/ddkhoang.png",
                answer: "Kết quả chung: lá cây bị héo.<br />Giải thích kết quả:<br />- Chậu 1: Rễ bị ngập úng lâu ngày =>hô hấp của rễ bị ức chế, / vi sinh vật yếm khí hoạt động gây thối rễ => ức chế sự hút nước.<br />- Chậu 2: Tưới với lượng phân có nồng độ cao => môi trường có nồng độ chất tan cao hơn dịch bào => ức chế sự hút nước.<br />- Chậu 3:  Để ngoài nắng gắt => sự thoát hơi nước nhanh hơn hút nước => cây thiếu nước.<br />- Chậu 4: Để trong phòng lạnh => nhiệt độ thấp, độ nhớt chất nguyên sinh tăng => gây khó khăn cho sự chuyển dịch của nước => sự hút nước của rễ giảm."
            },
        ],
        level5: [
            {
                question: "TB-TĐNVMK-CW-001 (https://nhantri.top/Biologyexp/cwOTchuyenhoa.html). Trò chơi ô chữ về chuyển hóa vật chất và năng lượng.",
                answer: "Quản bào, cuticle, khe gian bào, protein, lông hút, khí khổng, tế bào, áp suất thẩm thấu, quang hợp, lục lạp."
            },

        ],
    },
    saQHOTV: {
        level1: [
            {
                question: "TB-QHOTV-L1-001. Trong số các loài thực vật sau: Lúa, cao lương, ngô, khoai, sắn, mía, xương rồng, dứa, đậu, thanh long. Có bao nhiêu loài thực vật C₃.",
                answer: "4"
            },
            // Thêm các câu hỏi SA Quang hợp ở thực vật level 1 khác...
        ],
        level2: [
            {
                question: "TB-QHOTV-L2-001. ...",
                answer: "..."
            },



            // Thêm các câu hỏi SA Quang hợp ở thực vật level 2...
        ],
        level3: [
            {
                question: "TB-QHOTV-L3-001. ...",
                answer: "..."
            },

        ],
        level4: [
            {
                question: "TB-QHOTV-HSG-001. Giải thích tại sao thực vật C₄ có năng suất cao hơn thực vật C₃ và CAM.",
                answer: "Sơ với TV C₄: TV C₄ không có hô hấp sáng, C₃ có hô hấp sáng còn → TV C₃ bị tiêu hao sản phẩm quang hợp → năng suất giảm khoảng 50% so với TV C₄. Ngoài ra, TV C₄ có điểm bão hòa ánh sáng cao hơn, hiệu quả quang hợp tốt hơn C₃. So với TV CAM: mặc dù TV CAM cũng không có hô hấp sáng nhưng khí khổng chỉ mở vào ban đêm (để hạn chế thoát nước), nên lượng CO₂ đi vào khí khổng cung cấp cho quang hợp cũng bị hạn chế → Khả năng đồng hóa CO₂ ở thực vật CAM yếu hơn so với thực vật C₃ và C₄ nên tốc độ sinh trưởng của cây rất chậm."
            },
            {
                question: "TB-QHOTV-HSG-002. Phân biệt pha tối ở thực vật C₃ và C₄ về: chất nhận CO₂ đầu tiên, sản phẩm ổn định đầu tiên, tiến trình, số loại tế bào tham gia cố định CO₂, năng suất sinh học.",
                answer: "Con đường C₃: Chất nhận CO₂ đầu tiên là Ribulose-1,5-biphosphate; Sản phẩm ổn định đầu tiên là chất 3C (3-PG); Tiến trình có một giai đoạn là chu trình Calvin; Số loại tế bào tham gia cố định CO₂ là 1 loại (TB mô giậu). Năng suất sinh học: Thấp hơn. Con đường C₄: Chất nhận CO₂ đầu tiên là PEP; Sản phẩm ổn định đầu tiên là chất 4C (Oxaloacetate); Tiến trình gồm 2 giai đoạn (chu trình C₄ và chu trình Calvin); Số loại tế bào tham gia cố định CO₂ là 2 loại (TB mô giậu; TB bao bó mạch); Năng suất sinh học cao hơn."
            },
            {
                question: "TB-QHOTV-HSG-003. Sử dụng nguồn <sup>14</sup>CO₂ để theo dõi sự xuất hiện của <sup>14</sup>C trong các hợp chất hữu cơ trong quá trình quang hợp xảy ra ở cây mía. Kết quả được thể hiện ở đồ thị dưới đây. Hãy xác định các đường 1, 2, 3, 4 trong đồ thị đã cho ứng với các hợp chất nào trong số các hợp chất sau: malic acid, tinh bột, saccharose, 3-Phosphoglycerate? Giải thích.",
                image: "/media/Grade11/chutrinhcayc4.png",
                answer: "1 là malic acid; 2 – 3 là Phosphoglycerate, 3 là saccharose, 4 là tinh bột. Mía là thực vật C₄ do đó quá trình cố định CO₂ trải qua hai giai đoạn: giai đoạn thứ nhất, chất nhận CO₂ đầu tiên là PEP nhờ sự xúc tác của enzyme PEP – cacboxylase tạo thành oxaloacetate sau đó chuyển thành malic acid. Từ malic acid, chất này lại phân giải tạo ra CO₂ trong tế bào bao bó mạch để CO₂ kết hợp với Ribulose-1,5-biphosphate tạo thành hợp chất bền là 3-phosphoglycerate. Từ 3-Phosphoglycerate chất này tiếp tục được chuyển thành AlPG và tạo thành đường saccarose, sau đó được chuyển đến các cơ quan tích trữ dưới dạng tinh bột."
            },
            {
                question: "TB-QHOTV-HSG-004. Sơ đồ sau mô tả một quá trình sinh lí diễn ra ở một nhóm thực vật tại hai thời điểm (I), (II). Hãy cho biết: <br />a. Các chất tương ứng với kí hiệu(1), (2), (3), (4) và thời điểm tương ứng với kí hiệu (I), (II).<br />b. Nhóm thực vật trên sống trong điều kiện ngoại cảnh như thế nào ? Chúng có những đặc điểm nào thích nghi với điều kiện ngoại cảnh?",
                image: "/media/Grade11/dienqhcam.png",
                answer: "a. 1. PEP; 2. OAA; 3. AM; 4. CO₂; I – Đêm; II – Ngày. <br />b. - Điều kiện ngoại cảnh: khí hậu khô và nóng.<br />- Thích nghi:<br />Cấu tạo:<br />+ Rễ cây ăn sâu, lan rộng tìm nước.<br />+ Thân mọng nước.<br />+ Lá biến thành gai.<br />Sinh lí.<br />+ Ban đêm: Khí khổng mở để hấp thụ CO₂. Lúc này nhiệt độ thấp và độ ẩm cao giúp giảm thiểu mất nước qua thoát hơi nước. CO₂ được cố định vào các acid hữu cơ (chủ yếu là malate) và dự trữ trong không bào.<br />+ Ban ngày: Khí khổng đóng hoàn toàn để tránh mất nước. Malate acid được giải phóng để cung cấp CO₂ cho chu trình Calvin thực hiện quang hợp dưới tác động của ánh sáng mặt trời."
            },
            {
                question: "TB-QHOTV-HSG-005. Lúa là loài thực vật phổ biến ở Việt Nam và một số quốc gia khác. Trong một nghiên cứu, người ta đã xác định mối tương quan giữa cường độ ánh sáng và vận tốc quang hợp ở cây lúa. Đường (---) dùng để phân chia các pha (1) và (2). Nếu tăng nồng độ CO₂ cung cấp cho cây lúa thì cường độ quang hợp ở mỗi pha thay đổi như thế nào? Giải thích.",
                image: "/media/Grade11/3305.png",
                answer: "Ở pha (1), nếu tăng nồng độ CO₂ cung cấp cho cây lúa thì cường độ quang hợp không thay đổi/thay đổi không đáng kể vì: Ở pha (1), khi cường độ ánh sáng tăng thì cường độ quang hợp cũng tăng lên → cường độ ánh sáng là nhân tố giới hạn cường độ quang hợp trong pha (1) → khi đó, năng lượng từ ánh sáng được tích lũy trong ATP và NADPH chưa đủ lớn để cố định toàn bộ lượng CO₂ cung cấp cho cây → tăng nồng độ CO₂ không làm thay đổi/ thay đổi không đáng kể đến cường độ quang hợp ở pha (1). Ở pha(2), nếu tăng nồng độ CO₂ cung cấp cho cây lúa thì cường độ quang hợp tăng lên so với giá trị thể hiện trong hình vì: Ở pha (2), dù cường độ ánh sáng tăng nhưng cường độ quang hợp không đổi → cường độ ánh sáng không phải nhân tố giới hạn cường độ quang hợp trong pha (2) mà là nồng độ CO₂ → khi đó, năng lượng từ ánh sáng được tích lũy trong ATP và NADPH đủ lớn (thậm chí là dư thừa) để cố định toàn bộ lượng CO₂ cung cấp cho cây → tăng nồng độ CO₂ sẽ làm tăng cường độ quang hợp của cây lúa."
            },
            {
                question: "TB-QHOTV-HSG-006. Lúa là loài thực vật phổ biến ở Việt Nam và một số quốc gia khác. Trong một nghiên cứu, người ta đã xác định mối tương quan giữa cường độ ánh sáng và vận tốc quang hợp ở cây lúa. Đường (---) dùng để phân chia các pha (1) và (2). Nếu tăng nồng độ CO₂ cung cấp cho cây lúa thì cường độ quang hợp ở mỗi pha thay đổi như thế nào? Giải thích.",

                answer: "Ở pha (1), nếu tăng nồng độ CO₂ cung cấp cho cây lúa thì cường độ quang hợp không thay đổi/thay đổi không đáng kể vì: Ở pha (1), khi cường độ ánh sáng tăng thì cường độ quang hợp cũng tăng lên → cường độ ánh sáng là nhân tố giới hạn cường độ quang hợp trong pha (1) → khi đó, năng lượng từ ánh sáng được tích lũy trong ATP và NADPH chưa đủ lớn để cố định toàn bộ lượng CO₂ cung cấp cho cây → tăng nồng độ CO₂ không làm thay đổi/ thay đổi không đáng kể đến cường độ quang hợp ở pha (1). Ở pha(2), nếu tăng nồng độ CO₂ cung cấp cho cây lúa thì cường độ quang hợp tăng lên so với giá trị thể hiện trong hình vì: Ở pha (2), dù cường độ ánh sáng tăng nhưng cường độ quang hợp không đổi → cường độ ánh sáng không phải nhân tố giới hạn cường độ quang hợp trong pha (2) mà là nồng độ CO₂ → khi đó, năng lượng từ ánh sáng được tích lũy trong ATP và NADPH đủ lớn (thậm chí là dư thừa) để cố định toàn bộ lượng CO₂ cung cấp cho cây → tăng nồng độ CO₂ sẽ làm tăng cường độ quang hợp của cây lúa."
            },
        ],
        level5: [
            {
                question: "TB-QHOTV-CW-001 (https://nhantri.top/Biologyexp/qhthaioxygen.html). Nghiên cứu thí nghiệm và chứng minh quá trình quang hợp tạo ra khí oxygen.",
                answer: "Chuẩn bị hai thí nghiệm giống nhau: Đặt cây rong đuôi chó trong ống nghiệm chứa đầy nước → Úp ngược ống nghiệm vào trong bình nước. Một thí nghiệm đặt cây trong ánh sáng, một thí nghiệm đặt ngoài sáng → Ngửa ống nghiệm lên và thử bằng tàn đóm → Ống để trong tối sẽ không có bọt khí và tàn đóm không bùng cháy còn ống để ngoài sáng sẽ có bọt khí và tàn đóm bùng cháy."
            },
            {
                question: "TB-QHOTV-CW-002 (https://nhantri.top/Biologyexp/qhmakestarch.html). Nghiên cứu thí nghiệm và chứng minh quá trình quang hợp tạo ra tinh bột.",
                answer: "Đặt cây trong bóng tối → Dán băng dính đen → Để cây trong ánh sáng → Ngắt lá và gỡ băng dính → Đun lá trong cồn → Rửa lá bằng nước ấm → Nhỏ iodine và quan sát → Nếu có tinh bột sẽ chuyển sang màu xanh đen."
            },
        ],

    },
    saHHOTV: {
        level1: [
            {
                question: "...",
                image: "/media/Grade12/lienketkt.png",
                answer: "..."
            },
            // Thêm các câu hỏi SA Hô hấp ở thực vật level 1 khác...
        ],
        level2: [
            {
                question: "...",
                answer: "..."
            },


        ],
        level3: [
            {
                question: "TB-QHOTV-L3-001. ...",
                image: "/media/Grade11/hohaphieukhicgd.png",
                answer: "..."
            },


        ],
        level4: [
            {
                question: "TB-QHOTV-L4-001. Hình dưới đây mô tả quá trình hô hấp nội bào khi môi trường có đủ oxygen. Hãy cho biết tên các cấu trúc từ 1 đến 4, các quá trình A, B, C.",
                image: "/media/Grade11/hohaphieukhicgd.png",
                answer: "A: Đường phân; B: Chu trình Krebs; C: Chuỗi chuyền điện tử hô hấp; 1: Glucose; 2: pyruvic acid; 3: NAPH; 4: FADH₂"
            },
            {
                question: "TB-QHOTV-L4-002. Trong các trường hợp không có oxygen hoặc màng ti thể bị thủng lỗ, hãy cho biết ATP có được tạo ra trong ti thể không? Giải thích.",

                answer: "Không có O₂, ATP sẽ không được tạo ra trong ti thể do không có O₂ là chất nhận electron cuối cùng ở chuỗi chuyền electron nên NADH và FADH2 sẽ không bị khử để cung cấp electron cho chuỗi chuyền electron → H+ không được bơm qua các phức hệ protein để ra xoang gian màng → cơ chế hóa thẩm không xảy ra → không sinh ra ATP theo cơ chế phosphoryl hóa oxygen hóa. NADH và FADH2 không bị khử sẽ không tạo thành NAD+ và FAD → không có nguyên liệu cho chu trình Krebs → không thể sinh ATP theo cơ chế phosphoryl cơ chất ở chất nền ti thể."
            },
            {
                question: "TB-QHOTV-L4-003. Viết phương trình tổng quát của quá trình hô hấp ở thực vật. Hô hấp ở thực vật chịu ảnh hưởng bởi các yếu tố ngoại cảnh nào?",

                answer: "- Phương trình hô hấp: C₆H₁₂O₆ + O₂ → CO₂ + H₂O + Năng lượng<br />- Các yếu tố ảnh hưởng: Nhiệt độ, nồng độ CO₂, nồng độ O₂, hàm lượng nước."
            },
            {
                question: "TB-QHOTV-L4-004. Để phát hiện hô hấp ở thực vật, một nhóm học sinh đã tiến hành thí nghiệm như sau: Dùng 4 bình cách nhiệt giống nhau đánh số thứ tự 1, 2, 3 và 4. Cả 4 bình đều đựng hạt của một giống lúa: bình 1 chứa 1kg hạt mới nhú mầm; bình 2 chứa 1kg hạt khô; bình 3 chứa 1kg hạt mới nhú mầm đã luộc chín; bình 4 chứa 0,5kg hạt mới nhú mầm. Đậy kín nắp mỗi bình rồi để trong 2 giờ. Biết rằng các điều kiện khác ở 4 bình là như nhau và phù hợp với thí nghiệm.<br />Theo lí thuyết, mỗi dự đoán nào sau đây là đúng hay sai về kết quả thí nghiệm? Giải thích.<br />I. Nhiệt độ trong 4 bình đều tăng.<br />II. Nhiệt độ trong bình 1 cao nhất.<br />III. Nồng độ O₂ trong bình 1 và bình 4 đều giảm.<br />IV. Nồng độ O₂ trong bình 3 tăng.",

                answer: "I.	Sai, bình 3 các hạt đã chết, không hô hấp nên nhiệt độ không tăng.<br />II. Đúng, hô hấp mạnh nhất, tăng nhiệt lớn nhất.<br />III. Đúng, vì các hạt nảy mầm hô hấp mạnh, sử dụng nhiều O₂.<br />IV. Sai, bình 3 các hạt đã chết, không hô hấp → nồng độ O₂ của bình 3 không đổi."
            },
        ],
        level5: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "..."
            },


        ],
    },
    saDDVTHDV: {
        level1: [
            {
                question: "TB-DDVTHOĐV-L1-001. Thế nào là tiêu hóa ở động vật?",
                answer: "Tiêu hóa là quá trình biến đổi các chất dinh dưỡng có trong thức ăn thành những chất đơn giản mà cơ thể hấp thụ được. Tiêu hóa ở động vật gồm: tiêu hóa nội bào (không bào tiêu hóa) và tiêu hóa ngoại bào (túi tiêu hóa, ống tiêu hóa)."
            },
            {
                question: "TB-DDVTHOĐV-L1-002. Khái niệm hấp thụ dinh dưỡng là gì?",
                answer: "Hấp thụ chất dinh dưỡng là quá trình các chất dinh dưỡng đi ra khỏi cơ quan tiêu hoá và hệ tuần hoàn máu và hệ tuần hoàn bạch huyết."
            },
            {
                question: "TB-DDVTHOĐV-L1-003. Hấp thụ dinh dưỡng diễn ra chủ yếu ở đâu?",
                answer: "Hấp thụ dinh dưỡng diễn ra chủ yếu ở ruột non."
            },
            {
                question: "TB-DDVTHOĐV-L1-004. Kể tên một số chất được ruột non hấp thụ?",
                answer: "Các chất được hấp thụ như amino acid, đường đơn, acid béo, chất khoáng, nước, …"
            },
        ],
        level2: [
            {
                question: "TB-DDVTHOĐV-L1-001. Sự đồng hoá và sử dụng chất dinh dưỡng diễn ra  như thế nào?",
                answer: "Chất dinh dưỡng đã hấp thụ được hệ tuần hoàn vận chuyển đến các tế bào của cơ thể và được đồng hoá thành chất sống của cơ thể và dự trữ năng lương, cung cấp năng lượng cho tế bào hoạt động."
            },
            {
                question: "TB-DDVTHOĐV-L1-002. Tại sao cần xây dựng chế độ ăn uống khoa học?",
                answer: "Xây dựng chế độ ăn uống khoa học giúp cơ thể khoẻ mạnh, vóc dáng cân đối. Chế độ ăn uống khoa học là chế độ ăn uống có đủ năng lượng và đủ các chất mà cơ thể cần."
            },
            {
                question: "TB-DDVTHOĐV-L1-003. Tại sao cần có chế độ ăn phù hợp với mỗi lứa tuổi khác nhau?",
                answer: "Thức ăn là yếu tố ảnh hưởng rất mạnh lên sinh trưởng và phát triển ở sinh vật. Mỗi lứa tuổi có nhu cầu dinh dưỡng khác nhau đảm bảo cho quá trình sinh trưởng, phát triển diễn ra bình thường."
            },
            {
                question: "TB-DDVTHOĐV-L1-004. Tại sao cần sử dụng các thực phẩn sạch trong đời sống?",
                answer: "Thực phẩn sạch cung cấp các chất dinh dưỡng cần thiết cho cơ thể, tạo điều kiện cho sự tồn tại và phát triển của cơ thể, an toàn cho người sử dụng, tránh được các bệnh do tác nhân sinh học, hoá học, vật lí, trong thức ăn gây ra."
            },


        ],
        level3: [
            {
                question: "TB-DDVTHOĐV-L3-001. Cần áp dụng chế độ ăn uống như thế nào để đảm bảo đủ chất dinh dưỡng cho cơ thể?",
                answer: "Để đảm bảo đủ chất dinh dưỡng cho cơ thể, cần áp dụng một chế độ ăn uống khoa học: đủ năng lượng và đủ các chất mà cơ thể cần. Chế độ ăn uống đủ năng lượng đảm bảo cung cấp đủ năng lượng mà cơ thể cần theo độ tuổi, giới tính, trạng thái sinh lí(mang thai, cho con bú,…). Chế độ dinh dưỡng đủ các chất dinh dưỡng và khối lượng mỗi chất dinh dưỡng giúp cung cấp đủ 6 nhóm chất dinh dưỡng(carbohydrate, lipid, protein, vitamin, khoáng chất và nước) với tỉ lệ cân đối, thích hợp."
            },
            {
                question: "TB-DDVTHOĐV-L3-002. Tại sao cần có chế độ ăn phù hợp với mỗi lứa tuổi như trẻ em, phụ nữ mang thai, phụ nữ trong thời kì cho con bú?",
                answer: "Cần có chế độ ăn phù hợp với mỗi đối tượng vì: nhu cầu dinh dưỡng của từng người không giống nhau, tùy thuộc vào giới tính, lứa tuổi và trạng thái sinh lí của cơ thể: trẻ em cần nhiều năng lượng và các chất để cung cấp cho quá trình phát triển tầm vóc cơ thể, phụ nữ khi mang thời và cho con bú cũng cần nhiều năng lượng và các chất để đáp ứng đủ nhu cầu của cả cơ thể mẹ và sự phát triển của em bé, ...Do đó, cần xây dựng chế độ ăn uống khoa học để đảm bảo cho cơ thể sinh trưởng, phát triển và hoạt động bình thường."
            },
            {
                question: "TB-DDVTHOĐV-L3-003. Giải thích vì sao cơ thể người cần phải đa dạng thực phẩm trong chế độ ăn?",
                answer: "Cần phải đa dạng thực phẩm trong chế độ ăn vì mỗi loại thực phẩm chỉ chứa một số loại chất dinh dưỡng nhất định.Trong khi đó, cơ thể cần đầy đủ các loại chất dinh dưỡng với hàm lượng hợp lí để có thể sinh trưởng và phát triển bình thường.Do đó, cần phải đa dạng thực phẩm trong chế độ ăn để tránh nguy cơ thiếu hụt chất dinh dưỡng dẫn đến cơ thể sẽ không thể sinh trưởng và phát triển bình thường, thậm chí có thể mắc một số bệnh tật."
            },
            {
                question: "TB-DDVTHOĐV-L3-004. Vận dụng những hiểu biết về tiêu hóa, hãy đề xuất một số biện pháp giúp hệ tiêu hóa khỏe mạnh, hoạt động hiệu quả.",
                answer: "Một số biện pháp giúp hệ tiêu hóa khỏe mạnh, hoạt động hiệu quả: Vệ sinh răng miệng đúng cách sau khi ăn; Ăn uống hợp vệ sinh, tránh các tác nhân gây hại cho cơ quan tiêu hóa; Thiết lập khẩu phần ăn hợp lí để đảm bảo đủ dinh dưỡng và tránh cho các cơ quan tiêu hóa phải làm việc quá sức; Ăn chậm, nhai kĩ; ăn đúng giờ, đúng bữa, hợp khẩu vị; tạo bầu không khí vui vẻ, thoải mái khi ăn; sau khi ăn cần có thời gian nghỉ ngơi hợp lí để sự tiêu hóa đạt hiệu quả."
            },
            {
                question: "TB-DDVTHOĐV-L3-005. Tại sao mấy con gà lại ăn sỏi?",
                answer: "Gà là động vật bậc thấp nên dạ dày gà (mề gà) có khả năng co bóp kèm và gà cũng không nhai và không có răng. Vì thế phải ăn thêm sỏi để giúp nghiền nát thức ăn. Ngoài ra với gà mái chúng còn ăn sỏi, đá để bổ sung lượng caccium cấu tạo nên vỏ trứng. Có thể thấy một số gà mái nuôi nhốt sẽ tự ăn trứng sau khi đẻ vì thiếu caccium."
            },
            {
                question: "TB-DDVTHOĐV-L3-006. Viêm gan là tình trạng tổn thương nhu mô gan, khiến chức năng gan dần bị suy giảm. Tại sao người bị bệnh viêm gan cần hạn chế ăn các loại thức ăn có chứa hàm lượng lipid cao?",
                image: "/media/Grade11/3521.png",
                answer: "Gan có vai trò tạo ra mật giúp nhũ tương hóa lipid. Khi gan bị tổn thương, không tạo được mật và không tiêu hóa được thức ăn nhiều lipid. Vì vậy nên hạn chế ăn lipid."
            },
            {
                question: "TB-DDVTHOĐV-L3-007. Viêm gan là tình trạng tổn thương nhu mô gan, khiến chức năng gan dần bị suy giảm. Tại sao người bị bệnh viêm gan cần hạn chế ăn các loại thức ăn có chứa hàm lượng lipid cao?",

                answer: "Gan có vai trò tạo ra mật giúp nhũ tương hóa lipid. Khi gan bị tổn thương, không tạo được mật và không tiêu hóa được thức ăn nhiều lipid. Vì vậy nên hạn chế ăn lipid."
            },
        ],
        level4: [
            {
                question: "TB-DDVTHOĐV-L4-001. Trình bày cấu tạo của ruột non phù hợp với chức năng.",
                answer: "Ruột non là đoạn dài nhất của ống tiêu hóa, ở người ruột non dài 2,6 – 3m, rộng 4 cm gấp từ 2 lần chiều cao cơ thể → Diện tích bề mặt lớn → tăng hiệu quả tiêu hóa và hấp thụ chất dinh dưỡng. Thành ruột non được cấu tạo từ 2 lớp cơ trơn (cơ vòng và cơ dọc) → Có khả năng cử động (nhu động; phản nhu động; làn sóng,..) → giúp thức ăn thấm đều dịch tiêu hóa. Lớp niêm mạc của ruột non có các nếp gấp với các lông ruột (khoảng 2500 lông ruột/cm<sup>2</sup>) và lông cực nhỏ → Tổng diện tích bề mặt trong của ruột non đạt tới 250 – 300 m<sup>2</sup>.  Lớp niêm mạc ruột có các tế bào tiết dịch ruột: gồm đầy đủ các loại enzyme tiêu hóa tất cả các loại thức ăn → Tăng hiệu quả tiêu hóa thức ăn (tiêu hóa hóa học). Màng TB là màng bán thấm chọn lọc → Giúp cơ thể hấp thụ chất dinh dưỡng cần thiết. Có hệ thống thần kinh, mạch máu và mạch bạch huyết dày đặc, phân bố tới từng lông ruột → Tăng hiệu quả hấp thụ các chất dinh dưỡng; Có cơ chế điều hòa hấp thụ chất dinh dưỡng chặt chẽ."
            },
            {
                question: "TB-DDVTHOĐV-L4-002. Tiêu hóa hóa học diễn ra ở những bộ phận nào trong ống tiêu hóa ở người? Tiêu hóa hóa học ở bộ phận nào là quan trọng nhất? Giải thích?",
                answer: "- Tiêu hóa hóa học diễn ra ở miệng, dạ dày, ruột non.<br />- Tiêu hóa ở ruột non là quan trọng nhất.<br />- Giải thích: Tại ruột non có đầy đủ các loại enzym để phân giải 4 nhóm chất hữu cơ cần thiết thành các chất đơn giản mà cơ thể có thể hấp thụ được."
            },
            {
                question: "TB-DDVTHOĐV-L4-003. Cho biết độ dài ruột của 1 số động vật như sau : Trâu, bò : 55 - 60m, heo 22m, chó 7m, cừu 32m.<br />- Nhận xét về mối liên quan giữa thức ăn với độ dài ruột của mỗi loài?<br />Giải thích ý nghĩa của sự khác nhau đó.",
                answer: "Nhận xét<br />- Trâu, bò, cừu: là những động vật ăn cỏ, có ruột dài nhất.<br />- Heo ăn tạp có ruột dài trung bình.<br />- Chó là loài ăn thịt, có ruột ngắn nhất.<br />Ý nghĩa của sự khác nhau:<br />- ĐV ăn cỏ có ruột dài nhất vì thức ăn cứng, khó tiêu, và nghèo chất dinh dưỡng nên ruột dài sẽ giúp cho quá trình tiêu hóa và hấp thu được triệt để.<br />- ĐV ăn thịt: Thức ăn thịt thường mềm, dễ tiêu và giàu chất dinh dưỡng nên chỉ cần ruột ngắn cũng đủ cho quá trình tiêu hóa và hấp thụ hoàn toàn.Hơn nữa ruột ngắn còn làm giảm khối lượng cơ thể giúp dễ di chuyển khi săn mồi.<br />- Động vật ăn tạp là dạng trung gian giữa 2 nhóm trên."
            },
        ],
        level5: [
            {
                question: "TB-THOĐV-Khái niệm-001. Thực chất của hoạt động tiêu hóa là gì?",

                answer: "Hoạt động tiêu hóa thực chất là biến đổi thức ăn thành các chất dinh dưỡng mà cơ thể có thể hấp thụ được qua thành ruột và thải bỏ các chất thừa không thể hấp thụ được."
            },
            {
                question: "TB-THOĐV-Khái niệm-002. Hoạt động tiêu hóa diễn ra ở đâu?",

                answer: "Hoạt động tiêu hóa diễn ra ở ống tiêu hóa."
            },
            {
                question: "TB-THOĐV-Cấu tạo-003. Kể tên các bộ phận thuộc hệ tiêu hóa mà em biết.",

                answer: "Miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn, tuyến nước bọt, gan, túi mật, tụy."
            },
            {
                question: "TB-THOĐV-Cấu tạo-004. Điền tên các bộ phận vào hình sau sao cho phù hợp.",
                image: "/media/Grade11/dienhth.png",
                answer: "(1) mật; (2) trực tràng; (3) thực quản, (4) gan, (5) dạ dày, (6) tụy, (7) ruột non, (8) ruột già, (9) hậu môn."
            },
            {
                question: "TB-THOĐV-Biến đổi TĂ-005. Thức ăn sau khi được đưa vào miệng được biến đổi như thế nào trong ống tiêu hóa?",

                answer: "</br>- Ở khoang miệng: Nhờ hoạt động phối hợp của răng, lưỡi, các cơ môi và má cùng các tuyến nước bọt làm cho thức ăn đưa vào khoang miệng trở thành viên thức ăn mềm, nhuyễn, thấm đẫm nước bọt và dễ nuốt. Một phần tinh bột biến đổi thành đường maltose nhờ hoạt động của enzyme có trong tuyến nước bọt.</br>- Ở thực quản, thời gian thức ăn đi qua thực quản rất nhanh nên  có thể coi thức ăn  không được biến đổi gì.</br>- Ở dạ dày, viên thức ăn được trộn với dịch vị. Enzyme pepsin hoạt động phân cắt phân cắt phân tử protein (chuỗi dài gồm nhiều amino acid) thành  protein chuỗi ngắn gồm 3-10 amino acid (oligopeptide).</br>-	Ở ruột  non, thức ăn tự dạ dày xuống tá tràng (đoạn đầu của ruột non) được thấm đẫm dịch mật và dịch tụy, sau đó chúng được đẩy xuống phần tiếp theo của ruột, tại đây chúng được thấm thêm dịch ruột (dịch ruột được tiết ra từ lớp niêm mạc của ruột non). Muối mật trong dịch mật cùng các enzyme tiêu hóa trong dịch tụy và dịch ruột phối hợp hoạt động cắt nhỏ dần các đại phân tử thức ăn thành các phân tử chất dinh dưỡng. Các phân tử các chất dinh dưỡng: đường đơn, amino acid, acid béo và glycerin, ... có thể được hấp thụ qua thành ruột non vào máu để đi tới tất cả các tế bào của cơ thể. Những chất không được hấp thụ qua thành ruột non tiếp tục di chuyển xuống ruột già.</br>- Tại ruột già, nước tiếp tục được hấp thụ, phần chất bã còn lại trở nên rắn đặc hơn và bị vi khuẩn tại đây lên men thối rồi thành phân.Sự co bóp của các cơ ở hậu môn phối hợp với các cơ thành bụng giúp ta thải phân ra ngoài khi đi đại tiện."
            },
            {
                question: "TB-THOĐV-Biến đổi TĂ-006. Vì sao khi ta nhai cơm lâu trong miệng thấy có vị ngọt?",

                answer: "Vì tinh bột trong cơm đã chịu tác dụng của enzyme trong nước bọt và biến đổi một phần thành đường maltose, đường này đã tác động vào các gai vị giác trên lưỡi cho ta cảm giác ngọt."
            },
            {
                question: "TB-THOĐV-Biến đổi TĂ-007. Thành phần dịch vị gồm những chất gì? Những chất đó có nguồn gốc từ đâu?",

                answer: "Thành phần dịch vị gồm  nước, chất nhày, hydrochloric acid (HCl) và pepsinogen. Những chất này được tiết ra từ lớp niêm mạc dạ dày."
            },
            {
                question: "TB-THOĐV-Biến đổi TĂ-008. Loại thức ăn protein, glucide, lipid được biến đổi như thế nào ở trong khoang miệng, dạ dày và ruột non?",

                answer: "</br>- Ở khoang miệng: Nhờ hoạt động phối hợp của răng, lưỡi, các cơ môi và má cùng các tuyến nước bọt làm cho thức ăn đưa vào khoang miệng trở thành viên thức ăn mềm, nhuyễn, thấm đẫm nước bọt và dễ nuốt. Một phần tinh bột biến đổi thành đường maltose nhờ hoạt động của enzyme có trong tuyến nước bọt.</br>- Ở dạ dày, viên thức ăn được trộn với dịch vị. Enzyme pepsin hoạt động phân cắt phân cắt phân tử protein (chuỗi dài gồm nhiều amino acid) thành  protein chuỗi ngắn gồm 3-10 amino acid (oligopeptide).</br>-	Ở ruột  non, thức ăn tự dạ dày xuống tá tràng (đoạn đầu của ruột non) được thấm đẫm dịch mật và dịch tụy, sau đó chúng được đẩy xuống phần tiếp theo của ruột, tại đây chúng được thấm thêm dịch ruột (dịch ruột được tiết ra từ lớp niêm mạc của ruột non). Muối mật trong dịch mật cùng các enzim tiêu hóa trong dịch tụy và dịch ruột phối hợp hoạt động cắt nhỏ dần các đại phân tử thức ăn thành các phân tử chất dinh dưỡng. Các phân tử các chất dinh dưỡng: đường đơn, amino acid, acid béo và glycerin, ... có thể được hấp thụ qua thành ruột non vào máu để đi tới tất cả các tế bào của cơ thể. Những chất không được hấp thụ qua thành ruột non tiếp tục di chuyển xuống ruột già."
            },
            {
                question: "TB-THOĐV-Hấp thụ-009. Những phân tử các chất dinh dưỡng nào có thể được hấp thụ qua thành ruột non đi vào máu để rồi sau đó đi tới các tế bào của cơ thể?",

                answer: "Chất dinh dưỡng: đường đơn, amino acid, acid béo và glycerin, ... có thể được hấp thụ qua thành ruột non vào máu để đi tới tất cả các tế bào của cơ thể."
            },
            {
                question: "TB-THOĐV-Biến đổi TĂ-010. Vai trò chủ yếu của ruột già trong quá trình tiêu hóa của cơ thể người là gì?",

                answer: "Vai trò chủ yếu của ruột già là hấp thụ nước và thải phân."
            },
            {
                question: "TB-THOĐV-Vệ sinh-011. Kể tên một số bệnh thường gặp ở hệ tiêu hóa, nguyên nhân và hậu quả (hoàn thành bảng sau). Từ đó đưa ra các biện pháp phòng tránh.",
                image: "/media/Grade11/3516.png",
                answer: "Tác nhân: Vi khuẩn (Răng; Dạ dày; Ruột; Các tuyến tiêu hóa); giun sán (Ruột; Các tuyến tiêu hóa); ăn uống không đúng cách (Các cơ quan tiêu hóa; Hoạt động tiêu hóa; Hoạt động hấp thụ); khẩu phần ăn không hợp lí (Các cơ quan tiêu hóa; Hoạt động tiêu hóa; Hoạt động hấp thụ)."
            },
            {
                question: "TB-THOĐV-Vệ sinh-012. Các cơ quan và hoạt động của hệ tiêu hóa có thể bị ảnh hưởng bởi các tác nhân nào? Nêu các biện pháp bảo vệ hệ tiêu hóa khỏi tác nhân có hại và đảm bảo sự tiêu hóa có hiệu quả.",

                answer: "</br>- Các tác nhân có thể gây hại cho hệ tiêu hóa như: các vi sinh vật gây bệnh, các chất độc hại trong thức ăn đồ uống, ăn không đúng cách…</br>- Các biện pháp bảo vệ hệ tiêu hóa khỏi tác nhân có hại và đảm bảo sự tiêu hóa có hiệu quả: Cần hình thành các thói quen ăn uống hợp vệ sinh, ăn khẩu phần ăn hợp lí, ăn uống đúng cách và vệ sinh răng miệng sau khi ăn để bảo vệ hệ tiêu hóa tránh các tác nhân có hại và hoạt động tiêu hóa có hiệu quả."
            },
            {
                question: "TB-THOĐV-Vệ sinh-013. Khẩu phần là gì? Để xây dựng khẩu phần ăn uống hợp lí cần dựa trên những nguyên tắc nào?",

                answer: "</br>- Khẩu phần là lượng thức ăn cung cấp cho cơ thể trong một ngày.</br>- Nguyên tắc lập khẩu phần:</br>+	Đảm bảo lượng thức ăn phù hợp nhu cầu của từng đối tượng.</br>+	Đảm bảo cân đối thành phần các chất hữu cơ, cung cấp đủ muối khoáng và vitamin.</br>+ Đảm bảo cung cấp đủ năng lượng cho cơ thể."
            },
            {
                question: "TB-THOĐV-Vệ sinh-014. Thế nào là thực phẩm sạch và an toàn?",

                answer: "Thực phẩm sạch và an toàn là thực phẩm giữ được chất dinh dưỡng; được nuôi trồng, bảo quản và chế biến hợp vệ sinh, không bị nhiễm khuẩn, hóa chất, không gây ngộ độc hoặc gây hại lâu dài cho sức khỏe người sử dụng."
            },
            {
                question: "TB-THOĐV-Vệ sinh-015. Làm thế nào để thực hiện vệ sinh an toàn thực phẩm?",

                answer: "Để sử dụng vệ sinh an toàn thực phẩm cần:</br>+ Chọn thức ăn tươi, sạch, có giá trị dinh dưỡng, không có màu sắc và mùi vị lạ.</br>+ Dùng nước sạch để rửa sản phẩm, dụng cụ và để nấu ăn.</br>+ Nấu chín thức ăn, nấu xong nên ăn ngay, thức ăn chưa dùng hết phải bảo quản đúng cách."
            },
            {
                question: "TB-THOĐV-Luyện tập-016. Bạn nên lựa chọn thực đơn nào cho bữa ăn của mình? Giải thích.",
                image: "/media/Grade11/3517.png",
                answer: "Chọn thực đơn A vì có nhiều vitamin và chất xơ, ít chất béo."
            },
            {
                question: "TB-THOĐV-Luyện tập-017. Đánh dấu tích (✓) vào bảng sau để đưa ra các giải pháp bảo vệ hệ tiêu hóa.",
                image: "/media/Grade11/3518.png",
                answer: "Nên: 1; 2; 3; 5; 7; 8. Không nên: 4; 6."
            },
            {
                question: "TB-THOĐV-Luyện tập-018. Hoàn thành ô chữ (tìm ra ô chữ chìa khóa hàng dọc) với các câu hỏi hàng ngang sau:</br>(1) Cơ quan này tiết dịch tiêu hóa vào tá tràng trong đó có hormone insulin và glucagon.</br>(2) Bộ phận trong khoang miệng giúp nếm và đảo trộn thức ăn gọi là gì?</br>(3) Cơ quan tiết enzyme hỗ trợ tiêu hóa tinh bột trong miệng là gì?</br> (4) Phần dài nhất của ống tiêu hóa, nơi diễn ra hấp thu chất dinh dưỡng chủ yếu là gì?</br> (5) Ống dẫn thức ăn từ miệng xuống dạ dày gọi là gì?</br> (6) Hệ cơ quan có chức năng biến đổi thức ăn thành chất dinh dưỡng cơ thể hấp thụ được là gì?</br>(7) Cơ quan lớn trong ổ bụng, có vai trò tiết mật và giải độc là gì?",
                image: "/media/Grade11/3519.png",
                answer: "Hoạt động tiêu hóa diễn ra ở ống tiêu hóa."
            },
            {
                question: "TB-THOĐV-Luyện tập-019. Hoàn thành ô chữ (tìm ra ô chữ chìa khóa hàng dọc) với các câu hỏi hàng ngang sau:</br>Hàng 1 (13 chữ): Động vật nào chưa có cơ quan tiêu hoá? </br>Hàng 2 (11 chữ): Thức ăn được tiêu hoá hoá học nhờ yếu tố nào?</br>Hàng 3 (10 chữ): Ở Thuỷ tức, trên thành túi tiêu hoá có tế bào gì?</br>Hàng 4 (7 chữ): Nơi thải chất bã của động vật có ống tiêu hoá?</br>Hàng 5 (8 chữ): Ở người bộ phận nào của ống tiêu hoá không có tiêu hoá hoá học?</br>Hàng 6 (6 chữ): Ở ruột non tiêu hoá nào là chủ yếu?</br>Hàng 7 (8 chữ): Quá trình tiêu hoá ở túi tiêu hoá được gọi là gì?",
                image: "/media/Grade11/3520.png",
                answer: "1. Động vật đơn bào; 2. Dịch tiêu hóa; 3. Tế bào tuyến; 4. Hậu môn; 5. Thực quản; 6. Hóa học; 7. Ngoại bào."
            },
        ],
    },
    saHHODV: {
        level1: [
            {
                question: "TB-HHOĐV-L1-001. Với hình thức trao đổi khí qua bề mặt cơ thể, khí O₂ và CO₂ khuếch tán như thế nào? Ở các nhóm động vật nào?",
                answer: "Khí O₂ và CO₂ khuếch tán qua toàn bộ bề mặt cơ thể của các động vật. Ở các nhóm: Ruột khoang, Giun dẹp, Giun đốt, ếch,…"
            },
            {
                question: "TB-HHOĐV-L1-002. Mô tả hệ thống ống khí. Ống khí tận là nơi thực hiện quá trình gì? Các ống khí thông với bên ngoài qua bộ phận nào? Các nhóm động vật nào trao đổi khí bằng ống khí.",
                answer: "</br>- Hệ thống ống khí bao gồm các ống khí lớn phân nhánh thành các các ống khí nhỏ dần và ống khí nhỏ nhất là ống khí tận. Số lượng ống khí rất nhiều, tạo ra bề mặt trao đổi khí rất lớn với tế bào. Ống khí tận là nơi trao đổi khí O₂ và CO₂ với tế bào. Các ống khí thông với bên ngoài qua các lỗ thở. Lỗ thở có van đóng, mở điều tiết không khí ra, vào ống khí.</br>- Thông khí ở côn trùng là nhờ hoạt động của các cơ hô hấp làm thay đổi thể tích khoang thân, phối hợp với đóng, mở các van lỗ thở.</br>- Trao đổi khí bằng ống khí gặp ở côn trùng và một số chân khớp khác sống trên cạn."
            },
            {
                question: "TB-HHOĐV-L1-003. Trình bày cấu tạo mang? Đặc điểm cấu tạo này của mang có ý nghĩa gì? Hệ thống mao mạch trên phiến mang có chức năng? Thông khí ở cá xương là nhờ hoạt động của cơ quan nào?",
                answer: "</br>- Cá xương có một đôi mang. Mỗi mang được cấu tạo từ các cung mang, sợi mang và phiến mang. Đặc điểm cấu tạo này của mang tạo ra diện tích trao đổi khí rất lớn. Hệ thống mao mạch trên phiến mang là nơi trao đổi khí O₂ và C0₂ với dòng nước chảy qua phiến mang.</br>- Thông khí ở cá xương là nhờ hoạt động của các cơ hô hấp làm thay đổi thể tích khoang miệng và khoang mang, làm cho dòng nước giàu O₂ đi qua mang theo một chiều liên tục, không bị ngắt quãng."
            },
            {
                question: "TB-HHOĐV-L1-004. Trình bày cấu tạo của phổi. Thông khí ở phổi người là nhờ hoạt động của các cơ nào? Phổi chim có cấu tạo như thế nào? Phổi chim thông với hệ thống túi khí có tác dụng gì? Khi hít vào và khi thở ra không khí đi qua các ống khí của phổi như thế nào?",
                answer: "</br>- Phổi được tạo thành từ hàng triệu phế nang nên diện tích bề mặt trao đổi khí rất lớn. Phế nang có hệ thống mao mạch bao quanh dày đặc. Máu chảy trong các mao mạch trao đổi khí O₂ và CO₂ với dòng không khí ra, vào phế nang.</br>- Thông khí ở phổi người là nhờ hoạt động của các cơ hô hấp làm thay đổi thể tích lồng ngực và thể tích phổi.</br>- Phổi chim có cấu tạo và hoạt động khác so với phổi người và Thú. Phổi chim thông với hệ thống túi khí và không có phế nang, cả khi hít vào và khi thở ra đều có không khí giàu O₂ đi qua phổi theo một chiều, liên tục và không có khí cặn."
            },

        ],
        level2: [
            {
                question: "TB-HHOĐV-L2-001. Trình bày vai trò của quá trình hô hấp ở động vật.",
                answer: "Đối với động vật, hô hấp có những vai trò sau:</br>- Lấy O₂ từ môi trường sống cung cấp cho hô hấp tế bào, tạo năng lượng cho các hoạt động sống của cơ thể.</br>- Thải CO₂ sinh ra từ hô hấp tế bào vào môi trường, đảm bảo cân bằng môi trường trong cơ thể."
            },

        ],
        level3: [
            {
                question: "TB-HHOĐV-L3-001. Tại sao cá heo, cá voi sống trong nước nhưng phải thường xuyên nhô lên mặt nước để thở?",
                answer: "Cá heo, cá voi sống trong nước nhưng hô hấp bằng phổi nên phải thường xuyên nhô lên mặt nước để lấy khí oxygen duy trì sự sống."
            },
            {
                question: "TB-HHOĐV-L3-002. Ô nhiễm không khí và khói thuốc lá ảnh hưởng như thế nào đến hô hấp và sức khoẻ con người? Khói thuốc lá (những người hút trực tiếp và người hút thuốc thụ động ảnh hưởng như thế nào? Một số bệnh gây ra bởi thuốc lá đối với hệ hô hấp?",
                answer: "</br>- Ô nhiễm không khí có thể gây ảnh hưởng hô hấp cấp tính và mãn tính. Ở mức độ cấp tính, nó gây ra các triệu chứng như ho và thở khò khè. Trong điều kiện mãn tính, ô nhiễm không khí có thể dẫn đến bệnh hen suyễn, viêm phế quản mãn tính và bệnh phổi tắc nghẽn mãn tính. Mức độ ô nhiễm không khí cao có thể gây sẩy thai cũng như sinh non, rối loạn phổ tự kỉ hoặc hen suyễn ở trẻ em. Ngoài ra, ô nhiễm không khí còn khiến trẻ kém phát triển trí não, viêm phổi, xơ cứng động mạch và tăng nguy cơ đột quỵ.</br>Trong khói thuốc lá có chứa 1 chất gọi là: Nicotine khi vào cơ thể sẽ gây nên các thay đổi cấu trúc của niêm mạc phế quản dẫn đến tăng sinh các tuyến phế quản, các tế bào tiết nhầy và làm tê liệt lớp lông rung trong khí quản. Do đó ảnh hưởng nghiêm trọng đến hệ hô hấp.</br>- Khí CO trong khói thuốc chiếm chỗ của oxygen trong máu (hồng cầu) làm giảm hiệu quả hô hấp, nặng hơn có thể dẫn đến tử vong.</br>- Trong khói thuốc lá có nito oxit gây nên viêm xương khớp niêm mạc, cản trở trao đổi khí có thể gây chết ở liều cao.</br>- Một số bệnh gây ra bởi thuốc lá đối với hệ hô hấp: Viêm đường hô hấp trên(viêm họng); Viêm đường hô hấp dưới (viêm phế quản cấp); Nhiễm trùng đường hô hấp; Ảnh hưởng đến chức năng của phổi; Gây bệnh phổi tắc nghẽn mạn tính; Gây ung thư phổi; Gây bệnh hen suyễn."
            },
            {
                question: "TB-HHOĐV-L3-003. Cho biết ý nghĩa của việc xử phạt người hút thuốc lá ở nơi công cộng (cơ quan, trường học, bệnh viện,...) và cấm trẻ em dưới 16 tuổi hút thuốc lá.",
                answer: "+ Nơi công cộng công viên có nhiều người già trẻ em, trường học nhiều học sinh, bệnh viện có các bệnh nhân đang trong quá trình điều trị và nghỉ ngơi hoặc trẻ em sơ sinh nên hút thuốc ở các nơi công cộng như vậy không chỉ ảnh hưởng riêng cá nhân nào đó mà còn ảnh hưỡng mọi người xung quanh đặc biệt là trẻ em nếu hít phải khí CO và nicotin sẽ ảnh hưỡng đến hệ hô hấp làm tê liệt lớp lông, rung phế quản gây ung thư phổi , làm các bệnh hô hấp trầm trọng hơn.</br>+ Khói thuốc cũng có thể gây ô nhiễm không khí.</br>- Ý nghĩa: Bảo vệ mọi người thoát khỏi các bệnh về hệ hô hấp; Giảm thiểu ô nhiểm không khí."
            },
            {
                question: "TB-HHOĐV-L3-004. Vì sao tập thể dục sẽ mang lại lợi ích cho hô hấp?",
                answer: "Luyện tập thể dục, thể thao thường xuyên giúp hệ hô hấp khoẻ mạnh, hoạt động hiệu quả: Cơ hô hấp phát triển hơn (to hơn, săn chắc hơn, co khoẻ hơn)  tăng thể tích khí lưu thông (thể tích khí khi hít vào hoặc khi thở ra bình thường), tăng thông khí phổi/phút (thể tích khí lưu thông nhân với nhịp thở) và giảm nhịp thở."
            },
            {
                question: "TB-HHOĐV-L3-005. Tại sao khi nuôi ếch và giun đất, người nuôi phải giữ cho môi trường nuôi luôn ẩm ướt?",
                answer: "Khi nuôi ếch và giun đất, giữ cho môi trường nuôi luôn ẩm ướt là vô cùng quan trọng vì ếch và giun đất chủ yếu hô hấp qua da. Da của chúng cần ẩm để thực hiện khuyếch tán không khí dễ dàng. Nếu môi trường không đủ ẩm, da của ếch và giun đất sẽ khô, gây khó khăn cho việc thực hiện quá trình trao đổi khí qua da. Nếu khô da quá lâu, chúng không thể thực hiện được chức năng hô hấp qua da, dẫn đến bị ngưng thở và chết. Vì vậy, để đảm bảo sức khỏe và sự sống của ếch và giun đất, việc giữ cho môi trường nuôi luôn ẩm ướt là rất cần thiết."
            },
            {
                question: "TB-HHOĐV-L3-006. Tại sao nuôi tôm, cá với mật độ cao người ta thường dùng máy sục khí vào nước nuôi?",
                answer: "Người ta thường dùng máy dục khí vào nước nuôi tôm cá với mật độ cao để cung cấp oxygen cho tôm cá sống sót và phát triển tốt trong điều kiện môi trường khắc nghiệt. Mật độ cao gây ra sự cạnh tranh về oxy giữa tôm cá, do đó, cung cấp oxy bổ sung bằng cách sử dụng máy dục khí giúp tăng năng suất và chất lượng sản phẩm nuôi."
            },
            {
                question: "TB-HHOĐV-L3-007. Tại sao động vật ở cạn không thể thở được khi chìm dưới nước?",
                answer: "Vì không có cơ quan trao đổi khí thích nghi với điều kiện sống trong nước."
            },
            {
                question: "TB-HHOĐV-L3-008. Tại sao cá lên cạn sẽ bị chết trong thời gian ngắn?",
                answer: "Diện tích trao đổi khí nhỏ và mang bị khô nên cá không hô hấp được."
            },

        ],
        level4: [
            {
                question: "TB-HHOĐV-L4-001. Bề mặt trao đổi khí ở động vật có những đặc điểm gì giúp quá trình trao đổi khí đạt hiệu quả cao?",
                answer: "Diện tích bề mặt lớn, có nhiều mao mạch → Tăng S bề mặt tiếp xúc với không khí; Bề mặt mỏng và ẩm ướt → Giúp O₂ và CO₂ dễ dàng khuếch tán; Máu có sắc tố hô hấp (Hb); Có sự lưu thông khí."
            },
            {
                question: "TB-HHOĐV-L4-002. Vì sao khi bắt giun đất để trên mặt đất khô ráo thì giun sẽ nhanh chết.",
                answer: "Giun đất trao đổi khí với môi trường qua da nên da của giun đất cần ẩm ướt để các khí O₂, CO₂ có thể hòa tan và khuếch tán qua da được dễ dàng. Nếu bắt giun đất để trên bề mặt đất khô ráo, da sẽ bị khô nên giun không hô hấp được → sẽ bị chết."
            },
            {
                question: "TB-HHOĐV-L4-003. Vì sao khi hít phải khí CO với nồng độ cao có thể gây tử vong ở người.",
                answer: "Hb có ái lực rất cao với CO (cao gấp hàng trăm lần ái lực với O₂) → khi hít phải CO ở nồng độ cao → CO chiếm chỗ của O₂ trong hồng cầu → cơ thể thiếu Oxygen (đặc biệt là não) → có thể gây ngất, thậm chí có thể tử vong."
            },
            {
                question: "TB-HHOĐV-L4-004. Vì sao người nghiện thuốc lá có thể bị cao huyết áp.",
                answer: "Trong khói thuốc lá có nhiều chất độc hại: Nicotin, CO,…; Nicotin gây co mạch (do kích thích tiết Adrenaline) → tăng huyết áp. CO chiếm chỗ của O₂ trong hồng cầu → cơ thể thiếu Oxygen → kích thích thụ quan hóa học ở cung động mạch chủ và xoang động mạch cảnh → truyền xung TK đến trung khu điều tim mạch → gây tăng nhịp tim → tăng huyết áp."
            },
            {
                question: "TB-HHOĐV-L4-005. Phân tích các giai đoạn trong quá trình hô hấp?",
                answer: "Quá trình hô hấp ở người và thú gồm 5 giai đoạn liên quan mật thiết với nhau: thông khí (hít vào và thở ra), trao đổi khí ở phổi, vận chuyển khí O₂ và CO₂, trao đổi khí ở mô và hô hấp tế bào."
            },
            {
                question: "TB-HHOĐV-L4-006. Tại sao cơ thể động vật bắt buộc phải lấy O₂ từ môi trường và thải CO₂ ra môi trường?",
                answer: "Cơ thể động vật bắt buộc phải lấy O₂ từ môi trường và thải CO₂  ra môi trường vì:</br>- Lấy O₂ từ môi trường sống cung cấp cho hô hấp tế bào, tạo năng lượng cho các hoạt động sống của cơ thể.</br>- Thải CO₂ sinh ra từ hô hấp tế bào vào môi trường, đảm bảo cân bằng môi trường trong cơ thể."
            },
            {
                question: "<p>TB-HHOĐV-L4-007. Trong một nghiên cứu được thể hiện ở hình sau, người ta đã phát hiện ra nhiều cơ chế kiểm soát sự trao đối khí và sự hít thở. Tác động của việc thay đổi áp suất oxygen hoặc carbon dioxide trong phế nang ở phổi người lên thể tích không khí hít thở mỗi phút đã được ghi lại. Ở mực nước biển, khí phế nang thường có PO₂ = 100 mmHg, PCO₂ = 40 mmHg.</p><p>a) Đâu là yếu tố chính điều khiển nhịp thở ở người khỏe mạnh bình thường (PO₂; PCO₂)? Giải thích.</p><p>b) Ở độ cao lớn (áp suất không khí <50% so với mực nước biển), yếu tố nào gây ra sự tăng nhịp thở ? Giải thích.</p><p>c) Đối với sự giảm mạnh phân áp oxygen máu, cơ thể người có những đáp ứng như sau: Hồng cầu tiết 2 - 3 DPG, cơ vân tăng tổng hợp myoglobin, tăng nhịp thở và độ sâu hô hấp, thận tiết EPO. Hãy phân loại các đáp ứng trên theo các giai đoạn thiếu oxygen ở người bình thường (ngắn hạn, trung hạn, dài hạn). Giải thích.</p>",
                image: "/media/Grade11/asrp.jpg",
                answer: "<p>a) Yếu tố chính giúp điều khiển nhịp thở là phân áp carbonic. Ở độ cao bằng mực nước biển, khi phế nang thường có PO₂ = 100 mmHg, PCO₂ = 40 mmHg. Phân áp oxygen cần giảm đến gần 50 mmHg so với ban đầu mới gây ra sự tăng thể tích hô hấp/phút. Trong khi đó, chỉ cần phân áp carbon dioxide tăng hoặc giảm 5 mmHg đã làm tăng/ giảm thể tích khí hô hấp. Vì vậy, carbon dioxide đóng vai trò chính trong điều khiển nhịp thở.</p><p>b) Yếu tố gây tăng nhịp thở là sự giảm phân áp oxygen. Ở độ cao lớn (áp suất không khí, 50% so với mực nước biển), phân áp oxygen phế nang giảm chỉ còn khoảng 50 mmHg làm oxygen trong máu giảm mạnh gây kích thích thụ thể hóa học ở cung động mạch chủ (thụ thể nhạy cảm oxygen), kích thích trung khu hô hấp làm tăng nhịp thở.</p><p>c) Sắp xếp các đáp ứn theo giai đoạn: ngắn hạn - tăng nhịp thở và độ sâu hô hấp; trung hạn - hồng cầu tiết 2, 3 DPG; dài hạn - cơ vân tăng tổng hợp myoglobin, thận tăng tiết EPO. Giải thích: khi một người chịu sự thiếu oxygen trong thời gian ngắn, sự giảm oxygen kích thích lên thụ thể nhạy cảm oxygen, trung khu hô hấp đáp ứng bằng cách làm tăng thông khí.Khi sự thiếu oxygen diễn ra lâu hơn, hồng cầu tiết 2, 3 DPG làm giảm phân li HbO₂ nhanh chóng cung cấp oxygen cho mô. Khi sự thiếu oxygen kéo dài, thận tiết EPO làm tăng sản sinh hồng cầu, tăng chỉ số HCT giúp oxygen được vận chuyển nhiều hơn đến mô.Đồng thời, cơ vân sẽ tăng tổng hợp myoglobin giúp cạnh tranh oxygen với hemoglobin làm oxygen nhanh chóng được chuyển đến cơ nhiều hơn.</p>"
            },
        ],
        level5: [
            {
                question: "TB-Khái niệm-KTTT-001. Hô hấp ở động vật là gì? Có những dạng nào?",

                answer: "Hô hấp là tập họp những quá trình, trong đó cơ thể lấy oxygen từ bên ngoài vào để ôxi hóa các chất trong tế bào và giải phóng năng lượng cho các hoạt động sống, đồng thời thải CO₂ ra ngoài. Hô hấp bao gồm hô hấp ngoài và hô hấp trong."
            },
            {
                question: "TB-Bề mặt TĐK-KTTT-002. Bề mặt trao đổi khí có những đặc điểm gì?",

                answer: "</br>+ Diện tích bề mặt lớn.</br>+ Mỏng và ẩm ướt giúp khí khuếch tán qua dễ dàng.</br>+ Có nhiều mao mạch và máu có sắc tố hô hấp.</br>+ Có sự lưu thông khí tạo ra sự chênh lệch nồng độ để các khí khuếch tán dễ dàng."
            },
            {
                question: "TB-Hình thức-KTTT-003. Trình bày quá trình trao đổi khí qua bề mặt cơ thể ở động vật.",

                answer: "<br/>- Động vật đơn bào hoặc đa bào có tổ chức thấp như: ruột khoang, giun tròn, giun dẹp có hình thức hô hấp qua bề mặt cơ thể.<br/>- Sự trao đổi khí được thực hiện trực tiếp qua màng tế bào hay bề mặt cơ thể nhờ sự khuếch tán.<br/>Ví dụ: giun đất, con đĩa… hô hấp qua da.",
            },
            {
                question: "TB-Hình thức-KTTT-004. Trình bày quá trình trao đổi khí bằng hệ thống ống khí ở động vật.",

                answer: "Gặp ở côn trùng. Bao gồm nhiều hệ thống ống nhỏ, phân nhánh tiếp xúc với tế bào của cơ thể và thông ra ngoài nhờ các lỗ thở."
            },
            {
                question: "TB-Hình thức-KTTT-005. Trình bày quá trình trao đổi khí bằng mang ở động vật.",

                answer: "</br>- Mang là cơ quan hô hấp thích nghi với môi trường nước của cá, thân mềm, chân khớp.</br>+ Miệng và nắp mang đóng mở nhịp nhàng làm cho dòng nước chảy một chiều và liên tục từ miệng qua khe mang.</br>+ Dòng máu trong mao mạch chảy song song và ngược chiều với dòng nước chảy qua mang."
            },
            {
                question: "TB-Hình thức-KTTT-001. Trình bày quá trình trao đổi khí bằng phổi ở động vật.",

                answer: "</br>- Phổi là cơ quan hô hấp của động vật sống trên cạn: bò sát, chim, thú.</br>+ Thú: khoang mũi → hầu → khí quản → phế quản.</br>+ Lưỡng cư: hô hấp bằng da và phổi.</br>+ Chim: hô hấp bằng phổi và hệ thống túi khí."
            },

        ],
    },
    saTHODV: {
        level1: [
            {
                question: "TB-THOĐV-L1-001. Kẻ bảng liệt kê vai trò của các chất dinh dưỡng: Chất đạm (Protein); Chất béo (lipid); Chất bột đường (Glucide); Vitamin; Muối khoáng",
                answer: "</br>Chất đạm (Protein): Giúp cơ thể tạo ra những tế bào mới, làm cơ thể lớn lên; thay thế những tế bào già đã bị hủy hoại trong hoạt động sống; </br>Chất béo (lipid): Giúp cơ thể có thêm năng lượng, hấp thu các vitamin tan trong dầu mỡ như A, D, E, K.</br>Chất bột đường (Glucide): Giúp cơ thể có đủ năng lượng cần thiết cho các hoạt động sống.</br>Vitamin: Không tham gia trực tiếp vào việc xây dựng cơ thể hay cung cấp năng lượng. Tuy nhiên, chúng lại rất cần cho hoạt động sống của cơ thể. Nếu thiếu chúng cơ thể sẽ bị bệnh.</br>Muối khoáng: Tham gia vào việc xây dựng cơ thể. Ngoài ra cơ thể còn cần một lượng nhỏ một số chất khoáng khác để tạo ra các men thúc đẩy và điều khiển hoạt động sống. Nếu thiếu chúng cơ thể sẽ bị bệnh."
            },
            {
                question: "TB-THOĐV-L1-002. Điền chú thích vào hình dưới đây.",
                image: "/media/Grade11/3716.png",
                answer: "1.Tĩnh mạch chủ trên; 2.Tâm nhĩ phải; 3.Van động mạch chủ; 4.Van nhĩ thất; 5. Tĩnh mạch chủ dưới; 6. Động mạch chủ; 7. Động mạch phổi; 8. Tĩnh mạch phổi; 9. Tâm nhĩ trái; 10. Tâm thất trái; 11. Vách liên thất"
            },

        ],
        level2: [
            {
                question: "TB-THOĐV-L2-001. Sắp xếp các câu sau để tạo thành một đoạn văn hoàn chỉnh: </br>(1) Hoạt động tiêu hóa thực chất là biến đổi thức ăn thành các chất dinh dưỡng mà cơ thể có thể hấp thụ được qua thành ruột và thải bỏ các chất thừa không thể hấp thụ được.</br>(2) Thức ăn sau khi được đưa vào miệng, mặc dù đã được nấu nướng, chế biến cũng vẫn còn rất thô so với tiêu chuẩn hấp thụ của cơ thể người, chính  vì vậy cần phải có hoạt động tiêu hóa.</br>(3) Ăn uống là nhu cầu thiết yếu của con người giúp biến đổi thức ăn, hấp thụ chất dinh dưỡng và đào thải các chất cặn bã.",
                answer: "(3) Ăn uống là nhu cầu thiết yếu của con người giúp biến đổi thức ăn, hấp thụ chất dinh dưỡng và đào thải các chất cặn bã. (2) Thức ăn sau khi được đưa vào miệng, mặc dù đã được nấu nướng, chế biến cũng vẫn còn rất thô so với tiêu chuẩn hấp thụ của cơ thể người, chính  vì vậy cần phải có hoạt động tiêu hóa. (1) Hoạt động tiêu hóa thực chất là biến đổi thức ăn thành các chất dinh dưỡng mà cơ thể có thể hấp thụ được qua thành ruột và thải bỏ các chất thừa không thể hấp thụ được."
            },
            {
                question: "TB-THOĐV-L2-002. Điền vào chỗ chấm: (1) ... , nước mô và bạch huyết làm thành môi trường trong của cơ thể. Bạch huyết có thành phần gần giống máu, chỉ khác là không có hồng cầu, ít tiểu cầu. Môi trường (2) ... thường xuyên liên hệ với môi trường ngoài thông qua các hệ cơ quan như da, hệ tiêu hóa, (3) ..., (4) .... Sự trao đổi chất của tế bào trong cơ thể người với môi trường ngoài phải (5) ... thông qua môi trường trong.",
                answer: "(1) Máu; (2) trong; (3) hệ hô hấp; (4) hệ bài tiết; (5) gián tiếp."
            },
            {
                question: "TB-THOĐV-L2-003. Khi bị ngã trầy xước, ta thấy có một ít nước không màu chảy ra từ chỗ trầy xước đó. Vậy nước không màu đó là gì?",

                answer: "Huyết tương."
            },

        ],
        level3: [
            {
                question: "TB-THOĐV-L3-001. Cho biết tâm thất trái mỗi lần co bóp đẩy máu đi 70 ml máu và trong một ngày đêm đẩy đi được 7560 l máu. Tính số nhịp đập của tim trong một phút.",
                answer: "75"
            },
            {
                question: "TB-THOĐV-L3-002. Cho biết tâm thất trái mỗi lần co bóp đẩy máu đi 70 ml máu và trong một ngày đêm đẩy đi được 7560 l máu. Xác định thời gian của một chu kì tim là bao nhiêu giây?",
                answer: "0.8"
            },
            {
                question: "TB-THOĐV-L3-003. Điều gì xảy ra với cơ thể chúng ta nếu máu không có hồng cầu?",
                answer: "Máu sẽ không vận chuyển O₂, CO₂"
            },
            {
                question: "TB-THOĐV-L3-004. Điều gì xảy ra với cơ thể chúng ta nếu máu không có bạch cầu?",
                answer: "Khả năng miễn dịch của cơ thể sẽ bị suy yếu, mắc các bệnh cơ hội."
            },
            {
                question: "TB-THOĐV-L3-005. Điều gì xảy ra với cơ thể chúng ta nếu máu không có tiểu cầu?",
                answer: "Không tạo được các cục máu đông, khi bị thương cơ thể dễ bị mất máu dẫn tới tử vong."
            },
            {
                question: "TB-THOĐV-L3-006. Hãy đánh dấu  ✓ vào cột nên hay không nên tương ứng với mỗi biện pháp bảo vệ cơ thể tránh các tác nhân có hại cho hệ tim mạch và rèn luyện hệ tim mạch",
                image: "/media/Grade11/3717.png",
                answer: "Nên: 1; 2; 4; 5; 6; 8; 11; 12. Không nên: 3; 7; 9; 10."
            },

        ],
        level4: [
            {
                question: "TB-THOĐV-L4-001. Phân tích những hạn chế của hệ tuần hoàn hở so với hệ tuần hoàn kín.",
                answer: "Hạn chế của hệ tuần hoàn hở so với hệ tuần hoàn kín: Tim đơn giản, lực tim yếu, áp lực máu chảy trong động mạch thấp. Tốc độ máu chảy, khả năng điều hòa và phân phối máu đến các cơ quan chậm nên không thể đáp ứng được nhu cầu cao về O₂, dinh dưỡng và thải nhanh CO₂, các chất thải."
            },
            {
                question: "TB-THOĐV-L4-002. Giải thích tại sao khi bị thương, huyết áp có thể bị giảm.",
                answer: "Mô tổn thương giải phóng histamin → gây dãn mạch, tăng tính thấm của mao mạch → giảm huyết áp."
            },
            {
                question: "TB-THOĐV-L4-003. Giải thích tại sao côn trùng có hệ tuần hoàn hở kém tiến hóa hơn hệ tuần hoàn kín nhưng lại là động vật hoạt động tích cực.",
                answer: "Côn trùng không sử dụng hệ tuần hoàn hở để cung cấp O₂ cho tế bào mà cơ thể trao đổi khí qua hệ thống ống khí. Điều này làm cho sự trao đổi khí diễn ra nhanh. Kích thước côn trùng nhỏ nên vòng tuần hoàn ngắn, vì thế dù tốc độ máu chảy chậm nhưng vẫn đảm bảo cung cấp dinh dưỡng, O₂, ... đáp ứng được nhu cầu của cơ thể. Mặt khác, côn trùng có cơ thể xốp, nhẹ vì vậy ít tiêu tốn năng lượng cho việc vận động hơn so với các động vật khác cùng kích thước."
            },
            {
                question: "TB-THOĐV-L4-004. Giải thích tại sao người bị bệnh đái tháo đường có huyết áp cao hơn so với người bình thường?",
                answer: "Người bị bệnh đái tháo đường có hàm lượng đường trong máu tăng → tăng độ nhớt của máu → tăng huyết áp."
            },
            {
                question: "TB-THOĐV-L4-005. Người ta làm thí nghiệm cắt rời tim ếch ra khỏi cơ thể rồi đưa vào dung dịch sinh lí. Quan sát cho thấy tim ếch vần tiếp tục đập. Hãy giải thích hiện tượng trong thí nghiệm.",
                answer: "Tim ếch vẫn đập nhờ:<br />- Hệ dẫn truyền tim, bao gồm: nút xoang nhĩ, nút nhĩ thất, bó His và mạng Purkinje.<br />- Trong cơ tim vẫn còn năng lượng.<br />- Dung dịch sinh lí cung cấp môi trường có nồng độ tương đương với nồng độ môi trường trong cơ thể."
            },
        ],
        level5: [
            {
                question: "TB-THOĐV-KTTT-001. Căn cứ vào chiều dài quãng đường mà máu được bơm qua, dự đoán xem ngăn tim nào có thành cơ tim dày nhất (để có thể khi co tạo lực lớn nhất đẩy máu đi) và ngăn nào có thành cơ tim mỏng nhất?",

                answer: "Tim thất trái có thành cơ tim dày nhất.Tâm nhĩ phải có thành cơ tim mỏng nhất."
            },
            {
                question: "TB-THOĐV-KTTT-002. Hệ tuần hoàn máu gồm mấy vòng tuần hoàn. Đó là những vòng tuần hoàn nào? Mô tả đường đi của máu trong từng vòng tuần hoàn.",

                answer: "Hệ tuần hoàn máu bao gồm 2 vòng tuần hoàn. Đó là vòng tuần hoàn lớn và vòng tuần hoàn nhỏ. Máu trong vòng tuần hoàn lớn được bắt đầu từ tâm thất trái qua động mạch chủ, rồi tới các mao mạch phần trên cơ thể và các mao mạch phần dưới cơ thể, từ mao mạch phần trên cơ thể qua tĩnh mạch chủ trên rồi trở về tâm nhĩ phải, từ các mao mạch phần dưới cơ thể qua tĩnh mạch chủ dưới rồi cũng trở về tâm nhĩ phải."
            },
            {
                question: "TB-THOĐV-KTTT-003. Phân biệt vai trò chủ yếu của tim và hệ mạch trong sự tuần hoàn máu.",

                answer: "Vai trò chủ yếu của tim: Co bóp tạo lực đẩy máu đi qua các hệ mạch. Vai trò chủ yếu của hệ mạch: Dẫn máu từ tim (tâm thất) tới các tế bào của cơ thể, rồi lại từ các tế bào trở về tim (tâm nhĩ)"
            },
            {
                question: "TB-THOĐV-KTTT-004. Nhận xét về vai trò của hệ tuần hoàn máu.",

                answer: "Vai trò của hệ tuần hoàn máu: Lưu chuyển máu trong toàn cơ thể."
            },
            {
                question: "TB-THOĐV-KTTT-005. Tế bào cần được cung cấp những chất gì? Những chất đó được vận chuyển bằng con đường nào tới tế bào?",

                answer: "Tế bào cần được cung cấp những chất sau: O₂ và các chất dinh dưỡng. Những chất đó được vận chuyển bằng đường máu → nước mô → tế bào."
            },
            {
                question: "TB-THOĐV-KTTT-006. Các chất thải ra khỏi tế bào là những chất gì?  Hãy mô tả đường đi của các chất thải do tế bào thải ra.",

                answer: "Các chất thải ra khỏi tế bào là  CO₂ và các chất thải. O₂ và các chất thải từ tế bào nước mô → máu."
            },
            {
                question: "TB-THOĐV-KTTT-007. Bạch huyết có vai trò gì trong quá trình trao đổi chất của tế bào?",

                answer: "Thực hiện chu trình luân chuyển môi trường trong cơ thể và tham gia bảo vệ cơ thể."
            },
            {
                question: "TB-THOĐV-KTTT-008. Hoàn thành ô chữ bằng cách giải các ô chữ hàng ngang để tìm ra ô chữ hàng dọc.</br>1. Gồm có 10 chữ cái: là thành phần cấu tạo của máu có chức năng duy trì máu ở trạng thái lỏng để lưu thông dễ dàng trong mạch; vận chuyển các chất dinh dưỡng, các chất cần thiết khác và các chất thải.</br>2. Gồm có 5 chữ cái: Đây là một chức năng của bạch cầu đối với cơ thể.</br>3. Gồm có 11 chữ cái: ngăn tim có thành tim dày nhất.</br>4. Gồm có 7chữ cái: Tế bào máu có chức năng bảo vệ cơ thể.</br>5. Gồm có 7 chữ cái: Là thành phần của máu có vai trò quan trọng nhất trong quá trình đông máu.</br>6. Gồm có 8 chữ cái: mạch máu có thành mạch dày nhất, thích hợp với chức năng dẫn máu từ tim tới các cơ quan.</br>7. Gồm có 7 chữ cái: đây là thành phần của máu có đặc tính khi kết hợp với O₂ thì có màu đỏ tươi.</br>8. Gồm có 7 chữ cái: mạch máu có thành mạch mỏng nhất, thích hợp cho sự trao đổi chất tới các tế bào.</br>9. Gồm có 5 chữ cái, là đơn vị cấu tạo và cũng là đơn vị chức năng của cơ thể.</br>10. Gồm có 8 chữ cái: mạch máu có chức năng dẫn máu từ khắp các tế bào của cơ thể về tim.",
                image: "/media/Grade11/3718.png",
                answer: "1. Huyết tương; 2. Bảo vệ; 3. Tâm thất trái; 4. Bạch cầu; 5. Tiểu cầu; 6. Động mạch; 7. Hồng cầu; 8. Mao mạch; 9. Tế bào; 10. Tĩnh mạch."
            },
            {
                question: "TB-THOĐV-KTTT-009. Hãy thử tưởng tượng một người bị  tai nạn bất ngờ xảy ra và người đó mất đi một lượng máu lớn có thể gây nguy hại đến tính mạng. Thật quý báu biết bao khi những chai máu được truyền tới đã giành lại sự sống cho người vừa gặp nạn. Những chai máu đó có thể có nguồn gốc từ hoạt động hiến máu nhân đạo. Người cho máu sẽ hạnh phúc biết nhường nào khi biết một lượng máu của mình đã góp phần cứu sống một con người. Bằng hiểu biết của mình, em hãy cho biết:</br>1. Hiến máu có hại cho sức khoẻ không? Hiến máu bao nhiêu là vừa?</br>2. Ai cho được, ai không cho được?</br>3. Ngày nào trong năm được chọn làm ngày <em>Toàn dân hiến máu nhân đạo</em>?",

                answer: "Không. Hiến máu theo hướng dẫn của thầy thuốc không có hại cho sức khoẻ. Máu có nhiều thầnh phần, mỗi thành phần chỉ có đời sống nhất định và luôn luôn được đổi mới hằng ngày. Do đó, ngay sau khi hiến máu, các cơ quan sinh máu sẽ được kích thích và quá trình sinh tạo máu sẽ hoạt động với tốc độ gấp 8 – 10 lần so với bình thường. Hoạt động này nhằm nhanh chóng lấy lại sự cân bằng của cơ thể. Sau khi hiến máu khoảng 3 – 4 tuần, các thành phần trong máu phục hồi lại gần như bình thường. Những ngày đầu sau khi hiến máu, các chỉ số máu có thay đổi chút ít nhưng vẫn nằm trong giới hạn sinh lí bình thường, không hề gây ảnh hưởng đến các chức năng sống của cơ thể. Như vậy, nếu sức khoẻ tốt, không có các bệnh lây nhiễm qua đường truyền máu, đạt tiêu chuẩn hiến máu thì một người có thể hiến máu từ 3 – 4 lần trong một năm, vừa không ảnh hưởng xấu đến sức khoẻ của bản thân, vừa có máu có chất lượng tốt và an toàn cao cho người bệnh.Giá trị nhân văn ở đây là rất đáng kính trọng. Người cho máu được: Người hiến máu khỏe mạnh, không có tiền căn bệnh tật; Nam tuổi từ 18 – 60; Nữ tuổi từ 18 – 55; Huyết áp không thấp, không cao (tối đa > 100 mHg và < 140 mHg); Mạch từ 60 – 90 lần/phút; Cân nặng > 45 kg. Với người đã hiến máu an toàn hoặc cân nặng > 50 kg có thể hiến 350ml máu/lần; Với người hiến máu nhắc lại thì phải đảm bảo khoảng thời gian cách lần hiến máu trước tối thiểu là 84 ngày. Người không cho máu được: Người quan hệ với gái mại dâm, có quan hệ với nhiều bạn tình; Người nghiện ma tuý; Người bị nhiễm HIV/AIDS; Người nghiện rượu; Người bị nhiễm viêm gan siêu vi  B, C; Người sống lang thang không nơi cư trú rõ ràng. Ngày 7/4 hàng năm được chọn làm ngày Toàn dân hiến máu nhân đạo."
            },
            {
                question: "TB-THOĐV-Hoạt động-010. Dùng dao sắc bổ dọc một quả tim lợn (heo) từ đỉnh đến đáy, từ trái qua phải để thấy rõ cấu tạo trong các ngăn tim. Trường hợp  ko có tim thật có thể nghiên cứu mô hình tim người (có thể tháo rời); quan sát và nhận xét xem  các nhận xét của mình đúng hay sai ? Xác định các bộ phận của tim.",

                answer: "Tâm nhĩ trái, tâm nhĩ phải, tâm thất trái, tâm thất phải, van nhĩ thất, van động mạch, động mạch chủ, động mạch phổi, ..."
            },
            {
                question: "TB-THOĐV-Hoạt động-011. Thử dùng tay xác định vị trí của tim trong lồng ngực của mình. Có thể dùng ngón tay để xác định điểm đập, nơi mỏm tim (đỉnh tim) chạm vào thành trước của lồng ngực. Thử tìm cách xác định động mạch và tĩnh mạch trên cổ tay của mình và nêu ra những dấu hiệu để nhận biết chúng.",

                answer: "Nhịp tim trung bình khoảng 70/phút."
            },
            {
                question: "TB-THOĐV-Hoạt động-012. Nhìn đồng hồ và đặt tay lên ngực trái (nơi thấy rõ tiếng đập của tim) rồi tự đếm nhịp tim/phút cho bản thân trong 2 trạng thái: Lúc ngồi nghỉ và sau khi chạy tại chỗ 5 phút.",

                answer: "Lúc nghỉ có nhịp tim thấp hơn so với sau khi chạy tại chỗ."
            },

        ],
    },

    saMDONDV: {
        level1: [
            {
                question: "...",
                answer: "..."
            },

        ],
        level2: [
            {
                question: "TB-MDONDV-L2-001. ...",
                answer: "..."
            },


        ],
        level3: [
            {
                question: "...",
                answer: "..."
            },

        ],
        level4: [
            {
                question: "TB-MDONDV-L4-001. Nêu nguyên nhân, hậu quả, cách khắc phục sỏi thận, sỏi bàng quang.",
                answer: "Nguyên nhân sỏi thận, sỏi bàng quang: do nước tiểu cô đặc, chứa nhiều chất khoáng (vì uống ít nước; nhịn tiểu, ăn mặn, thay đổi pH môi trường trong cơ thể,…) → kết tinh các ion Ca<sup>2+</sup>; (PO₄)<sup>3-</sup>,...  tạo thành sỏi và ứ đọng lại ở thận, bàng quang. Hậu quả sỏi thận, sỏi bàng quang: Đường dẫn nước tiểu sẽ bị cản trở gây tắc → người bệnh có thể khó đi tiểu, gây đau; Sỏi trong thận, bàng quang lâu ngày có thể tạo môi trường tốt cho vi khuẩn phát triển, làm nhiễm trùng thận, bàng quang; Sỏi thận có thể gây tổn thương mô thận → giảm chức năng thận. Cách khắc phục sỏi thận, sỏi bàng quang: Uống nhiều nước; Hạn chế ăn thực phẩm chứa nhiều muối (giảm ăn mặn); Không nhịn tiểu; Hạn chế ăn đồ ăn, đồ uống quá chua,…"
            },
        ],
        level5: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "..."
            },


        ],
    },
    saBTVCBNM: {
        level1: [
            {
                question: "...",
                answer: "..."
            },

        ],
        level2: [
            {
                question: "...",
                answer: "..."
            },


        ],
        level3: [
            {
                question: "...",
                answer: "..."
            },

        ],
        level4: [
            {
                question: "TB-BTVCBNM-L4-001. Nêu nguyên nhân, hậu quả, cách khắc phục sỏi thận, sỏi bàng quang.",
                answer: "Nguyên nhân sỏi thận, sỏi bàng quang: do nước tiểu cô đặc, chứa nhiều chất khoáng (vì uống ít nước; nhịn tiểu, ăn mặn, thay đổi pH môi trường trong cơ thể,…) → kết tinh các ion Ca<sup>2+</sup>; (PO₄)<sup>3-</sup>,...  tạo thành sỏi và ứ đọng lại ở thận, bàng quang. Hậu quả sỏi thận, sỏi bàng quang: Đường dẫn nước tiểu sẽ bị cản trở gây tắc → người bệnh có thể khó đi tiểu, gây đau; Sỏi trong thận, bàng quang lâu ngày có thể tạo môi trường tốt cho vi khuẩn phát triển, làm nhiễm trùng thận, bàng quang; Sỏi thận có thể gây tổn thương mô thận → giảm chức năng thận. Cách khắc phục sỏi thận, sỏi bàng quang: Uống nhiều nước; Hạn chế ăn thực phẩm chứa nhiều muối (giảm ăn mặn); Không nhịn tiểu; Hạn chế ăn đồ ăn, đồ uống quá chua,…"
            },
            {
                question: "<p>TB-BTVCBNM-L4-002. Bảng sau thể hiện kết quả xét nghiệm một số chỉ số máu lúc đói của một phụ nữ 30 tuổi.</p><p>a. Dựa vào kết quả xét nghiệm, dự đoán người này mắc bệnh gì? Trình bày cơ chế ổn định glucose máu ở người bình thường.</p><p>b. Việc thường xuyên nhịn tiểu có thể dẫn đến tác hại gì? Giải thích.</p>",
                image: "/media/Grade11/tieuduong.png",
                answer: "<p>- Đái tháo đường (tiểu đường)</p><p>- Cơ chế:</p><p>+ Sau bữa ăn: Nồng độ glucose trong máu tăng. Tụy tiết insulin biến đổi glucose thành glycogen.</p><p>+ Khi đói (hoạt động năng, xa bữa ăn): Nồng độ glucose trong máu giảm, tụy tiết glucagon biến đổi glycogen thành glucose.</p>"
            },
        ],
        level5: [
            {
                question: "TB-BT và CBNM 001. Trình bày khái niệm và vai trò của bài tiết.",
               
                answer: "<p>- Khái niệm: Bài tiết là quá trình loại bỏ ra khỏi cơ thể các chất sinh ra từ quá trình chuyển hoá mà cơ thể không sử dụng, các chất độc hại và các chất dư thừa.</p><p>- Vai trò: Nhờ có bài tiết, các chất sinh ra từ quá trình chuyển hoá, các chất độc hại, các chất dư thừa bị đào thải ra khỏi cơ thể giúp đảm bảo cân bằng nội môi, tránhgây tổn thương tế bào, cơ quan, cơ thể.</p><p>- Các chất bài tiết như CO₂, urea, uric acid, creatinin, bilirubin, ... được thải ra ngoài nhờ các cơ quan bài tiết.</p><p>- Các cơ quan bài tiết chính: Phổi bài tiết CO₂; Thận bài tiết nước tiểu (gồm nước, urea, uric acid, creatinin, chất vô cơ dưới dạng ion; Da tiết mồ hôi (gồm nước, urea và một ít chất vô cơ); Hệ tiêu hóa tiết bilirubin, các sản phẩm thải của quá trình tiêu hóa.</p>"
            },
            {
                question: "TB-BT và CBNM 002. Trình bày cấu tạo và chức năng của thận.",
                image: "/media/Grade11/3902.png",
                answer: "<p>- Cấu tạo:</p><p>+ Các bộ phận chủ yếu của thận gồm: bể thận, phần vỏ, phần tủy, động mạch đến, động mạch đi.</p><p>+ Mỗi thận được cấu tạo bởi khoảng một triệu đơn vị chức năng(nephron hay đơn vị thận). Các nephron tạo nên phần vỏ và phần tuỷ thận. Mỗi nephron được cấu tạo từ cầu thận và ống thận.</p><p>+ Mỗi ống góp thu nhận nước tiểu từ một số nephron, hấp thụ bớt nước và chuyển nước tiểu chính thức vào bể thận, sau đó qua niệu quản vào bàng quang.</p><p>- Chức năng: Thận có chức năng lọc máu tạo nước tiểu.</p>"
            },
            {
                question: "TB-BT và CBNM 003. Trình bày quá trình hình thành nước tiểu ở thận.",
                image: "/media/Grade11/3903.png",
                answer: "<p>- Nước tiểu được tạo thành trong quá trình máu chảy qua các nephron.</p><p>- Quá trình tạo nước tiểu ở nephron gồm 4 giai đoạn:</p><p>(1) Lọc: Huyết áp đẩy nước và các chất hoà tan từ máu qua lỗ lọc vào lòng nang Bowman, tạo ra dịch lọc cầu thận. Mỗi ngày có khoảng 1700 – 1800 L máu chảy qua thận và tạo ra khoảng 180 L dịch lọc cầu thận (còn gọi là nước tiểu đầu). Dịch lọc cầu thận có thành phần tương tự như máu, nhưng không có tế bào máu và protein huyết tương.</p><p>(2) Tái hấp thụ: Nước, các chất dinh dưỡng, các ion cần thiết như Na<sup>+</sup>, ... trong dịch lọc được các tế bào ống thận hấp thụ trả về máu.</p><p>(3) Tiết: Chất độc, một số ion dư thừa H<sup>+</sup>, K<sup>+</sup>, ... được các tế bào thành ống thận tiết vào dịch lọc. Nhờ quá trình tái hấp thụ chất dinh dưỡng và tiết chất thải của các tế bào ống thận và ống góp nên chỉ còn 1, 5 – 2 L nước tiểu chính thức được tạo thành và thải ra ngoài mỗi ngày.</p><p>(4) Nước tiểu được ống góp hấp thụ bớt nước và chảy vào bể thận, qua niệu quản vào lưu trữ ở bàng quang trước khi được thải ra ngoài.</p><p>→Thận có vai trò quan trọng trong việc ổn định thể tích và thành phần của thể dịch, qua đó duy trì sự sống của người và động vật.</p >"
            },
            {
                question: "TB-BT và CBNM 004. Nêu khái niệm nội môi và cân bằng nội môi.",
                image: "/media/Grade11/3801.png",
                answer: "<p>- Nội môi là môi trường bên trong cơ thể được tạo bởi máu, bạch huyết và dịch mô.</p><p>- Cân bằng nội môi là trạng thái trong đó các điều kiện lí, hoá của môi trường trong cơ thể duy trì ổn định, đảm bảo cho các tế bào, cơ quan hoạt động bình thường.</p><p>- Cân bằng nội môi là trạng thái cân bằng độngdo ảnh hưởng từ sự thay đổi liên tục của các kích thích bên ngoài hoặc bên trong cơ thể. Ví dụ: Nồng độ glucose trong máu người luôn dao động trong khoảng 3, 9 – 6, 4 mmol / L (tương ứng 70 – 110 mg glucose / 100 mL).</p><p>- Trạng thái cân bằng nội môi được duy trì nhờ các hệ thống điều hoà cân bằng nội môi. Mỗi hệ thống điều hoà cân bằng nội môi gồm ba thành phần: bộ phận tiếp nhận kích thích, bộ phận điều khiển và bộ phận thực hiện.</p><p>+ Bộ phận tiếp nhận: là thụ thể hoặc cơ quan thụ cảm, có chức năng tiếp nhận kích thích từ môi trường trong hoặc ngoài cơ thể.</p><p>+ Bộ phận điều khiển: là trung ương thần kinh hoặc tuyến nội tiết, có chức năng điều khiển chuyển tín hiệu thần kinh hoặc hormone đến bộ phận thực hiện.</p><p>+ Bộ phận thực hiện, còn gọi là bộ phận đáp ứng: là các cơ quan như thận, gan, phổi, tim, mạch máu, ...</p><p>+ Kết quả đáp ứng của bộ phận thực hiện lại gây tác động ngược trở lại bộ phận tiếp nhận kích thích (liên hệ ngược).</p><p>→ Khi một bộ phận của hệ thống điều hoà cân bằng nội môi hoạt động không bình thường hoặc bị bệnh sẽ dẫn đến mất cân bằng nội môi.</p > "
            },
            {
                question: "TB-BT và CBNM 005. Trình bày vai trò của thận trong việc duy trì cân bằng nội môi.",
                image: "/media/Grade11/3904.png",
                answer: "<p>- Thận điều hoà cân bằng muối và nước, qua đó duy trì áp suất thẩm thấu của dịch cơ thể.</p><p>- Áp suất thẩm thấu máu tăng (ví dụ như khi ăn mặn, tăng glucose máu, cơ thể mất nước) sẽ kích thích vùng dưới đồi tiết hormone ADH. ADH kích thích tăng tái hấp thụ nước ở ống lượn xa và ống góp, làm giảm lượng nước tiểu và tăng lượng nước trong máu. Đồng thời, ADH cũng tạo cảm giác khát để kích thích việc uống bù nước. Từ đó,áp suất thẩm thấu của máu giảm về mức bình thường.</p><p>- Thận còn có vai trò duy trì ổn định pH máu qua điều chỉnh tiết H<sup>+</sup> vào dịch lọc và tái hấp thụ HCO₃<sup>-</sup> từ dịch lọc trả về máu.</p > "
            },
            {
                question: "TB-BT và CBNM 006. Trình bày vai trò của gan trong việc duy trì cân bằng nội môi.",
                image: "/media/Grade11/3905.png",
                answer: "<p>- Gan điều hoà nồng độ của nhiều chất hoà tan như protein, glucose,... trong huyết tương, qua đó duy trì cân bằng nội môi.</p><p>- Vai trò của gan trong điều hoà nồng độ glucose trong máu:</p><p>+ Khi nồng độ glucose trong máu tăng quá mức bình thường (sau bữa ăn), tế bào β của tuyến tụy sẽ tăng tiết hormone insulin. Hormone insulin kích thích đưa glucose vào các tế bào cơ thể, đồng thời, kích thích gan tăng nhận và chuyển glucose thành dạng glycogen dự trữ. Kết quả là nồng độ glucose trong máu giảm về mức bình thường.</p><p>+ Khi nồng độ glucose trong máu giảm quá mức bình thường (xa bữa ăn), tế bào α tuyến tụy sẽ tăng tiết hormone glucagon. Hormone glucagon kích thích gan chuyển hóa glycogen thành glucose đưa vào máu. Kết quả dẫn đến nồng độ glucose máu tăng lên về mức bình thường.</p >"
            },
            {
                question: "TB-BT và CBNM 007. Trình bày vai trò của phổi trong việc duy trì cân bằng nội môi.",
                image: "/media/Grade11/3605.png",
        answer: "<p>Phổi thải CO₂ từ máu vào môi trường, qua đó duy trì pH máu.</p >"
            },
            {
                question: "TB-BT và CBNM 008. Môi trường trong cơ thể bao gồm những gì? Cho biết mối liên hệ giữa môi trường trong và môi trường ngoài cơ thể.",
               
                answer: "<p>- Các thành phần môi trường trong của cơ thể: Môi trường trong của cơ thể bao gồm máu, nước mô và bạch huyết.</p><p>- Mối liên hệ giữa môi trong với môi trường ngoài cơ thể: Môi trường trong cơ thể thường xuyên liên hệ với môi trường ngoài thông qua các hệ cơ quan như hệ tiêu hóa, hệ tuần hoàn, hệ hô hấp và da,…</p > "
            },
            {
                question: "TB-BT và CBNM 009. Thế nào là mất cân bằng môi trường ngoài cơ thể.",

                answer: "<p>+ Khi môi trường trong của cơ thể không được duy trì ổn định (mất cân bằng) sẽ gây ra sự biến đổi hoặc rối loạn hoạt động của tế bào, cơ quan và cơ thể.</p><p>- Một số ví dụ về mất cân bằng môi trường trong của cơ thể:</p><p>+ Nếu chỉ số glucose trong máu cao hơn bình thường trong thời gian dài (chỉ số glucose khi không ăn trong vòng 8 giờ trên 7 mmol/ L) thì cơ thể đã mắc bệnh tiểu đường.</p><p>+ Nếu lượng uric acid trong máu cao hơn mức bình thường kéo dài sẽ dẫn đến mắc bệnh viêm khớp, gout, suy thận,… </p><p>+ Nếu lượng uric acid trong máu thấp hơn bình thường trong thời gian dài, cơ thể có nguy cơ bị các bệnh rối loạn chức năng gan, thận.</p >"
            },
            {
                question: "TB-BT và CBNM 008. Trình bày các biện pháp bảo vệ thận.",
               
                answer: "<p>a) Chế độ ăn hợp lí</p><p>- Chế độ ăn nhiều muối NaCl, nhiều dầu mỡ gây tăng huyết áp.Huyết áp cao kéo dài sẽ dẫn đến tổn thương và suy thận.</p><p>- Ăn nhiều protein động vật tạo ra nhiều uric acid, tăng thải calcium qua nước tiểu, điều này đưa đến nguy cơ tạo ra sỏi thận.</p><p>→ Cần thực hiện chế độ ăn hợp lí: cân đối các chất; hạn chế ăn thức ăn chế biến sẵn, chứa nhiều muối, nhiều đường;…</p><p>b) Uống đủ nước</p><p>- Nếu uống thừa nước sẽ gây loãng máu, tăng áp lực thải nước qua thận, lâu ngày dẫn đến suy thận.</p><p>- Nếu uống không đủ nước, cơ thể khó thải hết các chất thải độc hại qua thận, đồng thời nồng độ các chất thải trong nước tiểu tăng lên, tạo điềukiện thuận lợi cho sỏi thận hình thành.</p><p>→ Cần uống đủ nước đảm bảo cho thận thải thuận lợi các chất độc hại và muối dư thừa. Lượng nước cần uống mỗi ngày phụ thuộc vào kích thước cơ thể, độ tuổi, thời tiết, điều kiện sống, mức độ hoạt động, trạng thái sức khoẻ,…</p><p>c) Không uống nhiều rượu, bia</p><p>- Rượu, bia gây rối loạn chức năng thận, thậm chí gâytổn thương thận, suy thận.</p><p>→ Cần hạn chế uống rượu, bia.</p><p>d) Không sử dụng quá nhiều loại thuốc</p><p>- Khi dùng nhiều loại thuốc, thận phải tăng cường lọc và thải thuốc, dẫn đến quá tải, sau một thời gian sẽ khiến chức năng của thận suy giảm.</p><p>- Một số thuốc kháng sinh, thuốc chống viêm, thuốc lợi tiểu, thuốc giảm đau,... sau một thời gian sử dụng gây suy giảm chức năng thận.</p><p>→ Cần uống thuốc theo đúng chỉ định của bác sĩ.</p >"
            },
            {
                question: "TB-BT và CBNM 009. Kể tên một số bệnh về hệ tiết niệu và các biện pháp phòng tránh",
              
                answer: "<p>a. Suy thận</p><p>- Suy thận là tình trạng suy giảm chức năng thận.</p><p>- Hậu quả: Suy thận dẫn đến tích tụ các chất độc hại, gây rối loạn chức năng tế bào, huỷ hoại tế bào, cơ quan.</p><p>- Nguyên nhân: Do bệnh đái tháo đường, tăng huyết áp, mất máu hay các bệnh về thận khác; sử dụng thuốc không đúng cách, suy gan, bệnh tim,… </p><p>- Triệu chứng: Tức ngực, suy nhược cơ thể, da bị phát ban và ngứa ngáy, khó thở, cơ thể phù nề, mệt mỏi kéo dài, nôn hôn mê, ngứa toàn thân dai dẳng,…</p><p>- Biện pháp phòng chống: Cần thực hiện biện pháp phòng tránh các bệnh lí khác về thận; duy trì huyết áp ổn định; kiểm soát cân nặng; đảm bảo chế độ dinh dưỡng khoa học, hạn chế ăn quá mặn; bổ sung đủ nước; bỏ thuốc lá và hạn chế uống bia rượu; không lạm dụng thuốc không kê đơn; tập thể dục thường xuyên; bảo vệ cơ thể tránh mất máu;…</p><p>- Biện pháp điều trị: Nếu suy thận nặng phải chạy thận nhân tạo, ghép thận,...để duy trì sự sống.</p><p>b.Sỏi thận</p><p>- Sỏi thận là do các chất thải trong nước tiểu kết lại với nhau và lắng đọng, lâu ngày tạo thành sỏi.Sỏi có thể từ một, hai, ba viên cho đến hàng trăm viên to nhỏ khác nhau. Tuỳ theo vị trí, sỏi có thể là sỏi thận, sỏi niệu quản, sỏi bàng quang, sỏi niệu đạo.</p><p>- Hậu quả: Sỏi thận làm tổn thương thận, cản trở hoặc tắc đường lưu thông nước tiểu, gây ngộ độc, đau đớn, hôn mê, thậm chí tử vong.</p><p>- Nguyên nhân: Khi calcium oxalate, muối phosphate, muối urate,… tích tụ trong thận với nồng độ cao, gặp điều kiện pH thích hợp sẽ tạo thành sỏi, gây bệnh sỏi thận.</p><p>- Triệu chứng: Đau lưng và hai bên hông, tiểu són, tiểu dắt hoặc có lẫn máu trong nước tiểu,…</p><p>- Biện pháp phòng chống: Cần uống đủ nước; không nhịn tiểu; có chế độ ăn hợp lí, hạn chế thức ăn chế biến sẵn chứa nhiều muối; vận động thể lực phù hợp,…</p > "
            },
            {
                question: "TB-BT và CBNM 010. Cho biết tầm quan trọng của việc khám sức khỏe định kì các chỉ số sinh hóa liên quan đến cân bằng nội môi.",
               
                answer: "<p>- Xét nghiệm định kì các chỉ số sinh lí, sinh hoá máu giúp đánh giá tình trạng sức khoẻ: Xét nghiệm định kì các chỉ số sinh lí, sinh hoá máu là một trong những biện pháp phát hiện sớm tình trạng mất cân bằng nội môi, qua đó đánh giá được chức năng của các cơ quan như thận, gan, tim mạch,... từ đó kịp thời điều chỉnh và chữa trị khi bệnh còn nhẹ.</p><p>- Một số chỉ số sinh lí, sinh hoá máu cơ bản thường được chỉ định xét nghiệm định kì như glucose, protein toàn phần, albumin, urea, uric acid, creatinin, bilirubin,…</p >"
            },
        ],
    },
    saKQCUOSV: {
        level1: [
            {
                question: "...",
                answer: "..."
            },

        ],
        level2: [
            {
                question: "...",
                answer: "..."
            },


        ],
        level3: [
            {
                question: "...",
                image: "/media/Grade12/dophongphu.png",
                answer: "..."
            },

        ],
        level4: [
            {
                question: "...",
                image: "/media/Grade12/dophongphu.png",
                answer: "..."
            },

        ],
        level5: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "..."
            },


        ],
    },
    saCUOTV: {
        level1: [
            {
                question: "...",
                answer: "..."
            },

        ],
        level2: [
            {
                question: "TB-CƯOTV-L2-001. ...",
                answer: "..."
            },


        ],
        level3: [
            {
                question: "...",
                image: "/media/Grade12/dophongphu.png",
                answer: "..."
            },

        ],
        level4: [
            {
                question: "TB-CƯOTV-L4-001. Hãy giải thích hiện tượng cụp lá của cây trinh nữ khi có kích thích. Nêu vai trò của hướng động và ứng động đối với đời sống thực vật.",
                answer: "Khi có kích thích làm nước ở các tế bào thể gối (chỗ phình cuống lá) di chuyển vào các mô lân cận → sức căng trương nước của các tế bào thể gối giảm → lá cây cụp xuống. Vai trò của ứng động và hướng động: Giúp cây thích nghi đa dạng với những biến đổi của môi trường đảm bảo cho cây tồn tại và phát triển theo thời gian."
            },
        ],
        level5: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "..."
            },


        ],
    },
    saCUODV: {
        level1: [
            {
                question: "TB-CƯOĐV-L1-001. ...",
                answer: "..."
            },


        ],
        level2: [
            {
                question: "...",
                answer: ".."
            },


        ],
        level3: [
            {
                question: "...",
                image: "/media/Grade12/dophongphu.png",
                answer: "..."
            },

        ],
        level4: [
            {
                question: "TB-CƯOĐV-L4-001. Cho biết ưu điểm của hoạt động cảm ứng ở động vật có hệ thần kinh dạng ống so với động vật có hệ thần kinh dạng lưới và chuỗi hạch.",
                answer: "Phản ứng nhanh, chính xác (hiệu quả cao); Tiết kiệm năng lượng; Có sự phối hợp nhiều phản xạ → giúp sinh vật thích nghi tốt với điều kiện môi trường."
            },
            {
                question: "TB-CƯOĐV-L4-002. Cho biết trung khu điều khiển của phản xạ không điều kiện và có điều kiện.",
                answer: "Trung khu điều khiển của phản xạ không điều kiện là tủy sống và trụ não còn của phản xạ có điều kiện là não bộ (đặc biệt là vỏ não)."
            },
            {
                question: "TB-CƯOĐV-L4-003. Cho biết tính chất của phản xạ không điều kiện và có điều kiện.",
                answer: "Tính chất của phản xạ không điều kiện là bẩm sinh, bền vững, di truyền còn của phản xạ có điều kiện là hình thành trong đời sống cá thể; dễ thay đổi, không di truyền."
            },
            {
                question: "TB-CƯOĐV-L4-003. Cho biết ý nghĩa của phản xạ không điều kiện và có điều kiện.",
                answer: "Ý nghĩa của phản xạ không điều kiện là cơ sở hình thành tập tính bẩm sinh còn của phản xạ có điều kiện là cơ sở hình thành tập tính học được."
            },

        ],
        level5: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "..."
            },


        ],
    },
    saKQSTVPT: {
        level1: [
            {
                question: "TB-KQSTVPT-L1-001. Có bao nhiêu phát biểu sau đây đúng về sinh trưởng, phát triển của sinh vật?<br/>(1)	Sinh trưởng và phát triển có liên quan mật thiết với nhau, nối tiếp, xen kẽ nhau.<br/>(2) Phát triển là cơ sở cho sinh trưởng, sinh trưởng làm thay đổi cơ thể, thúc đẩy phát triển.<br/>(3) Cây ra lá là sự phát triển của thực vật.<br/>(4) Con gà tăng từ 1, 2 kg đến 3 kg là sự sinh trưởng của động vật.",
                answer: "3"
            },

        ],
        level2: [
            {
                question: "...",
                answer: "..."
            },


        ],
        level3: [
            {
                question: "...",
                image: "/media/Grade12/bangmdct.png",
                answer: "..."
            },

        ],
        level4: [
            {
                question: "...",
                image: "/media/Grade12/bangmdct.png",
                answer: "..."
            },

        ],
        level5: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "..."
            },


        ],
    },
    saSTPTOTV: {
        level1: [
            {
                question: "...",
                image: "/media/Grade12/consagiong.png",
                answer: "0,56"
            },

        ],
        level2: [
            {
                question: "...",
                answer: "6"
            },


        ],
        level3: [
            {
                question: "..",
                image: "/media/Grade12/dophongphu.png",
                answer: "4,47"
            },

        ],
        level4: [
            {
                question: "TB-STVPTTV-HSG-001. Cây cao su là cây thân gỗ (2 lá mầm), thường trồng để lấy mủ cao su. Ghim bát hứng mủ cao su trên thân cây, cách mặt đất 0,5m. Giả sử, mỗi năm cây cao thêm 50cm. Hỏi: sau 2 năm, bát hứng mủ cao su sẽ cách mặt đất bao nhiêu m? Giải thích.",
                image: "/media/Grade11/hungmucs.png",
                answer: "0,5. Vì sinh trưởng sơ cấp chỉ xảy ra ở mô phân sinh đỉnh."
            },
            {
                question: "TB-STVPTTV-HSG-002. Trúc sào là một trong những loài thực vật sinh trưởng nhanh nhất. Thân cây có thể cao thêm 1m/ngày. Trúc sào thuộc loại cây một lá mầm. Chọn 1 cây trúc sào còn nhỏ, chặt phần ngọn cây. Hỏi thân cây trúc sào có cao thêm không? Giải thích.",
                image: "/media/Grade11/4704.png",
                answer: "Trúc sào thuộc nhóm thực vật một lá mầm, sinh trưởng nhanh nhờ các mô phân sinh lóng (nằm ở gốc các lóng). Tuy nhiên, việc tăng chiều cao chủ yếu dựa vào sự vươn dài của các lóng ở phần ngọn và đỉnh cây. Nếu chặt phần ngọn cây thì cây vẫn có thể cao thêm nhưng tốc độ tăng chiều cao giảm đi đáng kể."
            },
        ],
        level5: [
            {
                question: "TB-STVPTOTV-CW-001 (https://nhantri.top/Biologyexp/cwSTPTTV.html). Trò chơi ô chữ về Sinh trưởng và phát triển ở thực vật.",
                answer: "Sinh trưởng, phát triển, ức chế, hormone, vỏ, thân non, thứ cấp, sơ cấp, phân sinh, vòng gỗ."
            },
            {
                question: "TB-STVPTTV-Đề tài NCKH-002. Ảnh hưởng của việc ngắt ngọn tới sự sinh trưởng của các nhóm thực vật.",
                answer: "Giả thuyết khoa học: Khi ngắt ngọn cây một lá mầm, hai lá mầm và cây có lóng có thể làm cây chậm hoặc ngừng sinh trường."
            },
        ],
    },

    saSTPTDV: {
        level1: [
            {
                question: "<p>TB-STVPTOĐV-L1-001. Có bao nhiêu dấu hiệu biểu hiện sự sinh trưởng của động vật?</p><p>(1) Con bò tăng khối lượng từ 50 kg đến 100 kg.</p><p>(2) Con gà trống mọc mào.</p><p>(3) Con gà mái đẻ trứng.</p><p>(4) Con rắn tăng chiều dài cơ thể thêm 20 cm.</p>",
                answer: "2"
            },

        ],
        level2: [
            {
                question: "<p>TB-STVPTOĐV-L2-001. Trong các hiện tượng sau, có bao nhiêu hiện tượng thể hiện sinh trưởng và phát triển có liên quan chặt chẽ ở thực vật?</p><p>(1) Cây cà chua sau khi đủ lá mới bắt đầu ra hoa.</p><p>(2) Tế bào mô phân sinh ngọn phân chia tạo các tế bào mới nhưng không kèm theo sự phân hoá và phát sinh hình thái.</p><p>(3) Sau khi ngâm ủ, hạt ngô nảy mầm, gặp điều kiện thuận lợi, rễ và thân dài ra rất nhanh.</p><p>(4) Cây ăn quả ra hoa, kết quả sau thời kì sinh trưởng mạnh.</p>",
                answer: "3"
            },

        ],
        level3: [
            {
                question: "<p>TB-STVPTOĐV-L3-001. Có bao nhiêu phát biểu đúng khi nói về ứng dụng sinh trưởng và phát triển ở thực vật?</p><p>(1) Điều chỉnh trạng thái ngủ nghỉ của hạt giống, củ giống.</p><p>(2) Điều khiển sự ra hoa của thực vật dựa trên các hiểu biết về quang chu kì, sự xuân hoá, tương quan dinh dưỡng hay vai trò của các loại hormone.</p><p>(3) Xác định tuổi thọ của cây thông qua đếm vòng gỗ.</p><p>(4) Lai tạo để tạo các giống cây trồng có năng suất cao.</p>",

                answer: "3"
            },
            {
                question: "TB-STVPTOĐV-L3-002. Tìm hiểu và cho biết tại sao trong khẩu phần ăn thiếu iodine sẽ làm cho trẻ chịu lạnh kém, trí tuệ kém phát triển. Từ đó, cho biết ý nghĩa của cuộc vận động Toàn dân mua và sử dụng muối iodine (02/11).",

                answer: "<p>– Khẩu phần ăn thiếu iodine sẽ làm cho trẻ chịu lạnh kém, trí tuệ kém phát triển vì iodine là thành phần chính cấu tạo nên hormone thyroxine – hormone do tuyến giáp tiết ra có vai trò quan trọng trong quá trình trao đổi chất và chuyển hóa năng lượng trong tế bào. Do đó, trong khẩu phần ăn thiếu iodine làm giảm quá trình trao đổi chất, giảm sinh nhiệt dẫn đến trẻ chịu lạnh kém và ảnh hưởng đến quá trình phát triển của hệ thần kinh trung ương dẫn đến trí tuệ kém phát triển.</p><p>– Ý nghĩa của cuộc vận động Toàn dân mua và sử dụng muối iodine (02 / 11): Nhằm vận động người dân dùng muối iodine để cung cấp đủ lượng iodine cho cơ thể, từ đó giúp ngăn chặn các bệnh tật như bệnh bướu cổ, giảm sút trí tuệ,…</p>"
            },
            {
                question: "TB-STVPTOĐV-L3-003. Cơ chế điều hoà lượng đường trong máu của các hormone tuyến tuỵ xảy ra như thế nào?",

                answer: "<p>– Trong đảo tụy có hai loại tế bào: tế bào β tiết hormone insulin và tế bào α tiết hormone glucagon.</p><p>– Khi lượng đường trong máu tăng (thường sau bữa ăn) sẽ kích thích các tế bào β của đảo tụy tiết insulin để biến đổi glucose thành glycogen (dự trữ trong gan và cơ).</p><p>– Khi lượng đường trong máu thấp (xa bữa ăn) sẽ kích thích các tế bào α của đảo tụy tiết glucagon gây nên sự chuyển hoá glycogen thành glucose nhờ đó mà lượng glucose trong máu luôn giữ được ổn định.</p>"
            },
            {
                question: "TB-STVPTOĐV-L3-004. Giải thích nguyên nhân của bệnh tiểu đường?",

                answer: "<p>– Bệnh tiểu đường thường xảy ra khi: Tỉ lệ đường trong máu liên tục vượt mức bình thường, quá ngưỡng thận nên bị lọc thải ra ngoài theo nước tiểu.</p><p>– Nguyên nhân:</p><p>+ Do các tế bào β của đảo tuỵ tiết không đủ lượng insulin cần thiết đã hạn chế quá trình chuyển hoá glucose thành glycogen làm lượng đường huyết tăng cao (thường gặp ở trẻ nhỏ).</p><p>+ Do các tế bào không tiếp nhận insulin, mặc dù các tế bào β của đảo tuỵ vẫn hoạt động bình thường làm cản trở sự hấp thụ glucose để chuyển hoá thành glycogen trong tế bào cũng làm lượng đường huyết tăng cao bị thải ra ngoài theo nước tiểu (thường gặp ở người lớn tuổi).</p>"
            },
            {
                question: "TB-STVPTOĐV-L3-005. Cho biết người có triệu chứng được thể hiện trong hình bên mắc bệnh gì? Nguyên nhân của bệnh đó là gì?",
                image: "/media/Grade11/buouco.png",
                answer: "<p>– Người có triệu chứng được thể hiện trong hình đang mắc bệnh bướu cổ.</p><p>– Nguyên nhân gây bệnh bướu cổ:</p><p>+ Nguyên nhân chủ yếu là do cơ thể thiếu iodine dẫn đến hormone thyroxin tuyến giáp không được tiết ra, khi đó tuyến yên sẽ tiết ra TSH để tăng cường hoạt động của tuyến giáp, gây phì đại tuyến giáp,…</p><p>+ Một số nguyên nhân khác có thể gây bướu cổ là do ăn các loại thức ăn hoặc dùng thuốc khiến chức năng tổng hợp hormone tuyến giáp bị ức chế; do rối loạn hoạt động tuyến giáp bẩm sinh,...</p>"
            },
            {
                question: "TB-STVPTOĐV-L3-006. Năm 2020, Việt Nam có khoảng 5,3 triệu người bị tiền đái tháo đường (ĐTĐ), là giai đoạn trung gian giữa người bình thường và người mắc ĐTĐ type 2. Trong đó khoảng 70% số này sẽ chuyển thành ĐTĐ với nguy cơ tử vong cao. ĐTĐ type 2 có thể hồi phục về mức đường huyết bình thường bằng việc điều chỉnh lối sống hằng ngày. Hãy đưa ra lời khuyên nhằm giảm tỉ lệ ĐTĐ type 2.",

                answer: "<p>– Điều chỉnh chế độ ăn lành mạnh bằng cách ăn nhiều rau xanh, trái cây ít ngọt, hạt ngũ cốc nguyên cám, hạt đậu đỗ các loại. Rau xanh và thịt nên được chế biến bằng cách hấp, luộc thay thế đồ ăn chiên rán; kiêng tuyệt đối các loại bánh, kẹo ngọt.</p><p>– Tăng cường vận động nhằm tăng cường hoạt động của hệ tiêu hoá và bài tiết, nhằm chuyển hoá đường và đào thải một lượng các chất độc ra khỏi cơ thể.</p><p>– Hạn chế uống bia rượu và các loại nước ngọt có gas.</p><p>– Uống đủ nước lọc hằng ngày.</p>"
            },
            {
                question: "TB-STVPTOĐV-L3-007. Bệnh bướu cổ – căn bệnh khá phổ biến với người dân Việt Nam. Mặc dù đây là căn bệnh có thể phòng tránh được thông qua việc sử dụng thực phẩm hằng ngày, nhưng những năm gần đây, tỉ lệ mắc bệnh này ở Việt Nam đang có xu hướng gia tăng? Giải thích nguyên nhân và đề xuất cách phòng tránh.",

                answer: "<p>– Giai đoạn trước năm 2005, Việt Nam thực hiện bắt buộc chương trình mục tiêu quốc gia bổ sung iodine (Iodine) vào muối ăn để phòng tránh bệnh bướu cổ vì iodine là thành phần chính của hormon tuyến giáp thyroxine (TH). Khi bị thiếu hụt iodine, TH không được tiết ra, lúc này tuyến yên sẽ tiết hormone TSH kích thích tuyến giáp tăng cường hoạt động tạo ra sản phẩm và tích luỹ trong nang tuyến giáp ngày càng nhiều dẫn đến tuyến giáp phình to gây bệnh bướu cổ.</p><p>Tuy nhiên, ngay khi giải quyết được tình trạng thiếu iodine, quy định bắt buộc dùng bổ sung iodine bị bãi bỏ khiến một tỉ lệ hộ dân bỏ thói quen dùng muối bổ sung iodine mà thay vào đó là các gia vị mặn khác để chế biến như nước mắm, nước tương, bột ngọt,… Điều này làm tăng tỉ lệ người mắc bệnh bướu cổ.</p><p>– Cách phòng tránh: Các rối loạn do thiếu iodine hoàn toàn có thể phòng tránh bằng cách bổ sung iodine vào bữa ăn hàng ngày. Theo đó, nhu cầu iodine ở trẻ em theo khuyến nghị là từ 90 – 120 mcg / ngày, người lớn khoảng 150 mcg / ngày.</p><p>– Ngoài muối iodine, các thực phẩm giàu iodine là các loại như cá biển, rong biển, rau dền, rau cải xoong, tảo,…</p>"
            },
            {
                question: "TB-STVPTOĐV-L3-008. Phản ứng the fight – or – flight hay còn gọi là phản ứng chiến đấu hay bỏ chạy là khi con người gặp một tình huống căng thẳng, nguy hiểm chẳng hạn như cần thoát khỏi nguy hiểm (tránh xa một con chó dữ đang gầm gừ) hoặc đối mặt với nỗi sợ hãi (phát biểu ở trường hoặc nơi làm việc). Dựa trên hiểu biết về hệ nội tiết, giải thích hiện tượng trên.",

                answer: "Phản ứng the fight – or – flight xảy ra nhờ hoạt động của hormon epinephrine. Hormone này được giải phóng bởi tuyến thượng thận để đối phó với căng thẳng. Phản ứng này gây ra một số thay đổi trong cơ thể như đồng tử giãn ra để giúp nhìn rõ hơn về môi trường xung quanh, da trở nên nhợt nhạt khi các mạch máu nhận được tín hiệu chuyển máu đến những vùng cần nhiều oxygen hơn trong máu, chẳng hạn như cơ bắp của bạn, để bạn có thể chiếu đấu hoặc bỏ chạy. Trong tình huống đó, tim bơm mạnh hơn và nhanh hơn để cung cấp nhiều máu giàu oxygen hơn đến những vùng cần thiết nhất, chẳng hạn như cơ bắp. Cơ bắp nhận được nhiều máu và oxygen hơn để chúng có thể phản úng với sức mạnh và tốc độ cao hơn."
            },
            {
                question: "TB-STVPTOĐV-L3-009. Vận dụng hiểu biết về các tuyến nội tiết, em hãy đề xuất các biện pháp bảo vệ sức khỏe bản thân và gia đình, nêu tác dụng của các biện pháp đó.",

                answer: "<p>- Có chế độ dinh dưỡng hợp lí, bổ sung các nguyên tố cần thiết: giúp cơ thể khỏe mạnh và cân bằng hệ nội tiết.</p><p>- Có lối sống lành mạnh, giảm thiểu căng thẳng: giúp cân bằng hệ nội tiết.</p><p>- Hạn chế sử dụng chất béo, đường: tránh tình trạng hệ nội tiết hoạt động quá mức, gây rối loạn chuyển hóa.</p><p>- Rèn luyện thể dục, thể thao thường xuyên; đảm bảo giấc ngủ: giúp tăng cường sức khỏe của cơ thể và hệ nội tiết.</p><p>- Kiểm tra sức khỏe định kì: giúp kịp thời phát hiện sớm các bệnh lí và nắm được các chỉ số của cơ thể, từ đó, điều chỉnh chế độ sinh hoạt cho phù hợp.</p>"
            },
            {
                question: "TB-STVPTOĐV-L3-010. Đề xuất một số biện pháp phòng chống bệnh đái tháo đường.",

                answer: "<p>– Cần có chế độ dinh dưỡng phù hợp: hạn chế chất bột đường, chất béo; tăng cường ăn các loại rau quả tốt cho sức khỏe.</p><p>– Luyện tập thể dục thể thao thường xuyên.</p><p>– Kiểm soát cân nặng của cơ thể, tránh tình trạng thừa cân, béo phì.</p><p>– Không hoặc hạn chế tối đa việc sử dụng các loại chất kích thích như thuốc lá, rượu bia,…</p><p>– Thường xuyên kiểm tra lượng đường máu.</p>"
            },
            {
                question: "TB-STVPTOĐV-L3-011. Với chiều cao 2,51 m, anh Kosen người Thổ Nhĩ Kì được sách Kỉ lục Guiness ghi nhận là người đàn ông cao nhất thế giới vào ngày 9/5/2011. Ngược lại, với chiều cao 0, 51m, anh Dangi người Nepal được ghi nhận là người đàn ông trưởng thành thấp nhất thế giới vào ngày 26/2/2012. Điều gì khiến họ cao lớn hoặc thấp bé bất thường so với chúng ta?",

                answer: "Thiếu hoặc thừa hormone tăng trưởng (GH) là nguyên nhân chính khiến người cao lớn hoặc thấp bé bất thường.Hormone tăng trưởng (GH) do tuyến yên tiết ra ảnh hưởng đến sự tăng trưởng của cơ và xương, người cao lớn bất thường là do dư thừa hormone GH và ngược lại người thấp bé là thiếu hormone tăng trưởng GH."
            },
            {
                question: "TB-STVPTOĐV-L3-012. Tại sao để chẩn đoán các bệnh nội tiết, người ta thường xét nghiệm máu?",

                answer: "Để chẩn đoán các bệnh nội tiết, người ta thường xét nghiệm máu vì: Các hormone được sản xuất bởi các tuyến nội tiết, sau đó được giải phóng và vận chuyển theo đường máu. Do đó, các xét nghiệm máu có thể giúp bác sĩ đánh giá mức độ sản xuất hormone và chức năng của các tuyến nội tiết, từ đó đưa ra chẩn đoán chính xác."
            },
            {
                question: "TB-STVPTOĐV-L3-013. Hai bạn A và B tranh luận, A cho rằng vào thời điểm trước bữa ăn (nồng độ glucose trong máu thấp hơn so với sau khi ăn no), nồng độ insulin cao hơn sau khi ăn no; bạn B lại cho rằng nồng độ insulin trước bữa ăn thấp hơn sau khi ăn no.Theo em, ý kiến của bạn nào đúng? Giải thích.",

                answer: "Ý kiến của bạn B là đúng. Vì sau khi ăn, nồng độ glucose trong máu tăng lên, kích thích tuyến tụy tăng tiết insulin, giúp tế bào cơ thể tăng nhận glucose, gan tăng nhận và chuyển hóa glucose thành dạng glycogen dự trữ, nhằm đưa nồng độ glucose trong máu giảm xuống mức bình thường. Kết quả nồng độ insulin sau khi ăn no cao hơn trước bữa ăn."
            },
            {
                question: "TB-STVPTOĐV-L3-014. Một bệnh nhân tiểu đường đã sử dụng hormone insulin quá liều dẫn đến hạ glucose trong máu nghiêm trọng.Bệnh nhân được bác sĩ chỉ định tiêm hormone glucagon vào cơ thể. Việc tiêm glucagon có tác dụng gì?",

                answer: "Hormone glucagon có tác dụng ngược với hormone insulin, giúp tăng cường chuyển hóa glycogen dự trữ trong gan thành glucose và đưa vào máu → Việc tiêm glucagon có tác dụng làm tăng lượng glucose trong máu để đưa lượng glucose trong máu của bệnh nhân về mức bình thường."
            },
            {
                question: "<p>TB-STVPTOĐV-L3-015. Nếu trẻ mắc bệnh lùn được chẩn đoán do rối loạn chức năng tuyến yên thì có thể được điều trị bằng cách nào sau đây?</p><p>a) Tiêm bổ sung hormone GH.</p><p>b) Tăng bổ sung các chất dinh dưỡng như protein, lipid, …</p><p>c) Luyện tập thể thao thường xuyên.</p>",

                answer: "<p>– Nếu trẻ mắc bệnh lùn được chẩn đoán do rối loạn chức năng tuyến yên thì có thể được điều trị bằng cách tiêm bổ sung hormone GH.</p><p>– Giải thích: Trẻ mắc bệnh lùn do rối loạn chức năng tuyến yên dẫn đến lượng hormone GH thấp hơn mức bình thường. Do đó, cần tiêm bổ sung hormone GH giúp kích thích sự phân chia, tăng kích thước tế bào và kích thích phát triển xương. Ngoài ra, cũng cần kết hợp với các biện pháp như ăn đầy đủ chất dinh dưỡng, tăng cường các loài thức ăn giàu chất đạm; luyện tập thể thao thường xuyên;….</p>"
            },
            {
                question: "TB-STVPTOĐV-L3-016. Giải thích vì sao mỗi loại hormone chỉ ảnh hưởng đến một hoặc một số cơ quan trong cơ thể.",

                answer: "Mỗi loại hormone chỉ ảnh hưởng đến một hoặc một số tế bào của cơ quan đích do chỉ có các cơ quan địch chứa tế bào chứa thụ thể tương ứng với hormone đó."
            },
            {
                question: "TB-STVPTOĐV-L3-017. Trong một kiếm tra dung nạp glucose, đo đường máu định kì sau khi uống dung dịch giàu glucose ở người khỏe, đường máu tăng nhẹ lúc đầu rồi giảm xuống bình thường sau 2-3 giờ. Nếu một người bị tiểu đường thì kết quả như thế nào?",

                answer: "Ở người khỏe mạnh, insulin được giải phóng đáp lại sự gia tăng khởi đầu về đường máu gây kích thích các tế bào cơ thể hấp thu glucose. Tuy nhiên, việc sản xuất insulin ở mức không thích hợp hoặc các tế bào đích bị giảm đáp ứng với insulin sẽ làm cho cơ thể giảm khả năng loại bỏ glucose thừa trong máu. Vì vậy, ở người tiểu đường, sự tăng đường huyết lúc đầu sẽ cao hơn và duy trì ở mức đường huyết cao trong thời gian dài."
            },

        ],
        level4: [
            {
                question: "<p>TB-STVPTOĐV-L4-001. Muỗi vằn, hay còn gọi là muỗi Aedes, là một trong những loài muỗi nguy hiểm nhất hiện nay, với vai trò là vector truyền bệnh cho hàng triệu người trên thế giới. Có hai loài phổ biến thuộc chi này là Aedes aegypti và Aedes albopictus. Muỗi vằn có màu đen, thân và chân kẻ vằn trắng đặc trưng, thường được tìm thấy chủ yếu ở khu vực nhiệt đới và cận nhiệt đới, nơi điều kiện khí hậu nóng ẩm là môi trường lí tưởng cho chúng phát triển. Điểm nổi bật của muỗi vằn là tập tính hoạt động ban ngày, thường cao điểm vào sáng sớm và cuối chiều. Loài muỗi này đặc biệt ưu thích nước tù đọng, như ở vỏ lon, lốp xe cũ, hoặc các dụng cụ chứa nước không được che chắn, làm nơi sinh sản.Một đặc điểm nguy hiểm khác là muỗi vằn có khả năng đốt nhiều lần trên nhiều người trong cùng một thời điểm, làm tăng nguy cơ lây lan mầm bệnh. Vòng đời của chúng chỉ kéo dài khoảng 7 - 10 ngày tùy thuộc vào nhiệt độ và độ ẩm môi trường. Trứng: Muỗi cái đẻ trứng ở các vật chứa nước như chum, vại, lốp xe cũ, hoặc thậm chí là những chỗ đọng nước nhỏ như vỏ lon, chậu cây. Trứng của muỗi vằn có màu đen, kích thước khoảng 1mm, có khả năng chịu khô hạn rất tốt, có thể sống sót vài tháng mà không cần nước. Khi gặp điều kiện thuận lợi (nước ngập), trứng sẽ nở ngay lập tức. Ấu trùng: Giai đoạn này kéo dài khoảng 4 - 6 ngày. Ấu trùng sống trong nước, dài khoảng 1 - 2cm, có màu trắng đục hoặc nâu nhạt. Chúng ăn các vi sinh vật và chất hữu cơ để phát triển. Nhộng: Sau khi phát triển đủ, ấu trùng chuyển thành nhộng trong khoảng 2 - 3 ngày. Nhộng không ăn mà chỉ bơi trong nước, chuẩn bị cho sự lột xác cuối cùng thành muỗi trưởng thành. Giai đoạn này dễ nhận biết bởi hình dạng giống dấu phẩy và màu nâu sẫm. Muỗi trưởng thành: Sau khi thoát khỏi vỏ nhộng, muỗi vằn bắt đầu bay, trưởng thành hoàn toàn trong vòng 24 - 48 giờ và tìm máu để tiếp tục chu kỳ sinh sản. Chỉ có muỗi cái mới hút máu, vì chúng cần protein để phát triển trứng, trong khi muỗi đực chủ yếu ăn mật hoa và các chất lỏng ngọt. Tập tính sinh sản của muỗi vằn rất đáng lo ngại.Một con muỗi cái có thể đẻ từ 100 - 200 trứng trong một lần sinh sản và thực hiện 3 - 4 lần đẻ trong suốt cuộc đời (khoảng 2 - 4 tuần). Điều này khiến cho số lượng muỗi tăng lên đáng kể, làm tăng nguy cơ lây lan các bệnh truyền nhiễm.</p><p>a. Viết sơ đồ vòng đời của muỗi vằn. Muỗi vằn có hình thức phát triển nào? Giải thích nhận định của em.</p><p>b. Đề xuất ít nhất 4 biện pháp phòng trừ muỗi vằn để phòng tránh các bệnh lây truyền sang người.</p>",

                answer: "a. Trứng → ấu trùng → nhộng → bướm; Sâu xám hại rau có hình thức phát triển qua biến thái hoàn toàn vì ấu trùng (Sâu non) có hình thái và cấu tạo rất khác con trưởng thành (Bướm)<br/>b. Bắt sâu; bẫy đèn; sử dụng thuốc trừ sâu; dùng vợt."
            },
            {
                question: "<p>TB-STVPTOĐV-L4-002. Sâu xám là một loại sâu thường gây hại giai đoạn cây con trên tất cả các loại rau. Loài sâu này thường cắn đứt các thân và cành non kéo xuống đất để ăn. Bướm có màu xanh đen, cánh trước màu nâu nhạt hoặc nâu đen, cánh sau trắng có một đường màu đen ở cuối. Bướm hoạt động giao phối và đẻ trứng ban đêm, thích mùi chua ngọt. Bướm có thể đẻ 1200 trứng thành ổ ở trong đất hoặc dưới lá, trên thân, trên cỏ và trên tàn dư trong ruộng gần gốc cây chủ. Sau 4 đến 11 ngày, trứng nở thành sâu non. Sâu non màu xám đen hoặc màu nâu xám dọc theo hai bên thân có một dãy đen mờ.  Sâu non khi bị chạm vào chúng sẽ cuộn lại giả chết. Ban ngày, sâu non ẩn núp ở dưới bề mặt đất hoặc dưới lá. Ban đêm sâu non bò lên mặt đất và ăn ngang thân cây sát mặt đất, làm thân cây bị khuyết hoặc bị cắn đứt. Sâu non có thể gây hại nặng cho cây giống và cây con trên ruộng. Sau 22 đến 34 ngày, sâu hoá nhộng màu xám xanh đến nâu đỏ, có 2 gai ở phía sau.  Sau đó, nhộng phát triển thành bướm trưởng thành và lặp lại vòng đời. </p><p>[Nguồn tham khảo: https://chicucttbvtvhcm.gov.vn/cay-rau/sau-xam-465.html] </p><p>a. Viết sơ đồ vòng đời của sâu xám hại rau. Sâu xám hại rau có hình thức phát triển nào (không biến thái, biến thái hoàn toàn hay biến thái không hoàn toàn)? Giải thích nhận định của em.</p><p>b. Đề xuất ít nhất 4 biện pháp phòng trừ sâu xám hại rau.</p>",

                answer: "<p>a. Trứng → ấu trùng → nhộng → bướm; Sâu xám hại rau có hình thức phát triển qua biến thái hoàn toàn vì ấu trùng (Sâu non) có hình thái và cấu tạo rất khác con trưởng thành (Bướm)</p><p>b. Bắt sâu; bẫy đèn; sử dụng thuốc trừ sâu; dùng vợt.</p>"
            },
            {
                question: "<p>TB-STVPTOĐV-HSG-003. Người ta tiến hành nghiên cứu đánh giá ảnh hưởng theo lứa tuổi của 3 hormone X, Y, Z đến sinh trưởng của trẻ nam. Kết quả nghiên cứu cho thấy, mỗi hormone có mức ảnh hưởng đến sinh trưởng khác nhau và phụ thuộc vào độ tuổi của trẻ. Số liệu trong bảng sau là tỉ lệ % mức ảnh hưởng đến sinh trưởng của mỗi loại hormone ở độ tuổi nhất định so với mức ảnh hưởng cực đại (100%) của chính hormone đó, đối với trẻ nam trong khoảng độ tuổi từ 1 đến 20.</p><p>1. X, Y, Z là tương ứng với hormone nào sau đây: GH, Thyroxine, Testosterone? Giải thích.</p><p>2. So với người bình thường, khỏe mạnh, trẻ nam 15 tuổi bị nhược năng tuyến yên(giảm khả năng tiết các hormone tuyến yên) có hàm lượng mỗi hormone X, Y, Z tăng, giảm hay không đổi? Giải thích.</p><p>3. Ở những trẻ mắc phải khối u tinh hoàn gồm cá tế bào kẽ Leydig, nồng độ testosterone của chúng có thể cao gấp 100 lần bình thường. Hãy dự đoán chiều cao của những đứa trẻ này so với tiềm năng di truyền của chúng. Giải thích.</p>",
                image: "/media/Grade11/hmxyz.jpg",
                answer: "<p>1. X là GH, Y là testosterone, Z là thyroxine. Vì ở người bình thường khỏe mạnh, mứu ảnh hưởng của hormone testosterone đến sinh trưởng của cơ thể tăng từ thời kì tiền dậy thì và đạt đỉnh ở giai đoạn dậy thì (12 - 16 tuổi, tương ứng với Y). Hormone thyroxine có thụ thể tiếp nhận ở hầu hết mọi loại tế bào của cơ thể. Giai đoạn đầu đời, hệ thần kinh phát triển mạnh và mức ảnh hưởng của hormone này đối với cơ thể được thể hiện mạnh ngay ở nhưng năm đầu đời (1 - 4 tuổi, tương ứng với Z). Hormone GH ảnh hưởng đến sự sinh trưởng của cơ, xương, các nội quan nên mức ảnh hưởng đến sinh trưởng mạnh từ 4 tuổi đến dậy thì (tương ứng với X).</p><p>2. Hàm lượng X giảm, Y giảm, Z giảm. Vì nhược năng tuyến yên nên giảm tiết GH, giảm TSH làm giảm kích thích tuyến giáp tiết Thyroxine, giảm LH làm giảm kích thích tế bào Leydic tiết testosterone.</p><p>3. Những đứa trẻ này thấp hơn tiềm năng di truyền của chúng. Do nồng độ testosterone trong máu cao làm ức chế mạnh tuyến yên làm tuyến yên giảm tiết GH, không kích thích quá trình phát triển của xương làm cho cơ thể thấp hơn so với tiềm năng di truyền.</p>"
            },
            {
                question: "<p>TB-STVPTOĐV-HSG-004. Hormone tuyến giáp (T3 và T4) điều hòa sự trao đổi chất. Sự giải phóng của chúng được thể hiện ở hình sau. T4 có thể được chuyển hóa thành T3 trong các mô.</p><p>a) Hãy ghi chú các kí hiệu A, B, C, D, E, F.</p><p>b) Mức hormone nào dự đoán sẽ tăng lên ở những bệnh nhân mắc các bệnh sau đây so với người khỏe mạnh? Giải thích.</p><p>b1 - Một bệnh nhân bị viêm tuyến giáp Hashimoto gây ra sự phá hủy miễn dịch đến mô tuyến giáp.</p><p>b2 - Một bệnh nhân mắc bệnh Graves, cơ thể sản sinh ra kháng thể bám và kích thích thụ thể TSH (TSHR).</p><p>b3 - Một bệnh nhân lạm dụng thuốc, uống thuốc bổ sung nhiều T4 với hi vọng thuốc sẽ giúp họ giảm cân.</p><p>b4 - Bệnh nhân có khối u ở thùy trước tuyến yên ở vùng tiết TSH.</p><p>b5 - Bệnh nhân không nhạy cảm hormone tuyến giáp, do đột biến hỏng toàn bộ thụ thể hormone tuyến giáp.",
                image: "/media/Grade11/hmtuyengiap.png",
                answer: "<p>a) A - vùng dưới đồi; B - thùy trước tuyến yên; C - Tuyến giáp; D - Cơ thể/ mô; E - TSH; F - TRH.</p><p>b1) TRH và TSH tăng vì bệnh nhân bị viêm tuyến giáp Hashimoto gây ra sự phá hủy miễn dịch đến mô tuyến giáp làm giảm T3, T4 nên giảm ức chế ngược lên tuyến yên và vùng dưới đồi làm chúng tăng tiết TRH và TSH.</p><p>b2) T3 và T4 tăng vì bệnh nhân mắc Graves, cơ thể sản sinh ra kháng thể bám và kích thích thụ thể TSH (TSHR) làm tuyến giáp tăng tiết T3, T4 gây tăng ức chế người vùng dưới đồi và tuyến yên làm giảm tiết TRH và TSH.</p><p>b3) T3, T4 tăng vì bệnh nhân làm dụng thuốc, uống thuốc bổ sung nhiều T4 làm tăng T4 trong máu, mô làm T4 chuyển thành T3 trong các mô. T3, T4 tăng làm tăng ức chế người vùng dưới đồi và tuyến yên làm giảm tiết TRH và TSH.</p><p>b4) THS, T3, T4 tăng vì bệnh nhân có khối u ở thùy trước tuyến yên ở vùng tiết TSH làm tăng tiết TSH nên kích thích tuyến giáp tiết T3, T4 làm tăng ức chế ngược tới vùng dưới đồi làm giảm tiết TRH.</p><p>b5) TRH, TSH, T3, T4 tăng vì bệnh nhân không nhạy cảm hormone tuyến giáp, do đột biến hỏng toàn bộ thụ thể hormone tuyến giáp nên không ức chế ngược âm tính lên vùng dưới đồi và tuyến yên làm tăng TRH và TSH nên tăng kích thích tuyến giáp sản sinh T3 và T4.</p>"
            },
            {
                question: "<p>TB-STVPTOĐV-HSG-005. Người ta tiến hành nghiên cứu đánh giá mức ảnh hưởng theo lứa tuổi của 3 hormone X, Y, Z đến sinh trưởng của trẻ nam. Kết quả nghiên cứu cho thấy, mỗi hormone có mức ảnh hưởng đến sinh trưởng khác nhau và phụ thuộc vào độ tuổi của trẻ. Số liệu trong hình sau là tỉ lệ % mức độ ảnh hưởng đến sinh trưởng của mỗi loại hormone ở độ tuổi nhất định so với mức ảnh hưởng cực đại (100%) của chính hormone đó đối với trẻ nam trong khoảng độ tuổi tử 1 đến 20. Hãy trả lời các câu hỏi sau:</p><p>a) X, Y, Z là tương ứng với hormone nào sau đây: GH, Thyroxine, Testosterone? Giải thích.</p><p>b) Só với người bình thường khỏe mạnh, trẻ nam 15 tuổi bị nhược năng tuyến yên (giảm khả năng tiết các hormone tuyến yên) có hàm lượng mỗi loại hormone X, Y, Z tăng, giảm hay không đổi? Giải thích.</p>",
                image: "/media/Grade11/bthormonexyz.jpg",
                answer: "<p>a) X là GH, Y là Testosterone, Z là Thyroxine. Vì ở người thường khỏe mạnh, mức ảnh hưởng của hormone testosterol đến sinh trưởng của cơ thể tăng từ thời kì tiền dậy thì và đạt đỉnh ở giai đoạn dậy thì (12-16 tuổi), tương ứng với đường hormone Y. Hormone Thyroxine có thụ thể tiếp nhận ở hầu hết mọi loại tế bào của cơ thể. Giai đoạn đầu đời, hệ thần kinh phát triển mạnh và mức ảnh hưởng của hormone này đối với cơ thể thể hiện mạnh ngay những năm đầu đời (1-4 tuổi), tương ứng với hormone Z. Hormone GH ảnh hưởng đến sự sinh trưởng của cơ, xương, các nội quan nên mức ảnh hưởng đến sinh trưởng mạnh tử 4 tuổi đến tuổi dậy thì, tương ứng đường hormone X.</p><p>b) Hàm lượng X giảm, Y giảm, Z giảm. Vì nhược năng tuyến yên nên giảm tiết GH, giảm TSH làm giảm kích thích tuyến giáp tiết Thyroxine, giảm LH làm giảm kích thích tế bào Leydic tiết testosterone.</p>"
            },
            {
                question: "TB-STVPTOĐV-HSG-006. Ba bệnh nhân có biểu hiện ốm yếu, thể lực kém, luôn mệt mỏi và trí tuệ kém phát triển do thiếu thyroxine. Xét nghiệm sinh hóa được kết quả về nồng độ các hormone trong máu như trong bảng sau. Hãy dự đoán nguyên nhân dẫn đến thiếu thyroxine ở mỗi bệnh nhân trên.",
                image: "/media/Grade11/hmtgiap.png",
                answer: "<p>- Bệnh nhân 1: Nồng độ TRH, TSH và TH đều thấp có thể do vùng dưới đồi không đáp ứng với nồng độ TH thấp.</p><p>- Bệnh nhân 2: Lượng TRH cao trong khi lượng TSH và TH vẫn thấp có thể do tuyến yên không đáp ứng với TRH hoặc TRH mất hoạt tính. </p><p>- Bệnh nhân 3: Lượng TRH và TSH cao trong khi lượng TH thấp có thể do: tuyến giáp không đáp ứng với TSH (trường hợp này không phì đại tuyến giáp); hoặc do thiếu iodine hay rối loạn tuyến giáp khiến TH không tổng hợp được hoặc có tổng hợp nhưng mất hoạt tính (trường hợp này tuyến giáp hoạt động mạnh gây phì đại tuyến giáp).</p>"
            },
            {
                question: "<p>TB-STVPTOĐV-HSG-007. Hình dưới đây thể hiện mức độ hormone GnRH, FSH, Estrogen (tỉ lệ % so với chỉ số bình thường của nhóm đối chứng) trong máu ngoại vi của chuột. Mỗi nhóm chuột thí nghiệm (C1 đến C5) được tiêm liên tục từ 1 đến 20 tuần tuổi. Chuột đối chứng là chuột cái khỏe mạnh bình thường.</p><p>a) Mỗi mô tả dưới đây tương ứng với nhóm chuột nào C1, C2, C3, C4 hay C5? Giải thích.</p><p>+ Chuột được tiêm chất làm nhược năng tuyến sinh dục.</p><p>+ Chuột bị tiêm hỗn hợp hoạt chất có cấu trúc/ tác dụng tượng tự progesterone và estrongen.</p><p>+ Chuột bị tiêm chất làm giảm nhạy cảm thụ thể GnRN ở tuyến yên.</p><p>b) So với nhóm chuột đối chứng, nhóm chuột C4 có tỉ lệ mỡ cơ thể tối đa cao hơn, thấp hơn hay tương đương ? Giải thích.</p><p>c) So với chuột đối chứng, chuột thí nghiệm được tiêm liên tục estrogen từ 1 tới 20 tuần tuổi có trọng lượng cơ thể tối đa cao hơn, thấp hơn hay tương đương ? Giải thích.</p>",
                image: "/media/Grade11/tiemhmty.png",
                answer: "<p>a) C1, chuột bị tiêm thuốc nhược năng tuyến sinh dục, giảm tiết estrogen làm giảm ức chế ngược lên tuyến yên và vùng dưới đồi làm FSH tăng, GnRH tăng và estrogen giảm. C3, tiêm hỗn hợp estrogen và progesterone làm tăng ức chế vùng dưới đồi, làm giảm tiết GnRH gây ức chế tuyến yên, giảm tiết FSH, giảm estrogen. Estrogen cao là do tiêm vào. C2, giảm nhạy cảm GnRH làm giảm FSH nên giảm estrogen làm giảm ức chế ngược lên vùng dưới đồi và tăng GnRH.</p><p>b) Cao hơn. Do estrogen tăng tích trữ và phát triển mô mỡ nên lượng estrogen cao hơn bình thường ở C4, làm cho tỉ lệ mỡ cơ thể tối đa cao hơn. Testosterone tích trữ cơ.</p><p>c) Thấp hơn.Vì tiêm liên tục estrogen từ 1 tới 20 tuần tuổi làm lượng estrogen trong cơ thể tăng cao gây dậy thì sớm.Năng lượng tập trung vào sinh sản nên mức sinh trưởng giảm vì chiều dài cơ xương giảm, trọng lượng cơ thể giảm.</p>"
            },
            {
                question: "TB-STVPTOĐV-HSG-008. Hội chứng buồng trứng đa nang (PCOS) là một rối loạn thường gặp ở nữ giới, triệu chứng điển hình là sự tăng nồng độ testosterone, tế bào nang trứng phát triển nhiều cùng lúc nhưng không có trứng rụng. Hình sau miêu tả sự tương tác bằng hormone giữa tuyến yên và các tế bào của buồng trứng.</p><p>a) Tại sao béo phì ở nữ giới gây ra nguy cơ cao mắc buồng trứng đa nang? Biết khi nồng độ insulin cao trong máu có thể kích thích sự tiết LH độc lập với sự tiết FSH ở tuyến yên.</p><p>b) Giải thích các đặc điểm kiểu hình thường gặp của hội chứng này: mụn trứng cá, mọc ria mép, rụng tóc, buồng trứng có nhiều nang kích thước nhỏ.</p>",
                image: "/media/Grade11/pcos.png",
                answer: "<p>a) Người béo phì thường kèm theo chứng kháng insulin làm nồng độ insulin trong máu cao, tăng tiết FSH độc lập với LH, tăng kích thích tế bào nang sản sinh androgen nhưng không kích thích tế bào hạt chuyển adrogen thành estrogen. Sự tăng adrogen làm nhiều tế bào nang trứng phát triển cùng một lúc nhưng không rụng trứng (Bệnh PCOS).</p><p>b) Các bệnh nhân PCOS biểu hiện hàm lượng androgen cao, gây tăng tiết chất nhờn có lipid gây tiền viêm, biểu hiện mụn trứng cá trên da.Adrogen là hormone sinh dục nam, kích thích hình thành các đặc điểm đặc trưng ở nam bao gồm mọc ria mép, rụng tóc, ức chế sự phát triển nang trứng ở buồng trứng.</p>"
            },
            {
                question: "TB-STVPTOĐV-HSG-009. Lượng glucocorticoid cao mãn tính, được gọi là hội chúng Cushing, có thể gây béo phì, yếu cơ và trầm cảm. Hoạt động quá mức của tuyến yên hoặc tuyến thượng thận có thể là nguyên nhân. Để xác định tuyến nào có hoạt động bất thường ở một bệnh nhân cụ thể (bệnh nhân X), các bác sĩ dùng thuốc dexamethasone, một glucocorticoid tổng hợp ngăn giải phóng ACTH. Dựa trên biểu đồ dưới đây, hãy cho biết tuyến nào bị ảnh hưởng ở bệnh nhân X?",
                image: "/media/Grade11/thuoccortisol.jpg",
                answer: "Ở người bình thường, tuyến yên tiết ACTH gây kích thích tuyến thượng thận tiết glucocorticoid (cortisol) làm phân giải protein và chất béo, chuyển hóa thành đường glucose. Bệnh nhân X vẫn sản xuất quá nhiều cortisol mặc dù tuyến yên không gửi tín hiệu (ACTH) đến tuyến thượng thận do bị dexamethasone chặt lại. Vì vậy, bệnh nhân này có tuyến thượng thận hoạt động quá mức."
            },
            {
                question: "<p>TB-STVPTOĐV-HSG-010. Hình sau mô tả sự biến đổi của các hormone (1, 2, 3, 4) trong một chu kì kinh nguyệt ở phụ nữ.</p><p>a) Gọi tên các hormone 1, 2, 3, 4 và các giai đoạn D, E, F.</p><p>b) Nồng độ trung bình của hormone 4 ở người phụ nữ tại thời điểm sau mãn kinh cao hơn hay thấp hơn so với thời điểm người đó đang trong độ tuổi sinh sản? Giải thích.</p><p>c) Nồng độ trung bình của hormone 3 ở người phụ nữ trong độ tuổi sinh sản bị ưu năng vỏ tuyến trên thận (dẫn đến có nồng độ testosterone cao) cao hay thấp hơn so với người phụ nữ khỏe mạnh bình thường cùng độ tuổi? Giải thích.</p><p>d) Nồng độ trung bình của hormone 1 của người phụ nữ đang uống một loại thuốc tránh thai hằng ngày cao hơn hay thấp hơn so với thời điểm không uống thuốc tránh thai? Giải thích.Biết rằng thuốc tránh thai đó có chứa hoạt chất ethinylestradiol (có tác dụng tương tự estrogen) và desogestrel (tác dụng tương tự progesterone).</p>",
                image: "/media/Grade11/dtckkn.jpg",
                answer: "<p>a) Tên các hormone: 1 - FSH; 2 - estrogen; 3 - LH; 4 - progesterone. Các giai đoạn: D - kinh nguyệt; E - pha nang trứng; F - pha thể vàng.</p><p>b) Sau mãn kinh, không có trứng rụng nên không có thể vàng, không tạo progesterone nên nồng độ hormone 4(progesterone) của người phụ nữ đã mãn kinh thấp hơn.</p><p>c) Người phụ nữ trong độ tuổi sinh sản bị ưu năng vỏ tuyến trên thận có nồng độ trung bình hormone 3 (LH) thấp hơn. Nồng độ testosterone cao hơn ở người bị ưu năng vỏ tuyến trên thận gây ức chế ngược âm tính lên tuyến yên làm tuyến yên giảm tiết LH.</p><p>d) Nồng độ trung bình của hormone 1 (FSH) của người phụ nữ đang uống thuốc tránh thai hằng ngày thấp hơn so với thời điểm không uống thuốc.Vì nồng độ cao estrogen và progesterone trong thuốc tránh thai gây ức chế ngược ập tính lên tuyến yên làm giảm tiết FSH.</p>"
            },
            {
                question: "TB-STVPTOĐV-HSG-011. Trong một thí nghiệm, những con chuột được chia thành 3 lô. Một lô tiêm hormone vùng dưới đồi CRH (hormone kích tích tuyến yên sản sinh ACTH). Một lô tiêm TSH (hormone kích thích tuyến giáp). Lô còn lại (đối chứng) tiêm dung dịch sinh lí. Sau hai tuần, người ta xác định khối lượng của một số tuyến nội tiết và khối lượng cơ thể của các lô chuột. Kết quả thu được như trong bảng. Lô thí nghiệm 1 và lô thí nghiệm 2 được tiêm loại hormone nào? Giải thích kết quả thí nghiệm.",
                image: "/media/Grade11/tiemcrhtsh.png",
                answer: "<p>Lô 1 được tiêm TSH và lô 2 được tiêm CRH. Ở lô 1 tiêm TSH, THS tăng làm tăng khối lượng tuyến giáp từ 250 lên 500 mg và gây tăng tiết thyroxine. Thyroxine tăng gây điều hòa ngược âm tính lên vùng dưới đồi làm giảm tiết hormone giải phóng CRH. Hormone CRH giảm làm tuyến yên giảm khối lượng từ 12,9 mg xuống 8 mg. Tyroxine tăng làm tăng tốc độ chuyển hóa, tăng sử dụng vật chất và năng lượng làm khối lượng cơ thể giảm từ 400 g xuống 252 g.</p><p>Lô 2 tiêm CRH, CRH tăng làm tăng khối lượng tuyến yên từ 12, 9 mg lên 14, 5 mg và gây tăng tiết ACTH.ACTH tăng cao làm tăng khối lượng tuyến trên thận từ 40 mt lên 75 mg và gây tăng tiết cortisol.Cortisol tăng làm tăng phân giải protein và lipid, làm khối lượng cơ thể giảm từ 400 g xuống 275 g.</p>"
            },
        ],
        level5: [
            {
                question: "TB-STVPTOĐV-CW-001 (https://nhantri.top/Biologyexp/cwSTPTDV.html). Trò chơi ô chữ về Sinh trưởng và phát triển ở động vật.",
                answer: "Giai đoạn phôi, giai đoạn hậu phôi, vitamin D, lột xác, hoàn toàn, không hoàn toàn, không qua biến thái, testosterone, estrogen, biến thái."
            },

        ],
    },
    saKQSSSV: {
        level1: [
            {
                question: "TB-KQSSSV-L1-001. Khi đi học tập trải nghiệm trong rừng của Vườn quốc gia Cúc Phương, các học sinh được quan sát một số hiện tượng sinh sản của động, thực vật. Có bao nhiêu nhận định nói về đặc điểm của hình thức sinh sản vô tính?<br/>(1) Cá thể sống độc lập, đơn lẻ vẫn có thể tạo ra con cháu.<br/>(2) Đến mùa sinh sản, bướm cái tiết pheromone dẫn dụ bướm đực bay thành đàn.Bướm đực thụ tinh cho bướm cái và đẻ trứng ở mặt dưới của lá cây.<br/>(3) Một số loài cây chỉ có thể thích nghi tốt với môi trường sống ổn định, ít biến động.<br/>(4) Một số loài động, thực vật được sinh ra rất nhanh, có kiểu hình giống nhau và giống cá thể mẹ về các đặc điểm di truyền.<br/>(5) Động, thực vật trong rừng rất đa dạng và phong phú do có sự đa dạng về di truyền.",
                answer: "3"
            },

            // Thêm các câu hỏi SA KQSSSV level 1 khác...
        ],
        level2: [
            {
                question: "TB-KQSSSV-L2-001. ...",
                answer: "..."
            },

            // Thêm các câu hỏi SA KQSSSV level 2...
        ],
        level3: [
            {
                question: "TB-KQSSSV-L3-001. ...",
                image: "/media/Grade12/tinhsanluongg.png",
                answer: "..."
            },


        ],
        level4: [
            {
                question: "TB-KQSSSV-L4-001. ...",
                image: "/media/Grade12/tinhsanluongg.png",
                answer: "..."
            },


        ],
        level5: [
            {
                question: "TB-KQSSSV-KTTT-001. Khái niệm về sinh sản ở sinh vật: Nêu khái niệm về sinh sản ở sinh vật.",
                answer: "– Sinh sản là quá trình tạo ra các cá thể mới, đảm bảo sự phát triển liên tục của loài.</br>– Sinh sản là quá trình sinh học mà các sinh vật mới được tạo ra từ thế hệ trước của chúng.</br>– Sinh sản là một tính năng cơ bản của sự sống; mỗi sinh vật tồn tại như là kết quả của sinh sản."
            },
            {
                question: "TB-KQSSSV-KTTT-002. Khái niệm sinh sản vô tính: Thế nào là sinh sản vô tính?",
                image: "/media/Grade11/caydautay.png",
                answer: "Sinh sản vô tính là sự sinh sản không có sự hợp nhất của các giao tử đực với giao tử cái.Con sinh ra giống nhau và giống hệt mẹ về di truyền.</br>a) Mô tả các đặc điểm sinh sản vô tính ở thực vật.</br> b) So sánh cơ thể mẹ với cơ thể con, giải thích sự truyền đạt vật chất di truyền từ cơ thể mẹ sang cơ thể con.</br>c. Mô tả các giai đoạn (từ 1 đến 4) của quá trình sinh sản ở thủy tức.</br>d) Giải thích sự truyền đạt vật chất di truyền từ cơ thể mẹ sang cơ thể mới và cơ chế sự điều hòa sinh sản của thủy tức."
            },
            {
                question: "TB-KQSSSV-KTTT-003. Khái niệm sinh sản vô tính: Thế nào là sinh sản hữu tính?",

                answer: "Sinh sản hữu tính là sự sinh sản có sự hợp nhất của giao tử đực (n) với giao tử cái (n) để hình thành hợp tử (2n), hợp tử phát triển thành phôi và thành cá thể mới mang thông tin di truyền của cả bố và mẹ.</br>a) Giải thích sự truyền đạt vật chất di truyền thông qua cơ chế phát sinh giao tử, thụ tinh, hình thành cơ thể mới ở thực vật sinh sản hữu tính.</br>b) Giải thích sự truyền đạt vật chất di truyền thông qua cơ chế phát sinh giao tử, thụ tinh, hình thành cơ thể mới ở thực vật sinh sản hữu tính.</br>c) Giải thích sự truyền đạt vật chất di truyền thông qua cơ chế phát sinh giao tử, thụ tinh, hình thành cơ thể mới ở động vật sinh sản hữu tính (người)."
            },
            {
                question: "TB-KQSSSV-KTTT-004. Điều hòa sinh sản</br>a) Nếu không có cơ chế điều hòa sinh sản, sinh vật sẽ sinh sản như thế nào?</br>b) Phân tích ý nghĩa của sự điều hòa sinh sản ở sinh vật.",

                answer: "Điều hòa sinh sản được coi là cơ chế giúp cho sinh vật thực hiện sinh sản hài hòa và ổn định. Cơ chế này tác động đến quá trình phân chia cơ thể (sinh sản vô tính), điều hòa phát sinh giao tử, thụ tinh hình thành cơ thể mới (sinh sản hữu tính)."
            },
            {
                question: "TB-KQSSSV-KTTT-005. Nêu vai trò của sinh sản đối với sinh vật.",

                answer: "Giúp cho sự tồn tại và phát triển liên tục của loài, bảo tồn đa dạng sinh học, cung cấp và bảo tồn nguồn gene, là nguồn nguyên liệu cho chọn lọc tự nhiên và tiến hóa.</br>a) Vận dụng vai trò của sinh sản vào trồng trọt và chăn nuôi như thế nào?</br>b) Ý nghĩa của sinh sản đối với việc nâng cao sức khỏe sinh sản và chất lượng cuộc sống của con người."
            },
            {
                question: "TB-KQSSSV-KTTT-006. Bạch tuộc sinh sản như thế nào?",

                answer: "Bạch tuộc là loài đẻ trứng. Chúng có một quá trình sinh sản hết sức kì lạ. Khi giao cấu, con đực dùng tua (thường được gọi là “tay giao cấu”) để đưa tinh trùng vào người con cái. Bạch tuộc cái có thể giữ tinh trùng trong người cho đến khi trứng sẵn sàng để thụ tinh (trung bình khoảng 200.000 trứng). Con mẹ sau đó sẽ bảo vệ và cung cấp oxygen cho trứng bằng cách thổi nước qua."
            },
            {
                question: "TB-KQSSSV-KTTT-002. Ếch đực Darwin sinh sản có gì đặc biệt?",

                answer: "Ếch đực Darwin sinh con bằng miệng, loài ếch này vẫn đẻ trứng như bình thường, con đực sau đó sẽ nuốt trứng của chúng vào bụng, ấp trứng trong dạ dày trong ít nhất 6 tuần, trứng sẽ nở thành nòng nọc. Sau đó, con đực sẽ nôn chúng ra qua đường miệng của mình. Khi loài ếch này nuốt trứng vào bụng, dạ dày của chúng sẽ tạm thời ngưng tiết ra chất acid để trứng không bị phá hủy như thức ăn. Thời gian ấp trứng chúng cũng không ra ngoài kiếm ăn."
            },
        ],
    },
    saSSOTV: {
        level1: [
            {
                question: "TB-SSOTV-L1-001.  Có rất nhiều loài thực vật có hoa ở trong rừng nguyên sinh. Trong các cấu trúc sau: quả chứa hạt, cây mầm, hạt nảy mầm, cây con, cây trưởng thành. Có bao nhiêu câu trúc có mặt trong vòng đời ở thực vật có hoa?",
                answer: "5"
            },

            // Thêm các câu hỏi SA SSOTV level 1 khác...
        ],
        level2: [
            {
                question: "TB-SSOTV-L2-001. ...",
                answer: "0,12"
            },

            // Thêm các câu hỏi SA SSOTV level 2...
        ],
        level3: [
            {
                question: "TB-SSOTV-L3-001. ...",
                image: "/media/Grade12/tinhsanluongg.png",
                answer: "..."
            },


        ],
        level4: [
            {
                question: "TB-SSOTV-L4-001. ...",
                image: "/media/Grade12/tinhsanluongg.png",
                answer: "..."
            },


        ],
        level5: [
            {
                question: "TB-SSOTV-CW-001 (https://nhantri.top/Biologyexp/cwSSOTV.html). Trò chơi ô chữ về Sinh sản ở thực vật.",
                answer: "Sinh sản, vô tính, hữu tính, bằng bào tử, giâm cành, chiết cành, ghép, invitro, thụ phấn, thụ tinh."
            },

        ],
    },
    saSSODV: {
        level1: [
            {
                question: "TB-KQSSSV-L1-001. ...",
                answer: "4"
            },

            // Thêm các câu hỏi SA KQSSSV level 1 khác...
        ],
        level2: [
            {
                question: "TB-KQSSSV-L2-001. ...",
                answer: "0,12"
            },

        ],
        level3: [
            {
                question: "TB-KQSSSV-L3-001. ...",
                image: "/media/Grade12/tinhsanluongg.png",
                answer: "2,31"
            },


        ],
        level4: [
            {
                question: "TB-KQSSSV-L4-001. ...",
                image: "/media/Grade12/tinhsanluongg.png",
                answer: "..."
            },

        ],
        level5: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "..."
            },


        ],
    },
    saMQHCQT: {
        level1: [
            {
                question: "TB_MQHGCQTSL_L1_001. Có bao nhiêu phát biểu dưới đây là đúng khi nói về Vườn quốc gia Cúc Phương?<br/>(1) Vườn quốc gia Cúc Phương là rừng nguyên sinh, có đa dạng sinh học cao.<br/>(2) Trong Vườn quốc gia Cúc Phương, các loài thực vật duy trì các thế hệ nhờ sinh sản vô tính còn các loài động vật duy trì thế hệ nhờ sinh sản hữu tính.<br/>(3) Các trung tâm bảo tồn của Vườn quốc gia Cúc Phương có vai trò nhân bản vô tính các loài động vật trong điều kiện nuôi nhốt.<br/>(4) Trong Vườn quốc gia Cúc Phương có thể tìm thấy cây Chò chỉ, là loại cây hai lá mầm, chúng có hai kiểu sinh trưởng là sơ cấp và thứ cấp.",
                answer: "2"
            },

        ],
        level2: [
            {
                question: "...",
                answer: "0,12"
            },

        ],
        level3: [
            {
                question: "...",
                image: "/media/Grade12/tinhsanluongg.png",
                answer: "2,31"
            },

        ],
        level4: [
            {
                question: "...",
                image: "/media/Grade12/tinhsanluongg.png",
                answer: "..."
            },

        ],
        level5: [
            {
                question: "...",
                image: "/media/Grade11/chutrinhtitrogen.png",
                answer: "..."
            },


        ],
    },
};

// Cập nhật tổng số câu hỏi
function updateTotal() {
    let total = 0;
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        total += parseInt(input.value) || 0;
    });
    document.getElementById('total-questions').textContent = total;

    const errorMessage = document.getElementById('error-message');
    if (total > 400) {
        errorMessage.textContent = 'Tổng số câu hỏi không được vượt quá 400!';
    } else {
        errorMessage.textContent = '';
    }
}

// Thêm sự kiện cho các input
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', updateTotal);
});

// Lấy câu hỏi ngẫu nhiên
function getRandomQuestions(questions, count) {
    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Tạo đề kiểm tra
function generateExam() {
    const total = parseInt(document.getElementById('total-questions').textContent);
    if (total > 400) {
        alert('Tổng số câu hỏi không được vượt quá 400!');
        return;
    }

    const examContent = document.getElementById('exam-content');
    const answersContent = document.getElementById('answers-content');
    let examHtml = '<h2>ĐỀ KIỂM TRA</h2>';
    let answersHtml = '<h2>ĐÁP ÁN</h2>';
    let questionNumber = 1;

    // Generate MC KQTDCCHNL questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcKQTDCCHNL-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcKQTDCCHNL[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                                                    <div class="question">
                                                        <div>
                                                            <span>Câu ${questionNumber}:</span> ${q.question}
                                                        </div>
                                                        ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100px; height: auto;">` : ""}
                                                        <div class="mcKQTDCCHNL-options">
                                                            ${q.options.map((opt, idx) => `
                                                                <div class="mcKQTDCCHNL-option" data-index="${idx}">

                                                                    <div class="mcKQTDCCHNL-option-text">${opt}</div>
                                                                </div>
                                                            `).join('')}
                                                        </div>
                                                    </div>
                                                `;
            answersHtml += `
                                                    <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                                                `;
            questionNumber++;
        });
    });
    // Generate MC TDNVK questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcTDNVK-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcTDNVK[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                                                    <div class="question">
                                                        <div>
                                                            <span>Câu ${questionNumber}:</span> ${q.question}
                                                        </div>
                                                        ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        <div class="mcTDNVK-options">
                                                            ${q.options.map((opt, idx) => `
                                                                <div class="mcTDNVK-option" data-index="${idx}">

                                                                    <div class="mcTDNVK-option-text">${opt}</div>
                                                                </div>
                                                            `).join('')}
                                                        </div>
                                                    </div>
                                                `;
            answersHtml += `
                                                    <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                                                `;
            questionNumber++;
        });
    });
    // Generate Di truyền Mendel questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcQHOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcQHOTV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                                          <div class="question">
                                              <div>
                                                  <span>Câu ${questionNumber}:</span> ${q.question}
                                              </div>
                                              ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                              <div class="mcQHOTV-options">
                                                  ${q.options.map((opt, idx) => `
                                                      <div class="mcQHOTV-option" data-index="${idx}">

                                                          <div class="mcQHOTV-option-text">${opt}</div>
                                                      </div>
                                                  `).join('')}
                                              </div>
                                          </div>
                                      `;
            answersHtml += `
                                          <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                                      `;
            questionNumber++;
        });
    });
    // Generate MC Di truyền Morgan questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcHHOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcHHOTV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcHHOTV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcHHOTV-option" data-index="${idx}">

                                              <div class="mcHHOTV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC Di truyền Bổ sung Mendel
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcDDVTHDV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcDDVTHDV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcDDVTHDV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcDDVTHDV-option" data-index="${idx}">

                                              <div class="mcDDVTHDV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC Đột biến gene questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcHHODV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcHHODV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcHHODV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcHHODV-option" data-index="${idx}">

                                              <div class="mcHHODV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC Đột biến NST questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcTHODV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcTHODV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcTHODV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcTHODV-option" data-index="${idx}">

                                              <div class="mcTHODV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC Di truyền học người và ứng dụng DTH questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcMDONDV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcMDONDV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcMDONDV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcMDONDV-option" data-index="${idx}">

                                              <div class="mcMDONDV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC DT quần thể questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcBTVCBNM-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcBTVCBNM[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcBTVCBNM-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcBTVCBNM-option" data-index="${idx}">

                                              <div class="mcBTVCBNM-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC KQCUOSV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcKQCUOSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcKQCUOSV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcKQCUOSV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcKQCUOSV-option" data-index="${idx}">

                                              <div class="mcKQCUOSV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC CUOTV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcCUOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcCUOTV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcCUOTV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcCUOTV-option" data-index="${idx}">

                                              <div class="mcCUOTV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC CUODV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcCUODV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcCUODV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcCUODV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcCUODV-option" data-index="${idx}">

                                              <div class="mcCUODV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC KQSTVPT questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcKQSTVPT-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcKQSTVPT[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcKQSTVPT-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcKQSTVPT-option" data-index="${idx}">

                                              <div class="mcKQSTVPT-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC STPTOTV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcSTPTOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcSTPTOTV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcSTPTOTV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcSTPTOTV-option" data-index="${idx}">

                                              <div class="mcSTPTOTV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });

    // Generate MC Hệ sinh thái, sinh quyển và bảo vệ môi trường questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcSTPTDV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcSTPTDV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcSTPTDV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcSTPTDV-option" data-index="${idx}">

                                              <div class="mcSTPTDV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC Hệ sinh thái, sinh quyển và bảo vệ môi trường questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcKQSSSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcKQSSSV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcKQSSSV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcKQSSSV-option" data-index="${idx}">

                                              <div class="mcKQSSSV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC Hệ sinh thái, sinh quyển và bảo vệ môi trường questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcSSOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcSSOTV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcSSOTV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcSSOTV-option" data-index="${idx}">

                                              <div class="mcSSOTV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC Hệ sinh thái, sinh quyển và bảo vệ môi trường questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcSSODV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcSSODV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcSSODV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcSSODV-option" data-index="${idx}">

                                              <div class="mcSSODV-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate MC MQHCQT questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcMQHCQT-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcMQHCQT[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcMQHCQT-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcMQHCQT-option" data-index="${idx}">

                                              <div class="mcMQHCQT-option-text">${opt}</div>
                                          </div>
                                      `).join('')}
                                  </div>
                              </div>
                          `;
            answersHtml += `
                              <p>Câu ${questionNumber}: ${String.fromCharCode(65 + q.answer)}</p>
                          `;
            questionNumber++;
        });
    });
    // Generate TF KQTDCCHNL questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfKQTDCCHNL-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfKQTDCCHNL[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF TDNVK questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfTDNVK-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfTDNVK[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF QHOTV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfQHOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfQHOTV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF HHOTV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfHHOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfHHOTV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF Bổ sung Mendel questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfDDVTHDV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfDDVTHDV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF Đột biến gene questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfHHODV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfHHODV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF Đột biến NST questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfTHODV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfTHODV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF MDONDV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfMDONDV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfMDONDV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF Di truyền quần thể questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfBTVCBNM-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfBTVCBNM[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF KQCUOSV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfKQCUOSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfKQCUOSV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF CUOTV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfCUOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfCUOTV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF CUODV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfCUODV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfCUODV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF KQSTVPT questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfKQSTVPT-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfKQSTVPT[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF STPTOTV questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfSTPTOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfSTPTOTV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });

    // Generate TF Sinh trưởng và phát triển ở động vật questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfSTPTDV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfSTPTDV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF Sinh trưởng và phát triển ở động vật questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfKQSSSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfKQSSSV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF Sinh trưởng và phát triển ở động vật questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfSSOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfSSOTV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate TF Sinh trưởng và phát triển ở động vật questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfSSODV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfSSODV[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate MQHCQT questions
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfMQHCQT-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfMQHCQT[`level${level}`], count);
        questions.forEach(q => {
            examHtml += `
            <div class="question">
                <p>Câu ${questionNumber}: ${q.question}</p>
                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                <ol type="a" style="list-style-type: lower-alpha;">
                    ${q.statements.map(s => `<li>${s.text}</li>`).join('')}
                </ol>
            </div>
        `;
            answersHtml += `
            <p>Câu ${questionNumber}: ${q.statements.map((s, i) =>
                `${String.fromCharCode(97 + i)}. ${s.correct ? 'Đ' : 'S'}`).join(', ')}</p>
        `;
            questionNumber++;
        });
    });
    // Generate SA KQTDCCHNL questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saKQTDCCHNL-l${level}`).value) || 0;
        const pool = questionBank.saKQTDCCHNL[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA TDNVK questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saTDNVK-l${level}`).value) || 0;
        const pool = questionBank.saTDNVK[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA QHOTV questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saQHOTV-l${level}`).value) || 0;
        const pool = questionBank.saQHOTV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA HHOTV questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saHHOTV-l${level}`).value) || 0;
        const pool = questionBank.saHHOTV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA BS Mendel questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saDDVTHDV-l${level}`).value) || 0;
        const pool = questionBank.saDDVTHDV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });

    // Generate SA ĐBG questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saHHODV-l${level}`).value) || 0;
        const pool = questionBank.saHHODV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA ĐBNST questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saTHODV-l${level}`).value) || 0;
        const pool = questionBank.saTHODV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA MDONDV questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saMDONDV-l${level}`).value) || 0;
        const pool = questionBank.saMDONDV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA Bài tiết và cân bằng nội môi questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saBTVCBNM-l${level}`).value) || 0;
        const pool = questionBank.saBTVCBNM[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA KQCUOSV questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saKQCUOSV-l${level}`).value) || 0;
        const pool = questionBank.saKQCUOSV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA Sự phát sinh chủng loại questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saCUOTV-l${level}`).value) || 0;
        const pool = questionBank.saCUOTV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA CUODV questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saCUODV-l${level}`).value) || 0;
        const pool = questionBank.saCUODV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA KQSTVPT questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saKQSTVPT-l${level}`).value) || 0;
        const pool = questionBank.saKQSTVPT[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA STPTOTV questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saSTPTOTV-l${level}`).value) || 0;
        const pool = questionBank.saSTPTOTV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA Sinh trưởng và phát triển ở động vật questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saSTPTDV-l${level}`).value) || 0;
        const pool = questionBank.saSTPTDV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    // Generate SA Sinh trưởng và phát triển ở động vật questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saKQSSSV-l${level}`).value) || 0;
        const pool = questionBank.saKQSSSV[`level${level}`];
        const questions = ['5'].includes(level)
            ? pool.slice(0, count)
            : getRandomQuestions(pool, count);
        questions.forEach(q => {
            examHtml += `
                                                        <div class="question">
                                                            <p>Câu ${questionNumber}: ${q.question}</p>
                                                            ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                                        </div>
                                                    `;
            answersHtml += `
                                                        <p>Câu ${questionNumber}: ${q.answer}</p>
                                                    `;
            questionNumber++;
        });
    });
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saSSOTV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.saSSOTV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                                                            <div class="question">
                                                                <p>Câu ${questionNumber}: ${q.question}</p>
                                                                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}

                                                            </div>
                                                        `;
            answersHtml += `
                                                            <p>Câu ${questionNumber}: ${q.answer}</p>
                                                        `;
            questionNumber++;
        });
    });
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saSSODV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.saSSODV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                                                            <div class="question">
                                                                <p>Câu ${questionNumber}: ${q.question}</p>
                                                                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}

                                                            </div>
                                                        `;
            answersHtml += `
                                                            <p>Câu ${questionNumber}: ${q.answer}</p>
                                                        `;
            questionNumber++;
        });
    });
    // Generate SA MQHCQT questions
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saMQHCQT-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.saMQHCQT[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                                                            <div class="question">
                                                                <p>Câu ${questionNumber}: ${q.question}</p>
                                                                ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}

                                                            </div>
                                                        `;
            answersHtml += `
                                                            <p>Câu ${questionNumber}: ${q.answer}</p>
                                                        `;
            questionNumber++;
        });
    });
    examContent.innerHTML = examHtml;
    answersContent.innerHTML = answersHtml;
}

// Xuất file Word
async function exportToWord() {
    const examContent = document.getElementById('exam-content').innerHTML;
    const answersContent = document.getElementById('answers-content').innerHTML;

    // Chức năng chuyển đổi hình ảnh sang base64
    const convertImagesToBase64 = async () => {
        const images = document.querySelectorAll('#exam-content img');
        const promises = Array.from(images).map(img =>
            new Promise((resolve) => {
                if (img.complete) {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    canvas.width = img.naturalWidth;
                    canvas.height = img.naturalHeight;
                    ctx.drawImage(img, 0, 0);
                    const dataUrl = canvas.toDataURL('image/png');
                    resolve(dataUrl);
                } else {
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        const ctx = canvas.getContext('2d');
                        canvas.width = img.naturalWidth;
                        canvas.height = img.naturalHeight;
                        ctx.drawImage(img, 0, 0);
                        const dataUrl = canvas.toDataURL('image/png');
                        resolve(dataUrl);
                    };
                }
            })
        );
        return Promise.all(promises);
    };

    const base64Images = await convertImagesToBase64();

    // Thay thế các hình ảnh trong examContent với base64
    let modifiedContent = examContent;
    let imgIndex = 0;
    modifiedContent = modifiedContent.replace(/<img[^>]*src="([^"]+)"[^>]*>/g, () => {
        return `<img src="${base64Images[imgIndex++]}" style="max-width: 100%; height: auto;" />`;
    });

    const html = `
                <html>
                    <head>
                        <meta charset="UTF-8">
                        <style>
                            body {
                                font-family: Cambria, sans-serif;
                                padding: 40px;
                                text-align: justify;
                            }
                            .question {
                                margin-bottom: 30px;
                                page-break-inside: avoid;
                            }
                            @page {
                                margin: 2cm;
                            }
                        </style>
                    </head>
                    <body>
                    
                        ${modifiedContent}
                        <div class="answers">
                            ${answersContent}
                        </div>
                    </body>
                </html>
            `;

    // Create a Blob and download the Word document
    const blob = new Blob([html], { type: 'application/msword' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'de_kiem_tra.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

}
function handleLogin(event) {
    event.preventDefault(); // Ngăn chặn hành vi gửi form mặc định

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Kiểm tra thông tin đăng nhập (có thể thay thế bằng kiểm tra với dữ liệu thực)
    if (username === "Nguyễn Quang Huy" && password === "123456") {
        // Ẩn lớp phủ và hiển thị nội dung chính khi đăng nhập thành công
        document.getElementById('overlay').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';
    } else {
        // Hiển thị thông báo lỗi nếu đăng nhập sai
        const errorElement = document.getElementById('error');
        errorElement.style.display = 'block';
        errorElement.textContent = "Sai tên hoặc mật khẩu";
    }
}
