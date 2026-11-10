// Mở đầu

const questionBank = {
    mcMD: {
        level1: [
            {
                "question": "MB_MĐ_L1_001. Sinh học là ngành khoa học nghiên cứu về",
                "options": [
                    "A. sự sống.",
                    "B. vật chất.",
                    "C. năng lượng.",
                    "D. không gian."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_MĐ_L1_002. Đối tượng chính của sinh học là",
                "options": [
                    "A. các sinh vật và cấp độ tổ chức của thế giới sống.",
                    "B. các phân tử hữu cơ.",
                    "C. các tế bào.",
                    "D. các loài động vật."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_MĐ_L1_003. Mục tiêu của sinh học là",
                "options": [
                    "A. tìm hiểu cấu trúc của sinh vật.",
                    "B. tìm hiểu cấu trúc và sự vận hành của các quá trình sống.",
                    "C. nghiên cứu về động vật.",
                    "D. nghiên cứu về thực vật."
                ],
                "answer": 1,
                "image": null
            },

            {
                "question": "MB_MĐ_L1_004. Sinh học trong tương lai sẽ tập trung vào",
                "options": [
                    "A. y học cổ truyền.",
                    "B. sinh học hệ thống.",
                    "C. khoa học vật liệu.",
                    "D. khoa học máy tính."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L1_006. Theo định nghĩa của Ủy ban Môi trường và Phát triển Thế giới (WCED), phát triển bền vững là sự phát triển",
                "options": [
                    "A. giải quyết các vấn đề xã hội và môi trường.",
                    "B. đáp ứng nhu cầu hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai.",
                    "C. đảm bảo tăng trưởng kinh tế và bảo vệ môi trường.",
                    "D. khai thác và sử dụng hiệu quả tài nguyên thiên nhiên."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L1_007. Một trong những ứng dụng của sinh học vào lĩnh vực kinh tế là",
                "options": [
                    "A. nghiên cứu về đạo đức sinh học.",
                    "B. phát triển tin sinh học.",
                    "C. tạo ra những giống vật nuôi, cây trồng có khả năng chống chịu tốt.",
                    "D. bảo vệ môi trường sinh thái."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L1_008. Các vấn đề xã hội liên quan tới sinh học bao gồm",
                "options": [
                    "A. môi trường, kinh tế và giáo dục.",
                    "B. công nghệ, đạo đức và kinh tế.",
                    "C. giáo dục, môi trường và công nghệ.",
                    "D. đạo đức, kinh tế và công nghệ."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_MĐ_L1_009. Nghiên cứu sinh học góp phần cung cấp cơ sở khoa học để",
                "options": [
                    "A. bảo vệ môi trường.",
                    "B. phát triển bền vững và giải quyết các vấn đề xã hội.",
                    "C. phát triển công nghệ.",
                    "D. phát triển kinh tế."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L1_010. Hoạt động thường ngày của chúng ta ảnh hưởng tốt đến sự phát triển bền vững?",
                "options": [
                    "A. Tham gia dọn dẹp sạch sẽ khu vực nơi ở, đường đi trong xóm, làng.",
                    "B. Xả chất thải chưa qua xử lí vào môi trường.",
                    "C. Khai thác rừng, săn bắt động, thực vật quá mức.",
                    "D. Vứt rác bừa bãi, không đúng quy định."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_MĐ_L1_011. Khi nghiên cứu sinh học cần lưu ý những vấn đề gì để không vi phạm những chuẩn mực đạo đức xã hội?",
                "options": [
                    "A. Công bằng, hướng thiện.",
                    "B. Tôn trọng quyền con người, hướng thiện, công bằng.",
                    "C. Tôn trọng con người, hướng thiện.",
                    "D. Tôn trọng con người, công bằng."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L1_012. Thành tựu nào sau đây thuộc ngành công nghệ sinh học?",
                "options": [
                    "A. Tên lửa.",
                    "B. Chế tạo ô tô không người lái.",
                    "C. Tạo giống cây biến đổi gene.",
                    "D. Robot hút bụi nhà cửa."
                ],
                "answer": 1,
                "image": null
            },
        ],
        level2: [
            {
                "question": "MB_MĐ_L2_001. Việc nghiên cứu về vaccine mRNA có ý nghĩa gì trong y học?",
                "options": [
                    "A. Giúp sản xuất thuốc nhanh hơn.",
                    "B. Tạo ra kháng thể nhanh hơn.",
                    "C. Định hướng tế bào tự tạo protein kháng virus.",
                    "D. Tăng sức đề kháng tự nhiên."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_002. Trong nông nghiệp, sinh học giúp ích như thế nào?",
                "options": [
                    "A. Tạo ra máy móc hiện đại.",
                    "B. Tạo giống cây trồng kháng bệnh.",
                    "C. Sản xuất phân bón.",
                    "D. Xây dựng nhà kính."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_003. Vai trò của sinh học trong bảo vệ môi trường là gì?",
                "options": [
                    "A. Tạo ra năng lượng sạch.",
                    "B. Xử lí ô nhiễm bằng các phương pháp sinh học.",
                    "C. Sản xuất thực phẩm sạch.",
                    "D. Bảo tồn động vật."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_004. Sinh học và ngành y - dược học có mối liên hệ như thế nào?",
                "options": [
                    "A. Sản xuất thuốc.",
                    "B. Chẩn đoán bệnh.",
                    "C. Điều trị bệnh.",
                    "D. Sản xuất thuốc, chẩn đoán và điều trị bệnh."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_005. Công nghệ di truyền trong nông nghiệp giúp:",
                "options": [
                    "A. Tăng năng suất cây trồng.",
                    "B. Tạo giống kháng bệnh.",
                    "C. Cải thiện chất lượng.",
                    "D. Tạo giống kháng bệnh, tăng năng suất và cải thiện chất lượng cây trồng."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_006. Vì sao việc áp dụng công nghệ sinh học vào thực tiễn có thể gây ra những vấn đề về đạo đức?",
                "options": [
                    "A. Vì làm thay đổi năng suất cây trồng.",
                    "B. Vì tác động đến môi trường tự nhiên.",
                    "C. Vì có thể tác động đến thông tin di truyền của sinh vật.",
                    "D. Vì ảnh hưởng đến kinh tế."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_007. Mối quan hệ giữa sinh học và phát triển bền vững được thể hiện qua:",
                "options": [
                    "A. Chỉ phát triển công nghệ sinh học.",
                    "B. Chỉ tập trung vào bảo vệ môi trường.",
                    "C. Chỉ phục vụ phát triển kinh tế.",
                    "D. Việc ứng dụng sinh học giúp bảo vệ môi trường và phát triển kinh tế xã hội."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_008. Tại sao nghiên cứu sinh học cần hướng tới sự phát triển bền vững?",
                "options": [
                    "A. Vì công nghệ đang phát triển nhanh.",
                    "B. Vì cần đảm bảo hài hòa giữa phát triển và bảo vệ các thế hệ tương lai.",
                    "C. Vì chỉ cần tập trung phát triển kinh tế.",
                    "D. Vì môi trường đang bị hủy hoại."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_009. Vai trò của sinh học trong việc bảo vệ môi trường là gì?",
                "options": [
                    "A. Chỉ tập trung vào phát triển kinh tế.",
                    "B. Tạo ra nhiều sản phẩm công nghệ.",
                    "C. Nghiên cứu về di truyền.",
                    "D. Nghiên cứu và đề xuất giải pháp giảm thiểu ô nhiễm và bảo tồn đa dạng sinh học."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_010. Ý nghĩa của việc nghiên cứu sinh học đối với vấn đề đạo đức là gì?",
                "options": [
                    "A. Chỉ phục vụ phát triển kinh tế.",
                    "B. Bảo vệ môi trường.",
                    "C. Giúp hiểu và giải quyết các vấn đề đạo đức trong ứng dụng sinh học.",
                    "D. Tạo ra nhiều sản phẩm mới."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_011. Vì sao cần phải tuân thủ quy tắc an toàn trong phòng thí nghiệm?",
                "options": [
                    "A. Để tránh tai nạn và bảo vệ sức khỏe.",
                    "B. Để tiết kiệm thời gian.",
                    "C. Để đạt kết quả thí nghiệm tốt hơn.",
                    "D. Để giữ gìn thiết bị."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_012. Tại sao <b>không</b> được ăn uống trong phòng thí nghiệm?",
                "options": [
                    "A. Để giữ vệ sinh phòng thí nghiệm.",
                    "B. Tránh nhiễm các hóa chất độc hại.",
                    "C. Không làm ảnh hưởng đến thí nghiệm.",
                    "D. Để không làm ảnh hưởng đến thí nghiệm, giữ vệ sinh và tránh nhiễm hóa chất độc hại."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_013. Quá trình nghiên cứu sinh học luôn bắt đầu từ:",
                "options": [
                    "A. Thực nghiệm.",
                    "B. Quan sát.",
                    "C. Đặt giả thuyết.",
                    "D. Kết luận."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_014. Việc ghi chép số liệu quan sát có thể thực hiện thông qua:",
                "options": [
                    "A. Chỉ bằng máy ghi hình.",
                    "B. Chỉ bằng ghi chép tay.",
                    "C. Bằng cách quan sát hoặc thiết bị ghi hình.",
                    "D. Chỉ bằng thiết bị chuyên dụng."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_015. Mục đích của việc đề xuất giả thuyết khoa học là",
                "options": [
                    "A. Để có câu trả lời ngay lập tức.",
                    "B. Để giải thích hiện tượng quan sát được.",
                    "C. Để kết thúc nghiên cứu.",
                    "D. Để bắt đầu quan sát."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_016. Tại sao tế bào được coi là đơn vị cơ bản của sự sống?",
                "options": [
                    "A. Vì tế bào là cấp độ nhỏ nhất.",
                    "B. Vì tế bào có đầy đủ các đặc điểm của sự sống.",
                    "C. Vì tế bào dễ quan sát.",
                    "D. Vì tế bào có trong mọi sinh vật."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_017. Khi nói các cấp độ tổ chức sống là những hệ mở, điều này có nghĩa là",
                "options": [
                    "A. Chúng luôn trao đổi vật chất với môi trường.",
                    "B. Chúng không bao giờ thay đổi.",
                    "C. Chúng hoàn toàn độc lập với môi trường.",
                    "D. Chúng không cần năng lượng để tồn tại."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_018. Mối quan hệ giữa các cấp độ tổ chức thể hiện rõ nhất qua:",
                "options": [
                    "A. Kích thước của chúng.",
                    "B. Màu sắc của chúng.",
                    "C. Sự chuyển hóa vật chất và năng lượng.",
                    "D. Vị trí của chúng trong không gian."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_019. Tính tự điều chỉnh của sinh vật được hiểu là",
                "options": [
                    "A. Khả năng thích nghi với môi trường mới.",
                    "B. Khả năng duy trì trạng thái ổn định bên trong.",
                    "C. Khả năng sinh sản.",
                    "D. Khả năng trao đổi chất."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L2_020. Các bào quan trong tế bào có mối quan hệ với nhau thông qua:",
                "options": [
                    "A. Vị trí trong tế bào.",
                    "B. Kích thước của chúng.",
                    "C. Quá trình trao đổi chất.",
                    "D. Màu sắc của chúng."
                ],
                "answer": 2,
                "image": null
            },
            // Thêm các câu hỏi MC level 2 khác...

        ],
        level3: [
            {
                "question": "MB_MĐ_L3_001. Khi nghiên cứu về virus SARS_CoV_2, các nhà khoa học đã ứng dụng kiến thức nào sau đây?",
                "options": [
                    "A. Sinh học phân tử và di truyền học.",
                    "B. Sinh học tế bào và miễn dịch học.",
                    "C. Sinh học phân tử, sinh học tế bào, di truyền học và miễn dịch học.",
                    "D. Di truyền học và miễn dịch học."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_002. Trong việc xử lí ô nhiễm môi trường, <em>Chlorella vulgaris</em> được ứng dụng để",
                "options": [
                    "A. Phân hủy rác thải.",
                    "B. Hấp thụ CO₂.",
                    "C. Tạo năng lượng sinh học.",
                    "D. Làm sạch nước."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_003. Việc ứng dụng sinh học trong công nghệ thực phẩm giúp:",
                "options": [
                    "A. Kéo dài thời gian bảo quản.",
                    "B. Tăng giá trị dinh dưỡng.",
                    "C. Cải thiện mùi vị.",
                    "D. Tăng giá trị dinh dưỡng, cải thiện mùi vị và kéo dài thời gian bảo quản."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_004. Trong việc phát triển vaccine mRNA, các nhà khoa học đã sử dụng nguyên lí nào?",
                "options": [
                    "A. Tế bào tự tạo kháng thể.",
                    "B. Protein tự nhân bản.",
                    "C. Tế bào tự tổng hợp protein kháng virus.",
                    "D. Virus tự nhân bản."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_005. Khi áp dụng công nghệ sinh học trong nông nghiệp, việc nào là quan trọng nhất?",
                "options": [
                    "A. Đảm bảo an toàn sinh học.",
                    "B. Tăng năng suất.",
                    "C. Giảm chi phí sản xuất.",
                    "D. Tăng lợi nhuận."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_006. Khi áp dụng công nghệ sinh học để tạo ra giống cây trồng mới, vấn đề đạo đức nào cần được quan tâm?",
                "options": [
                    "A. Chi phí sản xuất cao.",
                    "B. Tác động đến đa dạng sinh học và an toàn sinh học.",
                    "C. Thời gian nghiên cứu lâu.",
                    "D. Khó khăn trong việc nhân giống."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_007. Trong tương lai, làm thế nào để đảm bảo sự phát triển bền vững khi ứng dụng sinh học vào thực tiễn?",
                "options": [
                    "A. Chú trọng vào sản xuất quy mô lớn.",
                    "B. Ưu tiên phát triển công nghệ mới.",
                    "C. Cân bằng giữa lợi ích kinh tế và bảo vệ môi trường, xem xét các vấn đề đạo đức.",
                    "D. Chỉ tập trung vào lợi ích kinh tế."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_008. Nếu phát hiện một gene có khả năng gây bệnh nguy hiểm ở người, các nhà khoa học nên:",
                "options": [
                    "A. Công bố ngay lập tức.",
                    "B. Giữ bí mật thông tin.",
                    "C. Chỉ thông báo cho một số người.",
                    "D. Nghiên cứu kĩ lưỡng và xem xét các vấn đề đạo đức trước khi công bố."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_009. Khi phát triển một loại thuốc mới từ thực vật, các nhà khoa học cần quan tâm đến yếu tố nào nhất?",
                "options": [
                    "A. Chi phí sản xuất thuốc.",
                    "B. Chỉ quan tâm đến hiệu quả điều trị.",
                    "C. Tác động đến môi trường, hiệu quả và tính an toàn của thuốc.",
                    "D. Thời gian nghiên cứu."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_010. Trong việc phát triển nông nghiệp bền vững, vai trò của sinh học thể hiện qua:",
                "options": [
                    "A. Chỉ quan tâm đến bảo vệ môi trường.",
                    "B. Tạo ra giống cây trồng vừa năng suất cao vừa thân thiện với môi trường.",
                    "C. Giảm chi phí sản xuất.",
                    "D. Chỉ tập trung tăng năng suất."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_011. Khi phân tích kết quả thí nghiệm về tác dụng của thuốc lá với phổi, cần phải:",
                "options": [
                    "A. Chỉ quan sát nhóm sử dụng thuốc.",
                    "B. So sánh giữa nhóm đối chứng và nhóm thực nghiệm.",
                    "C. Chỉ quan sát nhóm không sử dụng thuốc.",
                    "D. Không cần so sánh giữa các nhóm."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_012. Khi thực hiện một nghiên cứu về ảnh hưởng của ô nhiễm không khí đến sức khỏe cây trồng, phương pháp nào sau đây là phù hợp nhất?",
                "options": [
                    "A. Chỉ quan sát.",
                    "B. Chỉ thực nghiệm.",
                    "C. Kết hợp quan sát và thực nghiệm.",
                    "D. Chỉ dựa vào tài liệu có sẵn."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_013. Trong một nghiên cứu về tác động của nhiệt độ đến tốc độ nảy mầm của hạt giống, yếu tố nào cần được kiểm soát?",
                "options": [
                    "A. Chỉ nhiệt độ.",
                    "B. Nhiệt độ và độ ẩm.",
                    "C. Nhiệt độ, độ ẩm và ánh sáng.",
                    "D. Tất cả các yếu tố môi trường."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_014. Khi kết quả thí nghiệm <b>không</b> phù hợp với giả thuyết ban đầu, nhà nghiên cứu nên:",
                "options": [
                    "A. Bỏ qua kết quả đó.",
                    "B. Chỉ ghi nhận kết quả phù hợp.",
                    "C. Điều chỉnh lại giả thuyết và thiết kế thí nghiệm mới.",
                    "D. Dừng nghiên cứu."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_015. Để đảm bảo tính khách quan của một nghiên cứu về tác dụng của một loại thuốc mới, cần:",
                "options": [
                    "A. Chỉ test trên một nhóm đối tượng.",
                    "B. Thực hiện nhiều lần trên các nhóm đối tượng khác nhau.",
                    "C. Chỉ quan sát trong thời gian ngắn.",
                    "D. Không cần thiết kế nhóm đối chứng."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_016. Khi một người bị sốt cao, bác sĩ thường khuyên dùng thuốc hạ sốt. Điều này liên quan đến đặc điểm nào của sinh vật?",
                "options": [
                    "A. Trao đổi chất.",
                    "B. Tự điều chỉnh.",
                    "C. Tiến hóa",
                    "D. Di truyền."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_017. Trong quá trình tiến hóa, vi khuẩn kháng thuốc xuất hiện ngày càng nhiều. Hiện tượng này thể hiện đặc điểm nào của sinh vật?",
                "options": [
                    "A. Tự điều chỉnh.",
                    "B. Trao đổi chất.",
                    "C. Tiến hóa thích nghi.",
                    "D. Sinh sản."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_018. Khi cơ thể thiếu vitamin D, canxi không được hấp thu tốt, dẫn đến loãng xương. Điều này cho thấy mối quan hệ giữa:",
                "options": [
                    "A. Các cơ quan trong cơ thể.",
                    "B. Các phân tử trong tế bào.",
                    "C. Các mô trong xương.",
                    "D. Các cấp độ tổ chức sống."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_019. Một loài thực vật sống ở vùng khô hạn có lá nhỏ, có gai và lớp sáp dày. Đặc điểm này thể hiện:",
                "options": [
                    "A. Khả năng sinh sản.",
                    "B. Khả năng thích nghi.",
                    "C. Khả năng trao đổi chất.",
                    "D. Khả năng vận động."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_MĐ_L3_020. Quá trình photphoryl hóa ở ti thể tạo ra ATP cung cấp năng lượng cho tế bào. Điều này thể hiện:",
                "options": [
                    "A. Mối quan hệ giữa các bào quan.",
                    "B. Sự tiến hóa của tế bào.",
                    "C. Khả năng sinh sản của tế bào.",
                    "D. Khả năng phân chia của tế bào."
                ],
                "answer": 0,
                "image": null
            },
            // Thêm các câu hỏi MC level 3 khác...
        ]
    },
    mcPPNCHT: {
        level1: [
            {
                "question": "MB_PPNCHT_L1_001. Hình dưới đây minh họa về",
                "options": [
                    "A. cánh đồng lúa.",
                    "B. hệ thống thủy canh.",
                    "C. giống ngô biến đổi gene.",
                    "D. vườn rau sạch."
                ],
                "answer": 2,
                "image": "/media/Grade10/ngobdg.jpg",
            },
            {
                "question": "MB_PPNCHT_L1_002. Trong phương pháp quan sát trong môn Sinh học, đối tượng quan sát là gì?",
                "options": [
                    "A. Sinh vật và các qúa trình sống.",
                    "B. Các sinh vật.",
                    "C. Các quy trình sống.",
                    "D. Không có đối tượng cụ thể."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_003. Kính hiển vi quang học sử dụng nguồn sáng nào?",
                "options": [
                    "A. Tia X.",
                    "B. Ánh sáng mặt trời.",
                    "C. Tia cực tím.",
                    "D. Tia hồng ngoại."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_004. Độ phóng đại của kính hiển vi quang học có thể đạt tối đa:",
                "options": [
                    "A. 100 lần.",
                    "B. 200 lần.",
                    "C. 1500 lần.",
                    "D. 50 triệu lần."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_005. Máy li tâm được sử dụng để làm gì trong phòng thí nghiệm?",
                "options": [
                    "A. Tách các loại bào quan.",
                    "B. Quan sát tế bào.",
                    "C. Đo kích thước tế bào.",
                    "D. Nhuộm màu tế bào."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_006. Trong phòng thí nghiệm, người nghiên cứu cần mặc:",
                "options": [
                    "A. áo blouse trắng.",
                    "B. quần áo thường ngày.",
                    "C. áo khoác dày.",
                    "D. đồng phục riêng."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_007. Tin sinh học (Bioinformatics) là ngành khoa học sử dụng công cụ nào để nghiên cứu sinh học?",
                "options": [
                    "A. Các phần mềm máy tính chuyên dụng.",
                    "B. Các dụng cụ thí nghiệm.",
                    "C. Các mô hình vật lí.",
                    "D. Các thiết bị điện tử."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_008. Một trong những ứng dụng quan trọng của tin sinh học là",
                "options": [
                    "A. thiết kế robot.",
                    "B. tìm kiếm các gene trong hệ gene và so sánh các hệ gene.",
                    "C. xây dựng phần mềm giải trí.",
                    "D. lập trình game."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_009. Việc ứng dụng trí tuệ nhân tạo trong nghiên cứu y sinh học đã giúp:",
                "options": [
                    "A. tạo ra các loại thuốc mới.",
                    "B. chẩn đoán bệnh nhân.",
                    "C. thiết kế thiết bị y tế.",
                    "D. tìm hiểu cách điều trị cho từng bệnh nhân."
                ],
                "answer": 3,
                "image": null
            },

            {
                "question": "MB_PPNCHT_L1_010. Để đánh giá ảnh hưởng của ánh sáng đến sự phát triển của thân cây bước đầu tiên ta phải quan sát hai chậu cây …(1)… được đặt ở vị trí …(2)…",
                "options": [
                    "A. 1 – cùng loài; 2 – giống nhau.",
                    "B. 1 – cùng loài; 2 – khác nhau.",
                    "C. 1 – khác loài; 2 – giống nhau.",
                    "D. 1 – khác loài; 2 – khác nhau."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_011. …(1)… là công cụ hỗ trợ đắc lực cho ngành khoa học công nghệ …(2)…",
                "options": [
                    "A. 1 – Tin sinh học; 2 – sinh học.",
                    "B. 1 – Tin sinh học; 2 – thông tin.",
                    "C. 1 – Hóa tin học; 2 – sinh học.",
                    "D. 1 – Hóa tin học; 2 – thông tin."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_012. Nghiên cứu khoa học nói chung và sinh học nói riêng là",
                "options": [
                    "A. quá trình thu thập thông tin.",
                    "B. quá trình xử lí thông tin.",
                    "C. quá trình học tập kiến thức sinh học.",
                    "D. quá trình thu thập và xử lí thông tin."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_013. Đâu là phương pháp nghiên cứu sinh học?",
                "options": [
                    "A. Phương pháp quan sát.",
                    "B. Phương pháp phân tích.",
                    "C. Phương pháp tìm kiếm thông tin.",
                    "D. Phương pháp xử lí dữ liệu."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_014. Phương pháp quan sát là",
                "options": [
                    "A. phương pháp sử dụng cảm giác để thu thập thông tin.",
                    "B. phương pháp sử dụng tri giác để thông thập thông tin về đối tượng quan sát.",
                    "C. phương pháp sử dụng tri giác để xử lí thông tin về đối tượng quan sát.",
                    "D. phương pháp sử dụng cảm giác để xử lí thông tin."
                ],
                "answer": 1,
                "image": null
            },

            {
                "question": "MB_PPNCHT_L1_015. Thế nào là phương pháp thực nghiệm khoa học?",
                "options": [
                    "A. Phương pháp thực nghiệm khoa học là phương pháp khoa học dùng để phân minh giữa mô hình khoa học hay giả thuyết.",
                    "B. Phương pháp thực nghiệm khoa học được thực hiện bằng nhiều cách căn cứ vào tính chất riêng của các chỉ tiêu số lượng lượng: đo trực tiếp, phương pháp phân tích hóa trị, phương pháp tính toán,.",
                    "C. Phương pháp thực nghiệm khoa học là phương pháp chủ động tác động vào đối tượng nghiên cứu và những hoạt động của đối tượng đó nhằm kiểm soát sự phát triển của chúng một cách có chủ đích.",
                    "D. Phương pháp thực nghiệm khoa học là phương pháp nghiên cứu xuất phát từ sự quan sát khách quan từ các hiện tượng tự nhiên."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_016. Đâu không phải là dụng cụ dùng trong nghiên cứu và học tập môn Sinh học?",
                "options": [
                    "A. Ống nghe.",
                    "B. Micropipette.",
                    "C. Mô hình.",
                    "D. Kính hiển vi"
                ],
                "answer": 0,
                "image": null
            },

            {
                "question": "MB_PPNCHT_L1_017. Tin sinh học là gì?",
                "options": [
                    "A. Là một ngành khoa học chuyên nghiên cứu quá trình tự động hóa việc tổ chức, lưu trữ, xử lý và truyền dẫn thông tin của một hệ thống máy tính cụ thể hoặc trừu tượng.",
                    "B. Là ngành khoa học tìm kiếm, phát hiện mô phỏng quy luật vận động của thế giới sống.",
                    "C. Tin sinh học được con người xử lí dữ liệu.",
                    "D. Tin sinh học là công nghệ của tương lai."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_018. Tin sinh học là công cụ hỗ trợ đắc lực cho ngành khoa học công nghệ nào?",
                "options": [
                    "A. Công nghệ hóa học.",
                    "B. Công nghệ thông tin.",
                    "C. Công nghệ sinh học.",
                    "D. Công nghệ thực phẩm."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L1_019. Chức năng của kính hiển vi quang học là",
                "options": [
                    "A. dùng để quan sát cấu trúc của vật, vi sinh vật có kích thước nhỏ mắt thường không quan sát được.",
                    "B. dùng để đọc chữ, quan sát kĩ các bộ phận của các vật thể có kích thước nhỏ được dùng nhiều trong trường học hoặc các phòng thí nghiệm.",
                    "C. dụng cụ quang bổ trợ cho mắt, có tác dụng tạo ảnh có góc trông lớn đối với vật ở rất xa.",
                    "D. dùng chữa các tật khúc xạ của mắt như cận thị, loạn thị và viễn thị."
                ],
                "answer": 0,
                "image": null
            },



            // Thêm các câu hỏi Phương pháp nghiên cứu và học tập môn Sinh học level 1 khác...
        ],
        level2: [
            {
                "question": "MB_PPNCHT_L2_001. Có thể lưu giữ kết quả quan sát bằng nhiều hình thức, ngoại trừ",
                "options": [
                    "A. Ghi trên giấy.",
                    "B. Ghi âm, video.",
                    "C. Tự ghi nhớ.",
                    "D. Ghi trực tuyến."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L2_002. Tế bào có thể quan sát được bằng mắt thường hoặc kính lúp là tế bào",
                "options": [
                    "A. biểu bì lá cây.",
                    "B. niêm mạc miệng.",
                    "C. cơ bò.",
                    "D. trứng cá."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L2_003. Quan sát trong tiến trình nghiên cứu Sinh học để",
                "options": [
                    "A. trải nghiệm các sự vật hiện tượng theo nhiều khía cạnh nhằm thu thập dữ liệu.",
                    "B. đặt ra vấn đề cần nghiên cứu.",
                    "C. chứng minh cho giả thuyết về vấn đề nghiên cứu được đề ra.",
                    "D. công bố kết quả nghiên cứu."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L2_004. Để chứng minh cho giả thuyết về vấn đề nghiên cứu cần phải làm gì?",
                "options": [
                    "A. Đặt ra câu hỏi nghiên cứu.",
                    "B. Xây dựng giả thuyết.",
                    "C. Thiết kế và tiến hành thực nghiệm.",
                    "D. Điều tra, khảo sát thực địa các thí nghiệm."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L2_005. Bước nào trong tiến trình nghiên cứu Sinh học đưa ra câu hỏi cần kiếm chứng để biết đúng sai?",
                "options": [
                    "A. Quan sát và đặt câu hỏi.",
                    "B. Thiết kế và tiến hành các thí nghiệm.",
                    "C. Xây dựng giả thuyết.",
                    "D. Làm báo cáo kết quả nghiên cứu."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L2_006. Nội dung nào cần được nêu rõ trong báo cáo kết quả nghiên cứu?",
                "options": [
                    "A. Mục đích nghiên cứu.",
                    "B. Thái độ của mọi người đối với vấn đề nghiên cứu.",
                    "C. Dụng cụ nghiên cứu.",
                    "D. Số liệu cụ thể từng thực nghiệm trong tiến trình nghiên cứu."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L2_007. Nếu bác bỏ giả thuyết trong tiến trình nghiên cứu Sinh học ta phải",
                "options": [
                    "A. đặt lại câu hỏi nghiên cứu.",
                    "B. hình thành giả thuyết mới.",
                    "C. quan sát lại đối tượng.",
                    "D. xác định lại dụng cụ quan sát."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L2_008. Để đánh giá ảnh hưởng của ánh sáng đến sự phát triển của thân cây bước đầu tiên ta phải",
                "options": [
                    "A. tiến hành trồng hai chậu cây cùng loài.",
                    "B. đưa ra giả thuyết Nếu đặt chậu cây ở một vị trí bất kì thì thân cây sẽ cong về hướng có ánh sáng.",
                    "C. đặt ra câu hỏi Hình thái của thân cây có liên quan đến vị trí đặt chậu cây không?.",
                    "D. quan sát hai chậu cây cùng loài được đặt ở 2 vị trí khác nhau."
                ],
                "answer": 3,
                "image": null
            },




            // Thêm các câu hỏi Phương pháp nghiên cứu và học tập môn Sinh học level 2 khác...

        ],
        level3: [
            {
                "question": "MB_PPNCHT_L3_001. Phương pháp sử dụng tri giác để thu thập thông tin về đối tượng quan sát là phương pháp",
                "options": [
                    "A. quan sát.",
                    "B. làm việc trong phòng thí nghiệm.",
                    "C. thực nghiệm khoa học.",
                    "D. kết hợp."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L3_002. Để quan sát cấu tạo một số sinh vật đơn bào (trùng roi, trùng giày,..) ta sử dụng phương pháp",
                "options": [
                    "A. quan sát.",
                    "B. làm việc trong phòng thí nghiệm.",
                    "C. phân tích.",
                    "D. thực nghiệm khoa học."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L3_003. Để phân loại thực vật theo đặc điểm cơ quan sinh dưỡng (rễ, thân, lá) và cơ quan sinh sản (hoa, quả, hạt) ta sử dụng phương pháp",
                "options": [
                    "A. thực nghiệm.",
                    "B. thí nghiệm.",
                    "C. báo cáo số liệu.",
                    "D. quan sát."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L3_004. Để đánh giá ảnh hưởng của nguồn nước đến sự phát triển rễ cây ta sử dụng phương pháp",
                "options": [
                    "A. làm việc trong phòng thí nghiệm.",
                    "B. thực nghiệm khoa học.",
                    "C. phân tích khoa học.",
                    "D. báo cáo số liệu."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L3_005. Để đánh giá ảnh hưởng của nhiệt độ đến sự nảy mầm của hạt ta có thể sử dụng phương pháp nghiên cứu nào?",
                "options": [
                    "A. Phương pháp làm việc trong phòng thí nghiệm.",
                    "B. Phương pháp thực nghiệm khoa học.",
                    "C. Phương pháp giải phẫu.",
                    "D. Phương pháp quan sát."
                ],
                "answer": 1,
                "image": null
            },

            {
                "question": "MB_PPNCHT_L3_006. Để nghiên cứu vấn đề thúc đẩy thanh long ra quả trái vụ ta sử dụng phương pháp nào sau đây?",
                "options": [
                    "A. quan sát.",
                    "B. làm việc trong phòng thí nghiệm.",
                    "C. thực nghiệm khoa học.",
                    "D. trồng trọt hiệu quả."
                ],
                "answer": 2,
                "image": null
            },

            {
                "question": "MB_PPNCHT_L3_007. Có nhiều nguyên nhân làm cho muối dưa cải bị hư hỏng, trong đó có hai nguyên nhân được đưa ra: (1) do đậy nắp hũ dưa không kín; (2) do không đảm bảo về điều kiện ánh sáng. Dựa vào phương pháp nào để xác định đâu là nguyên nhân làm cho dưa cải muối bị hỏng?",
                "options": [
                    "A. Phương pháp quan sát.",
                    "B. Phương pháp thí nghiệm.",
                    "C. Phương pháp thực nghiệm khoa học.",
                    "D. Phương pháp phân tích"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L3_008. Để tiến hành thực nghiệm nghiên cứu vấn đề thúc đẩy thanh long ra quả trái vụ ta cần phải thực hiện hoạt động gì?",
                "options": [
                    "A. Lựa chọn vườn thanh long để thực nghiệm.",
                    "B. Bón phân, chăm sóc vườn trước xử lý.",
                    "C. Ghi nhận thời gian ra hoa và mức độ phát triển của hoa.",
                    "D. Xử lí số liệu thu thập được và báo cáo kết quả."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L3_009. Xây dựng ngân hàng gene là ứng dụng của ngành khoa học nào?",
                "options": [
                    "A. Sinh học tiến hóa.",
                    "B. Sinh học tế bào.",
                    "C. Tin sinh học.",
                    "D. Hóa tin học."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_PPNCHT_L3_010. Quan sát và so sánh sự phát triển của 2 chậu cây trong thí nghiệm trồng 2 chậu cây ở 2 vị trí khác nhau. Từ đó đưa ra kết luận cho giả thuyết được đặt ra là đúng hay sai là nội dung của bước nào trong tiến trình nghiên cứu ảnh hướng của ánh sáng đến sự phát triển thân cây?",
                "options": [
                    "A. Quan sát và đặt câu hỏi nghiên cứu.",
                    "B. Xây dựng giả thuyết.",
                    "C. Thiết kế và tiến hành thực nghiệm.",
                    "D. Điều tra, khảo sát thực địa hay thí nghiệm."
                ],
                "answer": 0,
                "image": null
            },

            // Thêm các câu hỏi Phương pháp nghiên cứu và học tập môn Sinh học level 3 khác...
        ]
    },
    mcCCDTCS: {
        level1: [
            {
                "question": "MB_CCĐTCS_L1_001. Đặc tính quan trọng nhất đảm bảo tính bền vững và ổn định tương đối của tổ chức sống là",
                "options": [
                    "A. Trao đổi chất và năng lượng.",
                    "B. Sinh sản.",
                    "C. Sinh trưởng và phát triển.",
                    "D. Khả năng tự điều chỉnh và cân bằng nội môi."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_002. “Tổ chức sống cấp thấp hơn làm nền tảng để xây dựng nên tổ chức sống cấp cao hơn” giải thích cho nguyên tắc nào của thế giới sống?",
                "options": [
                    "A. Nguyên tắc thứ bậc.",
                    "B. Nguyên tắc mở.",
                    "C. Nguyên tắc tự điều chỉnh.",
                    "D. Nguyên tắc bổ sung."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_003. Đàn voi sống trong rừng thuộc cấp độ tổ chức sống nào dưới đây?",
                "options": [
                    "A. Cá thể.",
                    "B. Quần thể.",
                    "C. Quần xã.",
                    "D. Hệ sinh thái."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_004. Đơn vị tổ chức cơ sở của mọi sinh vật là",
                "options": [
                    "A. Các đại phân tử.",
                    "B. Mô.",
                    "C. Tế bào.",
                    "D. Cơ quan."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_005. Tập hợp các cá thể cùng loài, cùng sống trong một không gian nhất định vào một thời điểm xác định và có quan hệ sinh sản với nhau được gọi là",
                "options": [
                    "A. Quần xã.",
                    "B. Sinh quyển.",
                    "C. Quần thể.",
                    "D. Hệ sinh thái."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_006. Đơn vị tổ chức nhỏ nhất có đầy đủ các đặc điểm của sự sống là",
                "options": [
                    "A. Tế bào.",
                    "B. Mô.",
                    "C. Cơ quan.",
                    "D. Nguyên tử."
                ],
                "answer": 0,
                "image": null
            },

            {
                "question": "MB_CCĐTCS_L1_007. Thế giới sống được tổ chức theo nguyên tắc:",
                "options": [
                    "A. Từ đơn giản đến phức tạp.",
                    "B. Từ phức tạp đến đơn giản.",
                    "C. Không theo quy luật nào.",
                    "D. Ngẫu nhiên."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_008. Đặc điểm nào <b>không</b> phải là đặc điểm chung của thế giới sống?",
                "options": [
                    "A. Tự điều chỉnh.",
                    "B. Trao đổi chất.",
                    "C. Không thay đổi.",
                    "D. Tiến hóa."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_009. Mối quan hệ giữa các cấp độ tổ chức sống dựa trên:",
                "options": [
                    "A. Hoạt động trao đổi chất.",
                    "B. Sự vận động.",
                    "C. Sự chuyển hóa vật chất và năng lượng.",
                    "D. Sự phân chia tế bào."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_010. Mối quan hệ giữa các cấp độ tổ chức sống dựa trên:",
                "options": [
                    "A. Hoạt động trao đổi chất.",
                    "B. Sự vận động.",
                    "C. Sự chuyển hóa vật chất và năng lượng.",
                    "D. Sự phân chia tế bào."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_011. Thế nào là các cấp tổ chức của thế giới sống?",
                "options": [
                    "A. Là tập hợp các cấp tổ chức nhỏ nhất trong thế giới sống.",
                    "B. Là tập hợp các cấp tổ chức từ nhỏ nhất đến lớn nhất trong thế giới sống.",
                    "C. Là tập hợp các cấp tổ chức lớn nhất trong thế giới sống.",
                    "D. Là đơn vị tổ chức từ cấp nhỏ nhất đến lớn nhất trong thế giới sống."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_012. Cấp độ tổ chức nhỏ nhất trong cấp độ tổ chức sống là gì?",
                "options": [
                    "A. Nguyên tử.",
                    "B. Phân tử.",
                    "C. Tế bào.",
                    "D. Hợp tử."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_013. Trong các cấp độ sau đây, cấp độ nào là lớn nhất?",
                "options": [
                    "A. Tế bào.",
                    "B. Quần xã.",
                    "C. Quần thể.",
                    "D. Bào quan."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_014. Tổ chức sống nào sau đây là bào quan?",
                "options": [
                    "A. Tim.",
                    "B. Phổi.",
                    "C. Lục lạp.",
                    "D. Não."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_015. Đơn vị tổ chức cơ sở của mọi sinh vật là",
                "options": [
                    "A. các đại phân tử.",
                    "B. tế bào.",
                    "C. mô.",
                    "D. cơ quan."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_016. Căn cứ chủ yếu để coi tế bào là đơn vị cơ bản của sự sống là vì chúng",
                "options": [
                    "A. có cấu tạo phức tạp.",
                    "B. có cấu tạo đơn giản.",
                    "C. được cấu tạo bởi nhiều bào quan.",
                    "D. biểu hiện đầy đủ các đặc tính của sự sống."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_017. Cấp tổ chức sống nào dưới đây bao hàm các cấp tổ chức sống còn lại?",
                "options": [
                    "A. Cơ thể",
                    "B. Tế bào",
                    "C. Bào quan",
                    "D. Cơ quan"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_018. Cấp tổ chức sống nào dưới đây nhỏ hơn tế bào?",
                "options": [
                    "A. Cơ thể",
                    "B. Cơ quan",
                    "C. Bào quan",
                    "D. Mô"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_019. Tập hợp nhiều tế bào cùng loại và cùng thực hiện một chức năng nhất định tạo thành:",
                "options": [
                    "A. Hệ cơ quan",
                    "B. Mô",
                    "C. Cơ thể",
                    "D. Cơ quan"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_020. Tập hợp các cá thể cùng loài, cùng sống trong một không gian nhất định vào một thời điểm xác định và có quan hệ sinh sản với nhau được gọi là",
                "options": [
                    "A. quần thể.",
                    "B. nhóm quần thể.",
                    "C. quần xã.",
                    "D. hệ sinh thái."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_021. Tập hợp nhiều tế bào cùng loại và cùng thực hiện một chức năng nhất định tạo thành:",
                "options": [
                    "A. Hệ cơ quan.",
                    "B. Mô.",
                    "C. Cơ thể.",
                    "D. Cơ quan."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_022. Quần xã sinh vật là",
                "options": [
                    "A. Tập hợp nhiều quần thể của các loài khác nhau.",
                    "B. Tập hợp nhiều quần thể cùng loài.",
                    "C. Tập hợp các cá thể cùng loài.",
                    "D. Tập hợp cá thể của hai loài sống ở hai nơi."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_023. Đặc điểm nào sau đây không phải là đặc điểm chung của thế giới sống",
                "options": [
                    "A. Liên tục tiến hoá",
                    "B. Tổ chức theo nguyên tắc thứ bậc",
                    "C. Là một hệ thống kín",
                    "D. Có khả năng tự điều chỉnh"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_024. Đặc tính quan trọng nhất đảm bảo tính bền vững và ổn định của tổ chức sống là gì?",
                "options": [
                    "A. Trao đổi chất và năng lượng",
                    "B. Sinh sản",
                    "C. Sinh trưởng và phát triển",
                    "D. Khả năng tự điều chỉnh."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_025. Tự điều chỉnh ở cấp độ quần thể thông qua",
                "options": [
                    "A. điều chỉnh số lượng loài.",
                    "B. điều chỉnh số lượng quần xã.",
                    "C. điều chỉnh số lượng cá thể trong quần thể.",
                    "D. điều chỉnh số lượng cá thể mỗi loài."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_026. Tự điều chỉnh ở cấp độ quần xã thông qua",
                "options": [
                    "A. điều chỉnh số lượng loài trong quần xã.",
                    "B. điều chỉnh số lượng quần xã.",
                    "C. điều chỉnh số lượng quần thể.",
                    "D. điều chỉnh số lượng cơ quan trong cơ thể"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_027. Giới Nguyên sinh có tên khoa học là",
                "options": [
                    "A. Fungi.",
                    "B. Plantae.",
                    "C. Monera.",
                    "D. Protista."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_028. Đặc tính mà tổ chức sống cấp trên mà các cấp tổ chức sống cấp dưới không có gọi là",
                "options": [
                    "A. Tính nổi trội.",
                    "B. Hệ thống mở.",
                    "C. Nguyên tắc thứ bậc.",
                    "D. Nguyên tắc bổ sung."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L1_029. Thế nào là hệ sinh thái?",
                "options": [
                    "A. Là tập hợp các cá thể cùng loài sống trong một không gian nhất định.",
                    "B. Là tập hợp nhiều quần thể sống trong một không gian nhất định.",
                    "C. Là tập hợp các cá thể cùng loài sống ở những môi trường khác nhau.",
                    "D. Là sinh vật và môi trường sống của chúng tạo nên một thể thống nhất."
                ],
                "answer": 3,
                "image": null
            },
            // Thêm các câu hỏi MC level 1 khác...
        ],
        level2: [
            {
                "question": "MB_CCĐTCS_L2_001. Khi nói về nguyên tắc thứ bậc của các tổ chức sống, phát biểu nào sau đây đúng?",
                "options": [
                    "A. Các cơ thể còn non phải phục tùng các cơ thể trưởng thành.",
                    "B. Kích thước của các tổ chức sống được sắp xếp từ nhỏ đến lớn.",
                    "C. Cấp tổ chức nhỏ hơn làm nền tảng để xây dựng cấp tổ chức cao hơn.",
                    "D. Tất cả các cấp tổ chức sống được xây dựng từ cấp tế bào."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_002. Tất cả các tổ chức sống đều là hệ mở. Tại sao?",
                "options": [
                    "A. Vì thường xuyên trao đổi chất với môi trường.",
                    "B. Vì thường xuyên có khả năng tự điều chỉnh.",
                    "C. Vì thường xuyên biến đổi và liên tục tiến hóa.",
                    "D. Vì có khả năng sinh sản, cảm ứng và vận động."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_003. Tập hợp các sinh vật sống ở rừng Quốc gia Cúc Phương là",
                "options": [
                    "A. Cá thể sinh vật.",
                    "B. Quần thể sinh vật.",
                    "C. Quần xã sinh vật.",
                    "D. Cá thể và quần thể."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_004. Các cấp tổ chức của thế giới sống <b>không</b> bao gồm thành phần nào dưới đây?",
                "options": [
                    "A. Mô.",
                    "B. Bào quan.",
                    "C. Nguyên tử.",
                    "D. Phân tử."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_005. Căn cứ chủ yếu để coi tế bào là đơn vị cơ bản của sự sống là",
                "options": [
                    "A. Chúng có cấu tạo phức tạp.",
                    "B. Chúng được cấu tạo bởi nhiều bào quan.",
                    "C. Là một hệ thống kín.",
                    "D. Ở tế bào có các đặc điểm chủ yếu của sự sống."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_006. Những con rùa ở hồ Hoàn Kiếm là",
                "options": [
                    "A. quần thể sinh vật.",
                    "B. cá thể sinh vật.",
                    "C. cá thể và quần thể.",
                    "D. hệ sinh thái."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_007. Đàn voi sống trong rừng thuộc cấp độ tổ chức sống nào dưới đây?",
                "options": [
                    "A. Cá thể.",
                    "B. Quần thể.",
                    "C. Quần xã.",
                    "D. Hệ sinh thái."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_008. Tập hợp sinh vật nào sau đây không phải là quần thể?",
                "options": [
                    "A. Tập hợp các cây cọ trên một quả đồi ở Phú Thọ.",
                    "B. Tập hợp ốc bươu vàng trong một ruộng lúa.",
                    "C. Tập hợp cá trong Hồ Tây.",
                    "D. Tập hợp cá trắm cỏ trong một cái ao."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_009. Tổ chức sống cấp thấp hơn làm nền tảng để xây dựng nên tổ chức sống cấp cao hơn giải thích cho nguyên tắc nào của thế giới sống?",
                "options": [
                    "A. Nguyên tắc thứ bậc.",
                    "B. Nguyên tắc mở.",
                    "C. Nguyên tắc tự điều chỉnh.",
                    "D. Nguyên tắc bổ sung"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_010. Đặc tính nổi trội của tổ chức sống cấp cao hình thành do đâu?",
                "options": [
                    "A. Do sự tương thích của các thành phần cấu thành.",
                    "B. Do sự tương tác nội bộ một cấp bậc nhất định.",
                    "C. Do sự tương tác giữa các bộ phận cấu thành.",
                    "D. Do môi trường quyết định."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_011. Các cấp tổ chức của thế giới sống đều là những hệ mở vì",
                "options": [
                    "A. có khả năng thích nghi với môi trường",
                    "B. thường xuyên trao đổi chất với môi trường.",
                    "C. có khả năng sinh sản để duy trì nòi giống.",
                    "D. phát triển và tiến hoá không ngừng."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_012. Ví dụ nào sau đây là minh chứng cho đặc điểm tổ chức sống là hệ mở?",
                "options": [
                    "A. Khi trời nóng thì người đổ mồ hôi.",
                    "B. Hệ thần kinh ở động vật được cấu tạo từ các noron.",
                    "C. Thực vật thực hiện quá trình hô hấp lấy khí O₂ và thải khí CO₂.",
                    "D. Sinh vật có hoạt động sinh sản khi đủ tuổi chín sinh lí."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_013. Ví dụ nào sau đây nói về khả năng tự điều chỉnh của tổ chức sống?",
                "options": [
                    "A. Cây xanh hút khí CO₂, thải khí O₂.",
                    "B. Nhiều cá thể cùng loài sống chung có quan hệ chặt chẽ với nhau tạo thành quần thể.",
                    "C. Quần thể có mật độ quá đông sẽ có hiện tượng tách đàn làm giảm số lượng cá thể.",
                    "D. Đến độ tuổi nhất định sinh vật có khả năng sinh sản."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_014. Sự sống được tiếp diễn liên tục là nhờ",
                "options": [
                    "A. khả năng cảm ứng đặc biệt của sinh vật.",
                    "B. khả năng tự điều chỉnh cân bằng nội môi.",
                    "C. khả năng tiến hoá thích nghi với môi trường.",
                    "D. sự truyền thông tin trên DNA giữa các tế bào, thế hệ."
                ],
                "answer": 3,
                "image": null
            },

            {
                "question": "MB_CCĐTCS_L2_015. Khi lượng đường trong máu giảm, cơ thể tiến hành phân giải glycogen dự trữ đưa lượng đường về mức ổn định. Đây là ví dụ về cơ chế nào của sinh vật?",
                "options": [
                    "A. Cơ chế mở.",
                    "B. Cơ chế tự điều chỉnh.",
                    "C. Cơ chế thích nghi.",
                    "D. Cơ chế duy trì sự sống."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_016. Thế giới sống không ngừng tiến hóa trên cơ sở nào?",
                "options": [
                    "A. Di truyền DNA qua các thế hệ.",
                    "B. Biến dị tổ hợp.",
                    "C. Phát sinh biến dị và chọn lọc tự nhiên.",
                    "D. Chọn lọc nhân tạo."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_017. Dựa vào đặc điểm chung, các loài sinh vật được chia thành bao nhiêu lãnh giới?",
                "options": [
                    "A. 1.",
                    "B. 4.",
                    "C. 2.",
                    "D. 3."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_018. Những lãnh giới phân chia các loài sinh vật không bao gồm",
                "options": [
                    "A. vi sinh vật cổ.",
                    "B. vi khuẩn.",
                    "C. vi khuẩn cổ.",
                    "D. nhân thực."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_019. Sự sống được tiếp nối qua nhiều thế hệ thông qua",
                "options": [
                    "A. phân bào.",
                    "B. giao phối.",
                    "C. nhân bản vô tính.",
                    "D. sinh sản."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_020. Quá trình nhân đôi DNA có tác dụng gì?",
                "options": [
                    "A. Duy trì ổn định một số đặc tính qua các thế hệ.",
                    "B. Tạo sự đa dạng di truyền.",
                    "C. Giúp sinh vật thích nghi với môi trương.",
                    "D. Giảm chọn lọc tự nhiên."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_021. Cơ chế nào góp phần tạo sự đa dạng về mặt di truyền?",
                "options": [
                    "A. Chọn lọc nhân tạo.",
                    "B. Phát sinh đột biến.",
                    "C. Chọn lọc tự nhiên.",
                    "D. Nhân đôi DNA."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_022. Tập hợp những con cá sống dưới ao thuộc cấp độ tổ chức sống nào dưới đây?",
                "options": [
                    "A. Cá thể.",
                    "B. Quần thể.",
                    "C. Quần xã",
                    "D. Hệ sinh thái"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_023. Tập hợp các sinh vật sống ở rừng Quốc gia Cúc Phương là",
                "options": [
                    "A. quần thể.",
                    "B. cơ thể.",
                    "C. cá thể và quần thể.",
                    "D. quần xã"
                ],
                "answer": 3,
                "image": null
            },

            {
                "question": "MB_CCĐTCS_L2_024. Các cấp tổ chức cơ bản theo thứ tự đúng là",
                "options": [
                    "A. tế bào, cơ thể, quần xã, quần thể, hệ sinh thái.",
                    "B. tế bào, quần thể, cơ thể, quần xã, hệ sinh thái.",
                    "C. tế bào, cơ thể, quần thể, quần xã, hệ sinh thái.",
                    "D. cơ thể, quần thể, quần xã, tế bào, hệ sinh thái."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L2_025. Cấp độ tổ chức sống cơ bản không bao gồm",
                "options": [
                    "A. tế bào.",
                    "B. cơ thể.",
                    "C. cơ quan.",
                    "D. quần thể."
                ],
                "answer": 2,
                "image": null
            },


        ],
        level3: [
            {
                "question": "MB_CCĐTCS_L3_001. Các cấp tổ chức sống <b>không</b> có đặc điểm nào sau đây?",
                "options": [
                    "A. Liên tục tiến hóa.",
                    "B. Tổ chức theo nguyên tắc thứ bậc.",
                    "C. Là một hệ thống kín.",
                    "D. Có khả năng tự điều chỉnh."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L3_002. Trong các cấp tổ chức sống dưới đây, cấp nào là lớn nhất?",
                "options": [
                    "A. Tế bào.",
                    "B. Bào quan.",
                    "C. Quần thể.",
                    "D. Quần xã."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L3_003. Tế bào nào sau đây là nhỏ nhất?",
                "options": [
                    "A. Vi khuẩn <em>Mycoplasma</em>.",
                    "B. Trứng đà điểu.",
                    "C. Trứng người.",
                    "D. Tế bào hồng cầu."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L3_004. Trong cơ thể đa bào các tế bào được tổ chức hoạt động với nhau như thế nào?",
                "options": [
                    "A. Hoạt động độc lập sau đó tích lũy kết quả hoạt động lại cung cấp cho cơ thể.",
                    "B. Phối hợp hoạt động theo một số cấp tổ chức lớn trên cấp tế bào.",
                    "C. Phối hợp hoạt động theo từng nhóm tế bào cùng hình dạng.",
                    "D. Phối hợp hoạt động theo từng nhóm tế bào cùng kích thước."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L3_005. Thế giới sinh vật được phân loại thành các đơn vị theo trình tự nhỏ dần là",
                "options": [
                    "A. giới – ngành – lớp – bộ – chi – họ – loài.",
                    "B. giới – ngành – lớp – bộ – họ – chi – loài.",
                    "C. giới – ngành – bộ – lớp – họ – chi – loài.",
                    "D. giới – họ – lớp – ngành – họ – chi – loài."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CCĐTCS_L3_006. Quá trình ở hình sau mô tả đặc điểm nào của tổ chức sống?",
                "options": [
                    "A. Hệ thống mở.",
                    "B. Tự điều chỉnh.",
                    "C. Thế giới tiến hóa liên tục.",
                    "D. Tương tác với môi trường."
                ],
                "answer": 1,
                "image": "/media/Grade10/insulgu.png"
            },


            // Thêm các câu hỏi MC level 3 khác...
        ]
    },
    // Các nguyên tố hóa học và nước
    mcCNTHHVN: {
        level1: [
            {
                "question": "MB_CNTHHVN_L1_001. Khoảng 25 trong số 92 nguyên tổ trong tự nhiên được coi là cần thiết cho sự sống. Bốn nguyên tố nào trong số 25 nguyên tố này chiếm khoảng 96% khối lượng cơ thể?",
                "options": [
                    "A. Carbon (C), sodium (Na), calcium (Ca), nitrogen (N).",
                    "B. Carbon (C), cobalt (Co), phosphorus (P), hydrogen (H).",
                    "C. Oxygen (O), hydrogen (H), calcium (Ca), sodium (Na).",
                    "D. Carbon (C), hydrogen (H), nitrogen (N), oxygen (O)."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L1_002. Nguyên tố vi lượng có vai trò như thế nào đối với sự sống?",
                "options": [
                    "A. Cung cấp năng lượng cho các hoạt động sống của tế bào.",
                    "B. Chiếm thành phần chủ yếu trong mọi tế bào.",
                    "C. Dự trữ, cung cấp năng lượng cho tế bào.",
                    "D. Điều tiết quá trình trao đổi chất cho các hoạt động sống của tế bào."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L1_003. Nguyên tố quan trọng trong việc tạo nên sự đa dạng của vật chất hữu cơ là",
                "options": [
                    "A. Carbon.",
                    "B. Hydrogen.",
                    "C. Oxygen.",
                    "D. Nitrogen."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L1_004. Sinh vật nhân sơ bao gồm các nhóm:",
                "options": [
                    "A. vi khuẩn và nguyên sinh vật.",
                    "B. vi khuẩn và virus.",
                    "C. vi khuẩn và cổ khuẩn.",
                    "D. vi khuẩn và nấm đơn bào."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L1_005. Học thuyết tế bào hiện đại được công bố vào năm nào?",
                "options": [
                    "A. 1830.",
                    "B. 1839.",
                    "C. 1845.",
                    "D. 1861."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L1_006. Tỉ lệ phần trăm của nguyên tố cacbon trong cơ thể người là",
                "options": [
                    "A. 96%.",
                    "B. 65%.",
                    "C. 35%.",
                    "D. 25%."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L1_007. Nước chiếm khoảng bao nhiêu phần trăm khối lượng cơ thể người?",
                "options": [
                    "A. 40%.",
                    "B. 55%.",
                    "C. 70%.",
                    "D. 95%."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L1_008. Nguyên tố đa lượng nào chiếm tỉ lệ cao nhất trong cơ thể sinh vật?",
                "options": [
                    "A. Carbon.",
                    "B. Hydrogen.",
                    "C. Oxygen.",
                    "D. Nitrogen."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L1_009. Phân tử nước được cấu tạo từ những nguyên tố nào?",
                "options": [
                    "A. H và O.",
                    "B. C và H.",
                    "C. O và N.",
                    "D. H và N."
                ],
                "answer": 0,
                "image": null
            },
            // Thêm các câu hỏi MC level 1 khác...
        ],
        level2: [
            {
                "question": "MB_CNTHHVN_L2_001. Thiếu nguyên tố iodine có thể gây ra bệnh nào dưới đây?",
                "options": [
                    "A. Thiếu máu.",
                    "B. Còi xương.",
                    "C. Ung thư.",
                    "D. Bướu cổ."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L2_002. Vai trò nào sau đây <b>không</b> phải là vai trò của nước đối với tế bào và cơ thể?",
                "options": [
                    "A. Là dung môi hòa tan nhiều hợp chất.",
                    "B. Tham gia trực tiếp vào nhiều phản ứng hóa học.",
                    "C. Cung cấp năng lượng cho toàn bộ hoạt động sống của tế bào.",
                    "D. Điều hòa nhiệt độ tế bào và cơ thể."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L2_003. Nhận định nào sau đây <b>không</b> đúng về các nguyên tố chủ yếu của sự sống (C, H, O, N)?",
                "options": [
                    "A. Là các nguyên tố phổ biến trong tự nhiên.",
                    "B. Có tính chất lí, hóa phù hợp với các tổ chức sống.",
                    "C. Có khả năng liên kết với nhau và với các nguyên tố khác.",
                    "D. Hợp chất của các nguyên tố này luôn hòa tan trong nước."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L2_004. Vì sao tế bào được xem là đơn vị cấu trúc và chức năng của cơ thể sống?",
                "options": [
                    "A. Vì tế bào là thành phần nhỏ nhất của cơ thể.",
                    "B. Vì tế bào có thể sinh sản.",
                    "C. Vì tế bào có đầy đủ các bào quan.",
                    "D. Vì tế bào là đơn vị nhỏ nhất thực hiện được các chức năng sống."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L2_005. Tại sao các phân tử có cùng số lượng nguyên tử cacbon nhưng lại có đặc tính hóa học khác nhau?",
                "options": [
                    "A. Do số lượng electron khác nhau.",
                    "B. Do cách sắp xếp các nguyên tử khác nhau.",
                    "C. Do khối lượng phân tử khác nhau.",
                    "D. Do nhiệt độ môi trường khác nhau."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L2_006. Nước có vai trò quan trọng trong tế bào vì",
                "options": [
                    "A. Là thành phần chiếm tỉ lệ cao nhất.",
                    "B. Là môi trường cho các phản ứng hóa học.",
                    "C. Là dung môi hòa tan nhiều chất.",
                    "D. Là thành phần chiếm tỉ lệ cao nhất, là môi trường cho các phản ứng hóa học và có thể hòa tan nhiều chất."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L2_007. Nguyên tố vi lượng đóng vai trò gì trong cơ thể sinh vật?",
                "options": [
                    "A. Tạo nên cấu trúc tế bào.",
                    "B. Cung cấp năng lượng.",
                    "C. Tham gia các enzyme và hormone.",
                    "D. Tạo nên màng tế bào."
                ],
                "answer": 2,
                "image": null
            },

            // Thêm các câu hỏi CNTHH và nước level 2 khác...
        ],
        level3: [
            {
                question: "MB_CNTHHVN_L3_001. Khi thời tiết nóng hoặc tập thể dục, thể thao cơ thể chúng ta tiết ra nhiều mồ hôi. Phản ứng đó của cơ thể cho thấy vai trò gì của nước?",
                options: ["A. Là môi trường của các phản ứng hóa học.",
                    "B. Làm dung môi hòa tan các chất.",
                    "C. Cấu trúc tế bào của cơ thể.",
                    "D. Điều hòa nhiệt độ cơ thể."],
                answer: 3
            },
            {
                question: "MB_CNTHHVN_L3_002. Khi tìm kiếm sự sống ở các hành tinh khác trong vũ trụ, các nhà khoa học trước hết tìm kiếm xem ở đó có nước hay không vì",
                options: ["A. nước được cấu tạo từ các nguyên tố đa lượng.",
                    "B. nước chiếm thành phần chủ yếu trong mọi tế bào và cơ thể sống, giúp tế bào tiến hành chuyển hóa vật chất và duy trì sự sống.",
                    "C. nước là dung môi hòa tan nhiều chất cần thiết cho các hoạt động sống của tế bào.",
                    "D. nước là môi trường của các phản ứng sinh hóa trong tế bào."],
                answer: 1
            },
            {
                "question": "MB_CNTHHVN_L3_003. Một sinh vật sống trong môi trường nhiệt độ cao. Đặc điểm nào của nước giúp sinh vật này tồn tại?",
                "options": [
                    "A. Khả năng hòa tan các chất",
                    "B. Nhiệt dung cao",
                    "C. Tính phân cực",
                    "D. Khả năng tạo liên kết hydrogen"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L3_004. Khi nhiệt độ môi trường tăng cao, cơ thể người đổ mồ hôi. Hiện tượng này giúp ích gì cho cơ thể?",
                "options": [
                    "A. Đào thải chất độc",
                    "B. Cân bằng nội môi",
                    "C. Làm mát cơ thể",
                    "D. Tăng tuần hoàn máu"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L3_005. Trong quá trình tiến hóa, vì sao cacbon trở thành nguyên tố trung tâm của các hợp chất hữu cơ?",
                "options": [
                    "A. Vì cacbon có số electron vừa đủ",
                    "B. Vì cacbon có khả năng liên kết đa dạng",
                    "C. Vì cacbon có nhiều trong tự nhiên",
                    "D. Vì cacbon dễ tham gia phản ứng"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L3_006. Một tế bào thiếu enzyme phân hủy protein sẽ gặp vấn đề gì?",
                "options": [
                    "A. Không thể tổng hợp protein",
                    "B. Tích tụ protein không cần thiết",
                    "C. Không thể phân chia",
                    "D. Không thể hấp thu chất dinh dưỡng"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CNTHHVN_L3_007. Nếu tế bào mất khả năng duy trì cân bằng nước, hậu quả nghiêm trọng nhất là",
                "options": [
                    "A. Mất khả năng tổng hợp protein",
                    "B. Rối loạn chức năng enzyme",
                    "C. Phá vỡ cấu trúc tế bào",
                    "D. Ngừng sản xuất năng lượng"
                ],
                "answer": 2,
                "image": null
            },
            // Thêm các câu hỏi MĐ level 3 khác...
        ]
    },
    // Các đại phân tử hữu cơ
    mcCDPTHC: {
        level1: [
            {
                question: "MB_CĐPTHC_L1_001. Đặc điểm chung của các loại lipid là",

                options: ["A. có tính phân cực.", "B. cấu trúc theo nguyên tắc đa phân.", "C. có tính kị nước.", "D. có tính acid."],
                answer: 2
            },
            {
                "question": "MB_CĐPTHC_L1_002. Carbohydrate được cấu tạo từ mấy loại nguyên tố cơ bản?",
                "options": [
                    "A. 2 loại nguyên tố",
                    "B. 3 loại nguyên tố",
                    "C. 4 loại nguyên tố",
                    "D. 5 loại nguyên tố"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_003. Đường glucose có mấy nguyên tử carbon?",
                "options": [
                    "A. 5 nguyên tử",
                    "B. 6 nguyên tử",
                    "C. 7 nguyên tử",
                    "D. 8 nguyên tử"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_004. Các loại đường đơn chính bao gồm",
                "options": [
                    "A. Glucose, fructose, galactose",
                    "B. Glucose, sucrose, maltose",
                    "C. Fructose, lactose, maltose",
                    "D. Galactose, lactose, sucrose"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_005. Lipid là nhóm chất có đặc tính",
                "options": [
                    "A. Tan trong nước",
                    "B. Không tan trong nước",
                    "C. Tan trong dung môi phân cực",
                    "D. Tan trong các acid mạnh"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_006. Phospholipid được cấu tạo từ phân tử glycerol liên kết với:",
                "options": [
                    "A. Ba acid béo",
                    "B. Hai acid béo và một nhóm phosphate",
                    "C. Một acid béo và hai nhóm phosphate",
                    "D. Ba nhóm phosphate"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_007. Steroid là một loại lipid đặc biệt <b>không</b> chứa thành phần nào sau đây?",
                "options": [
                    "A. Acid béo",
                    "B. Các gốc cetol",
                    "C. Carbon",
                    "D. Liên kết đôi"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_008. Protein được cấu tạo từ các đơn vị cơ bản nào?",
                "options": [
                    "A. Glucose",
                    "B. Amino acid",
                    "C. Nucleotide",
                    "D. Acid béo"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_009. Có bao nhiêu loại amino acid không thay thế được trong cơ thể người?",
                "options": [
                    "A. 7",
                    "B. 8",
                    "C. 9",
                    "D. 10"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_010. Cholesterol là thành phần quan trọng của",
                "options": [
                    "A. Màng tế bào",
                    "B. Nhân tế bào",
                    "C. Ti thể",
                    "D. Lưới nội chất"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_011. Cấu trúc cơ bản của amino acid gồm các nhóm nào?",
                "options": [
                    "A. Amino và hydroxyl",
                    "B. Amino và carboxyl",
                    "C. Carboxyl và hydroxyl",
                    "D. Amino và phosphate"
                ],
                "answer": 1,
                "image": null
            }, {
                "question": "MB_CĐPTHC_L1_012. DNA có chức năng gì trong tế bào?",
                "options": [
                    "A. Bảo quản và truyền đạt thông tin di truyền",
                    "B. Tổng hợp protein",
                    "C. Vận chuyển amino acid",
                    "D. Tạo năng lượng cho tế bào"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_013. DNA được cấu tạo từ mấy chuỗi polynucleotide?",
                "options": [
                    "A. Một chuỗi",
                    "B. Hai chuỗi",
                    "C. Ba chuỗi",
                    "D. Bốn chuỗi"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_014. Ai là người đầu tiên công bố mô hình cấu trúc xoắn kép của DNA?",
                "options": [
                    "A. James Watson và Francis Crick",
                    "B. Rosalind Franklin",
                    "C. Frederick Sanger",
                    "D. Maurice Wilkins"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_015. RNA khác với DNA ở điểm nào?",
                "options": [
                    "A. Có một chuỗi polynucleotide",
                    "B. Có hai chuỗi polynucleotide",
                    "C. Không có nucleotide",
                    "D. Không có đường"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L1_016. Trong DNA, base adenine (A) luôn kết cặp với base nào?",
                "options": [
                    "A. Guanine",
                    "B. Cytosine",
                    "C. Thymine",
                    "D. Uracil"
                ],
                "answer": 2,
                "image": null
            },

            // Thêm các câu hỏi Các đại phân tử hữu cơ level 1 khác...
        ],
        level2: [
            {
                "question": "MB_CĐPTHC_L2_001. Để nhận biết sự có mặt của glucose, ta có thể sử dụng hóa chất nào sau đây?",
                "options": [
                    "A. Iodine.",
                    "B. Benedict.",
                    "C. Biuret.",
                    "D. Cồn 90º."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_002. Chất nào sau đây <b>không</b> phải polymer?",
                "options": [
                    "A. Glycogen.",
                    "B. Tinh bột.",
                    "C. Celullose.",
                    "D. Glucose."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_003. Vì sao đường đôi được gọi là đường vận chuyển?",
                "options": [
                    "A. Vì nó vận chuyển năng lượng giữa các tế bào",
                    "B. Vì các sinh vật vận chuyển glucose đến các bộ phận khác nhau của cơ thể",
                    "C. Vì nó giúp vận chuyển chất dinh dưỡng",
                    "D. Vì nó chỉ có chức năng vận chuyển trong cơ thể"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_004. Tại sao con người <b>không</b> tiêu hóa được cellulose?",
                "options": [
                    "A. Vì cellulose quá cứng",
                    "B. Vì không có enzyme tiêu hóa cellulose",
                    "C. Vì cellulose không chứa dinh dưỡng",
                    "D. Vì cellulose có cấu trúc phức tạp"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_005. Đặc điểm nào sau đây <b>không</b> phải là của glycogen?",
                "options": [
                    "A. Được cấu tạo từ nhiều phân tử glucose",
                    "B. Không tan trong nước",
                    "C. Có cấu trúc phân nhánh",
                    "D. Được dự trữ lâu dài trong cơ thể"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_006. Vì sao cần phải hạn chế ăn quá nhiều dầu, mỡ?",
                "options": [
                    "A. Vì dầu mỡ không có giá trị dinh dưỡng",
                    "B. Vì dầu mỡ khó tiêu hóa",
                    "C. Vì có thể gây các bệnh béo phì, tim mạch",
                    "D. Vì dầu mỡ không cung cấp năng lượng"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_007. Phospholipid được xem là phân tử lưỡng cực vì",
                "options": [
                    "A. Có cả đầu ưa nước và đuôi kỵ nước",
                    "B. Có thể tan trong nước và dầu",
                    "C. Có cả tính acid và bazơ",
                    "D. Có khả năng phản ứng với nhiều chất"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_008. Tại sao LDL được gọi là cholesterol xấu?",
                "options": [
                    "A. Vì nó không tan trong máu",
                    "B. Vì nó làm tăng nguy cơ bệnh tim mạch",
                    "C. Vì nó không vận chuyển được cholesterol",
                    "D. Vì nó không được tạo ra trong cơ thể"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_009. Hai amino acid liên kết với nhau bằng liên kết nào?",
                "options": [
                    "A. Liên kết peptide",
                    "B. Liên kết hydrogen",
                    "C. Liên kết ion",
                    "D. Liên kết Van der Waals"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_010. Chức năng nào sau đây <b>không</b> phải là chức năng của protein?",
                "options": [
                    "A. Bảo vệ tế bào",
                    "B. Vận động",
                    "C. Tổng hợp lipid",
                    "D. Xúc tác enzyme"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_011. Carotenoid có vai trò gì trong cơ thể?",
                "options": [
                    "A. Tạo màu cho da",
                    "B. Là tiền chất tạo vitamin A",
                    "C. Tạo năng lượng",
                    "D. Tạo màu cho da và là tiền chất tạo vitamin A"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_012. Điều gì xảy ra khi cấu trúc không gian của protein bị thay đổi?",
                "options": [
                    "A. Protein tăng hoạt tính",
                    "B. Protein biến tính",
                    "C. Protein tăng độ bền",
                    "D. Không ảnh hưởng đến chức năng"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_013. Quá trình tổng hợp protein diễn ra theo trình tự nào?",
                "options": [
                    "A. DNA → Protein → mRNA",
                    "B. mRNA → DNA → Protein",
                    "C. DNA → mRNA → Protein",
                    "D. Protein → mRNA → DNA"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_014. Dấu vân tay DNA được sử dụng trong trường hợp nào?",
                "options": [
                    "A. Xác định người có thể tích thiết kế trình tự ngẫu nhiên",
                    "B. Xác định mối quan hệ họ hàng",
                    "C. Xác định chiều dài DNA",
                    "D. Xác định số lượng gene"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_015. Tại sao RNA thường xuất hiện dưới dạng một mạch đơn?",
                "options": [
                    "A. Do không có các base bổ sung",
                    "B. Do cấu trúc đường ribose",
                    "C. Do chức năng vận chuyển thông tin",
                    "D. Do thiếu liên kết hydrogen"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_016. RNA ribosome (rRNA) có chức năng gì?",
                "options": [
                    "A. Vận chuyển amino acid",
                    "B. Tham gia cấu tạo nên ribosome",
                    "C. Truyền đạt thông tin di truyền",
                    "D. Điều hòa hoạt động của gene"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L2_017. Plasmid có đặc điểm gì đặc biệt?",
                "options": [
                    "A. Chỉ có trong nhân tế bào",
                    "B. Là DNA mạch kép vòng độc lập với nhiễm sắc thể",
                    "C. Không thể nhân đôi",
                    "D. Không mang gene"
                ],
                "answer": 1,
                "image": null
            },
            // Thêm các câu hỏi Các đại phân tử hữu cơ level 2 khác...
        ],
        level3: [
            {
                question: "MB_CĐPTHC_L3_001. Trong quá trình nấu canh cua, cua được làm sạch, xay nhỏ và hòa vào nước để thu nước lọc cua. Khi đun có hiện tượng thịt cua đóng lại từng mảng nối trên mặt nước canh. Phát biểu nào sau đây đúng về hiện tượng trên?",
                options: ["A. Các phân tử protein cua bị biến tính tạo thành các mảng nổi trên mặt nước canh.", "B. Nhiệt độ cao làm cho các chất hữu cơ trong nước cua biến đổi thành các chất vô cơ.", "C. Các phân tử tinh bột trong nước lọc cua bị biến đổi thành các phân tử glucose.", "D. Mảng nổi trên mặt nước canh là do các chất vô cơ kết hợp với nhau."],
                answer: 0
            },
            {
                question: "MB_CĐPTHC_L3_002. Nhóm thực phẩm nào là nguồn cung cấp chất đường bột cho cơ thể?",
                options: ["A. Dừa, mỡ lợn, dầu hạt cải.",
                    "B. Tôm, thịt gà, trứng vịt.",
                    "C. Bắp cải, cà rốt, cam.",
                    "D. Gạo, ngô, khoai lang."],
                answer: 3
            },
            {
                "question": "MB_CĐPTHC_L3_003. Khi thiết kế chế độ ăn kiêng để giảm cân, vì sao <b>không</b> nên cắt bỏ hoàn toàn carbohydrate?",
                "options": [
                    "A. Vì carbohydrate giúp tạo hương vị thức ăn",
                    "B. Vì carbohydrate là nguồn năng lượng chính cho hoạt động sống",
                    "C. Vì thiếu carbohydrate sẽ gây bệnh",
                    "D. Vì carbohydrate giúp hấp thu vitamin"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_004. Một người ăn nhiều thực phẩm giàu cellulose sẽ có lợi cho sức khỏe vì",
                "options": [
                    "A. Cellulose cung cấp nhiều năng lượng",
                    "B. Cellulose giúp tăng cường hệ miễn dịch",
                    "C. Cellulose kích thích nhu động ruột và giúp đào thải chất thải",
                    "D. Cellulose giúp hấp thu chất dinh dưỡng tốt hơn"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_005. Trong việc bảo quản thực phẩm, đặc tính nào của lipid cần được chú ý nhất?",
                "options": [
                    "A. Dễ bị oxy hóa khi tiếp xúc với không khí",
                    "B. Tan trong nước",
                    "C. Khả năng tạo màu",
                    "D. Khả năng hòa tan vitamin"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_006. Phospholipid có vai trò quan trọng trong cấu trúc màng tế bào vì",
                "options": [
                    "A. Giúp tế bào có hình dạng ổn định",
                    "B. Tạo tính chọn lọc cho màng tế bào nhờ cấu trúc lưỡng cực",
                    "C. Cung cấp năng lượng cho tế bào",
                    "D. Bảo vệ tế bào khỏi các tác nhân gây hại"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_007. Khi vận động cường độ cao kéo dài, cơ thể ưu tiên sử dụng nguồn năng lượng nào?",
                "options": [
                    "A. Protein từ cơ",
                    "B. Glycogen dự trữ",
                    "C. Lipid dự trữ",
                    "D. Glucose trong máu"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_008. Nếu một người ăn nhiều thực phẩm giàu cholesterol, điều gì có thể xảy ra?",
                "options": [
                    "A. Tăng nguy cơ bệnh tim mạch",
                    "B. Giảm testosterone trong cơ thể",
                    "C. Tăng tổng hợp protein",
                    "D. Giảm hấp thu vitamin"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_009. Tại sao việc duy trì cấu trúc không gian của protein quan trọng trong chế biến thực phẩm?",
                "options": [
                    "A. Để tăng giá trị dinh dưỡng",
                    "B. Để bảo quản được lâu hơn",
                    "C. Để duy trì chức năng sinh học",
                    "D. Để tăng khả năng hấp thu"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_010. Khi nấu thịt ở nhiệt độ cao, hiện tượng nào sẽ xảy ra với protein?",
                "options": [
                    "A. Tăng giá trị dinh dưỡng",
                    "B. Biến tính protein",
                    "C. Tạo thêm amino acid",
                    "D. Tăng độ đàn hồi"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_011. Vì sao cơ thể <b>không</b> thể tự tổng hợp được một số amino acid?",
                "options": [
                    "A. Thiếu enzyme tổng hợp",
                    "B. Không có nguồn nguyên liệu",
                    "C. Tiêu tốn nhiều năng lượng",
                    "D. Không cần thiết cho cơ thể"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_012. Làm thế nào để giảm thiểu sự biến tính protein trong quá trình chế biến thực phẩm?",
                "options": [
                    "A. Nấu ở nhiệt độ cao nhanh",
                    "B. Nấu ở nhiệt độ thấp, thời gian dài",
                    "C. Không cần quan tâm đến nhiệt độ",
                    "D. Chỉ nấu bằng lò vi sóng"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_013. Một bệnh nhân bị bệnh gout, nguyên nhân có thể là do:",
                "options": [
                    "A. Thiếu enzyme phân giải nucleic acid",
                    "B. Thừa enzyme phân giải nucleic acid",
                    "C. Thiếu nucleic acid",
                    "D. Thừa protein"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_014. Trong kĩ thuật xác định dấu vân tay DNA, tại sao cần phải có mẫu đối chứng?",
                "options": [
                    "A. Để so sánh với mẫu cần xác định",
                    "B. Để kiểm tra độ chính xác của phương pháp",
                    "C. Để xác định chiều dài DNA",
                    "D. Để xác định số lượng nucleotide"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_015. Tại sao ribozyme được coi là bằng chứng cho giả thuyết 'Thế giới RNA'?",
                "options": [
                    "A. Vì chúng là RNA có chức năng xúc tác như enzyme",
                    "B. Vì chúng có trong tất cả các tế bào",
                    "C. Vì chúng tham gia tổng hợp protein",
                    "D. Vì chúng có cấu trúc đơn giản"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_016. Khi nghiên cứu về kháng sinh, tại sao các nhà khoa học thường quan tâm đến plasmid?",
                "options": [
                    "A. Vì plasmid chứa gene kháng thuốc kháng sinh",
                    "B. Vì plasmid tổng hợp kháng sinh",
                    "C. Vì plasmid phá hủy kháng sinh",
                    "D. Vì plasmid ngăn cản tác dụng của kháng sinh"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CĐPTHC_L3_017. Trong công nghệ DNA tái tổ hợp, việc sử dụng các enzyme cắt giới hạn có ý nghĩa gì?",
                "options": [
                    "A. Tạo các đầu dính để nối DNA",
                    "B. Phân hủy DNA",
                    "C. Tổng hợp DNA mới",
                    "D. Nhân bản DNA"
                ],
                "answer": 0,
                "image": null
            },
            // Thêm các câu hỏi Các đại phân tử hữu cơ level 3 khác...
        ]
    },
    // Tế bào nhân sơ
    mcTBNS: {
        level1: [
            {
                question: "MB_TBNS_L1_001. Thành tế bào vi khuẩn được cấu tạo từ:",

                options: ["A. cellulose.", "B. peptidoglycan.", "C. carbohydrate.", "D. chitin."],
                answer: 1
            },
            {
                question: "MB_TBNS_L1_002. Các thành phần chính cấu tạo nên tế bào nhân sơ là",

                options: ["A. thành tế bào, nhân, tế bào chất, vỏ nhầy.", "B. màng tế bào, tế bào chất, vùng nhân.", "C. màng tế bào, vùng nhân, vỏ nhầy, tế bào chất.", "D. thành tế bào, tế bào chất, vùng nhân."],
                answer: 1
            },
            {
                question: "MB_TBNS_L1_003. Người ta dựa vào cấu trúc nào để chia vi khuẩn thành hai loại Gram âm và Gram dương?",

                options: ["A. Màng tế bào.", "B. Thành tế bào.", "C. Lông và roi.", "D. Vùng nhân."],
                answer: 1
            },
            {
                question: "MB_TBNS_L1_004. Plasmid có bản chất là một phân tử:",

                options: ["A. tRNA dạng vòng, nhỏ.", "B. rRNA dạng vòng nhỏ.", "C. DNA dạng vòng, nhỏ.", "D. DNA dạng mạch dài."],
                answer: 2
            },
            {
                "question": "MB_TBNS_L1_005. Kích thước của tế bào nhân sơ thường dao động trong khoảng:",
                "options": [
                    "A. 0.1_5 μm",
                    "B. 5_10 μm",
                    "C. 10_100 μm",
                    "D. 100_1000 μm"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNS_L1_006. Thành tế bào vi khuẩn có cấu tạo chủ yếu từ:",
                "options": [
                    "A. Phospholipid",
                    "B. Protein",
                    "C. Peptidoglycan",
                    "D. Lipopolysaccharide"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNS_L1_007. Loại vi khuẩn nào có màng ngoài chứa lipopolysaccharide?",
                "options": [
                    "A. Vi khuẩn Gram dương",
                    "B. Vi khuẩn Gram âm",
                    "C. Cả vi khuẩn Gram âm và dương",
                    "D. Không vi khuẩn nào có cấu trúc này"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNS_L1_008. Cấu trúc nào sau đây <b>không</b> có trong tế bào nhân sơ?",
                "options": [
                    "A. Vùng nhân",
                    "B. Màng sinh chất",
                    "C. Màng nhân",
                    "D. Ribosome"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNS_L1_009. Thành tế bào vi khuẩn có độ dày khoảng:",
                "options": [
                    "A. 10_20 nm",
                    "B. 20_80 nm",
                    "C. 80_100 nm",
                    "D. 100_200 nm"
                ],
                "answer": 1,
                "image": null
            },

            // Thêm các câu hỏi MG level 1 khác...
        ],
        level2: [
            {
                "question": "MB_TBNS_L2_001. Tế bào vi khuẩn được gọi là nhân sơ do nguyên nhân nào sau đây?",
                "options": [
                    "A. Tế bào vi khuẩn xuất hiện rất sớm.",
                    "B. Tế bào vi khuẩn có cấu trúc đơn bào.",
                    "C. Tế bào vi khuẩn có cấu tạo đơn giản.",
                    "D. Tế bào vi khuẩn chưa có màng nhân."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TBNS_L2_002. Tế bào vi khuẩn <b>không</b> có thành phần nào sau đây?",
                "options": [
                    "A. Thành tế bào.",
                    "B. Vùng nhân.",
                    "C. Màng sinh chất.",
                    "D. Ti thể."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TBNS_L2_003. Đặc điểm nào sau đây <b>không</b> đúng với tế bào nhân sơ?",
                "options": [
                    "A. Có tỉ lệ S/ V lớn.",
                    "B. Có màng bao bọc vật chất di truyền.",
                    "C. Không có các bào quan có màng bao bọc.",
                    "D. Không có hệ thống nội màng trong tế bào chất."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNS_L2_004. Kích thước nhỏ mang lại lợi ích gì cho tế bào nhân sơ?",
                "options": [
                    "A. giúp trao đổi chất với môi trường nhanh từ đó tăng tốc độ sinh trưởng, sinh sản.",
                    "B. giúp vi khuẩn dễ xâm nhập vào vật chủ.",
                    "C. giúp vi khuẩn di chuyển nhanh hơn và dễ kiếm ăn trong môi trường kí sinh.",
                    "D. Không giúp vi khuẩn dễ bám vào vật chủ."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNS_L2_005. Thành phần nào sau đây có chức năng bảo vệ tế bào vi khuẩn khỏi sự tấn công của kháng sinh?",
                "options": [
                    "A. Màng sinh chất",
                    "B. Lớp peptidoglycan",
                    "C. Màng ngoài của vi khuẩn Gram âm",
                    "D. Vùng nhân"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNS_L2_006. Vì sao vi khuẩn Gram âm khó bị tiêu diệt bởi kháng sinh hơn vi khuẩn Gram dương?",
                "options": [
                    "A. Do có vùng nhân lớn hơn",
                    "B. Do có nhiều ribosome hơn",
                    "C. Do có màng ngoài chứa lipopolysaccharide",
                    "D. Do có thành tế bào dày hơn"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNS_L2_007. Plasmid trong tế bào vi khuẩn có ý nghĩa gì?",
                "options": [
                    "A. Tổng hợp protein",
                    "B. Tạo năng lượng",
                    "C. Mang gene kháng thuốc",
                    "D. Tổng hợp thành tế bào"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNS_L2_008. Đặc điểm nào phân biệt tế bào nhân sơ với tế bào nhân thực?",
                "options": [
                    "A. Có ribosome",
                    "B. Không có màng nhân",
                    "C. Có thành tế bào",
                    "D. Có màng sinh chất"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNS_L2_009. Tại sao vi khuẩn có thể phát triển nhanh trong môi trường thuận lợi?",
                "options": [
                    "A. Do có nhiều ribosome",
                    "B. Do cấu tạo đơn giản",
                    "C. Do có plasmid",
                    "D. Do có thành tế bào dày"
                ],
                "answer": 1,
                "image": null
            },
            // Thêm các câu hỏi Tế bào nhân sơ level 2 khác...
        ],
        level3: [
            {
                question: "MB_TBNS_L3_001. Việc phân chia vi khuẩn thành hai loại Gram âm và Gram dương có ý nghĩa:",
                options: ["A. để phân loại màu sắc vi khuẩn khi nhuộn Gram.",
                    "B. phân loại vi khuẩn gây bệnh để có phương án sử dụng kháng sinh hợp lí.",
                    "C. phân loại khả năng sinh sản, sinh trưởng và phát triển của vi khuẩn.",
                    "D. phân loại khả năng thích nghi với môi trường sống của vi khuẩn."],
                answer: 1
            },
            {
                "question": "MB_TBNS_L3_002. Khi điều trị bệnh nhiễm khuẩn, bác sĩ thường kê đơn phối hợp nhiều loại kháng sinh. Điều này nhằm mục đích:",
                "options": [
                    "A. Tăng khả năng tiêu diệt vi khuẩn",
                    "B. Ngăn ngừa sự phát triển kháng thuốc",
                    "C. Giảm tác dụng phụ của thuốc",
                    "D. Tăng khả năng tiêu diệt vi khuẩn và ngăn ngừa sự phát triển kháng thuốc"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TBNS_L3_003. Trong môi trường tự nhiên, vi khuẩn có thể truyền gene kháng thuốc cho nhau thông qua:",
                "options": [
                    "A. Trao đổi plasmid.",
                    "B. Phân chia tế bào.",
                    "C. Biến nạp gene.",
                    "D. Trao đổi plasmid, biến nạp gene và phân chia tế bào."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TBNS_L3_004. Một loại kháng sinh mới được phát hiện có khả năng phá vỡ màng ngoài của vi khuẩn. Loại vi khuẩn nào sẽ bị ảnh hưởng nhiều nhất?",
                "options": [
                    "A. Vi khuẩn Gram dương.",
                    "B. Vi khuẩn Gram âm.",
                    "C. Cả hai loại vi khuẩn.",
                    "D. Không vi khuẩn nào bị ảnh hưởng."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNS_L3_005. Nếu một vi khuẩn mất khả năng tổng hợp peptidoglycan, điều gì sẽ xảy ra?",
                "options": [
                    "A. Vi khuẩn sẽ chết.",
                    "B. Vi khuẩn sẽ phát triển chậm hơn.",
                    "C. Vi khuẩn sẽ mất khả năng kháng thuốc.",
                    "D. Vi khuẩn sẽ phát triển nhanh hơn."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNS_L3_006. Tại sao việc sử dụng kháng sinh <b>không</b> đúng cách có thể gây hại cho cộng đồng?",
                "options": [
                    "A. Làm tăng chi phí điều trị",
                    "B. Tạo ra các chủng vi khuẩn kháng thuốc",
                    "C. Gây tác dụng phụ cho người bệnh",
                    "D. Cả B và C đúng"
                ],
                "answer": 1,
                "image": null
            },
            // Thêm các câu hỏi Tế bào nhân sơ level 3 khác...
        ]
    },
    //Tế bào nhân thực
    mcTBNT: {
        level1: [
            {
                "question": "MB_TBNT_L1_001. Trao đổi chất có chọn lọc với môi trường là một trong những chức năng của",
                "options": [
                    "A. ribosome.",
                    "B. trung thế.",
                    "C. màng sinh chất.",
                    "D. bộ máy Golgi."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_002. Bộ máy Golgi có cấu tạo gồm",
                "options": [
                    "A. hệ thống túi màng dẹp xếp chồng lên nhau (nhưng tách biệt nhau) theo hình vòng cung.",
                    "B. hệ thống túi màng dẹp xếp chồng lên nhau (nhưng thông với nhau) theo hình vòng cung.",
                    "C. hệ thống túi màng dẹp xếp chồng lên nhau (nhưng tách biệt nhau) theo hình vòng tròn.",
                    "D. hệ thống túi màng dẹp xếp chồng lên nhau (nhưng thông với nhau) theo hình vòng tròn."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_003. Thành tế bào thực vật cấu tạo chủ yếu từ",
                "options": [
                    "A. cholesterol.",
                    "B. cellulose.",
                    "C. peptidoglican.",
                    "D. phospholipid."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_004. Màng sinh chất của tế bào ở sinh vật nhân thực được cấu tạo bởi?",
                "options": [
                    "A. Các phân tử protein và nucleic acid.",
                    "B. Các phân tử phospholipid và nucleic acid.",
                    "C. Các phân tử protein và phospholipid.",
                    "D. Các phân tử protein."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_005. Thành phần hoá học của ribosome chứa bao nhiêu phần trăm RNA?",
                "options": [
                    "A. 70_80%",
                    "B. 80_90%",
                    "C. 90_95%",
                    "D. 95_100%"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_006. Bào quan nào được gọi là 'nhà máy' tổng hợp protein của tế bào?",
                "options": [
                    "A. Lysosome",
                    "B. Ribosome",
                    "C. Peroxisome",
                    "D. Ti thể"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_007. Lưới nội chất có mấy loại?",
                "options": [
                    "A. 1 loại",
                    "B. 2 loại",
                    "C. 3 loại",
                    "D. 4 loại"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_008. Bào quan nào có chức năng tái chế rác thải và chế biến thức ăn của tế bào?",
                "options": [
                    "A. Ribosome",
                    "B. Lysosome",
                    "C. Peroxisome",
                    "D. Bộ máy Golgi"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_009. Cấu trúc nào là trung tâm thông tin của tế bào?",
                "options": [
                    "A. Nhân",
                    "B. Ti thể",
                    "C. Lưới nội chất",
                    "D. Ribosome"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_010. Trong nhân tế bào có chứa chất di truyền nào?",
                "options": [
                    "A. RNA",
                    "B. DNA",
                    "C. Protein",
                    "D. Lipid"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_011. Bào quan nào <b>không</b> có màng bao bọc?",
                "options": [
                    "A. Ribosome",
                    "B. Lysosome",
                    "C. Ti thể",
                    "D. Peroxisome"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_012. Bộ máy Golgi có chức năng gì?",
                "options": [
                    "A. Tổng hợp protein",
                    "B. Phân giải chất thải",
                    "C. Đóng gói và phân phối sản phẩm",
                    "D. Tổng hợp ATP"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_013. Peroxisome chứa enzyme phân giải chất nào?",
                "options": [
                    "A. H₂O₂",
                    "B. CO₂",
                    "C. O₂",
                    "D. H₂O"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_014. Ti thể có mấy lớp màng?",
                "options": [
                    "A. 1 lớp",
                    "B. 2 lớp",
                    "C. 3 lớp",
                    "D. 4 lớp"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_015. Lục lạp là bào quan có khả năng thu nhận ánh sáng mặt trời thông qua:",
                "options": [
                    "A. Màng kép",
                    "B. Chất nền",
                    "C. Hệ thống màng thylakoid",
                    "D. Ribosome"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_016. Theo mô hình Singer và Nicolson (1972), màng tế bào được cấu tạo chủ yếu từ:",
                "options": [
                    "A. Carbohydrate và protein",
                    "B. Phospholipid và protein",
                    "C. Glycolipid và cholesterol",
                    "D. Protein và glycoprotein"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_017. Ti thể là nơi diễn ra quá trình:",
                "options": [
                    "A. Tổng hợp protein",
                    "B. Phân giải carbohydrate",
                    "C. Quang hợp",
                    "D. Tổng hợp lipid"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_018. Trong cấu trúc của lục lạp, stroma là",
                "options": [
                    "A. Hệ thống màng trong",
                    "B. Chất nền",
                    "C. Màng ngoài",
                    "D. Hệ thống túi dẹt"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_019. Cấu trúc nào sau đây <b>không</b> có trong bộ khung xương tế bào?",
                "options": [
                    "A. Vi ống",
                    "B. Vi sợi",
                    "C. Sợi trung gian",
                    "D. Ribosome"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_020. Protein màng có các chức năng sau, NGOẠI TRỪ:",
                "options": [
                    "A. Vận chuyển các chất qua màng.",
                    "B. Tổng hợp ATP cho tế bào.",
                    "C. Xúc tác các phản ứng.",
                    "D. Truyền tin tế bào."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_021. Thành tế bào thực vật được cấu tạo từ chất nào?",
                "options": [
                    "A. Sợi cellulose",
                    "B. Sợi collagen",
                    "C. Protein màng",
                    "D. Glycoprotein"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_022. Các tế bào liên kết với nhau thông qua:",
                "options": [
                    "A. Mối nối kín",
                    "B. Mối nối hở",
                    "C. Mối nối kín và mối nối hở",
                    "D. Ti thể"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_023. Chất nền ngoại bào được cấu tạo chủ yếu từ:",
                "options": [
                    "A. Sợi collagen",
                    "B. Protein màng",
                    "C. Lipid",
                    "D. Cellulose"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L1_024. Lông và roi là những cấu trúc:",
                "options": [
                    "A. Nằm trong tế bào",
                    "B. Đứng yên không chuyển động",
                    "C. Dạng sợi nhỏ và dài",
                    "D. Không liên quan đến vận động"
                ],
                "answer": 2,
                "image": null
            },
            // Thêm các câu hỏi Tế bào nhân thực level 1 khác...
        ],
        level2: [
            {
                "question": "MB_TBNT_L2_001. Lưới nội chất hạt và lưới nội chất trơn khác nhau ở chỗ:",
                "options": [
                    "A. lưới nội chất hạt có hình túi còn lưới nội chất trơn có hình ống.",
                    "B. lưới nội chất hạt nối thông với khoang giữa của màng nhân còn lưới nội chất trơn thì là các túi dẹp xếp song song với nhau.",
                    "C. lưới nội chất hạt có đính ribosome còn lưới nội chất trơn thì không.",
                    "D. hai loại lưới nội chát đèu có ribosome nhưng bám ở vị trí khác nhau."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_002. Trong các loại tế bào sau, có nhiều lysosome nhất là tế bào:",
                "options": [
                    "A. hồng cầu.",
                    "B. bạch cầu.",
                    "C. thần kinh.",
                    "D. cơ."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_003. Hình dưới đây mô tả loại tế bào nào?",
                "options": [
                    "A. Vi khuẩn.",
                    "B. Nấm.",
                    "C. Thực vật.",
                    "D. Động vật."
                ],
                "answer": 0,
                "image": "/media/Grade10/tbaovk.png"
            },
            {
                "question": "MB_TBNT_L2_004. Bào quan nào sau đây trực tiếp tham gia quá trình tiêu hóa nội bào ở trùng giày?",
                "options": [
                    "A. Ribosome.",
                    "B. Nhân.",
                    "C. Lysosome.",
                    "D. Bộ máy Golgi"
                ],
                "answer": 2,

            },
            {
                "question": "MB_TBNT_L2_005. Các bào quan có màng kép bao bọc là",
                "options": [
                    "A. nhân, lưới nội chất, lysosome.",
                    "B. nhân, lục lạp, ti thể.",
                    "C. ti thể, bộ máy Golgi, lục lạp.",
                    "D. peroxisome, lysosome, ti thể."
                ],
                "answer": 1,

            },
            {
                "question": "MB_TBNT_L2_006. Vì sao nhân được coi là trung tâm điều khiển mọi hoạt động của tế bào?",
                "options": [
                    "A. Vì nhân chứa DNA _ thông tin di truyền",
                    "B. Vì nhân là bào quan lớn nhất",
                    "C. Vì nhân nằm ở trung tâm tế bào",
                    "D. Vì nhân có màng bao bọc"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_007. Điều gì xảy ra khi enzyme của lysosome bị rò rỉ ra ngoài?",
                "options": [
                    "A. Tế bào tổng hợp nhiều protein hơn",
                    "B. Tế bào sẽ bị phân hủy",
                    "C. Tế bào sản xuất nhiều ATP hơn",
                    "D. Không ảnh hưởng gì đến tế bào"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_008. Tại sao lưới nội chất được gọi là 'bến cảng' của tế bào?",
                "options": [
                    "A. Vì có hình dạng như cảng",
                    "B. Vì là nơi tập trung nhiều protein",
                    "C. Vì là hệ thống vận chuyển trong tế bào",
                    "D. Vì có màng bao bọc"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_009. Mối quan hệ giữa ribosome và lưới nội chất là gì?",
                "options": [
                    "A. Ribosome nằm trên lưới nội chất để tổng hợp protein",
                    "B. Lưới nội chất tạo ra ribosome",
                    "C. Ribosome vận chuyển chất qua lưới nội chất",
                    "D. Không có mối liên hệ"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_010. Vai trò của bộ máy Golgi trong quá trình tiết protein là gì?",
                "options": [
                    "A. Tổng hợp protein",
                    "B. Phân giải protein",
                    "C. Đóng gói và vận chuyển protein",
                    "D. Lưu trữ protein"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_011. Tại sao peroxisome được gọi là bào quan giải độc?",
                "options": [
                    "A. Vì phân giải H₂O₂ độc hại",
                    "B. Vì chứa nhiều enzyme",
                    "C. Vì có màng bao bọc",
                    "D. Vì nằm gần màng tế bào"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_012. Chức năng của không bào trong tế bào thực vật là gì?",
                "options": [
                    "A. Tổng hợp protein",
                    "B. Dự trữ nước và muối khoáng",
                    "C. Tổng hợp ATP",
                    "D. Đóng gói protein"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_013. Sự khác biệt chính giữa tế bào động vật và thực vật là gì?",
                "options": [
                    "A. Sự có mặt của không bào",
                    "B. Số lượng ti thể",
                    "C. Kích thước nhân",
                    "D. Số lượng ribosome"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_014. Vai trò của màng nhân trong tế bào là gì?",
                "options": [
                    "A. Bảo vệ DNA khỏi các enzyme phân giải",
                    "B. Tổng hợp protein",
                    "C. Tạo năng lượng",
                    "D. Vận chuyển chất"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_015. Tại sao ti thể được gọi là 'nhà máy điện' của tế bào?",
                "options": [
                    "A. Vì có hình dạng như nhà máy",
                    "B. Vì tổng hợp ATP cung cấp năng lượng",
                    "C. Vì có màng kép",
                    "D. Vì chứa nhiều enzyme"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_016. Vai trò chính của bộ khung xương tế bào là",
                "options": [
                    "A. Tổng hợp protein",
                    "B. Duy trì hình dạng tế bào",
                    "C. Quang hợp",
                    "D. Phân giải glucose"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_017. Tính chất nào sau đây <b>không</b> phải là đặc điểm của màng sinh học:",
                "options": [
                    "A. Có tính linh động",
                    "B. Có cấu trúc kép phospholipid",
                    "C. Có tính thấm chọn lọc",
                    "D. Có cấu trúc cứng, không thay đổi"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_018. Sự khác biệt cơ bản giữa tế bào chất và bộ khung xương tế bào là",
                "options": [
                    "A. Tế bào chất chứa các bào quan, còn bộ khung xương không có",
                    "B. Tế bào chất có khả năng sinh năng lượng, còn bộ khung xương không có",
                    "C. Tế bào chất là chất lỏng, còn bộ khung xương là cấu trúc rắn",
                    "D. Tế bào chất không có protein, còn bộ khung xương có nhiều protein"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_019. Trong cấu trúc màng tế bào, các protein màng có vai trò:",
                "options": [
                    "A. Chỉ tham gia vận chuyển chất",
                    "B. Chỉ tạo kênh thụ thể",
                    "C. Chỉ tạo liên kết giữa các tế bào",
                    "D. Đa dạng, bao gồm vận chuyển, thụ thể và liên kết"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_020. Vai trò của cholesterol trong màng tế bào là",
                "options": [
                    "A. Tăng độ linh động của màng",
                    "B. Điều chỉnh độ bền và tính thấm của màng",
                    "C. Tạo thụ thể cho màng",
                    "D. Vận chuyển chất qua màng"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_021. Vì sao tế bào cần có các mối nối giữa chúng?",
                "options": [
                    "A. Để trao đổi chất.",
                    "B. Để truyền tin tế bào.",
                    "C. Để duy trì cấu trúc mô.",
                    "D. Để trao đổi chất, duy trì cấu trúc mô và truyền tin tế bào."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_022. Chức năng chính của protein màng là gì?",
                "options": [
                    "A. Chỉ vận chuyển chất",
                    "B. Chỉ xúc tác phản ứng",
                    "C. Chỉ truyền tin tế bào",
                    "D. Tham gia nhiều chức năng khác nhau"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_023. Vai trò của thành tế bào thực vật là",
                "options": [
                    "A. Bảo vệ tế bào",
                    "B. Định hình tế bào",
                    "C. Bảo vệ và định hình cho tế bào",
                    "D. Vận chuyển chất"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_024. Sự khác biệt giữa mối nối kín và mối nối hở là",
                "options": [
                    "A. Kích thước",
                    "B. Khả năng cho chất đi qua",
                    "C. Vị trí trong tế bào",
                    "D. Thành phần cấu tạo"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L2_025. Đặc điểm nào sau đây <b>không</b> đúng về lông và roi?",
                "options": [
                    "A. Đều là cấu trúc dạng sợi",
                    "B. Đều có chức năng vận động",
                    "C. Có cấu trúc hoàn toàn giống nhau",
                    "D. Đều được cấu tạo từ vi ống"
                ],
                "answer": 2,
                "image": null
            },
            // Thêm các câu hỏi Tế bào nhân thực level 2 khác...
        ],
        level3: [
            {
                "question": "MB_TBNT_L3_001. Trước khi chuyển thành ếch con, nòng nọc phải “cắt” chiếc đuôi của nó. Bào quan đã giúp\nnó thực hiện việc này là",
                "options": [
                    "A. Lưới nội chất.",
                    "B. Lysosome.",
                    "C. Ribosome.",
                    "D. Ti thể."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_002. Khi một tế bào bị nhiễm virus, bào quan nào sẽ đóng vai trò quan trọng nhất trong việc phân hủy các thành phần virus?",
                "options": [
                    "A. Ribosome",
                    "B. Lysosome",
                    "C. Bộ máy Golgi",
                    "D. Ti thể"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_003. Trong quá trình điều trị ung thư, các thuốc nhắm vào DNA của tế bào ung thư. Bào quan nào sẽ bị ảnh hưởng trực tiếp nhất?",
                "options": [
                    "A. Nhân tế bào",
                    "B. Lysosome",
                    "C. Peroxisome",
                    "D. Bộ máy Golgi"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_004. Khi tế bào tiếp xúc với chất độc hại như rượu, bào quan nào sẽ hoạt động tích cực nhất để giải độc?",
                "options": [
                    "A. Ti thể",
                    "B. Ribosome",
                    "C. Peroxisome",
                    "D. Bộ máy Golgi"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_005. Trong quá trình sản xuất insulin của tế bào tuyến tụy, các bào quan sẽ làm việc theo trình tự nào?",
                "options": [
                    "A. Nhân → Ribosome → Lưới nội chất → Bộ máy Golgi",
                    "B. Ribosome → Nhân → Bộ máy Golgi → Lưới nội chất",
                    "C. Bộ máy Golgi → Ribosome → Lưới nội chất → Nhân",
                    "D. Lưới nội chất → Nhân → Bộ máy Golgi → Ribosome"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_006. Khi tế bào thiếu năng lượng nghiêm trọng, điều gì sẽ xảy ra với các ti thể?",
                "options": [
                    "A. Ti thể sẽ ngừng hoạt động hoàn toàn",
                    "B. Ti thể sẽ tăng số lượng và kích thước",
                    "C. Ti thể sẽ phân hủy",
                    "D. Ti thể sẽ hợp nhất với lysosome"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_007. Khi tế bào tiếp xúc với môi trường có nồng độ muối cao, hiện tượng nào sau đây sẽ xảy ra:",
                "options": [
                    "A. Màng tế bào co lại do mất nước",
                    "B. Màng tế bào trương phồng",
                    "C. Lớp phospholipid bị phá vỡ",
                    "D. Các protein màng bị biến tính"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_008. Tại sao khi nhiệt độ môi trường tăng cao, màng tế bào có thể bị tổn thương:",
                "options": [
                    "A. Do protein màng bị biến tính",
                    "B. Do phospholipid bị phân hủy",
                    "C. Do cholesterol bị phá vỡ",
                    "D. Do đứt các liên kết glycoprotein"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_009. Nếu một tế bào thiếu hệ thống vi ống và vi sợi, hậu quả nghiêm trọng nhất là",
                "options": [
                    "A. Tế bào không thể tổng hợp protein",
                    "B. Tế bào không thể phân chia",
                    "C. Tế bào không thể hô hấp",
                    "D. Tế bào không thể quang hợp"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_010. Trong quá trình quang hợp ở lục lạp, nước được phân ly tại:",
                "options": [
                    "A. Màng ngoài",
                    "B. Màng trong",
                    "C. Hệ thống thylakoid",
                    "D. Stroma"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_011. Một đột biến làm thay đổi cấu trúc phospholipid của màng tế bào sẽ ảnh hưởng trực tiếp đến:",
                "options": [
                    "A. Khả năng tổng hợp protein của tế bào",
                    "B. Tính thấm chọn lọc của màng",
                    "C. Khả năng tạo ATP của tế bào",
                    "D. Khả năng phân chia của tế bào"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_012. Khi một tế bào bị thiếu protein màng vận chuyển glucose, điều gì sẽ xảy ra?",
                "options": [
                    "A. Tế bào không thể tổng hợp ATP",
                    "B. Tế bào không thể nhận glucose từ môi trường",
                    "C. Tế bào sẽ chết ngay lập tức",
                    "D. Thành tế bào sẽ bị phá hủy"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_013. Trong quá trình phát triển của động vật có xương sống, sự thay đổi nào sau đây liên quan đến lông và roi?",
                "options": [
                    "A. Lông biến mất hoàn toàn",
                    "B. Roi tiếp tục tồn tại ở mọi tế bào",
                    "C. Một số tế bào chuyên biệt vẫn giữ được roi",
                    "D. Cả lông và roi đều biến mất"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_014. Tại sao các tế bào thần kinh cần có mối nối hở?",
                "options": [
                    "A. Để trao đổi chất dinh dưỡng",
                    "B. Để truyền tin thần kinh nhanh chóng",
                    "C. Để bảo vệ tế bào thần kinh",
                    "D. Để duy trì hình dạng tế bào"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_015. Khi thành tế bào thực vật bị tổn thương, hệ quả nào sau đây sẽ xảy ra?",
                "options": [
                    "A. Tế bào chết ngay lập tức",
                    "B. Tế bào mất khả năng trao đổi chất",
                    "C. Tế bao mất định hình và có thể bị vỡ",
                    "D. Không ảnh hưởng gì đến tế bào"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TBNT_L3_016. Trong môi trường có áp suất thẩm thấu cao, vai trò của thành tế bào thực vật là",
                "options": [
                    "A. Ngăn tế bào co lại quá mức.",
                    "B. Tăng khả năng hấp thu nước.",
                    "C. Điều chỉnh nồng độ chất tan.",
                    "D. Làm tăng áp suất thẩm thấu."
                ],
                "answer": 0,
                "image": null
            },
            // Thêm các câu hỏi Tế bào nhân thực level 3 khác...
        ]
    },
    //Vận chuyển các chất qua màng
    mcTDC: {
        level1: [
            {
                "question": "MB_VCCCQM_L1_001. Nếu môi trường bên ngoài có nồng độ của các chất tan lớn hơn nồng độ của các chất tan có trong tế bào thì môi trường đó được gọi là môi trường:",
                "options": [
                    "A. ưu trương.",
                    "B. đẳng trương.",
                    "C. nhược trương.",
                    "D. bão hòa."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_002. Nước được vận chuyển qua màng tế bào nhờ:",
                "options": [
                    "A. sự biến dạng của màng tế bào.",
                    "B. bơm protein và tiêu tốn ATP.",
                    "C. khuếch tán trực tiếp qua lớp phospholipid.",
                    "D. kênh protein đặc biệt gọi là “aquaporin”."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_003. Hiện tượng vận chuyển các chất từ nơi có nồng độ cao đến nơi có nồng độ thấp mà <b>không</b> cần tiêu tốn năng lượng được gọi là",
                "options": [
                    "A. Khuếch tán đơn giản.",
                    "B. Vận chuyển chủ động.",
                    "C. Thẩm thấu.",
                    "D. Xuất bào."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_004. Sự khuếch tán của các chất qua lớp photpholipid được gọi là hiện tượng nào?",
                "options": [
                    "A. Khuếch tán tăng cường.",
                    "B. Khuếch tán đơn giản.",
                    "C. Thẩm thấu.",
                    "D. Vận chuyển chủ động."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_005. Protein xuyên màng có chức năng nào sau đây?",
                "options": [
                    "A. Vận chuyển các chất.",
                    "B. Tổng hợp protein.",
                    "C. Tạo năng lượng.",
                    "D. Phân giải protein."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_006. Khi tế bào ở môi trường nhược trương, hiện tượng gì sẽ xảy ra?",
                "options": [
                    "A. Tế bào trương.",
                    "B. Tế bào co.",
                    "C. Tế bào vỡ.",
                    "D. Tế bào không thay đổi."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_007. Các chất tan không phân cực có kích thước nhỏ vận chuyển qua màng theo cơ chế nào?",
                "options": [
                    "A. Khuếch tán đơn giản.",
                    "B. Khuếch tán qua kênh protein.",
                    "C. Vận chuyển chủ động.",
                    "D. Thẩm thấu."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_008. Nước muối NaCl 0,09% được gọi là gì?",
                "options": [
                    "A. Nước muối sinh lí.",
                    "B. Dung dịch đẳng trương.",
                    "C. Dung dịch ưu trương.",
                    "D. Dung dịch nhược trương."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_009. Vận chuyển chủ động còn được gọi là gì?",
                "options": [
                    "A. Vận chuyển tích cực.",
                    "B. Vận chuyển thụ động.",
                    "C. Khuếch tán.",
                    "D. Thẩm thấu."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_010. Vận chuyển chủ động là kiểu vận chuyển các chất từ nơi có nồng độ nào đến nơi có nồng độ nào?",
                "options": [
                    "A. Từ thấp đến cao",
                    "B. Từ cao đến thấp",
                    "C. Ngang bằng nhau",
                    "D. Không phụ thuộc nồng độ"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_011. Tế bào sử dụng nguồn năng lượng nào để thực hiện vận chuyển chủ động?",
                "options": [
                    "A. ATP",
                    "B. ADP",
                    "C. AMP",
                    "D. GTP"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_012. Các phân tử nào sau đây <b>không</b> thể vận chuyển qua màng tế bào bằng cách thức vận chuyển đơn giản?",
                "options": [
                    "A. Protein và đường",
                    "B. DNA và protein",
                    "C. Nước và ion",
                    "D. Ion và glucose"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_013. Mọi tế bào đều",
                "options": [
                    "A. không có sự trao đổi chất",
                    "B. có sự biến đổi chất",
                    "C. có sự trao đổi chất",
                    "D. không có sự biến đổi chất"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_014. Trao đổi chất ở tế bào gồm các quá trình:",
                "options": [
                    "A. hấp thu các chất dinh dưỡng; tổng hợp các chất hữu cơ đặc trưng; phân giải các chất hữu cơ trong tế bào; đào thải các chất ra khỏi tế bào.",
                    "B. tổng hợp các chất hữu cơ đặc trưng; phân giải các chất hữu cơ trong tế bào; đào thải các chất ra khỏi tế bào.",
                    "C. hấp thu các chất dinh dưỡng; tổng hợp các chất hữu cơ đặc trưng; đào thải các chất ra khỏi tế bào.",
                    "D. hấp thu các chất dinh dưỡng; tổng hợp các chất hữu cơ đặc trưng; phân giải các chất hữu cơ trong tế bào.."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_015. Quá trình trao đổi chất ở tế bào luôn kèm theo quá trình:",
                "options": [
                    "A. Trao đổi năng lượng",
                    "B. Chuyển hóa vật chất",
                    "C. Chuyển hóa năng lượng",
                    "D. Tích lũy năng lượng"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_016. Vận chuyển chủ động là phương thức các chất được vận chuyển",
                "options": [
                    "A. qua màng tế bào từ nơi có nồng độ cao đến nơi có nồng độ thấp",
                    "B. qua màng tế bào từ nơi có nồng độ thấp đến nơi có nồng độ thấp",
                    "C. qua màng tế bào từ nơi có nồng độ cao đến nơi có nồng độ cao",
                    "D. qua màng tế bào từ nơi có nồng độ thấp đến nơi có nồng độ cao"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_017. Phương thức vận chuyển chủ động:",
                "options": [
                    "A. Tiêu tốn vật chất",
                    "B. Cần tiêu tốn năng lượng",
                    "C. Không cần tiêu tốn năng lượng",
                    "D. Không cần tiêu tốn vật chất"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_018. Nhập bào là phương thức vận chuyển các chất",
                "options": [
                    "A. từ môi trường trong vào trong tế bào nhờ sự biến dạng của màng sinh chất",
                    "B. từ môi trường ngoài vào trong cơ thể nhờ sự biến dạng của màng sinh chất",
                    "C. từ môi trường ngoài vào trong tế bào nhờ sự biến dạng của màng nhân",
                    "D. từ môi trường ngoài vào trong tế bào nhờ sự biến dạng của màng sinh chất"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_019. Nhập bào gồm các kiểu là:",
                "options": [
                    "A. Thực bào và ẩm bào",
                    "B. Thực bào và xuất bào",
                    "C. Xuất bào và ẩm bào",
                    "D. Thực bào, xuất bào và ẩm bào"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L1_020. Xuất bào là phương thức vận chuyển các chất:",
                "options": [
                    "A. Từ bên ngoài tế bào vào môi trường ngoài nhờ sự biến dạng của màng sinh chất",
                    "B. Từ bên trong tế bào ra môi trường ngoài nhờ sự biến dạng của màng nhân",
                    "C. Từ bên trong tế bào ra môi trường ngoài nhờ sự biến dạng của màng sinh chất",
                    "D. Từ bên trong tế bào ra môi trường ngoài nhờ sự ổn định của màng sinh chất"
                ],
                "answer": 2,
                "image": null
            }

            // Thêm các câu hỏi VCCCQM level 1 khác...
        ],
        level2: [
            {
                "question": "MB_VCCCQM_L2_001. Phân tử có đặc điểm nào sau đây có thể dễ dàng khuếch tán trực tiếp qua lớp phospholipid kép của màng sinh chất?",
                "options": [
                    "A. Lớn và kị nước.",
                    "B. Nhỏ và không phân cực.",
                    "C. Lớn và phân cực.",
                    "D. Nhỏ và phân cực."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_002. Các bào quan nào của tế bào nhân thực tham gia tổng hợp, vận chuyển protein xuất bào?",
                "options": [
                    "A. lưới nội chất hạt, bộ máy Golgi, túi tiết, màng tế bào.",
                    "B. lưới nội chất trơn, bộ máy Golgi, túi tiết, màng tế bào.",
                    "C.lưới nội chất trơn, bộ máy Golgi, không bào, màng tế bào.",
                    "D.lưới nội chất hạt, bộ máy Golgi, lysosome, màng tế bào."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_003. Khi một tế bào hồng cầu được đặt trong môi trường nhược trương, nó sẽ:",
                "options": [
                    "A. trải qua quá trình phá vỡ tế bào.",
                    "B. trải qua quá trình co nguyên sinh.",
                    "C. ở trạng thái cân bằng.",
                    "D. giảm kích thước."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_004. Các dung dịch trong hai nhánh của ống chữ U này được ngăn cách bởi một lớp màng bán thấm, có tính thấm nước nhưng không thấm glucose. Nhánh a của ống chứa dung dịch glucose 5%. Nhánh b của ống chứa dung dịch glucose 10%. Ban đầu, mức dung dịch ở cả hai bên ngang bằng như nhau.Sau khi hệ thống đạt đến trạng thái cân bằng, sự thay đổi nào dưới đây có thề quan sát được?",
                "options": [
                    "A. Nồng độ của dung dịch glucose ở nhánh a cao hơn so với nhánh b.",
                    "B. Mức dung dịch ở bên nhánh a cao hơn so với bên nhánh b.",
                    "C. Mức dung dịch ở hai nhánh không thay đổi.",
                    "D. Mức dung dịch ở bên nhánh b cao hơn so với bên nhánh a."
                ],
                "answer": 3,
                "image": "/media/Grade10/ongchuu.png"
            },
            {
                "question": "MB_VCCCQM_L2_005. Sự vận chuyển chủ động và xuất nhập bào luôn tiêu hao ATP vì",
                "options": [
                    "A. Tế bào chủ động lấy các chất nên phải mất năng lượng.",
                    "B. Vận chuyển ngược chiều nồng độ hoặc cần có sự biến dạng của màng sinh chất.",
                    "C. Phải sử dụng chất mang để tiến hành vận chuyển.",
                    "D. Các chất được vận chuyển có năng lượng lớn."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_006. Tại sao các ion không thể đi qua màng tế bào bằng cơ chế khuếch tán đơn giản?",
                "options": [
                    "A. Vì ion có kích thước quá lớn",
                    "B. Vì ion không tan trong lipid",
                    "C. Vì ion có điện tích",
                    "D. Vì ion không có gradient nồng độ"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_007. Sự khác biệt giữa môi trường ưu trương và nhược trương là",
                "options": [
                    "A. Nồng độ chất tan bên trong và bên ngoài tế bào",
                    "B. Nhiệt độ môi trường",
                    "C. Áp suất không khí",
                    "D. pH môi trường"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_008. Protein kênh khác với protein chuyển tải ở điểm nào?",
                "options": [
                    "A. Protein kênh không thay đổi hình dạng khi vận chuyển chất",
                    "B. Protein kênh không cần năng lượng",
                    "C. Protein kênh chỉ vận chuyển một loại chất",
                    "D. Protein kênh có kích thước lớn hơn"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_009. Vì sao tế bào phải tiêu tốn năng lượng trong vận chuyển chủ động?",
                "options": [
                    "A. Để vận chuyển chất từ nơi có nồng độ thấp đến nơi có nồng độ cao",
                    "B. Để tạo ra protein vận chuyển",
                    "C. Để duy trì cấu trúc màng",
                    "D. Để tổng hợp ATP"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_010. Hiện tượng co nguyên sinh xảy ra khi:",
                "options": [
                    "A. Tế bào ở môi trường ưu trương",
                    "B. Tế bào ở môi trường nhược trương",
                    "C. Tế bào ở môi trường đẳng trương",
                    "D. Tế bào thiếu năng lượng"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_011. Tại sao nước muối sinh lí được sử dụng để súc miệng?",
                "options": [
                    "A. Vì nó tiêu diệt vi khuẩn",
                    "B. Vì nó không ảnh hưởng đến các tế bào niêm mạc miệng",
                    "C. Vì nó làm sạch mảng bám",
                    "D. Vì nó có tác dụng làm trắng răng"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_012. Vận chuyển chủ động các chất qua màng tế bào cần sử dụng bao nhiêu năng lượng ATP?",
                "options": [
                    "A. 10_30%",
                    "B. 20_30%",
                    "C. 30_40%",
                    "D. 40_50%"
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_013. Tại sao tế bào cần thực hiện vận chuyển chủ động?",
                "options": [
                    "A. Để tiết kiệm năng lượng",
                    "B. Để đưa chất từ nơi có nồng độ cao đến thấp",
                    "C. Để đưa chất từ nơi có nồng độ thấp đến cao",
                    "D. Để phân hủy các chất"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_014. Protein MDR có vai trò gì trong tế bào ung thư?",
                "options": [
                    "A. Giúp tế bào ung thư nhân đôi nhanh",
                    "B. Làm tế bào ung thư chết",
                    "C. Giúp tế bào ung thư kháng thuốc",
                    "D. Không liên quan đến tế bào ung thư"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L2_015. Các chất cần vận chuyển qua màng tế bào bằng thực bào gồm",
                "options": [
                    "A. Các phân tử nhỏ như glucose",
                    "B. Các phân tử có kích thước lớn",
                    "C. Các ion",
                    "D. Các phân tử không phân cực"
                ],
                "answer": 1,
                "image": null
            },
            // Thêm các câu hỏi VCCCQM level 2 khác...
        ],
        level3: [
            {
                "question": "MB_VCCCQM_L3_001. Quan sát hình và cho biết, nhận định nào đúng về quá trình được mô tả trong hình?",
                "options": [
                    "A. Hình trên mô tả hình thức vận chuyển chủ động ở tế bào, nhập bào.",
                    "B. Hình trên mô tả hình thức vận chuyển chủ động ở tế bào, xuất bào.",
                    "C. Hình trên mô tả hình thức vận chuyển thụ động ở tế bào, khuếch tán đơn giản.",
                    "D. Hình trên mô tả hình thức vận chuyển thụ động ở tế bào, khuếch tán tăng cường."
                ],
                "answer": 0,
                "image": "/media/Grade10/nhapbao.png"
            },
            {
                "question": "MB_VCCCQM_L3_002. Một tế bào động vật và một tế bào thực vật được đặt trong nước cất. Tế bào động vật to dần rồi vỡ còn tế bào thực vật trương lên nhưng không vỡ, sự khác nhau này là do:",
                "options": [
                    "A. tế bào động vật không có không bảo trung tâm.",
                    "B. tế bào động vật không có thành tế bào.",
                    "C. tế bào thực vật có màng bán thấm.",
                    "D. thành tế bào thực vật có tính thấm hoàn toàn."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_003. Khi muối dưa cà, sản phẩm sau khi muối bị nhăn nheo, mất nước là do:",
                "options": [
                    "A. nước trong môi trường được vận chuyển vào tế bào làm tế bào trương không đều.",
                    "B. muối trong môi trường được vận chuyển vào tế bào làm tế bào trương không đều.",
                    "C. nước trong dưa cà được vận chuyển ra ngoài môi trường làm tế bào mất nước.",
                    "D. muối trong dưa cà được vận chuyển ra ngoài môi trường làm tế bào mất nước."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_004. Một tế bào thực vật được đặt trong dung dịch muối 10%. Sau một thời gian, quan sát thấy tế bào co nguyên sinh. Nếu chuyển tế bào này sang dung dịch muối 1%, hiện tượng gì sẽ xảy ra?",
                "options": [
                    "A. Tế bào sẽ trở về trạng thái ban đầu",
                    "B. Tế bào sẽ tiếp tục co nguyên sinh",
                    "C. Tế bào sẽ bị vỡ",
                    "D. Tế bào không thay đổi"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_005. Khi uống nước biển, con người dễ bị mất nước vì",
                "options": [
                    "A. Nước trong tế bào sẽ di chuyển ra ngoài do môi trường ưu trương",
                    "B. Nước biển có nhiều muối gây độc",
                    "C. Nước biển làm tổn thương màng tế bào",
                    "D. Protein vận chuyển nước bị ức chế"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_006. Trong điều trị bệnh, bác sĩ thường dùng dung dịch đẳng trương để truyền dịch vì",
                "options": [
                    "A. Tránh làm vỡ hoặc co nguyên sinh tế bào máu",
                    "B. Giúp tế bào hấp thu được nhiều chất",
                    "C. Tăng tốc độ vận chuyển thuốc",
                    "D. Tiết kiệm năng lượng cho tế bào"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_007. Một người bị ngộ độc thức ăn được điều trị bằng cách uống than hoạt tính. Cơ chế hấp thụ độc tố của than hoạt tính là",
                "options": [
                    "A. Khuếch tán đơn giản",
                    "B. Vận chuyển chủ động",
                    "C. Thẩm thấu",
                    "D. Khuếch tán qua kênh protein"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_008. Khi tế bào thiếu ATP, quá trình nào sau đây sẽ bị ảnh hưởng nhiều nhất?",
                "options": [
                    "A. Vận chuyển chủ động",
                    "B. Khuếch tán đơn giản",
                    "C. Thẩm thấu",
                    "D. Khuếch tán qua kênh protein"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_009. Nếu một tế bào thiếu ATP, điều gì sẽ xảy ra với quá trình vận chuyển chủ động?",
                "options": [
                    "A. Vẫn diễn ra bình thường",
                    "B. Diễn ra nhanh hơn",
                    "C. Ngừng hoạt động",
                    "D. Chuyển sang vận chuyển thụ động"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_010. Tại sao tế bào ung thư kháng thuốc thường có nhiều protein P_glycoprotein?",
                "options": [
                    "A. Để tăng khả năng phân chia",
                    "B. Để đẩy thuốc ra khỏi tế bào",
                    "C. Để tăng hấp thu thuốc",
                    "D. Để tăng tốc độ phát triển"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_011. Khi nồng độ muối trong dung dịch súc miệng cao hơn 0,09%, điều gì sẽ xảy ra với tế bào niêm mạc miệng?",
                "options": [
                    "A. Tế bào sẽ trương nở",
                    "B. Tế bào sẽ co lại",
                    "C. Tế bào không thay đổi",
                    "D. Tế bào sẽ chết"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_012. Trong quá trình xuất bào, điều gì xảy ra với màng của túi vận chuyển?",
                "options": [
                    "A. Được tái sử dụng",
                    "B. Hòa vào màng tế bào",
                    "C. Bị phân hủy",
                    "D. Tách ra khỏi tế bào"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_VCCCQM_L3_013. Tại sao tế bào cần ATP để thực hiện vận chuyển chủ động ngược chiều gradient nồng độ?",
                "options": [
                    "A. Để tạo ra protein vận chuyển",
                    "B. Để cung cấp năng lượng vượt qua lực cản tự nhiên",
                    "C. Để tạo ra màng tế bào mới",
                    "D. Để phân hủy các chất không cần thiết"
                ],
                "answer": 1,
                "image": null
            },
            // Thêm các câu hỏi VCCCQM người và ứng dụng level 3 khác...
        ]
    },
    //Truyền tin tế bào
    mcTTTB: {
        level1: [
            {
                "question": "MB_TTTB_L1_001. Truyền tin tế bào có thể thực hiện giữa:",
                "options": [
                    "A. Các tế bào của cùng một cơ thể.",
                    "B. Các tế bào của các cơ thể khác nhau.",
                    "C. Các tế bào với môi trường.",
                    "D. Các tế bào của cùng một cơ thể, giữa các cơ thể và tế bào với môi trường."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TTTB_L1_002. Synapse là",
                "options": [
                    "A. Vị trí tiếp xúc giữa các tế bào thần kinh",
                    "B. Nơi truyền tin giữa các tế bào cơ",
                    "C. Điểm kết nối giữa các mô",
                    "D. Vị trí tổng hợp protein"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_TTTB_L1_003. Các chất nào sau đây là tín hiệu hóa học trong truyền tin tế bào?",
                "options": [
                    "A. Amino acid và nucleotide",
                    "B. Hormone và enzyme",
                    "C. Peptide và protein",
                    "D. Amino acid, nucleotide, hormone, enzyme, peptide, protein."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_TTTB_L1_004. Truyền tin trong tế bào bao gồm mấy giai đoạn?",
                "options": [
                    "A. 2 giai đoạn.",
                    "B. 3 giai đoạn.",
                    "C. 4 giai đoạn.",
                    "D. 5 giai đoạn."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TTTB_L1_005. Tế bào tiếp nhận tín hiệu bằng:",
                "options": [
                    "A. Các protein thụ thể.",
                    "B. Các enzyme.",
                    "C. Các hormone.",
                    "D. Các nucleotide."
                ],
                "answer": 0,
                "image": null
            },


            // Thêm các câu hỏi TTTB level 1 khác...
        ],
        level2: [

            {
                "question": "MB_TTTB_L2_001. Các tế bào thực vật có khả năng giao tiếp thông qua:",
                "options": [
                    "A. Chỉ qua các tín hiệu hóa học",
                    "B. Chỉ qua các tín hiệu điện",
                    "C. Cả tín hiệu hóa học và điện",
                    "D. Không có khả năng giao tiếp"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TTTB_L2_002. Vai trò của hormone aldosterone trong truyền tin tế bào là",
                "options": [
                    "A. Tổng hợp protein",
                    "B. Điều hòa cân bằng muối và nước",
                    "C. Phân giải glucose",
                    "D. Tạo năng lượng"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TTTB_L2_003. Đặc điểm nào sau đây <b>không</b> phải là đặc điểm của truyền tin qua synapse?",
                "options": [
                    "A. Diễn ra một chiều",
                    "B. Có thể đảo chiều",
                    "C. Cần chất dẫn truyền thần kinh",
                    "D. Xảy ra giữa các tế bào thần kinh"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TTTB_L2_004. Phân tử mRNA trong quá trình truyền tin tế bào có vai trò:",
                "options": [
                    "A. Là thụ thể tiếp nhận tín hiệu",
                    "B. Truyền thông tin di truyền",
                    "C. Tổng hợp enzyme",
                    "D. Điều hòa nồng độ hormone"
                ],
                "answer": 1,
                "image": null
            },
            


            // Thêm các câu hỏi TTTB level 2 khác...
        ],
        level3: [
            // Application Level Questions
            {
                "question": "MB_TTTB_L3_001. Khi một tế bào gan nhận được tín hiệu insulin, nó sẽ:",
                "options": [
                    "A. Tăng giải phóng glucose vào máu",
                    "B. Giảm hấp thu glucose từ máu",
                    "C. Tăng hấp thu glucose từ máu",
                    "D. Không thay đổi hấp thu glucose"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_TTTB_L3_002. Trong điều kiện stress, cơ thể tiết ra hormone adrenaline. Tại sao tim đập nhanh hơn?",
                "options": [
                    "A. Vì adrenaline trực tiếp tác động lên cơ tim",
                    "B. Vì các tế bào cơ tim có thụ thể tiếp nhận adrenaline",
                    "C. Vì adrenaline kích thích giải phóng glucose",
                    "D. Vì tim tự động tăng nhịp đập"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TTTB_L3_003. Tại sao một số loại thuốc kháng sinh có thể ảnh hưởng đến quá trình truyền tin trong tế bào?",
                "options": [
                    "A. Vì chúng thay đổi cấu trúc màng tế bào",
                    "B. Vì chúng ức chế tổng hợp protein",
                    "C. Vì chúng làm biến đổi ADN",
                    "D. Vì chúng phá hủy ti thể"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TTTB_L3_004. Khi một cây bị côn trùng tấn công, nó có thể truyền tín hiệu nguy hiểm cho các cây xung quanh. Điều này chứng tỏ:",
                "options": [
                    "A. Thực vật không có khả năng phòng vệ",
                    "B. Thực vật có hệ thống truyền tin phức tạp",
                    "C. Côn trùng không thể tấn công nhiều cây cùng lúc",
                    "D. Thực vật chỉ phản ứng thụ động"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_TTTB_L3_005. Trong quá trình tiến hóa, vì sao các tế bào phát triển khả năng truyền tin?",
                "options": [
                    "A. Để tăng kích thước tế bào",
                    "B. Để thích nghi với môi trường",
                    "C. Để tăng tốc độ phân chia",
                    "D. Để giảm tiêu hao năng lượng"
                ],
                "answer": 1,
                "image": null
            }

            // Thêm các câu hỏi TTTB level 3 khác...
        ]
    },
    // Khái quát về chuyển hóa vật chất và năng lượng trong tế bào
    mcKQCHVCVNL: {
        level1: [
            {
                "question": "MB_KQCHVCVNL_L1_001. Năng lượng trong tế bào tồn tại ở hai dạng chính là",
                "options": [
                    "A. Động năng và thế năng",
                    "B. Năng lượng hóa học và nhiệt năng",
                    "C. Năng lượng ánh sáng và nhiệt năng",
                    "D. ATP và ADP"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L1_002. ATP là viết tắt của",
                "options": [
                    "A. Adenine diphosphate",
                    "B. Adenosine diphosphate",
                    "C. Adenosine triphosphate",
                    "D. Adenine triphosphate"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L1_003. Enzyme là chất xúc tác sinh học được tổng hợp từ",
                "options": [
                    "A. Các tế bào chết",
                    "B. Các tế bào sống",
                    "C. Môi trường bên ngoài",
                    "D. Phản ứng hóa học"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L1_004. Thành phần chính cấu tạo nên enzyme là",
                "options": [
                    "A. Protein",
                    "B. Lipid",
                    "C. Glucid",
                    "D. ATP"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L1_005. Các cofactor của enzyme có thể là",
                "options": [
                    "A. Protein và lipid",
                    "B. Ion kim loại và vitamin",
                    "C. Glucid và ATP",
                    "D. ADP và AMP"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L1_006. Theo đồ thị ảnh hưởng của pH, enzyme pepsin hoạt động tốt nhất ở khoảng pH nào?",
                "options": [
                    "A. pH 2",
                    "B. pH 7",
                    "C. pH 8",
                    "D. pH 10"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L1_007. Khi nhiệt độ tăng cao, hoạt tính enzyme sẽ như thế nào?",
                "options": [
                    "A. Tăng dần",
                    "B. Giảm dần",
                    "C. Không đổi",
                    "D. Tăng đột ngột"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L1_008. Đối với enzyme luciferase, khi tăng nồng độ cơ chất thì hiệu suất phản ứng sẽ:",
                "options": [
                    "A. Tăng đến giới hạn rồi không đổi",
                    "B. Giảm dần",
                    "C. Tăng liên tục không giới hạn",
                    "D. Không thay đổi"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L1_009. Chất ức chế cạnh tranh với cơ chất để liên kết với trung tâm hoạt động của enzyme được gọi là",
                "options": [
                    "A. Chất hoạt hóa",
                    "B. Chất ức chế",
                    "C. Chất xúc tác",
                    "D. Chất điều hòa"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L1_010. Enzyme trypsin hoạt động tốt nhất ở khoảng pH nào?",
                "options": [
                    "A. pH 2",
                    "B. pH 5",
                    "C. pH 8",
                    "D. pH 10"
                ],
                "answer": 2,
                "image": null
            },


        ],
        level2: [
            {
                "question": "MB_KQCHVCVNL_L2_001. Vì sao ATP được gọi là 'đồng tiền' năng lượng của tế bào?",
                "options": [
                    "A. Vì ATP có giá trị như tiền",
                    "B. Vì ATP được sử dụng cho mọi hoạt động sống của tế bào",
                    "C. Vì ATP có thể tích trữ trong tế bào",
                    "D. Vì ATP có thể chuyển hóa thành ADP"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L2_002. Khi các liên kết phosphate của ATP bị phá vỡ, năng lượng được:",
                "options": [
                    "A. Giải phóng để tế bào sử dụng",
                    "B. Chuyển thành nhiệt",
                    "C. Mất đi hoàn toàn",
                    "D. Tích trữ trong ADP"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L2_003. Điều nào sau đây <b>không</b> phải là yếu tố ảnh hưởng đến hoạt tính enzyme?",
                "options": [
                    "A. Nhiệt độ",
                    "B. pH",
                    "C. Áp suất không khí",
                    "D. Nồng độ cơ chất"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L2_004. Đặc điểm nào sau đây <b>không</b> đúng về enzyme?",
                "options": [
                    "A. Có tính đặc hiệu cao",
                    "B. Là chất xúc tác sinh học",
                    "C. Hoạt động tốt ở mọi nhiệt độ",
                    "D. Được tổng hợp từ tế bào sống"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L2_005. Trong tế bào, năng lượng tiềm ẩn được tìm thấy ở:",
                "options": [
                    "A. Các liên kết hóa học",
                    "B. Chỉ trong ATP",
                    "C. Chỉ trong các enzyme",
                    "D. Các không bào"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L2_006. Tại sao khi pH thay đổi có thể làm giảm hoặc mất hoạt tính enzyme?",
                "options": [
                    "A. Do pH làm thay đổi cấu trúc không gian của enzyme",
                    "B. Do pH làm thay đổi nhiệt độ môi trường",
                    "C. Do pH làm tăng nồng độ cơ chất",
                    "D. Do pH làm giảm nồng độ enzyme"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L2_007. Khi nồng độ enzyme không đổi và tăng nồng độ cơ chất thì hiện tượng gì sẽ xảy ra?",
                "options": [
                    "A. Hiệu suất phản ứng tăng không giới hạn",
                    "B. Hiệu suất phản ứng giảm dần",
                    "C. Hiệu suất phản ứng tăng đến giới hạn do số lượng enzyme có hạn",
                    "D. Hiệu suất phản ứng không thay đổi"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L2_008. Trong tế bào sống, enzyme thường được định vị ở đâu?",
                "options": [
                    "A. Phân bố ngẫu nhiên trong tế bào",
                    "B. Chỉ ở trong nhân tế bào",
                    "C. Ở những vùng có điều kiện thích hợp hoặc trong các bào quan",
                    "D. Chỉ ở màng tế bào"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L2_009. Tại sao enzyme trong lysosome cần môi trường pH thấp để hoạt động?",
                "options": [
                    "A. Để phân hủy các chất hiệu quả hơn",
                    "B. Để bảo vệ tế bào khỏi các enzyme phân hủy",
                    "C. Để tăng tốc độ phản ứng",
                    "D. Để tiết kiệm năng lượng"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L2_010. Quá trình chuyển hóa vật chất nhờ enzyme có đặc điểm gì?",
                "options": [
                    "A. Diễn ra chậm và không theo trình tự.",
                    "B. Diễn ra nhanh chóng và không bị ảnh hưởng bởi môi trường.",
                    "C. Diễn ra nhanh chóng và theo trình tự nhất định.",
                    "D. Diễn ra độc lập với điều kiện môi trường."
                ],
                "answer": 2,
                "image": null
            },

        ],
        level3: [
            {
                "question": "MB_KQCHVCVNL_L3_001. Khi một enzyme hoạt động ở nhiệt độ cao hơn nhiệt độ tối ưu, điều gì sẽ xảy ra?",
                "options": [
                    "A. Enzyme tăng hoạt tính",
                    "B. Enzyme bị biến tính và mất hoạt tính",
                    "C. Enzyme hoạt động bình thường",
                    "D. Enzyme tạo ra nhiều sản phẩm hơn"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L3_002. Trong quá trình chuyển hóa năng lượng trong tế bào, phát biểu nào sau đây là đúng?",
                "options": [
                    "A. Không có sự thất thoát năng lượng dưới dạng nhiệt.",
                    "B. Toàn bộ năng lượng được chuyển hóa thành ATP.",
                    "C. Một phần năng lượng bị thất thoát dưới dạng nhiệt.",
                    "D. Năng lượng không thể chuyển từ dạng này sang dạng khác."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L3_003. Nếu một tế bào thiếu enzyme cần thiết cho quá trình chuyển hóa glucose, điều gì có thể xảy ra?",
                "options": [
                    "A. Tế bào sẽ chết ngay lập tức.",
                    "B. Tế bào không thể tổng hợp ATP từ glucose.",
                    "C. Tế bào sẽ tự tạo ra enzyme mới.",
                    "D. Không ảnh hưởng gì đến tế bào."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L3_004. Tại sao enzyme được gọi là chất xúc tác sinh học đặc hiệu?",
                "options": [
                    "A. Vì chỉ có sinh vật mới tạo ra được enzyme",
                    "B. Vì mỗi enzyme chỉ xúc tác cho một hoặc một nhóm phản ứng nhất định",
                    "C. Vì enzyme chỉ hoạt động trong điều kiện sống",
                    "D. Vì enzyme được tạo ra từ protein"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L3_005. Khi nồng độ cơ chất tăng cao vượt quá khả năng xúc tác của enzyme, điều gì sẽ xảy ra?",
                "options": [
                    "A. Tốc độ phản ứng tiếp tục tăng.",
                    "B. Tốc độ phản ứng không đổi.",
                    "C. Enzyme bị biến tính.",
                    "D. Phản ứng ngừng hoàn toàn."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L3_006. Trong quá trình bảo quản thực phẩm, để hạn chế sự phân hủy do enzyme, người ta thường:",
                "options": [
                    "A. Bảo quản ở nhiệt độ cao",
                    "B. Bảo quản ở nhiệt độ thấp và điều chỉnh pH",
                    "C. Tăng nồng độ cơ chất",
                    "D. Thêm chất hoạt hóa enzyme"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L3_007. Khi thiết kế quy trình sản xuất có sử dụng enzyme, yếu tố nào cần được kiểm soát chặt chẽ nhất?",
                "options": [
                    "A. Ánh sáng.",
                    "B. Áp suất.",
                    "C. pH và nhiệt độ.",
                    "D. Độ ẩm."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L3_008. Trong điều trị bệnh, việc sử dụng chất ức chế enzyme dựa trên nguyên tắc nào?",
                "options": [
                    "A. Làm tăng hoạt tính enzyme.",
                    "B. Cạnh tranh với cơ chất để kiểm soát phản ứng.",
                    "C. Tăng nồng độ cơ chất.",
                    "D. Thay đổi nhiệt độ môi trường."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L3_009. Trong quá trình tiêu hóa thức ăn, tại sao dạ dày tiết HCl?",
                "options": [
                    "A. Để tạo môi trường pH thích hợp cho pepsin hoạt động.",
                    "B. Để tiêu diệt vi khuẩn.",
                    "C. Để tăng nhiệt độ dạ dày.",
                    "D. Để làm mềm thức ăn."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L3_010. Để tối ưu hóa hiệu suất của một phản ứng enzyme trong công nghiệp, cần:",
                "options": [
                    "A. Chỉ tăng nhiệt độ môi trường.",
                    "B. Chỉ điều chỉnh pH.",
                    "C. Điều chỉnh đồng thời nhiều yếu tố như pH, nhiệt độ và nồng độ cơ chất.",
                    "D. Chỉ tăng nồng độ enzyme."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_KQCHVCVNL_L3_011. Khi bảo quản rau củ trong tủ lạnh, vì sao <b>không</b> nên để nhiệt độ quá thấp?",
                "options": [
                    "A. Để tiết kiệm điện năng.",
                    "B. Tránh đông đá làm vỡ tế bào.",
                    "C. Giữ được nhiều vitamin hơn.",
                    "D. Duy trì hoạt động hô hấp ở mức tối thiểu."
                ],
                "answer": 1,
                "image": null
            },

            // Thêm các câu hỏi KQ về CHVC và NL level 3 khác...
        ]
    },
    // Tổng hợp và phân giải các chất trong tế bào
    mcQTCHVCVNL: {
        level1: [

            {
                "question": "MB_CHVCVNL_L1_01. Trong quá trình hô hấp tế bào, phân tử glucose được phân giải hoàn toàn thành:",
                "options": [
                    "A. CO₂ và H₂O",
                    "B. Pyruvate và NADH",
                    "C. Acetyl_CoA và CO₂",
                    "D. FADH₂ và ATP"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L1_02. Sản phẩm cuối cùng của quá trình lên men lactate là",
                "options": [
                    "A. Ethanol",
                    "B. Lactic acid",
                    "C. Pyruvate",
                    "D. Acetaldehyde"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L1_03. Nhiệt độ thích hợp để làm lạnh bảo quản thực phẩm là",
                "options": [
                    "A. 0_2°C",
                    "B. 4_6°C",
                    "C. 8_10°C",
                    "D. 12_14°C"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L1_04. Trong chu trình Krebs, số phân tử CO₂ được giải phóng từ một phân tử pyruvate là",
                "options": [
                    "A. 1",
                    "B. 2",
                    "C. 3",
                    "D. 4"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L1_05. Phân tử glucose được phân giải thành bao nhiêu phân tử pyruvate trong giai đoạn đường phân?",
                "options": [
                    "A. 1",
                    "B. 2",
                    "C. 3",
                    "D. 4"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L1_06. Trong quá trình quang hợp, các photon ánh sáng đập vào các diệp lục làm điều gì?",
                "options": [
                    "A. Làm electron cao năng và chuyển qua chuỗi truyền electron",
                    "B. Tạo ra ATP trực tiếp",
                    "C. Phân giải nước",
                    "D. Tạo ra đường glucose"
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L1_07. Trong tế bào, các phân tử nucleic acid được hình thành từ",
                "options": [
                    "A. Các acid béo và glycerol",
                    "B. các nucleotide liên kết với nhau bằng liên kết phosphodiester.",
                    "C. Protein và carbohydrate",
                    "D. ATP và NADPH"
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L1_08. Phương trình tổng quát của quá trình quang hợp là",
                "options": [
                    "A. 6H₂O + 6O₂ → C₆H₁₂O₆ + 6CO₂",
                    "B. C₆H₁₂O₆ + 6O₂ → 6H₂O + 6CO₂",
                    "C. 6CO₂ + 6H₂O → 6O₂ + C₆H₁₂O₆",
                    "D. O₂ + C₆H₁₂O₆ → CO₂ + H₂O"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L1_09. Trong tế bào, các đường đơn được tổng hợp từ:",
                "options": [
                    "A. Protein và lipid",
                    "B. Glucose và fructose",
                    "C. CO₂ và H₂O",
                    "D. ATP và NADPH"
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L1_010. Sản phẩm của quá trình tổng hợp cung cấp nguyên liệu cho:",
                "options": [
                    "A. Quá trình hô hấp",
                    "B. Quá trình phân giải",
                    "C. Quá trình quang hợp",
                    "D. Quá trình tiêu hóa"
                ],
                "answer": 1,
                "image": null
            },
            {
                question: "MB_CHVCVNL_L1_011. Coenzyme khác với enzyme, trong đó coenzyme",
                options: [
                    "A. chỉ hoạt động bên ngoài tế bào.",
                    "B. polymers của amino acid.",
                    "C. phân tử nhỏ, chẳng hạn như vitamins.",
                    "D. luôn mang nguồn năng lượng cao."
                ],
                answer: 2,
            },
            {
                question: "MB_CHVCVNL_L1_012. Trung tâm hoạt động enzyme",
                options: [
                    "A. không thay đổi hình dạng.",
                    "B. là vị trí không liên kết với cơ chất.",
                    "C. thay đổi ∆G của phản ứng.",
                    "D. đặc trưng riêng của enzyme."
                ],
                answer: 3,
            },
            {
                question: "MB_CHVCVNL_L1_013. ATP là",
                options: [
                    "A. thành phần của hầu hết protein.",
                    "B. phân tử mang nguồn năng lượng lớn vì có mặt adenine.",
                    "C. phân tử xúc tác sinh học.",
                    "D. phân tử cung cấp năng lượng cho nhiều phản ứng hóa sinh."
                ],
                answer: 3,
            },
           
        ],
        level2: [

            {
                "question": "MB_CHVCVNL_L2_01. Vì sao trong quá trình lên men, năng lượng thu được ít hơn so với hô hấp hiếu khí?",
                "options": [
                    "A. Vì không có sự tham gia của oxygen.",
                    "B. Vì pyruvate không được phân giải hoàn toàn.",
                    "C. Vì không có chuỗi truyền electron.",
                    "D. Vì không có oxygen, không có chuỗi truyền eletron và pyruvate không được phân giải hoàn toàn."
                ],
                "answer": 3,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L2_02. Trong quá trình hô hấp tế bào, vai trò của NAD⁺ là",
                "options": [
                    "A. Cung cấp năng lượng.",
                    "B. Vận chuyển electron.",
                    "C. Tạo ra ATP.",
                    "D. Phân giải glucose."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L2_03. Phương pháp sấy khô giúp bảo quản thực phẩm vì",
                "options": [
                    "A. Làm chết vi sinh vật.",
                    "B. Giảm hoạt tính enzyme.",
                    "C. Giảm hàm lượng nước trong thực phẩm.",
                    "D. Tăng nồng độ acid."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L2_04. Mối liên hệ giữa đường phân và chu trình Krebs là",
                "options": [
                    "A. Cùng tạo ra ATP.",
                    "B. Sản phẩm của đường phân là cơ chất của chu trình Krebs.",
                    "C. Đều cần O₂.",
                    "D. Đều tạo ra CO₂."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L2_05. Quá trình lên men khác với hô hấp hiếu khí ở điểm nào?",
                "options": [
                    "A. Không có giai đoạn đường phân.",
                    "B. Không sử dụng NAD⁺.",
                    "C. Không có chuỗi truyền electron.",
                    "D. Không tạo ra ATP."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L2_06. Vì sao quá trình quang khử ở vi khuẩn khác với quang hợp thực vật?",
                "options": [
                    "A. Vì vi khuẩn không sử dụng H₂O làm nguồn cung cấp H⁺.",
                    "B. Vì vi khuẩn không có lục lạp.",
                    "C. Vì vi khuẩn không thực hiện chu trình Calvin.",
                    "D. Vì vi khuẩn không tạo ra ATP."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L2_07. Trong quá trình tổng hợp các chất, vai trò của ATP là gì?",
                "options": [
                    "A. Tạo ra glucose.",
                    "B. Phân giải nước.",
                    "C. Cung cấp năng lượng cho phản ứng tổng hợp.",
                    "D. Tạo ra oxygen."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L2_08. Tại sao ăn quá nhiều đường có thể gây ra bệnh béo phì?",
                "options": [
                    "A. Vì đường chuyển hóa thành chất béo dự trữ.",
                    "B. Vì đường không được tiêu hóa.",
                    "C. Vì đường tích tụ trong máu.",
                    "D. Vì đường làm tăng hormone insulin."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L2_09. Mối quan hệ giữa tổng hợp và phân giải trong tế bào là",
                "options": [
                    "A. Hai quá trình độc lập.",
                    "B. Hai quá trình đối nghịch.",
                    "C. Hai quá trình bổ trợ cho nhau.",
                    "D. Hai quá trình xảy ra đồng thời."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L2_010. Cholesterol cao trong máu có thể do",
                "options": [
                    "A. Ăn nhiều rau xanh.",
                    "B. Ăn nhiều đường và ít vận động.",
                    "C. Uống nhiều nước.",
                    "D. Tập thể dục thường xuyên."
                ],
                "answer": 1,
                "image": null
            },
            {
                question: "MB_CHVCVNL_L2_011. Nếu một enzyme trong dung dịch được bão hòa với cơ chất, phương thức hiệu quả nhất để nhận lượng sản phẩm nhanh hơn là",
                options: [
                    "A. cho thêm nhiều enzyme.",
                    "B. đun nóng dung dịch lên 90°C.",
                    "C. tăng cường cơ chất.",
                    "D. bổ sung chất ức chế dị lập thể."
                ],
                answer: 0,
            },
            
        ],
        level3: [
            {
                "question": "MB_CHVCVNL_L3_001. Một tế bào tạo ra được 38 ATP từ một phân tử glucose. Điều này chứng tỏ:",
                "options": [
                    "A. Tế bào đang thực hiện lên men.",
                    "B. Tế bào đang hô hấp hiếu khí.",
                    "C. Chuỗi truyền electron hoạt động không hiệu quả.",
                    "D. Đường phân diễn ra không hoàn toàn."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L3_002. Trong điều kiện thiếu oxy, tế bào cơ sẽ:",
                "options": [
                    "A. Ngừng hoạt động.",
                    "B. Thực hiện lên men rượu.",
                    "C. Thực hiện lên men lactic.",
                    "D. Tăng cường hô hấp hiếu khí."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L3_003. Khi bảo quản thực phẩm bằng phương pháp đóng hộp kín, nguyên tắc quan trọng nhất là",
                "options": [
                    "A. Loại bỏ hoàn toàn không khí.",
                    "B. Diệt khuẩn ở nhiệt độ cao.",
                    "C. Duy trì độ ẩm thích hợp.",
                    "D. Giảm pH môi trường."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L3_004. Vì sao khi tập thể dục cường độ cao, cơ bắp thường bị đau?",
                "options": [
                    "A. Do tích tụ lactic acid.",
                    "B. Do thiếu ATP.",
                    "C. Do tế bào cơ bị phá hủy.",
                    "D. Do tích tụ CO₂."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L3_005. Khi một người ăn nhiều đường fructose nhưng không chịu sự điều tiết của hormone insulin, điều gì có thể xảy ra?",
                "options": [
                    "A. Không có tác động gì đến cơ thể.",
                    "B. Tăng nguy cơ mắc bệnh tiểu đường.",
                    "C. Giảm cholesterol trong máu.",
                    "D. Giảm cân nhanh chóng."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L3_006. Trong điều kiện thiếu ánh sáng, cây xanh vẫn sống được vì",
                "options": [
                    "A. Chuyển sang quang hợp vi khuẩn.",
                    "B. Sử dụng chất dự trữ từ quá trình phân giải.",
                    "C. Tăng cường hấp thu CO₂.",
                    "D. Tạo ra nhiều ATP hơn."
                ],
                "answer": 1,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L3_007. Nếu enzyme trong chu trình Calvin bị ức chế, điều gì sẽ xảy ra?",
                "options": [
                    "A. Tăng sản xuất glucose.",
                    "B. Giảm tổng hợp ATP.",
                    "C. Giảm khả năng cố định CO₂.",
                    "D. Tăng quang hợp."
                ],
                "answer": 2,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L3_008. Tại sao việc vận động thể thao có thể giúp giảm lượng cholesterol trong máu?",
                "options": [
                    "A. Vì vận động làm tăng tốc độ phân giải chất béo.",
                    "B. Vì vận động ngăn cản hấp thu cholesterol.",
                    "C. Vì vận động làm giảm hormone insulin.",
                    "D. Vì vận động làm tăng đường trong máu."
                ],
                "answer": 0,
                "image": null
            },
            {
                "question": "MB_CHVCVNL_L3_009. Khi tế bào thiếu ATP, quá trình nào sẽ được ưu tiên xảy ra trước?",
                "options": [
                    "A. Tổng hợp protein.",
                    "B. Phân giải các chất dự trữ.",
                    "C. Tổng hợp lipid.",
                    "D. Tổng hợp nucleic acid."
                ],
                "answer": 1,
                "image": null
            },
            {
                question: "MB_CHVCVNL_L3_010. Biểu đồ cho thấy tiến trình phân giải tinh bột của enzyme amylase nước bọt. Tại sao phản ứng lại chậm lại?",
                image: "/media/Grade10/1616.png",
                options: [
                    "A. Maltose ức chế sản phẩm cuối cùng.",
                    "B. Amylase nước bọt trở nên biến tính.",
                    "C. Amylase nước bọt đang dần trở nên bão hòa với tinh bột.",
                    "D. Có ít các phân tử cơ chất còn lại để liên kết với amylase nước bọt."
                ],
                answer: 3,
            },
        ]
    },
    // Chu kì tế bào và nguyên phân
    mcCKTBVNP: {
        level1: [
            {
                question: "MB_CKTBVNP_L1_001. Chu kì tế bào là khoảng thời gian từ khi tế bào",

                options: ["A. được sinh ra cho đến khi tế bào lão hóa và chết đi.",
                    "B. được sinh ra cho đến khi tế bào có khả năng phân chia để tạo tế bào con.",
                    "C. bắt đầu phân chia cho đến khi hình thành nên hai tế bào con.",
                    "D. được sinh ra, lớn lên và phân chia thành hai tế bào con."],
                answer: 3,
            },
            {
                question: "MB_CKTBVNP_L1_002. Chu kì tế bào bao gồm các pha theo trình tự là",

                options: ["A. G1, G2, S, nguyên phân.",
                    "B. G1, S, G2, nguyên phân.",
                    "C. S, G1, G2, nguyên phân.",
                    "D. G2, G1, S, nguyên phân."],
                answer: 1,
            },
            {
                question: "MB_CKTBVNP_L1_003. Hoạt động chủ yếu diễn ra ở pha S của kì trung gian là",

                options: ["A. tăng kích thước tế bào.",
                    "B. nhân đôi DNA và NST.",
                    "C. tổng hợp các bào quan.",
                    "D. tổng hợp và tích lũy các chất."],
                answer: 1,
            },
            {
                question: "MB_CKTBVNP_L1_004. Loại tế bào nào sau đây <b>không</b> thực hiện quá trình nguyên phân?",

                options: ["A. Tế bào ung thư.",
                    "B. Tế bào sinh dục chín.",
                    "C. Tế bào sinh dưỡng.",
                    "D. Tế bào sinh dục sơ khai."],
                answer: 1,
            },
            {
                question: "MB_CKTBVNP_L1_005. Đối với sinh vật đa bào sinh sản hữu tính, chu kì tế bào <b>không</b> có vai trò nào sau đây?",
                options: ["A. Truyền đạt thông tin di truyền qua các thế hệ tế bào.",
                    "B. Truyền đạt thông tin di truyền qua các thế hệ cơ thể.",
                    "C. Tạo ra các tế bào mới giúp cơ thể sinh trưởng, phát triển.",
                    "D. Tạo ra các tế bào mới thay thế cho các tế bào già hay bị tổn thương."],
                answer: 1,
            },
            {
                question: "MB_CKTBVNP_L1_006. Ở tế bào nhân thực, chu kì tế bào bao gồm 2 giai đoạn là",

                options: ["A. nguyên phân và giảm phân.",
                    "B. phân chia nhân và phân chia tế bào chất.",
                    "C. kì trung gian và phân chia tế bào (pha M).",
                    "D. giảm phân và hình thành giao tử."],
                answer: 2,
            },
            {
                question: "MB_CKTBVNP_L1_007. Trong chu kì tế bào, pha nào sau đây <b>không</b> thuộc kì trung gian?",

                options: ["A. Pha M.",
                    "B. Pha G1.",
                    "C. Pha S.",
                    "D. Pha G2."],
                answer: 0,
            },
            {
                question: "MB_CKTBVNP_L1_008. Sự nhân đôi DNA và NST diễn ra ở",

                options: ["A. Pha M.",
                    "B. Pha G1.",
                    "C. Pha S.",
                    "D. Pha G2."],
                answer: 2,
            },
            {
                question: "MB_CKTBVNP_L1_009. Pha M gồm 2 quá trình là",

                options: ["A. phân chia nhân và phân chia tế bào chất.",
                    "B. nhân đôi DNA và nhân đôi NST.",
                    "C. sinh trưởng tế bào và sinh sản tế bào.",
                    "D. phân chia nhân và phân chia bào quan."],
                answer: 0,
            },
            {
                question: "MB_CKTBVNP_L1_010. Trình tự các kì diễn ra trong pha phân chia tế bào (pha M) của chu kì tế bào là",

                options: ["A. kì sau → kì đầu → kì giữa → kì cuối.",
                    "B. kì giữa → kì đầu → kì sau → kì cuối.",
                    "C. kì đầu → kì giữa → kì sau → kì cuối.",
                    "D. kì đầu → kì sau → kì giữa → kì cuối."],
                answer: 2,
            },
            {
                question: "MB_CKTBVNP_L1_011. Hiện tượng các NST dãn xoắn trong nguyên phân có ý nghĩa nào sau đây?",

                options: ["A. Tạo thuận lợi cho sự phân li và tổ hợp NST.",
                    "B. Tạo thuận lợi cho sự nhân đôi DNA và NST.",
                    "C. Tạo thuận lợi cho sự tiếp hợp của NST.",
                    "D. Tạo thuận lợi cho sự trao đổi chéo của NST."],
                answer: 1,
            },
            {
                question: "MB_CKTBVNP_L1_012. Câu nào dưới đây nói về bệnh ung thư là đúng?",

                options: ["A. Bệnh ung thư là bệnh di truyền nên luôn được di truyền từ bố mẹ sang con.",
                    "B. Những tác nhân đột biến lí, hóa học có thể gây nên bệnh ung thư.",
                    "C. Bệnh ung thư là bệnh di truyền nên không thể chữa được.",
                    "D. Virus không thể gây bệnh ung thư."],
                answer: 1,
            },
            {
                question: "MB_CKTBVNP_L1_013. Ung thư là",

                options: ["A. một nhóm bệnh liên quan đến sự giảm sinh sản bất thường của tế bào nhưng không có khả năng di căn và xâm lấn sang các bộ phận khác của cơ thể.",
                    "B. một nhóm bệnh liên quan đến sự tăng sinh bất thường của tế bào nhưng không có khả năng di căn và xâm lấn sang các bộ phận khác của cơ thể.",
                    "C. một nhóm bệnh liên quan đến sự giảm sinh sản bất thường của tế bào với khả năng di căn và xâm lấn sang các bộ phận khác của cơ thể.",
                    "D. một nhóm bệnh liên quan đến sự tăng sinh bất thường của tế bào với khả năng di căn và xâm lấn sang các bộ phận khác của cơ thể."],
                answer: 3,
            },
            {
                question: "MB_CKTBVNP_L1_014. Sự tăng cường phân chia mất kiểm soát của một nhóm tế bào trong cơ thể dẫn tới.",

                options: ["A. bệnh đãng trí.",
                    "B. bệnh béo phì.",
                    "C. bệnh ung thư.",
                    "D. bệnh bạch tạng."],
                answer: 2,
            },
            {
                question: "MB_CKTBVNP_L1_015. Các bệnh ung thư phổ biến ở Việt Nam gồm",

                options: ["A. ung thư gan, ung thư phổi, ung thư vú, ung thư dạ dày, ung thư đại trực tràng.",
                    "B. ung thư tuyến nước bọt, ung thư phổi, ung thư vú, ung thư đại trực tràng.",
                    "C. ung thư tuyến nước bọt, ung thư phổi, ung thư vú, ung thư hậu môn.",
                    "D. ung thư dạ dày, ung thư đại trực tràng, ung thư tuyến nước bọt, ung thư phổi."],
                answer: 0,
            },
            {
                question: "MB_CKTBVNP_L1_016. Nguyên nhân nào sau đây <b>không</b> được sử dụng để giải thích cho hiện tượng tỉ lệ người mắc bệnh ung thư ngày càng gia tăng?",

                options: ["A. Tuổi thọ của con người ngày càng được gia tăng.",
                    "B. Ô nhiễm môi trường sống ngày càng nặng nề.",
                    "C. Công nghệ thông tin ngày càng phát triển mạnh.",
                    "D. Thói quen sinh hoạt không lành mạnh ngày càng phổ biến."],
                answer: 2,
            },
            {
                question: "MB_CKTBVNP_L1_017. Phương pháp nào sau đây <b>không</b> được sử dụng để chữa trị ung thư?",

                options: ["A. Phẫu thuật cắt bỏ khối u.",
                    "B. Chiếu xạ hoặc dùng hóa chất để tiêu diệt các tế bào khối u.",
                    "C. Sử dụng liệu pháp miễn dịch tăng cường khả năng đề kháng.",
                    "D. Sử dụng thuốc kháng sinh để tiêu diệt các tế bào khối u."],
                answer: 3,
            },

        ],
        level2: [
            {
                question: "MB_CKTBVNP_L2_001. Khối u lành tính khác với khối ác tính ở điểm là",

                options: ["A. có khả năng tăng sinh không giới hạn.",
                    "B. chỉ định vị ở một vị trí nhất định trong cơ thể.",
                    "C. có khả năng tách khỏi vị trí ban đầu và di chuyển đến vị trí mới.",
                    "D. có cơ chế kiểm soát chu kì tế bào không hoạt động hoặc hoạt động bất thường."],
                answer: 1,
            },
            {
                question: "MB_CKTBVNP_L2_002. Tại sao pha G1 được vừa được coi là pha sinh trưởng vừa được coi là pha kiểm soát của chu kì tế bào?",

                options: ["A. Pha G1 vừa diễn ra sự phân giải các chất trong tế bào vừa có điểm kiểm soát G1/S.",
                    "B. Pha G1 vừa diễn ra sự phân giải các chất trong tế bào vừa có điểm kiểm soát G1/M.",
                    "C. Pha G1 vừa diễn ra sự tổng hợp các chất trong tế bào vừa có điểm kiểm soát G1/S.",
                    "D. Pha G1 vừa diễn ra sự tổng hợp các chất trong tế bào vừa có điểm kiểm soát G1/M."],
                answer: 3,
            },
            {
                question: "MB_CKTBVNP_L2_003. Vai trò của các điểm kiểm soát trong chu kì tế bào là",

                options: ["A. rút ngắn thời gian của quá trình phân bào.",
                    "B. kéo dài thời gian của quá trình phân bào.",
                    "C. đảm bảo tính chính xác của quá trình phân bào.",
                    "D. đảm bảo tính đột biến của quá trình phân bào."],
                answer: 2,
            },
            {
                question: "MB_CKTBVNP_L2_004. Biện pháp nào sau đây <b>không</b> được sử dụng để phòng tránh bệnh ung thư?",

                options: ["A. Tránh tiếp xúc với tác nhân gây ung thư.",
                    "B. Sử dụng thực phẩm có nguồn gốc xuất xứ an toàn.",
                    "C. Tập luyện thể dục thể thao thường xuyên.",
                    "D. Chỉ đi khám sức khỏe khi có dấu hiệu của bệnh."],
                answer: 3,
            },
            {
                question: "MB_CKTBVNP_L2_005. Tại sao có thể quan sát hình dạng đặc trưng của NST rõ nhất ở kì giữa của quá trình nguyên phân?",

                options: ["A. Vì lúc này NST dãn xoắn tối đa.",
                    "B. Vì lúc này NST đóng xoắn tối đa.",
                    "C. Vì lúc này NST đã nhân đôi xong.",
                    "D. Vì lúc này NST đã phân li xong."],
                answer: 1,
            },
            {
                question: "MB_CKTBVNP_L2_006. Sự khác nhau trong quá trình phân chia tế bào chất ở tế bào động vật và thực vật là do",

                options: ["A. tế bào động vật có kích thước nhỏ.",
                    "B. tế bào động vật có nhiều lysosome.",
                    "C. tế bào thực vật có thành cellulose.",
                    "D. tế bào thực vật có không bào lớn."],
                answer: 2,
            },
            {
                question: "MB_CKTBVNP_L2_007. Vai trò của quá trình phân chia nhân trong pha M là",

                options: ["A. phân chia NST của tế bào mẹ thành 2 phần giống nhau cho 2 tế bào con.",
                    "B. phân chia NST của tế bào mẹ thành 2 phần khác nhau cho 2 tế bào con.",
                    "C. phân chia tế bào chất của tế bào mẹ thành 2 phần giống nhau cho 2 tế bào con.",
                    "D. phân chia tế bào chất của tế bào mẹ thành 2 phần khác nhau cho 2 tế bào con."],
                answer: 0,
            },
            {
                question: "MB_CKTBVNP_L2_008. Nguyên phân tạo ra các tế bào con có vật chất di truyền giống hệt nhau chủ yếu là nhờ",

                options: ["A. sự co xoắn cực đại của NST và sự biến mất của nhân con.",
                    "B. sự dãn xoắn cực đại của NST và sự biến mất của màng nhân.",
                    "C. sự nhân đôi chính xác DNA và sự phân li đồng đều của các NST.",
                    "D. sự nhân đôi chính xác DNA và sự biến mất của màng nhân."],
                answer: 2,
            },
            {
                question: "MB_CKTBVNP_L2_009. Các tế bào mới được tạo ra sau chu kì tế bào có đặc điểm như thế nào?",

                options: ["A. Các tế bào mới được tạo ra sau chu kì tế bào có vật chất di truyền trong nhân giống nhau.",
                    "B. Các tế bào mới được tạo ra sau chu kì tế bào có vật chất di truyền trong nhân khác nhau.",
                    "C. Các tế bào mới được tạo ra sau chu kì tế bào có cấu trúc tế bào phức tạp hơn.",
                    "D. Các tế bào mới được tạo ra sau chu kì tế bào có cấu trúc tế bào đơn giản hơn."],
                answer: 0,
            },

        ],
        level3: [
            {
                question: "MB_CKTBVNP_L3_001. Khi một tế bào nhận biết thấy sự nhân đôi DNA có nhiều sai sót thì tế bào sẽ dừng lại ở giai đoạn nào trong chu kì tế bào?",
                options: ["A.Kì trung gian.",
                    "B. Pha M.",
                    "C. Pha G1.",
                    "D. Pha G2."],
                answer: 3,
            },
            {
                question: "MB_CKTBVNP_L3_002. Khi một tế bào bình thường đang ở cuối pha G1, đã tổng hợp đầy đủ nguyên liệu để sẵn sàng nhân đôi DNA nhưng <b>không</b> nhận được tín hiệu thì tế bào đó sẽ?",
                options: ["A. Vẫn được chuyển qua pha S.",
                    "B. Được chuyển sang pha G2.",
                    "C. Bước vào trạng thái nghỉ ngơi G0.",
                    "D. Tiếp tục tăng trưởng và tổng hợp nguyên liệu."],
                answer: 2,
            },
            {
                question: "MB_CKTBVNP_L3_003. Nếu tế bào đang phân chia được xử lí bởi hóa chất colchicine có chức năng ức chế sự hình thành vi ống trong hệ thống thoi phân bào thì hậu quả sẽ như thế nào?",
                options: ["A. Hình thành các tế bào lệch bội.",
                    "B. Hình thành các tế bào đa bội.",
                    "C. Các tế bào tạo ra hoàn toàn bình thường.",
                    "D. Hình thành nên các tế bào lệch bội và đa bội."],
                answer: 1,

            },
            {
                question: "MB_CKTBVNP_L3_004. Một học sinh quan sát tế bào đầu rễ củ hành tây dưới kính hiển vi và đếm số lượng tế bào trong mỗi pha của chu kì tế bào. Học sinh đã thu thập dữ liệu trong khi quan sát ba vị trí khác nhau của đầu rễ hành tây và ghi lại trong bảng dưới đây. Dựa vào số liệu của bảng có thể nhận thấy",
                options: ["A. Phần lớn các nhiễm sắc thể đang co ngắn.",
                    "B. Phần lớn các nhiễm sắc thể không phân biệt rõ được.",
                    "C. Phần lớn các nhiễm sắc thể xếp thẳng hàng ở mặt phẳng xích đạo.",
                    "D. Các sợi tơ vô sắc đang kéo các nhiễm sắc thể rời ra."],
                answer: 1,
                "image": "/media/Grade10/quansatnst.png",
            },
            {
                question: "MB_CKTBVNP_L3_005. Một tế bào sinh dưỡng của người có khối lượng DNA là 6,6.10<sup>-12</sup> gam và có 46 nhiễm sắc thể. Khối lượng và số lượng nhiễm sắc thể kép của tế bào ở giai đoạn pha G2 là?",
                options: ["A. 6,6.10<sup>-12</sup> và 46 nhiễm sắc thể.",
                    "B. 6,6.10<sup>-12</sup>  và 23 nhiễm sắc thể.",
                    "C. 13,2.10<sup>-12</sup> và 46 nhiễm sắc thể.",
                    "D. 13,2.10<sup>-12</sup> và 23 nhiễm sắc thể."],
                answer: 2,

            },
            {
                question: "MB_CKTBVNP_L3_006. Tại sao người ta lại nói ung thư là loại bệnh di truyền đặc biệt?",
                options: ["A. Được tích lũy do 1 hay 1 vài đột biến gây nên.",
                    "B. Được tích lũy do 1 đột biến gây nên.",
                    "C. Được tích lũy từ nhiều đột biến gây nên.",
                    "D. Không được tích lũy từ các đột biến gene."],
                answer: 2,

            },
            {
                question: "MB_CKTBVNP_L3_007. Tại sao ung thư là bệnh di truyền do các tế bào tích lũy nhiều đột biến nhưng hầu hết <b>không</b> được di truyền lại cho thế hệ sau?",
                options: ["A. Hầu hết các đột biến xảy ra và tích lũy trong tế bào soma.",
                    "B. Hầu hết các đột biến là đột biến với tần số cao.",
                    "C. Hầu hết các đột biến xảy ra và tích lũy trong tế bào sinh dục.",
                    "D. Hầu hết các đột biến là đột biến với tần số thấp."],
                answer: 0,

            },
            {
                question: "MB_CKTBVNP_L3_008. Ở người, loại tế bào đã chuyên hóa về chức năng chỉ tồn tại ở pha G₀ trong chu kì tế bào và không bao giờ phân chia là",
                options: ["A. tế bào thần kinh.",
                    "B. tế bào cơ tim.",
                    "C. tế bào bạch cầu.",
                    "D. tế bào gan."],
                answer: 0,

            },
        ]
    },
    // Giảm phân
    mcQTGP: {
        level1: [
            {
                question: "MB_GP_L1_001. Quá trình giảm phân xảy ra ở loại tế bào nào sau đây?",

                options: ["A. Tế bào sinh dưỡng.", "B. Tế bào sinh dục sơ khai.", "C. Tế bào sinh dục chín.", "D. Tế bào giao tử."],
                answer: 2
            },
            {
                question: "MB_GP_L1_002. Số lượng NST ở tế bào con được sinh ra qua giảm phân là:",

                options: ["A. giống hệt tế bào mẹ (2n).", "B. giảm đi một nửa (n).", "C. gấp đôi tế bào mẹ (4n).", "D. gấp ba tế bào mẹ (6n)."],
                answer: 1
            },
            {
                question: "MB_GP_L1_003. Sự trao đổi chéo của các chromatid của các NST tương đồng xảy ra vào kì nào trong giảm phân?",

                options: ["A. Kì đầu II.",
                    "B. Kì giữa I.",
                    "C. Kì sau I.",
                    "D. Kì đầu I."],
                answer: 3
            },
            {
                question: "MB_GP_L1_004. Sự kiện nào sau đây <b>không</b> xảy ra tại kì đầu của lần giảm phân I?",

                options: ["A. NST kép trong cặp tương đồng có thể trao đổi chéo.",
                    "B. NST đơn tự nhân đôi thành NST kép.",
                    "C. Màng nhân và nhân con dần tiêu biến.",
                    "D. NST kép trong cặp tương đồng tiếp hợp."],
                answer: 1
            },
            {
                question: "MB_GP_L1_005. Trong giảm phân, các NST xếp trên mặt phẳng xích đạo của thoi phân bào ở",

                options: ["A. kì giữa I và kì sau I.",
                    "B. kì giữa II và kì sau II.",
                    "C. kì giữa I và kì giữa II.",
                    "D. kì đầu I và kì giữa II."],
                answer: 2
            },
            {
                question: "MB_GP_L1_006. Phát biểu nào dưới đây là đúng?",

                options: ["A. Kì giữa là kì dài nhất trong các kì của nguyên phân.",
                    "B. Ở kì giữa của giảm phân I, mỗi nhiễm sắc thể kép chỉ đính với vi ống ở một phía của tâm động.",
                    "C. Các nhiễm sắc thể tương đồng có thể trao đổi đoạn cho nhau (trao đổi chéo) tại kì giữa của giảm phân I.",
                    "D. Trong giảm phân, sau mỗi lần phân bào, nhiễm sắc thể đều phải nhân đôi."],
                answer: 1
            },
            {
                question: "MB_GP_L1_007. Phát biểu nào dưới đây về quá trình giảm phân là đúng?",

                options: ["A. Tất cả các sinh vật nhân thực đều có thể phân chia giảm phân.",
                    "B. Sự trao đổi chéo xảy ra trong kì đầu của giảm phân II.",
                    "C. Mỗi nhiễm sắc thể kép phân li về các cực của tế bào trong kì sau của giảm phân II.",
                    "D. Các cặp nhiễm sắc thể tương đồng tập trung thành hàng ở mặt phẳng xích đạo trong kì giữa của giảm phân I."],
                answer: 3
            },
            // Thêm các câu hỏi MG level 1 khác...
        ],
        level2: [
            {
                question: "MB_GP_L2_001. Giảm phân có thể tạo ra nhiều loại giao tử có kiểu gene khác nhau là do",

                options: ["A. sự trao đổi đoạn giữa các NST ở kì đầu I kết hợp với sự phân li và tổ hợp ngẫu nhiên của các NST ở kì sau II.",
                    "B. sự trao đổi đoạn giữa các NST ở kì đầu II kết hợp với sự phân li và tổ hợp ngẫu nhiên của các NST ở kì sau I.",
                    "C. sự trao đổi đoạn giữa các NST ở kì đầu I kết hợp với sự phân li và tổ hợp ngẫu nhiên của các NST ở kì sau I.",
                    "D. sự trao đổi đoạn giữa các NST ở kì đầu II kết hợp với sự phân li và tổ hợp ngẫu nhiên của các NST ở kì sau II."],
                answer: 2,
            },
            {
                question: "MB_GP_L2_002. Một tế bào của lợn có 2n = 38 trải qua quá trình giảm phân hình thành giao tử. Số NST và số chromatid ở kì sau I lần lượt là",

                options: ["A. 38 và 76.",
                    "B. 38 và 0.",
                    "C. 38 và 38.",
                    "D. 76 và 76."],
                answer: 0,
            },
            {
                question: "MB_GP_L2_003. Năm tế bào ruồi giấm (2n = 8) đang ở kì giữa giảm phân I. Số chromatid đếm được trong trường hợp này là",

                options: ["A. 40.",
                    "B. 80.",
                    "C. 120.",
                    "D. 160."],
                answer: 1,
            },
            {
                question: "MB_GP_L2_004. Cho các phát biểu sau về quá trình giảm phân: (1) Giảm phân có 2 lần nhân đôi NST; (2) Giảm phân có 2 lần phân chia NST; (3) Giảm phân I là giai đoạn thực chất làm giảm đi một nửa số lượng NST ở các tế bào con; (4) Giảm phân tạo ra các tế bào con có số lượng NST giảm đi một nửa so với tế bào mẹ. Số phát biểu đúng là",

                options: ["A. 1.",
                    "B. 2.",
                    "C. 3.",
                    "D. 4."],
                answer: 2,
            },
            {
                question: "MB_GP_L2_005. Cho các phát biểu sau về quá trình giảm phân: (1) Ở kì giữa I và kì giữa II, NST đều xếp thành 1 hàng trên mặt phẳng xích đạo của thoi phân bào; (2) Ở kì đầu II có sự tiếp hợp và trao đổi chéo giữa các NST trong cặp tương đồng; (3) NST kép tách nhau ra ở tâm động và di chuyển về 2 cực của tế bào diễn ra ở kì sau I; (4) Sau khi kết thúc giảm phân I, NST nhân đôi trong kì trung gian trước khi bước vào giảm phân II. Số phát biểu đúng là",

                options: ["A. 0.",
                    "B. 1.",
                    "C. 2.",
                    "D. 3."],
                answer: 0,
            },
            {
                question: "MB_GP_L2_006. Cây hoa giấy trồng trong điều kiện khô cằn ra hoa nhiều hơn cây cùng loại được tưới đủ nước.Trong ví dụ này, yếu tố ảnh hưởng đến giảm phân là",

                options: ["A. độ ẩm.",
                    "B. nhiệt độ.",
                    "C. ánh sáng.",
                    "D. tuổi cây."],
                answer: 0,
            },
            {
                question: "MB_GP_L2_007. Điểm khác biệt của giảm phân so với nguyên phân là",

                options: ["A. có thể xảy ra ở tất cả các loại tế bào.",
                    "B. có 1 lần nhân đôi NST.",
                    "C. có 2 lần phân chia NST.",
                    "D. có sự co xoắn cực đại của NST."],
                answer: 2,
            },
            {
                question: "MB_GP_L2_008. Đặc điểm nào sau đây có ở quá trình giảm phân mà <b>không</b> có ở quá trình nguyên phân?",

                options: ["A. Có sự tiếp hợp giữa các NST kép trong cặp tương đồng.",
                    "B. Có sự co xoắn và dãn xoắn của các NST.",
                    "C. Có sự phân li của các NST về hai cực của tế bào.",
                    "D. Có sự sắp xếp của các NST trên mặt phẳng xích đạo của thoi phân bào."],
                answer: 0,
            },
            {
                question: "MB_GP_L2_009. Kì giữa của giảm phân I và kì giữa của giảm phân II khác nhau ở sự",

                options: ["A. sắp xếp các NST trên mặt phẳng xích đạo.",
                    "B. tiếp hợp và trao đổi chéo.",
                    "C. phân li của các NST.",
                    "D. co xoắn của các NST."],
                answer: 0,
            },
            {
                question: "MB_GP_L2_010. Trong giảm phân, ở kì sau I và kì sau II có điểm giống nhau là",

                options: ["A. các NST đều ở trạng thái đơn.",
                    "B. các NST đều ở trạng thái kép.",
                    "C. có sự dãn xoắn của các NST.",
                    "D. có sự phân li các NST về 2 cực tế bào."],
                answer: 3,
            },

            // Thêm các câu hỏi MG level 2 khác...
        ],
        level3: [
            {
                question: "MB_GP_L3_001. Một loài (2n) giảm phân <b>không</b> có trao đổi chéo tối đa sẽ cho bao nhiêu loại giao tử?",
                options: ["A. 22n.",
                    "B. 2<sup>n</sup>.",
                    "C. 3<sup>n</sup>.",
                    "D. 2 × n."],
                answer: 1,
            },
            {
                question: "MB_GP_L3_002. Giảm phân không có ý nghĩa nào sau đây?",
                options: ["A. Tạo sự đa dạng về di truyền ở những loài sinh sản hữu tính.",
                    "B. Góp phần giải thích được cơ sở khoa học của biến dị tổ hợp.",
                    "C. Góp phần duy trì ổn định bộ NST qua các thế hệ cơ thể.",
                    "D. Giúp tăng nhanh số lượng tế bào để cơ thể sinh trưởng, phát triển."],
                answer: 3,
            },
            // Thêm các câu hỏi MG level 3 khác...
        ]
    },
    // Công nghệ tế bào
    mcCNTB: {
        level1: [
            {
                question: "MB_CNTB_L1_001. Công nghệ tế bào là quy trình",

                options: ["A. kĩ thuật ứng dụng phương pháp nuôi cấy tế bào hoặc nuôi cấy mô trên môi trường dinh dưỡng nhân tạo để tạo ra cơ quan hoặc cơ thể hoàn chỉnh.",
                    "B. chuyển gen từ tế bào của loài này sang tế bào của loài khác nhằm tạo ra giống mới có năng suất cao, chất lượng tốt.",
                    "C. tạo ra giống mới đáp ứng yêu cầu của sản xuất bằng cách gây đột biến các giống sẵn có.",
                    "D. tạo ra thế hệ con có năng suất, phẩm chất, sức chống chịu vượt trội hơn hẳn thế hệ bố mẹ."],
                answer: 0
            },
            {
                question: "MB_CNTB_L1_002. Công nghệ tế bào động vật là quy trình công nghệ nuôi cấy các loại tế bào động vật và tế bào người trong môi trường",

                options: ["A. nhân tạo để tạo ra một lượng lớn tế bào nhằm mục đích nghiên cứu và ứng dụng trong thực tế.",
                    "B. tự nhiên để tạo ra một lượng lớn tế bào nhằm mục đích nghiên cứu và ứng dụng trong thực tế.",
                    "C. nhân tạo để tạo ra một lượng lớn tế bào nhằm mục đích sản xuất hàng loạt các chế phẩm sinh học.",
                    "D. tự nhiên để tạo ra một lượng lớn tế bào nhằm mục đích sản xuất hàng loạt các chế phẩm sinh học."],
                answer: 0
            },
            {
                question: "MB_CNTB_L1_003. Phát biểu nào dưới đây là đúng?",

                options: ["A. Tế bào gốc là tế bào có thể phân chia tạo ra tế bào giống hệt nó và tế bào chuyên hóa.",
                    "B. Tế bào gốc phôi là loại tế bào gốc đa tiềm năng.",
                    "C. Tế bào gốc chỉ có thể phân lập được từ các phôi sớm.",
                    "D. Tế bào gốc có thể truyền từ người này sang người khác mà không bị hệ miễn dịch đào thải."],
                answer: 0
            },
            {
                question: "MB_CNTB_L1_004. Công nghệ nuôi cấy tế bào vi khuẩn được chuyển gene sản sinh protein của người được thực hiện nhằm mục đích chính là",

                options: ["A. tạo ra một lượng lớn protein của người.",
                    "B. tạo ra một loại vi khuẩn có đặc điểm mới lạ chưa từng có trong tự nhiên.",
                    "C. để nghiên cứu sự hoạt động của gene người trong tế bào vi khuẩn.",
                    "D. để biến vi khuẩn có hại thành vi khuẩn vô hại."],
                answer: 0
            },
            {
                question: "MB_CNTB_L1_005. Phương án nào dưới đây nói về nhân bản vô tính vật nuôi là đúng?",

                options: ["A. Nhân bản vật nuôi là hình thức sinh sản nhân tạo, không xảy ra trong tự nhiên.",
                    "B. Con vật được nhân bản giống hệt con vật cho nhân về mọi đặc điểm.",
                    "C. Nhân bản vô tính giúp tạo ra nhiều cá thể có cùng kiểu gene quý hiếm.",
                    "D. Con vật nhân bản thường có tuổi thọ cao hơn so với các con vật sinh sản hữu tính cùng loài."],
                answer: 2
            },
            {
                question: "MB_CNTB_L1_006. Phát biểu nào sau đây là đúng khi nói về cừu Dolly được tạo ra bằng phương pháp nhân bản vô tính?",

                options: ["A. Quá trình tạo ra cừu Dolly không thông qua sự giảm phân và thụ tinh.",
                    "B. Cừu Dolly chỉ mang vật chất di truyền của cừu cho nhân.",
                    "C. Cừu Dolly có tuổi thọ dài hơn những con cừu bình thường khác.",
                    "D. Cừu Dolly không trải qua giai đoạn phát triển trong tử cung của cừu cái."],
                answer: 0
            },
            {
                question: "MB_CNTB_L1_007. Công nghệ tế bào động vật gồm những kĩ thuật chính nào sau đây?",

                options: ["A. Nuôi cấy mô và cấy truyền phôi.",
                    "B. Nhân bản vô tính và cấy truyền phôi.",
                    "C. Dung hợp tế bào trần và cấy truyền phôi.",
                    "D. Nhân bản vô tính và dung hợp tế bào trần."],
                answer: 1
            },
            {
                question: "MB_CNTB_L1_008. Cừu Dolly được tạo ra bằng phương pháp nhân giống vô tính <b>không</b> có đặc điểm nào sau đây?",

                options: ["A. Có tuổi thọ ngắn hơn các cá thể cùng loài được sinh ra bằng phương pháp tự nhiên.",
                    "B. Được sinh ra từ tế bào soma, không cần có sự kết hợp của giao tử đực và giao tử cái.",
                    "C. Mang các đặc điểm di truyền giống hệt cá thể cừu mẹ đã mang thai và sinh ra nó.",
                    "D. Có giai đoạn phôi thai diễn ra trong tử cung của con cừu cái như các cá thể cùng loài."],
                answer: 2
            },
            {
                question: "MB_CNTB_L1_009. Nhân bản vô tính ở động vật <b>không</b> đem đến triển vọng nào sau đây?",

                options: ["A. Nhân nhanh nguồn gene động vật quý hiếm có nguy cơ tuyệt chủng.",
                    "B. Tạo nguồn cơ quan, nội tạng thay thế dùng trong chữa trị bệnh ở người.",
                    "C. Tạo ra các loài động vật biến đổi gene để sản xuất thuốc chữa bệnh.",
                    "D. Tạo ra những cá thể mới có bộ gene của cá thể gốc được chọn lựa."],
                answer: 2
            },
            {
                question: "MB_CNTB_L1_010. Cấy truyền phôi ở động vật là kĩ thuật chia cắt phôi động vật thành nhiều phôi rồi cấy các phôi này vào",

                options: ["A. cùng một loại môi trường nhân tạo để tạo ra nhiều cá thể có kiểu gene giống nhau.",
                    "B. tử cung của các con cái khác nhau để tạo ra nhiều cá thể có kiểu gene giống nhau.",
                    "C. các loại môi trường nhân tạo khác nhau để tạo ra nhiều cá thể có kiểu gene khác nhau.",
                    "D. tử cung của các con cái khác nhau để tạo ra nhiều cá thể có kiểu gene khác nhau."],
                answer: 1
            },
            {
                question: "MB_CNTB_L1_011. Ứng dụng nào sau đây <b>không</b> phải là ứng dụng của công nghệ tế bào gốc?",

                options: ["A. Tái tạo các mô để thay thế các mô, cơ quan bị tổn thương hoặc bị bệnh.",
                    "B. Mở ra phương pháp điều trị mới trong điều trị vô sinh và hiếm muộn.",
                    "C. Bảo tồn giống động vật quý hiếm, phục hồi các nhóm động vật đã bị tuyệt chủng.",
                    "D. Tạo ra những động vật có khả năng bất tử để sản xuất các chế phẩm sinh học."],
                answer: 3
            },
            {
                question: "MB_CNTB_L1_012. Các tế bào toàn năng có khả năng nào sau đây?",

                options: ["A. Biệt hóa và phản biệt hóa.",
                    "B. Nguyên phân liên tục.",
                    "C. Duy trì sự sống vĩnh viễn.",
                    "D. Giảm phân liên tục."],
                answer: 0
            },
            {
                question: "MB_CNTB_L1_013. Cơ sở khoa học của công nghệ tế bào thực vật là dùng môi trường dinh dưỡng có bổ sung các",

                options: ["A. hormone thực vật thích hợp tạo điều kiện để nuôi cấy các tế bào thực vật tái sinh thành mô thực vật.",
                    "B. khoáng chất thích hợp tạo điều kiện để nuôi cấy các tế bào thực vật tái sinh thành mô thực vật.",
                    "C. hormone thực vật thích hợp tạo điều kiện để nuôi cấy các tế bào thực vật tái sinh thành các cây.",
                    "D. khoáng chất thích hợp tạo điều kiện để nuôi cấy các tế bào thực vật tái sinh thành các cây."],
                answer: 2
            },
            {
                question: "MB_CNTB_L1_014. Kĩ thuật nào của công nghệ tế bào có thể tạo ra giống mới?",

                options: ["A. Nhân bản vô tính.",
                    "B. Nuôi cấy mô tế bào.",
                    "C. Lai tế bào sinh dưỡng.",
                    "D. Nuôi cấy hạt phấn chưa thụ tinh."],
                answer: 2
            },
            {
                question: "MB_CNTB_L1_015. Kĩ thuật nào của công nghệ tế bào thường được áp dụng nhằm nhân nhanh số lượng lớn cây ở những loài quý hiếm có thời gian sinh trưởng chậm?",

                options: ["A. Nhân bản vô tính.",
                    "B. Nuôi cấy mô tế bào.",
                    "C. Lai tế bào sinh dưỡng.",
                    "D. Nuôi cấy hạt phấn hoặc noãn chưa thụ tinh."],
                answer: 1
            },
            {
                question: "MB_CNTB_L1_016. Để tạo ra hàng loạt cây trồng từ một phần của cây mẹ mà vẫn giữ được các đặc tính di truyền thì cần sử dụng phương pháp nào sau đây?",

                options: ["A. Dung hợp tế bào trần.",
                    "B. Cấy truyền phôi.",
                    "C. Nuôi cấy mô tế bào.",
                    "D. Nuôi cấy hạt phấn."],
                answer: 2
            },
            {
                question: "MB_CNTB_L1_017. Cho các bước thực hiện sau đây: (1) Nuôi cấy tế bào trong môi trường dinh dưỡng thích hợp để tạo mô sẹo; (2) Chuyển các cây non ra trồng trong bầu đất hoặc vườn ươm; (3) Tách mô phân sinh từ đỉnh sinh trưởng hoặc từ các tế bào lá non; (4) Nuôi cấy mô sẹo trong môi trường dinh dưỡng thích hợp để tạo cây con. Trình tự thực hiện nuôi cấy mô tế bào ở thực vật là",

                options: ["A. (1) → (2) → (3) → (4).",
                    "B. (3) → (1) → (4) → (2).",
                    "C. (3) → (1) → (2) → (4).",
                    "D. (2) → (3) → (1) → (4)."],
                answer: 1
            },

            // Thêm các câu hỏi MG level 1 khác...
        ],
        level2: [
            {
                question: "MB_CNTB_L2_001. Bằng kĩ thuật chia cắt phôi động vật, từ một phôi bò ban đầu được chia cắt thành nhiều phôi rồi cấy các phôi này vào tử cung của các con bò mẹ khác nhau để phôi phát triển bình thường, sinh ra các bò con. Các bò con này",

                options: ["A. có kiểu gene giống nhau.",
                    "B. có kiểu hình giống hệt nhau cho dù được nuôi trong các môi trường khác nhau.",
                    "C. khi lớn lên có thể giao phối với nhau sinh ra đời con.",
                    "D. không thể sinh sản hữu tính."],
                answer: 0
            },
            {
                question: "MB_CNTB_L2_002. Điểm khác biệt của tế bào gốc phôi so với tế bào gốc trưởng thành là",

                options: ["A. có nguồn gốc từ các mô của cơ thể trưởng thành.",
                    "B. có nguồn gốc từ khối tế bào mầm phôi của phôi nang.",
                    "C. chỉ có thể biệt hóa thành một số loại tế bào nhất định của cơ thể.",
                    "D. chỉ có khả năng phân chia trong khoảng thời gian trước khi cơ thể trưởng thành."],
                answer: 1
            },
            {
                question: "MB_CNTB_L2_003. Việc sử dụng các tế bào gốc phôi để thay thế các mô bị tổn thương ở người thường gặp trở ngại sinh học nào dưới đây?",

                options: ["A. Tế bào phôi có thể không đến được đúng mô cần thay thế trong cơ thể người thường.",
                    "B. Hệ thống miễn dịch của người có phản ứng đào thải các tế bào ghép.",
                    "C. Khó có thể nhận đủ lượng tế bào phôi để thay thế mô bị tổn thương.",
                    "D. Có thể tế bào gốc phôi không biệt hóa đúng thành tế bào của mô phải thay."],
                answer: 1
            },
            {
                question: "MB_CNTB_L2_004. Liệu pháp tế bào gốc và liệu pháp gene đều có tiềm năng chung là",

                options: ["A. phát triển thịt nhân tạo làm thực phẩm cho con người.",
                    "B. sản xuất các chế phẩm sinh học làm thuốc chữa bệnh cho con người.",
                    "C. giúp làm tăng số lượng cá thể của những loài có nguy cơ tuyệt chủng.",
                    "D. điều trị các bệnh ở người vốn chưa có phương pháp chữa trị triệt để."],
                answer: 3
            },
            {
                question: "MB_CNTB_L2_005. Cho các đặc điểm sau: (1) Có kiểu gene đồng nhất; (2) Có kiểu hình hoàn toàn giống nhau; (3) Không thể giao phối với nhau; (4) Có kiểu gene thuần chủng. Các cá thể động vật được tạo ra bằng công nghệ cấy truyền phôi có các đặc điểm là",

                options: ["A. (1), (3).",
                    "B. (2), (3), (4).",
                    "C. C. (2), (4).",
                    "D. (1), (2), (3)."],
                answer: 0
            },
            {
                question: "MB_CNTB_L2_006. Nhân tố nào sau đây có vai trò quan trọng nhất trong điều khiển sự biệt hóa bằng thành phần môi trường?",

                options: ["A. Hàm lượng nitrogen.",
                    "B. Hormone sinh trưởng.",
                    "C. Enzyme chuyển hóa.",
                    "D. Hàm lượng carbohydrate."],
                answer: 1
            },
            {
                question: "MB_CNTB_L2_007. Ưu điểm của nuôi cấy mô tế bào thực vật so với các phương pháp nhân giống sinh dưỡng (giâm, chiết) là",

                options: ["A. giữ nguyên được phẩm chất của cây mẹ.",
                    "B. tạo được số lượng lớn cây giống từ một cây mẹ.",
                    "C. tạo được cây trồng kháng tất cả các loại bệnh.",
                    "D. rút ngắn được thời gian cho ra sản phẩm của cây."],
                answer: 1
            },
            {
                question: "MB_CNTB_L2_008. Kĩ thuật nào của công nghệ tế bào có thể tạo ra cây có kiểu gene đồng hợp tử về tất cả các gene?",

                options: ["A. Nhân bản vô tính.",
                    "B. Nuôi cấy mô tế bào.",
                    "C. Lai tế bào sinh dưỡng.",
                    "D. Nuôi cấy hạt phấn hoặc noãn chưa thụ tinh."],
                answer: 3
            },
            {
                question: "MB_CNTB_L2_009. So với phương pháp sinh sản hữu tính, phương pháp nuôi cấy mô tế bào thực vật có ưu điểm nào sau đây?",

                options: ["A. Tiến hành dễ dàng và tiết kiệm chi phí nhân giống.",
                    "B. Tiến hành trong môi trường tự nhiên, không tốn công sức.",
                    "C. Tạo ra số lượng lớn cây giống đồng nhất về mặt di truyền.",
                    "D. Tạo ra cây giống thích nghi với nhiều điều kiện môi trường."],
                answer: 2
            },
            {
                question: "MB_CNTB_L2_010. Cho các thành tựu sau đây: (1) Nhân nhanh nhiều giống cây trồng; (2) Tạo ra nhiều giống cây trồng biến đổi gene; (3) Tạo ra cây mang đặc điểm của cả 2 loài khác nhau khác nhau; (4) Bảo tồn nhiều loài thực vật quý hiếm, có nguy cơ tuyệt chủng. Trong các thành tựu trên, số thành tựu của công nghệ tế bào là",

                options: ["A. 2.",
                    "B. 3.",
                    "C. 4.",
                    "D. 1."],
                answer: 2
            },
            // Thêm các câu hỏi Công nghệ tế bào level 2 khác...
        ],
        level3: [
            {
                question: "...",
                options: ["A. F2 thu được tỉ lệ kiểu hình khác tỉ lệ kiểu gene.",
                    "B.Các cặp tính trạng di truyền phân li độc lập.",
                    "C.F2 thu được tỉ lệ kiểu hình giống tỉ lệ kiểu gene.",
                    "D.Kiểu gene của F1 là dị hợp tử đều."],
                answer: 2
            },

            // Thêm các câu hỏi Công nghệ tế bào level 3 khác...
        ]
    },
    // Đa dạng và phương pháp nghiên cứu vi sinh vật
    mcDDPPNCVSV: {
        level1: [
            {
                question: "MB_ĐD&PPNCVSV_L1_001. Sinh vật nào sau đây <b>không</b> thuộc nhóm vi sinh vật?",

                options: ["A. Nấm hương.",
                    "B. Vi khuẩn lactic.",
                    "C. Tảo silic.",
                    "D. Trùng roi."],
                answer: 0
            },
            {
                question: "MB_ĐD&PPNCVSV_L1_002. Nhóm sinh vật nào sau đây <b>không</b> phải là vi sinh vật?",

                options: ["A. Vi khuẩn.",
                    "B. Vi nấm.",
                    "C. Nguyên sinh vật.",
                    "D. Côn trùng."],
                answer: 3
            },
            {
                question: "MB_ĐD&PPNCVSV_L1_003. Đặc điểm tiên quyết để xếp một loài sinh vật vào nhóm vi sinh vật là",

                options: ["A. kích thước nhỏ bé, thường chỉ quan sát được dưới kính hiển vi.",
                    "B. cấu tạo đơn giản, vật chất di truyền không được bao bọc bởi màng nhân.",
                    "C. tốc độ chuyển hóa vật chất và năng lượng, sinh trưởng và sinh sản nhanh.",
                    "D. khả năng thích nghi cao với mọi loại môi trường sống."],
                answer: 0
            },
            {
                question: "MB_ĐD&PPNCVSV_L1_004. Đặc điểm nào sau đây <b>không</b> phải của vi sinh vật?",

                options: ["A. Kích thước cơ thể nhỏ bé, chỉ nhìn rõ dưới kính hiển vi.",
                    "B. Cơ thể đơn bào hoặc tập đoàn đơn bào nhân sơ.",
                    "C. Sinh trưởng, sinh sản rất nhanh.",
                    "D. Có nhiều kiểu chuyển hóa vật chất và năng lượng."],
                answer: 1
            },
            {
                question: "MB_ĐD&PPNCVSV_L1_005. Số kiểu dinh dưỡng ở vi sinh vật là",

                options: ["A. 4 kiểu.",
                    "B. 3 kiểu.",
                    "C. 2 kiểu.",
                    "D. 5 kiểu."],
                answer: 0
            },
            {
                question: "MB_ĐD&PPNCVSV_L1_006. Khi nói về các kiểu dinh dưỡng của các vi sinh vật, phát biểu nào sau đây <b>không</b> đúng?",

                options: ["A. Vi khuẩn lam dinh dưỡng theo kiểu quang tự dưỡng.",
                    "B. Vi khuẩn không lưu huỳnh màu lục và màu tía dinh dưỡng theo kiểu quang dị dưỡng.",
                    "C. Vi nấm dinh dưỡng theo kiểu hóa dị dưỡng.",
                    "D. Vi khuẩn nitrate hóa dinh dưỡng theo kiểu hóa dị dưỡng."],
                answer: 3
            },
            {
                question: "MB_ĐD&PPNCVSV_L1_007. Một loại vi khuẩn chỉ cần amino acid loại methionine làm chất dinh dưỡng hữu cơ và sống trong hang động không có ánh sáng. Kiểu dinh dưỡng của loại vi khuẩn này là",

                options: ["A. quang tự dưỡng.",
                    "B. quang dị dưỡng.",
                    "C. hóa dị dưỡng.",
                    "D. hóa tự dưỡng."],
                answer: 2
            },
            {
                question: "MB_ĐD&PPNCVSV_L1_008. Cho các kiểu dinh dưỡng sau: (1) Quang tự dưỡng; (2) Hóa tự dưỡng; (3) Quang dị dưỡng; (4) Hóa dị dưỡng. Trong các kiểu dinh dưỡng trên, số kiểu dinh dưỡng có ở vi sinh vật là",

                options: ["A. 1.",
                    "B. 2.",
                    "C. 3.",
                    "D. 4."],
                answer: 3
            },
            {
                question: "MB_ĐD&PPNCVSV_L1_009. Phương pháp nhuộm Gram được sử dụng để phân biệt 2 loại vi sinh vật nào sau đây?",

                options: ["A. Vi sinh vật tự dưỡng và vi sinh vật dị dưỡng.",
                    "B. Vi khuẩn Gr<sup>_</sup> và vi khuẩn G⁺.",
                    "C. Vi khuẩn hóa dưỡng và vi khuẩn quang dưỡng.",
                    "D. Vi sinh vật nhân sơ và vi sinh vật nhân thực."],
                answer: 1
            },
            {
                question: "MB_ĐD&PPNCVSV_L1_010. Khuẩn lạc là một tập hợp các tế bào được sinh ra từ",

                options: ["A. một tế bào ban đầu trên môi trường thạch và có thể quan sát được bằng mắt thường.",
                    "B. một tế bào ban đầu trên môi trường thạch và phải quan sát dưới kính hiển vi.",
                    "C. nhiều tế bào ban đầu trên môi trường thạch và có thể quan sát được bằng mắt thường.",
                    "D. nhiều tế bào ban đầu trên môi trường thạch và phải quan sát dưới kính hiển vi."],
                answer: 0
            },
            {
                question: "MB_ĐD&PPNCVSV_L1_011. Nhóm vi sinh vật nào sau đây có khả năng sử dụng năng lượng ánh sáng để tổng hợp chất hữu cơ từ các hợp chất vô cơ?",

                options: ["A. Vi sinh vật hóa tự dưỡng.",
                    "B. Vi sinh vật hóa dị dưỡng.",
                    "C. Vi sinh vật quang tự dưỡng.",
                    "D. Vi sinh vật quang dị dưỡng."],
                answer: 2
            },
        ],
        level2: [
            {
                question: "MB_ĐD&PPNCVSV_L2_001. Cho các nhóm sinh vật sau đây: (1) Vi khuẩn; (2) Nguyên sinh vật; (3) Động vật không xương sống; (4) Vi nấm; (5) Vi tảo; (6) Rêu. Số nhóm sinh vật thuộc nhóm vi sinh vật là",

                options: ["A. 3.", "B. 4.", "C. 5.", "D. 6."],
                answer: 1
            },

            {
                question: "MB_ĐD&PPNCVSV_L2_002. Khi quan sát vi sinh vật thường phải làm tiêu bản rồi đem soi dưới kính hiển vi vì",

                options: ["A. vi sinh vật có kích thước nhỏ bé.",
                    "B. vi sinh vật có cấu tạo đơn giản.",
                    "C. vi sinh vật có khả năng sinh sản nhanh.",
                    "D. vi sinh vật có khả năng di chuyển nhanh."],
                answer: 0
            },


        ],
        level3: [
            {
                question: "MB_ĐD&PPNCVSV_L3_001. Phát biểu nào sau đây là đúng khi nói về sự khác nhau giữa quang tự dưỡng và hóa tự dưỡng?",

                options: ["A. Quang tự dưỡng sử dụng nguồn năng lượng là ánh sáng còn hóa tự dưỡng sử dụng nguồn năng lượng là các chất hữu cơ.",
                    "B. Quang tự dưỡng sử dụng nguồn năng lượng là ánh sáng còn hóa tự dưỡng sử dụng nguồn năng lượng là các chất vô cơ.",
                    "C. Quang tự dưỡng sử dụng nguồn carbon là CO₂ còn hóa tự dưỡng sử dụng nguồn carbon là các chất hữu cơ.",
                    "D. Quang tự dưỡng sử dụng nguồn carbon là chất hữu cơ còn hóa tự dưỡng sử dụng nguồn carbon là CO₂."],
                answer: 1
            },


        ]
    },
    // Sinh trưởng và sinh sản vi sinh vật
    mcSTSSVSV: {
        level1: [

            {
                question: "MB_STVSSOVSV_L1_001. Sinh trưởng ở quần thể vi sinh vật là",

                options: ["A. sự tăng kích thước cơ thể.",
                    "B. sự tăng kích thước tế bào.",
                    "C. sự tăng số lượng tế bào.",
                    "D. sự tăng khối lượng tế bào."],
                answer: 2,
            },
            {
                question: "MB_STVSSOVSV_L1_002. Sinh trưởng ở vi sinh vật là sự gia tăng",

                options: ["A. khối lượng cơ thể vi sinh vật.",
                    "B. kích thước cơ thể vi sinh vật.",
                    "C. về số lượng loài của quần thể vi sinh vật.",
                    "D. về số lượng cá thể của quần thể vi sinh vật."],
                answer: 3,
            },
            {
                question: "MB_STVSSOVSV_L1_003. Sự sinh trưởng của quần thể vi sinh vật được đánh giá thông qua",

                options: ["A. sự tăng lên về kích thước của từng tế bào trong quần thể.",
                    "B. sự tăng lên về số lượng tế bào của quần thể.",
                    "C. sự tăng lên về khối lượng của từng tế bào trong quần thể.",
                    "D. sự tăng lên về cả kích thước và khối lượng của từng tế bào trong quần thể."],
                answer: 1,
            },
            {
                question: "MB_STVSSOVSV_L1_004. Môi trường nuôi cấy không liên tục là môi trường nuôi cấy",

                options: ["A. được bổ sung chất dinh dưỡng mới và được lấy đi các sản phẩm của quá trình nuôi cấy.",
                    "B. không được bổ sung chất dinh dưỡng mới nhưng được lấy đi các sản phẩm của quá trình nuôi cấy.",
                    "C. không được bổ sung chất dinh dưỡng mới cũng không được lấy đi các sản phẩm của quá trình nuôi cấy.",
                    "D. liên tục được bổ sung chất dinh dưỡng mới và liên tục được lấy đi các sản phẩm của quá trình nuôi cấy."],
                answer: 2,
            },
            {
                question: "MB_STVSSOVSV_L1_005. Trình tự sắp xếp nào sau đây là đúng khi nói về các pha sinh trưởng của quần thể vi khuẩn trong nuôi cấy không liên tục?",

                options: ["A. Pha tiềm phát → Pha lũy thừa → Pha cân bằng → Pha suy vong.",
                    "B. Pha tiềm phát → Pha cân bằng → Pha lũy thừa → Pha suy vong.",
                    "C. Pha suy vong → Pha tiềm phát → Pha lũy thừa → Pha cân bằng.",
                    "D. Pha suy vong → Pha lũy thừa → Pha tiềm phát → Pha cân bằng."],
                answer: 0,
            },
            {
                question: "MB_STVSSOVSV_L1_006. Trong nuôi cấy không liên tục, pha có tốc độ phân chia của vi khuẩn đạt tối đa là",

                options: ["A. pha tiềm phát.",
                    "B. pha lũy thừa.",
                    "C. pha suy vong.",
                    "D. pha cân bằng."],
                answer: 1,
            },
            {
                question: "MB_STVSSOVSV_L1_007. Pha nào sau đây chỉ có ở nuôi cấy vi khuẩn không liên tục?",

                options: ["A. Pha lũy thừa.",
                    "B. Pha tiềm phát.",
                    "C. Pha cân bằng.",
                    "D. Pha suy vong."],
                answer: 3,
            },
            {
                question: "MB_STVSSOVSV_L1_008. Trong nuôi cấy liên tục, không xảy ra pha suy vong vì thường xuyên được bổ sung chất",

                options: ["A. kích thích sinh trưởng và loại bỏ các sản phẩm trao đổi chất.",
                    "B. dinh dưỡng và loại bỏ các protein do vi sinh vật tổng hợp được.",
                    "C. kích thích sinh trưởng và loại bỏ các protein do vi sinh vật tổng hợp được.",
                    "D. dinh dưỡng và loại bỏ các sản phẩm trao đổi chất."],
                answer: 3,
            },
            {
                question: "MB_STVSSOVSV_L1_009. Vi khuẩn E. coli trong điều kiện nuôi cấy thích hợp cứ 20 phút lại phân đôi một lần. Số tế bào của quần thể vi khuẩn E.coli có được sau 3 giờ 20 phút từ một tế bào vi khuẩn ban đầu là",

                options: ["A. 1024.",
                    "B. 1240.",
                    "C. 1420.",
                    "D. 200."],
                answer: 0,
            },
            {
                question: "MB_STVSSOVSV_L1_010. Hoạt động nào của con người được gọi là nuôi cấy vi sinh vật theo hình thức liên tục?",

                options: ["A. Làm rượu.",
                    "B. Làm nấm.",
                    "C. Làm giấm.",
                    "D. Làm bánh mì."],
                answer: 2,
            },
            {
                question: "MB_STVSSOVSV_L1_011. Nhân tố sinh trưởng của vi sinh vật là những chất cần cho sự sinh trưởng của vi sinh vật với hàm lượng rất",

                options: ["A. ít nhưng vi sinh vật không thể tự tổng hợp được.",
                    "B. nhiều nhưng vi sinh vật không thể tự tổng hợp được.",
                    "C. nhiều và vi sinh vật có thể tự tổng hợp được.",
                    "D. ít và vi sinh vật có thể tự tổng hợp được."],
                answer: 0,
            },
            {
                question: "MB_STVSSOVSV_L1_012. Nhân tố sinh trưởng của vi sinh vật có thể là chất hóa học nào sau đây?",

                options: ["A. protein, vitamin.",
                    "B. amino acid, vitamin.",
                    "C. lipid, chất khoáng.",
                    "D. carbohydrate, nucleic acid."],
                answer: 1,
            },
            {
                question: "MB_STVSSOVSV_L1_013. Chất kháng sinh khác chất diệt khuẩn ở đặc điểm là",

                options: ["A. có khả năng tiêu diệt hoặc ức chế vi sinh vật một cách chọn lọc.",
                    "B. không làm tổn thương đến da và mô sống của cơ thể người.",
                    "C. có khả năng làm biến tính các protein, các loại màng tế bào.",
                    "D. có khả năng sinh oxygen nguyên tử có tác dụng oxy hóa mạnh."],
                answer: 0,
            },
            {
                question: "MB_STVSSOVSV_L1_014. Sinh sản vô tính ở vi sinh vật nhân thực gồm các hình thức nào sau đây? (1) Phân đôi; (2) Tiếp hợp; (3) Nảy chồi; (4) Bào tử.",

                options: ["A. (1), (2), (3).",
                    "B. (1), (2), (4).",
                    "C. (1), (3), (4).",
                    "D. (2), (3), (4)."],
                answer: 2,
            },
            {
                question: "MB_STVSSOVSV_L1_015. Hình thức sinh sản nào sau đây <b>không</b> xuất hiện ở vi sinh vật?",

                options: ["A. Sinh sản sinh dưỡng.",
                    "B. Phân đôi.",
                    "C. Hình thành bào tử.",
                    "D. Nảy chồi."],
                answer: 0,
            },
            {
                question: "MB_STVSSOVSV_L1_016. Xạ khuẩn có hình thức sinh sản bằng:",

                options: ["A. phân đôi.",
                    "B. nảy chồi.",
                    "C. bào tử đốt.",
                    "D. tiếp hợp."],
                answer: 2,
            },
            {
                question: "MB_STVSSOVSV_L1_017. Mô tả nào dưới đây là đúng về pha tiềm phát của quần thể vi khuẩn sinh trưởng trong môi trường nuôi cấy không liên tục?",

                options: ["A. Vi khuẩn phân chia rất chậm, số tế bào sinh ra bằng số tế bào chết đi.",
                    "B. Vi khuẩn thích ứng dần với môi trường, tổng hợp các enzyme trao đổi chất và DNA, chuẩn bị cho quá trình phân bào, mật độ tế bào trong quần thể gần như không thay đổi.",
                    "C. Vi khuẩn thích ứng kém với môi trường, chúng phân chia rất chậm, số tế bào sinh ra bằng số tế bào chết đi.",
                    "D. Vi khuẩn thích ứng tốt với môi trường, chúng tổng hợp các enzyme trao đổi chất và DNA, các tế bào trong quần thể phân chia mạnh mẽ."],
                answer: 1,
            },
            {
                question: "MB_STVSSOVSV_L1_018. Vi sinh vật A có khả năng sinh trưởng ở nhiệt độ từ 15℃ đến 45℃, sinh trưởng tối ưu ở 30℃ - 35℃. Chúng thuộc nhóm vi sinh vật nào dưới đây?",

                options: ["A. Nhóm vi sinh vật ưa lạnh.",
                    "B. Nhóm vi sinh vật ưa ấm.",
                    "C. Nhóm vi sinh vật ưa nhiệt.",
                    "D. Nhóm vi sinh vật siêu ưa nhiệt."],
                answer: 1,
            },
        ],
        level2: [

            {
                question: "MB_STVSSOVSV_L2_002. Trong điều kiện nuôi cấy không liên tục, chất dinh dưỡng cạn dần, sản phẩm chuyển hóa tăng lên sẽ dẫn đến hiện tượng",

                options: ["A. tăng tốc độ sinh trưởng của vi sinh vật.",
                    "B. số vi sinh vật sinh ra bằng số sinh vật chết đi.",
                    "C. quần thể vi sinh vật bị suy vong.",
                    "D. số vi sinh vật tăng lên theo cấp số nhân."],
                answer: 2,
            },
            {
                question: "MB_STVSSOVSV_L2_003. Trong nuôi cấy không liên tục, để thu được lượng sinh khối của vi khuẩn tối đa nên tiến hành thu hoạch vào thời điểm nào sau đây?",

                options: ["A. Đầu pha lũy thừa.",
                    "B. Cuối pha lũy thừa.",
                    "C. Đầu pha tiềm phát.",
                    "D. Cuối pha cân bằng."],
                answer: 1,
            },
            {
                question: "MB_STVSSOVSV_L2_004. Ở trong tủ lạnh, thực phẩm giữ được khá lâu là vì",

                options: ["A. vi khuẩn bị tiêu diệt ở nhiệt độ thấp.",
                    "B. nhiệt độ thấp làm biến đổi thức ăn, vi khuẩn không thể phân hủy được.",
                    "C. khi ở trong tủ lạnh vi khuẩn bị mất nước nên không hoạt động được.",
                    "D. ở nhiệt độ thấp trong tủ lạnh các vi khuẩn bị ức chế."],
                answer: 3,
            },
            {
                question: "MB_STVSSOVSV_L2_005. Có bao nhiêu lí do trong các lí do sau đây giải thích cho việc giảm dần số lượng cá thể ở pha suy vong trong nuôi cấy vi khuẩn không liên tục? (1) Chất dinh dưỡng trong môi trường nuôi cấy bị cạn kiệt; (2) Các chất độc hại tích tụ nhiều; (3) Môi trường nuôi cấy không còn không gian để chứa vi khuẩn; (4) Nồng độ oxygen giảm xuống rất thấp.",

                options: ["A. 1.",
                    "B. 2.",
                    "C. 3.",
                    "D. 4."],
                answer: 1,
            },
            {
                question: "MB_STVSSOVSV_L2_006. Trong sữa chua hầu như không có vi sinh vật gây bệnh. Yếu tố nào sau đây đã ức chế sự phát triển của vi sinh vật gây bệnh trong trường hợp này?",

                options: ["A. Độ ẩm.",
                    "B. Nhiệt độ.",
                    "C. Độ pH.",
                    "D. Ánh sáng."],
                answer: 2,
            },
            {
                question: "MB_STVSSOVSV_L2_007. Vì sao trong sữa chua hầu như <b>không</b> có vi sinh vật gây bệnh?",

                options: ["A. Vì sữa chua có độ ẩm cao nên ức chế được sự phát triển của các vi sinh vật gây bệnh.",
                    "B. Vì sữa chua có pH thấp nên ức chế được sự phát triển của các vi sinh vật gây bệnh.",
                    "C. Vì sữa chua có áp suất thẩm thấu cao nên ức chế được sự phát triển của các vi sinh vật gây bệnh.",
                    "D. Vì sữa chua có nhiệt độ bảo quản cao nên ức chế được sự phát triển của các vi sinh vật gây bệnh."],
                answer: 1,
            },
            {
                question: "MB_STVSSOVSV_L2_008. Tốc độ phân chia tế bào của quần thể vi khuẩn sinh trưởng trong môi trường nuôi cấy không liên tục đạt cực đại ở pha nào?",

                options: ["A. Pha tiềm phát.",
                    "B. Pha lũy thừa.",
                    "C. Pha cân bằng.",
                    "D. Pha suy vong."],
                answer: 1,
            },
        ],
        level3: [
            {
                question: "MB_STVSSOVSV_L3_001. Thuốc kháng sinh có đặc điểm nào dưới đây?",
                options: ["A. Có khả năng ức chế sự phát triển của virus.",
                    "B. Có khả năng tiêu diệt hoặc ức chế đặc hiệu một hoặc một vài nhóm vi sinh vật gây bệnh.",
                    "C. Có khả năng tiêu diệt hoặc ức chế tất cả các vi sinh vật gây bệnh.",
                    "D. Có khả năng ức chế sinh trưởng của vi sinh vật gây bệnh ở nồng độ cao."],
                answer: 1
            },


        ]
    },
    // Vai trò và ứng dụng của vi sinh vật
    mcVTUDVSV: {
        level1: [

            {
                question: "MB_VTVUDVSV_L1_001. Sản phẩm được tạo ra từ quá trình lên men lactic là gì?",

                options: ["A. Bia.",
                    "B. Dưa muối.",
                    "C. Dấm ăn.",
                    "D. Rượu vang."],
                answer: 1,
            },
            {
                question: "MB_VTVUDVSV_L1_002. Lactic acid được tạo ra nhờ quá trình:",

                options: ["A. hô hấp hiếu khí.",
                    "B. hô hấp kị khí.",
                    "C. lên men.",
                    "D. hô hấp nhân tạo."],
                answer: 2,
            },
            {
                question: "MB_VTVUDVSV_L1_003. Các môi trường nuôi cấy thường ở trạng thái lỏng, để tạo môi trường nuôi cấy đặc, ta có thể bổ sung thêm vào môi trường",

                options: ["A. Cao nấm men.",
                    "B. Thạch.",
                    "C. MgSO₄.",
                    "D. NaCl."],
                answer: 1,
            },
            {
                question: "MB_VTVUDVSV_L1_004. Làm giấm ăn từ rượu được coi là ứng dụng của quá trình nào?",

                options: ["A. Vi hiếu khí.",
                    "B. Lên men kị khí.",
                    "C. Hô hấp kị khí.",
                    "D. Hô hấp hiếu khí hoàn toàn."],
                answer: 0,
            },

            {
                question: "MB_VTVUDVSV_L1_006. Quá trình lên men rượu ethylic từ nguyên liệu tinh bột cần có sự tham gia của các vi sinh vật",

                options: ["A. nấm men rượu và vi khuẩn lactic.",
                    "B. nấm men rượu và nấm mốc.",
                    "C. nấm men rượu.",
                    "D. nấm mốc và vi khuẩn lactic."],
                answer: 1,
            },
            {
                question: "MB_VTVUDVSV_L1_007. Protein của cá, đậu tương được phân giải tạo ra các amino acid nhờ enzyme",

                options: ["A. Amylase.",
                    "B. Nucleasẹ.",
                    "C. Protease.",
                    "D. Lipase."],
                answer: 2,
            },
            {
                question: "MB_VTVUDVSV_L1_008. Loài nào sau đây <b>không</b> phải vi sinh vật?",

                options: ["A. Vi khuẩn lam.",
                    "B. Tảo đơn bào.",
                    "C. Nấm rơm.",
                    "D. Trùng biến hình."],
                answer: 2,
            },


        ],
        level2: [
            {
                question: "MB_VTVUDVSV_L2_001. Chất nào sau đây <b>không</b> được dùng làm nguyên liệu sản xuất rượu?",

                options: ["A. Ngô.",
                    "B. Mật đường.",
                    "C. Váng sữa.",
                    "D. Nho."],
                answer: 2,
            },
            {
                question: "MB_VTVUDVSV_L2_002. Ở vi sinh vật, liên kết glycerol và acid béo có thể tạo thành",

                options: ["A. Glucose.",
                    "B. Protein.",
                    "C. Lipid.",
                    "D. Nucleic acid."],
                answer: 2,
            },
            {
                question: "MB_VTVUDVSV_L2_003. Phát biểu nào sau đây là sai khi nói đến quá trình phân giải protein của vi sinh vật?",

                options: ["A. Đây là quá trình phân giải ngoại bào của vi sinh vật.",
                    "B. Đây là quá trình chuyển hoá protein thành amino acid.",
                    "C. Quá trình được ứng dụng trong lên men rượu.",
                    "D. Được ứng dụng trong làm tương, nước chấm."],
                answer: 2,
            },

            {
                question: "MB_VTVUDVSV_L2_004. Vi khuẩn <em>Neisseria meningitidis</em> có thể gây nhiễm trùng và có thể",

                options: ["A. gây viêm phổi.",
                    "B. dẫn đến nhiễm trùng huyết.",
                    "C. điều trị bằng kháng thể đơn dòng kháng TNF.",
                    "D. do tế bào lympho T hoạt hóa quá mức."],
                answer: 1,
            },
            {
                question: "MB_VTVUDVSV_L2_005. Chất độc nào sau đây là chất gây tan máu?",

                options: ["A. Độc tố bạch hầu.",
                    "B. Độc tố gây ngộ độc.",
                    "C. Độc tố uốn ván.",
                    "D. Streptolysin O."],
                answer: 3,
            },
            {
                question: "MB_VTVUDVSV_L2_006. Chất nào sau đây <b>không</b> được dùng làm nguyên liệu sản xuất rượu?",

                options: ["A. Ngô.",
                    "B. Mật đường.",
                    "C. Váng sữa.",
                    "D. Nho."],
                answer: 2,
            },
        ],
        level3: [
            {
                question: "MB_VTVUDVSV_L3_001. Nguyên liệu nào sau đây quan trọng để sản xuất glutamic acid?",
                options: ["A. Glycerol.",
                    "B. Rượu ngô.",
                    "C. Trypton.",
                    "D. Biotin."],
                answer: 3
            },
            {
                question: "MB_VTVUDVSV_L3_002. Vi sinh vật nào sau đây có hàm lượng vitamin cao?",
                options: ["A. Vi khuẩn.",
                    "B. Nấm men.",
                    "C. Tảo.",
                    "D. Nguyên sinh vật."],
                answer: 1
            },
            {
                question: "MB_VTVUDVSV_L3_003. Vi sinh vật nào sau đây thực hiện quang hợp bằng cách tận dụng ánh sáng?",
                options: ["A. Vi khuẩn lam.",
                    "B. Nấm.",
                    "C. Virus.",
                    "D. Vi khuẩn lam, nấm và virus."],
                answer: 0
            },
            {
                question: "MB_VTVUDVSV_L3_004. Các rối loạn phát sinh do các vấn đề với chất nhầy có thể cho chúng ta biết rất nhiều về chức năng của nó. Trong một chứng rối loạn, chất nhầy trong đường hô hấp thiếu nước nên trở nên đặc và dính. Chất nhầy này <b>không</b> thể di chuyển và do đó vi khuẩn vẫn còn và nhiễm trùng phát triển. Những rối loạn nào trong số những rối loạn này đang được mô tả?",
                options: ["A. Thiếu máu.",
                    "B. Bệnh xơ nang.",
                    "C. Hội chứng Turner.",
                    "D. Bệnh Crohn."],
                answer: 1
            },
            {
                question: "MB_VTVUDVSV_L3_005. Có hai loại lên men lactic là",
                options: ["A. Lên men lactic hóa dưỡng và lên men lactic quang dưỡng.",
                    "B. Lên men lactic đồng hình và lên men lactic dị hình.",
                    "C. Lên men lactic tự dưỡng và lên men lactic dị dưỡng.",
                    "D. Lên men lactic chủ động và lên men lactic bị động."],
                answer: 1
            },
            {
                question: "MB_VTVUDVSV_L3_006. Chất nào sau đây còn được gọi là Protein đơn bào?",
                options: ["A. Probiotic.",
                    "B. Kháng sinh.",
                    "C. Multibiotic.",
                    "D. Synbiotic."],
                answer: 0
            },

            {
                question: "MB_VTVUDVSV_L3_007. Nhà hóa sinh nào cùng với Howard Florey và Ernst Chain, đã thiết kế một quy trình quy mô phòng thí nghiệm để sản xuất đủ Penicillin cho các thử nghiệm trên động vật?",
                options: ["A. Edward Penley Abraham.",
                    "B. Norman George Heatley.",
                    "C. Alexander Fleming.",
                    "D. Rudolph Emmerich."],
                answer: 1
            },
            {
                question: "MB_VTVUDVSV_L3_008. Ai đã phát hiện ra rằng bia và sữa bơ được tạo ra do hoạt động của nấm men?",
                options: ["A. Louis Pasteur.",
                    "B. Waksman.",
                    "C. Babes.",
                    "D. Joubert."],
                answer: 0
            },


        ]
    },
    // Thực hành về vi sinh vật
    mcTHVSV: {
        level1: [

            {
                question: "MB_THVSV_L2_005. Nước được sử dụng trong quá trình làm sữa chua là",
                options: [
                    "A. nước vừa đun sôi khoảng 100<sup>o</sup>C.",
                    "B. nước lọc ở nhiệt độ phòng khoảng 50<sup>o</sup>C.",
                    "C. nước lạnh ở nhiệt độ khoảng 10 – 15<sup>o</sup>C.",
                    "D. nước đun sôi để nguội đến khoảng 50<sup>o</sup>C."
                ],
                answer: 3,
            },
            {
                question: "MB_THVSV_L1_002. Những biểu hiện nào sau đây chứng tỏ kết quả làm sữa chua đã thành công?",
                options: [
                    "A. Sữa chua đông tụ, có màu trắng sữa, có vị chua nhẹ.",
                    "B. Sữa chua tách nước, có màu trắng sữa, có vị chua nhẹ.",
                    "C. Sữa chua đông tụ, có màu vàng ngà, có vị chua nhẹ.",
                    "D. Sữa chua sủi bọt, có màu vàng ngà, có vị chua nhẹ."
                ],
                answer: 0,
            },
            
        ],
        level2: [
            {
                question: "MB_THVSV_L2_001. Trong quy trình làm sữa chua, việc bổ sung một hộp sữa chua vào hỗn hợp nước và sữa có tác dụng",
                options: [
                    "A. giảm nhiệt độ của môi trường dinh dưỡng.",
                    "B. cung cấp giống vi khuẩn lactic ban đầu.",
                    "C. tạo độ đặc sánh cho môi trường dinh dưỡng.",
                    "D. cung cấp thêm chất dinh dưỡng cho môi trường."
                ],
                answer: 1,
            },
            {
                question: "MB_THVSV_L2_002. Cần phải bảo quản sữa chua thành phẩm trong tủ lạnh nhằm",
                options: [
                    "A. hạn chế tốc độ lên men quá mức, kéo dài thời gian bảo quản.",
                    "B. tăng tốc độ lên men, kéo dài thời gian bảo quản.",
                    "C. tăng giá trị dinh dưỡng và độ ngon của sữa chua.",
                    "D. tăng độ đông tụ và độ ngọt thanh của sữa chua."
                ],
                answer: 0,
            },
            {
                question: "MB_THVSV_L2_003. Khi muối dưa chua, người ta thường cho thêm một ít nước dưa của lần muối trước vào cùng. Việc làm này có mục đích gì?",
                options: [
                    "A. Để dưa nhanh chua hơn.",
                    "B. Để dưa không bị mùi hôi, thối.",
                    "C. Để dưa giòn hơn.",
                    "D. Để dưa chậm chua hơn."
                ],
                answer: 0,
            },
            {
                question: "MB_THVSV_L2_004. Khi muối dưa chua, việc cho nguyên liệu đã xử lí vào dung dịch nước muối 5 – 6 % nhằm mục đích gì?",
                options: [
                    "A. Để tạo vị mặn cho dưa.",
                    "B. Để dưa nhanh chua hơn.",
                    "C. Để ức chế các vi sinh vật gây thối.",
                    "D. Để kích thích quá trình lên men."
                ],
                answer: 2,
            },
            
        ],
        level3: [
            {
                question: "MB_THVSV_L3_001. Sản phẩm nào sau đây không phải là sản phẩm của công nghệ vi sinh vật?",
                options: [
                    "A. Sữa chua.",
                    "B. Vaccine.",
                    "C. Chất kháng sinh.",
                    "D. Lúa mì."
                ],
                answer: 3,
            },
            {
                question: "MB_THVSV_L3_002. Chủng vi sinh vật được ứng dụng trong sản xuất thuốc trừ sâu sinh học là",
                options: [
                    "A. Saccharomyces cerevisiae.",
                    "B. Streptomyces griseus.",
                    "C. Bacillus thuringiensis.",
                    "D. Rhizobium."
                ],
                answer: 2,
            },
            {
                question: "MB_THVSV_L3_003. Con người đã sử dụng vi sinh vật nào sau đây để tạo ra phần lớn thuốc kháng sinh?",
                options: [
                    "A. Nấm men.",
                    "B. Tảo đơn bào.",
                    "C. Xạ khuẩn.",
                    "D. Vi khuẩn lactic."
                ],
                answer: 2,
            },
            {
                question: "MB_THVSV_L3_004. Mốc vàng hoa cau <em>(Aspergillus oryzae)</em> có vai trò gì trong sản xuất tương?",
                options: [
                    "A. Tạo ra enzyme để thủy phân tinh bột và protein có trong đậu tương.",
                    "B. Lên men tạo vị chua cho tương.",
                    "C. Tạo độ pH thấp làm tương không bị thối.",
                    "D. Làm cho tương có màu vàng như màu của nấm mốc."
                ],
                answer: 0,
            },

            {
                question: "MB_THVSV_L3_005. Khi nói về hoạt động sản xuất rượu theo phương pháp thủ công, phát biểu nào dưới đây đúng?",
                options: [
                    "A. Trong quá trinh ủ rượu, người ta luôn duy trì môi trường ở trạng thái yếm khí.",
                    "B. Khi ủ rượu người ta cho thêm nước vào để hòa loãng rượu.",
                    "C. Trong bánh men rượu chỉ có một loại vi sinh vật là nấm men.",
                    "D. Quá trình ủ rượu chỉ có 1 giai đoạn: người ta trộn bột bánh men vào cơm, xôi, ngô chín, ... rồi ủ, sau đó đưa ra chưng cất thành rượu."
                ],
                answer: 1,
            },
            {
                question: "MB_THVSV_L3_006. Điểm khác biệt cơ bản giữa môi trường nuôi cấy tự nhiên với các môi trường nuôi cấy khác là",
                options: [
                    "A. Các chất trong môi trường đều có nguồn gốc tự nhiên.",
                    "B. Gồm các chất mà một nửa xác định được còn một nửa thì không.",
                    "C. Gồm các chất đã xác định được thành phần và tỷ lệ.",
                    "D. Gồm các chất có nguồn gốc tự nhiên và các hóa chất thông dụng."
                ],
                answer: 0,
            },
            {
                question: "MB_THVSV_L3_007. Hiện nay trên thị trường có các loại bột giặt sinh học. Bột giặt sinh học được hiểu theo nghĩa nào sau đây?",
                options: [
                    "A. Có chứa chất tẩy rửa tổng hợp.",
                    "B. Chứa enzyme và nhiều chất tẩy rửa khác nhau.",
                    "C. Chứa một hoặc nhiều enzyme từ vi sinh vật.",
                    "D. Chứa một loại chất tẩy rửa đặc thù."
                ],
                answer: 2,
            },
            {
                question: "MB_THVSV_L3_008. Hiện nay con người thường sử dụng đối tượng nào sau đây để sản xuất sinh khối, amino acid, chất xúc tác sinh học, gôm sinh học?",
                options: [
                    "A. Động vật.",
                    "B. Thực vật.",
                    "C. Vi sinh vật.",
                    "D. Enzyme của vi sinh vật."
                ],
                answer: 2,
            },
            {
                question: "MB_THVSV_L3_009. Muối chua rau, thực chất là tạo điều kiện để quá trình nào sau đây xảy ra?",
                options: [
                    "A. Phân giải cellulose, lên men lactic.",
                    "B. Phân giải protein, cellulose.",
                    "C. Lên men lactic và lên men ethylic.",
                    "D. Lên men lactic."
                ],
                answer: 3,
            },
            
            
        ]
    },
    // Khái quát về virus
    mcKQVR: {
        level1: [

            {
                question: "MB_KQVVR_L1_001. Phát biểu nào sau đây là đúng khi nói về virus?",

                options: ["A. Virus có thể sống tự do hoặc kí sinh trên cơ thể sinh vật khác.",
                    "B. Không thể nuôi virus trên môi trường nhân tạo như nuôi vi khuẩn.",
                    "C. Virus cũng có cấu tạo tế bào giống như các sinh vật khác.",
                    "D. Virus có kích thước rất nhỏ nhưng vẫn lớn hơn vi khuẩn."],
                answer: 1,
            },
            {
                question: "MB_KQVVR_L1_002. Virus có thể kí sinh ở bao nhiêu sinh vật trong các sinh vật sau đây? (1) Vi khuẩn; (2) Nấm; (3) Thực vật; (4) Động vật; (5) Người.",

                options: ["A. 2.",
                    "B. 3.",
                    "C. 4.",
                    "D. 5."],
                answer: 3,
            },
            {
                question: "MB_KQVVR_L1_003. Virus được cấu tạo từ 2 thành phần chính gồm",

                options: ["A. lõi nucleic acid và vỏ ngoài.",
                    "B. vỏ ngoài và vỏ capsid.",
                    "C. lõi nucleic acid và vỏ capsid.",
                    "D. gai glycoprotein và lõi nucleic acid."],
                answer: 2,
            },
            {
                question: "MB_KQVVR_L1_004. Thành phần cơ bản của virus là",

                options: ["A. vỏ capsid và lõi nucleic acid.",
                    "B. vỏ capsid và vỏ ngoài.",
                    "C. vỏ ngoài và lõi nucleic acid.",
                    "D. lõi nucleic acidvàgai glycoprotein."],
                answer: 0,
            },
            {
                question: "MB_KQVVR_L1_005. Vỏ capsid của các virus được cấu tạo từ",

                options: ["A. DNA.",
                    "B. RNA.",
                    "C. protein.",
                    "D. phospholipid."],
                answer: 2,
            },
            {
                question: "MB_KQVVR_L1_006. Cho các chức năng sau: (1) Nhận diện tế bào vật chủ để xâm nhập; (2) Bảo vệ virus khỏi hệ thống miễn dịch của tế bào vật chủ; (3) Giúp virus bám vào tế bào vật chủ; (4) Giúp virus nhân lên nhanh chóng. Lớp vỏ ngoài của virus đảm nhận số chức năng là",

                options: ["A. 1.",
                    "B. 2.",
                    "C. 3.",
                    "D. 4."],
                answer: 1,
            },
            {
                question: "MB_KQVVR_L1_007. Nhóm virus có dạng hình xoắn là",

                options: ["A. virus bại liệt, virus hecpet, virus khảm thuốc lá.",
                    "B. virus khảm thuốc lá, virus cúm, virus sởi, virus dại.",
                    "C. virus đậu mùa, phage T2, virus khảm thuốc lá.",
                    "D. virus đậu mùa, phage T2, virus bại liệt."],
                answer: 1,
            },
            {
                question: "MB_KQVVR_L1_008. Đặc điểm nào sau đây không đúng với virus?",

                options: ["A. Có kích thước siêu nhỏ (khoảng 20 – 300 nm).",
                    "B. Có cấu tạo tế bào mặc dù còn rất đơn giản.",
                    "C. Có vật chất di truyền là DNA hoặc RNA.",
                    "D. Chỉ có thể nhân lên trong tế bào vật chủ."],
                answer: 1,
            },
            {
                question: "MB_KQVVR_L1_009. Cho các tiêu chí sau: (1) Sự tồn tại của lớp vỏ ngoài; (2) Sự sắp xếp của capsomer ở vỏ capsid; (3) Loại vật chất di truyền; (4) Loại vật chủ. Số tiêu chí được sử dụng để phân loại virus là",
                options: [
                    "A. 1.",
                    "B. 2.",
                    "C. 3.",
                    "D. 4."
                ],
                answer: 3,
            },
            {
                question: "MB_KQVVR_L1_010. Phát biểu nào sau đây sai khi nói về virus trần và virus có vỏ ngoài?",
                options: [
                    "A. Virus trần và virus có vỏ ngoài đều có vỏ capsid.",
                    "B. Virus trần và virus có vỏ ngoài đều có lõi nucleic acid.",
                    "C. Bề mặt của virus trần có các gai glycoprotein còn bề mặt của virus có vỏ ngoài thì không có các gai glycoprotein.",
                    "D. Virus trần không có lớp vỏ ngoài bằng phospholipid và protein còn virus có vỏ ngoài thì có lớp vỏ ngoài bằng phospholipid và protein."
                ],
                answer: 2,
            },
            {
                question: "MB_KQVVR_L1_011. Virus được phân thành 3 nhóm gồm virus có cấu trúc xoắn, virus có cấu trúc khối và virus có cấu trúc hỗn hợp. Sự phân loại này dựa trên tiêu chí nào sau đây?",
                options: [
                    "A. Sự tồn tại của lớp vỏ ngoài.",
                    "B. Sự sắp xếp của capsomer ở vỏ capsid.",
                    "C. Loại vật chất di truyền.",
                    "D. Loại vật chủ."
                ],
                answer: 1,
            },
            {
                question: "MB_KQVVR_L1_012. Các đơn vị cấu tạo nên vỏ capsid của virus là",
                options: [
                    "A. capsomer.",
                    "B. glycoprotein.",
                    "C. glycerol.",
                    "D. nucleotide."
                ],
                answer: 0,
            },
            {
                question: "MB_KQVVR_L1_013. Nhận định nào sau đây đúng về vật chất di truyền của virus?",
                options: [
                    "A. Chỉ có thể là DNA, mạch đơn hoặc mạch kép.",
                    "B. Chỉ có thể là RNA, mạch đơn hoặc mạch kép.",
                    "C. Có thể là DNA hoặc RNA, mạch đơn hoặc mạch kép.",
                    "D. Có thể là DNA mạch kép hoặc RNA mạch đơn."
                ],
                answer: 2,
            },
            {
                question: "MB_KQVVR_L1_014. Dựa vào lớp vỏ ngoài, virus được phân thành các nhóm gồm",
                options: [
                    "A. virus trần và virus có vỏ ngoài.",
                    "B. virus có cấu trúc xoắn, virus có cấu trúc khối và virus có cấu trúc hỗn hợp.",
                    "C. virus DNA và virus RNA.",
                    "D. virus kí sinh ở vi khuẩn, virus kí sinh ở nấm, virus kí sinh ở thực vật, virus kí sinh ở động vật và người."
                ],
                answer: 0,
            },
            {
                question: "MB_KQVVR_L1_015. Phát biểu nào sau đây sai khi nói về virus trần và virus có vỏ ngoài?",
                options: [
                    "A. Virus trần và virus có vỏ ngoài đều có vỏ capsid.",
                    "B. Virus trần và virus có vỏ ngoài đều có lõi nucleic acid.",
                    "C. Bề mặt của virus trần có các gai glycoprotein còn bề mặt của virus có vỏ ngoài thì không có các gai glycoprotein.",
                    "D. Virus trần không có lớp vỏ ngoài bằng phospholipid và protein còn virus có vỏ ngoài thì có lớp vỏ ngoài bằng phospholipid và protein."
                ],
                answer: 2,
            },
            {
                question: "MB_KQVVR_L1_016. Virus được phân thành 3 nhóm gồm virus có cấu trúc xoắn, virus có cấu trúc khối và virus có cấu trúc hỗn hợp. Sự phân loại này dựa trên tiêu chí nào sau đây?",
                options: [
                    "A. Sự tồn tại của lớp vỏ ngoài.",
                    "B. Sự sắp xếp của capsomer ở vỏ capsid.",
                    "C. Loại vật chất di truyền.",
                    "D. Loại vật chủ."
                ],
                answer: 1,
            },
            {
                question: "MB_KQVVR_L1_017. Cho các yếu tố sau: (1) Lượng virus; (2) Tốc độ nhân lên và lây lan của virus; (3) Tình trạng sức khỏe của vật chủ; (4) Các bệnh nền của vật chủ. Trong số các yếu tố trên, số yếu tố ảnh hưởng đến khả năng gây bệnh của virus là",
                options: [
                    "A. 1.",
                    "B. 2.",
                    "C. 3.",
                    "D. 4."
                ],
                answer: 3,
            },
            {
                question: "MB_KQVVR_L1_018. Chu trình nhân lên của virus gồm 5 giai đoạn theo trình tự là",
                options: [
                    "A. hấp thụ → xâm nhập → lắp ráp → tổng hợp → giải phóng.",
                    "B. hấp thụ → xâm nhập → tổng hợp → giải phóng → lắp ráp.",
                    "C. hấp thụ → lắp ráp → xâm nhập → tổng hợp → giải phóng.",
                    "D. hấp thụ → xâm nhập → tổng hợp → lắp ráp → giải phóng."
                ],
                answer: 3,
            },
            {
                question: "MB_KQVVR_L1_019. Trong quá trình nhân lên của virus, giai đoạn có sự nhân lên của nucleic acid trong tế bào chủ là",
                options: [
                    "A. hấp thụ.",
                    "B. xâm nhập.",
                    "C. tổng hợp.",
                    "D. lắp ráp."
                ],
                answer: 2,
            },
            {
                question: "MB_KQVVR_L1_020. Sự liên kết giữa phân tử bề mặt của virus với thụ thể bề mặt của tế bào chủ xảy ra trong giai đoạn",
                options: [
                    "A. hấp phụ.",
                    "B. xâm nhập.",
                    "C. tổng hợp.",
                    "D. phóng thích."
                ],
                answer: 0,
            },
        ],
        level2: [
            {
                question: "MB_KQVVR_L2_001. Các virion khác virus khác ở đặc điểm là",

                options: ["A. có lõi nucleic acid là DNA.",
                    "B. có lõi nucleic acid là RNA.",
                    "C. có vỏ capsid cấu tạo từ protein.",
                    "D. có vỏ ngoài cấu tạo từ phospholipid."],
                answer: 3,
            },
            {
                question: "MB_KQVVR_L2_002. Virus khác vi khuẩn ở điểm là",
                options: [
                    "A. có kích thước lớn hơn.",
                    "B. có cấu tạo tế bào.",
                    "C. có lối sống kí sinh nội bào bắt buộc.",
                    "D. có hình dạng và cấu trúc đa dạng."
                ],
                answer: 2,
            },
            {
                question: "MB_KQVVR_L2_003. Phát biểu nào sau đây đúng khi nói về sự khác nhau của virus và vi khuẩn?",
                options: [
                    "A. Virus không nhất thiết phải sống kí sinh nội bào bắt buộc còn vi khuẩn phải sống kí sinh nội bào bắt buộc.",
                    "B. Virus không có hệ thống sinh năng lượng còn vi khuẩn thì có hệ thống sinh năng lượng.",
                    "C. Virus có hiện tượng sinh trưởng và nhân lên còn vi khuẩn thì không có hiện tượng sinh trưởng và nhân lên.",
                    "D. Virus có thể mẫn cảm với các chất kháng sinh còn vi khuẩn thì không mẫn cảm với các chất kháng sinh."
                ],
                answer: 1,
            },
            {
                question: "MB_KQVVR_L2_004. Tại sao virus không thể nuôi trong môi trường tổng hợp như vi khuẩn?",
                options: [
                    "A. Vì virus có kích thước rất nhỏ.",
                    "B. Vì virus có vật chất di truyền là RNA.",
                    "C. Vì virus sống kí sinh nội bào bắt buộc.",
                    "D. Vì virus không mẫn cảm với chất kháng sinh."
                ],
                answer: 2,
            },
            {
                question: "MB_KQVVR_L2_005. Vì sao mỗi loại virus chỉ xâm nhập vào tế bào của vật chủ nhất định?",
                options: [
                    "A. Vì mỗi loại virus chỉ xâm nhập được vào những tế bào của vật chủ có hệ gene tương thích với hệ gene của virus.",
                    "B. Vì mỗi loại virus chỉ xâm nhập được vào những tế bào của vật chủ có màng sinh chất tương thích với vỏ capsid của virus.",
                    "C. Vì mỗi loại virus chỉ xâm nhập được vào những tế bào của vật chủ có hình dạng tương thích với hình dạng của virus.",
                    "D. Vì mỗi loại virus chỉ xâm nhập được vào những tế bào của vật chủ có thụ thể tương thích với phân tử bề mặt của virus."
                ],
                answer: 3,
            },
            {
                question: "MB_KQVVR_L2_006. Vì sao mỗi loại virus chỉ có thể xâm nhập vào một số loại tế bào nhất định?",
                options: [
                    "A. Vì mỗi loại virus chỉ có các gai glycoprotein hoặc protein bề mặt tương thích với thụ thể trên bề mặt của một số loại tế bào chủ nhất định.",
                    "B. Vì mỗi loại virus chỉ có enzyme phân giải màng tế bào của một số loại tế bào chủ nhất định.",
                    "C. Vì mỗi loại virus chỉ có khả năng sử dụng bộ máy sinh tổng hợp các chất của một số loại tế bào chủ nhất định.",
                    "D. Vì mỗi loại virus chỉ có enzyme phiên mã ngược tương thích với vật chất di truyền của một số loại tế bào chủ nhất định."
                ],
                answer: 0,
            },
            {
                question: "MB_KQVVR_L2_007. Phát biểu nào sau đây là đúng khi nói về điểm khác nhau giữa chu trình sinh tan và chu trình tiềm tan?",
                options: [
                    "A. Trong chu trình tiềm tan, vật chất di truyền của virus tồn tại và nhân lên độc lập với vật chất di truyền của tế bào chủ. Trong chu trình sinh tan, vật chất di truyền của virus tích hợp và cùng nhân lên với vật chất di truyền của tế bào chủ.",
                    "B. Trong chu trình tiềm tan, có sự nhân lên tạo nhiều thế hệ virus mới trong tế bào chủ. Trong chu trình sinh tan, không có sự nhân lên thế hệ virus trong tế bào chủ.",
                    "C. Trong chu trình tiềm tan, virus giải phóng sẽ không làm tan tế bào chủ. Trong chu trình sinh tan, virus giải phóng sẽ làm tan tế bào chủ.",
                    "D. Virus ở chu trình sinh tan có thể chuyển thành chu trình tiềm tan. Virus ở chu trình tiềm tan không thể chuyển thành chu trình sinh tan."
                ],
                answer: 2,
            },
            {
                question: "MB_KQVVR_L2_008. Phát biểu nào sau đây đúng khi nói về sự khác nhau trong giai đoạn xâm nhập giữa phage và virus có vỏ ngoài?",
                options: [
                    "A. Ở phage, nucleocapsid được đưa vào tế bào chất sau đó “cởi vỏ” để giải phóng nucleic acid. Ở virus có vỏ ngoài, nucleic acid được bơm vào tế bào chất còn vỏ nằm bên ngoài.",
                    "B. Ở phage, nucleic acid được bơm vào tế bào chất còn vỏ nằm bên ngoài. Ở virus có vỏ ngoài, nucleocapsid được đưa vào tế bào chất sau đó “cởi vỏ” để giải phóng nucleic acid.",
                    "C. Ở phage, vỏ capsid được bơm vào tế bào chất còn nucleic acid nằm bên ngoài. Ở virus có vỏ ngoài, nucleocapsid được đưa vào tế bào chất sau đó “cởi vỏ” để giải phóng nucleic acid.",
                    "D. Ở phage, nucleocapsid được đưa vào tế bào chất sau đó “cởi vỏ” để giải phóng nucleic acid. Ở virus có vỏ ngoài, vỏ capsid được bơm vào tế bào chất còn nucleic acid nằm bên ngoài."
                ],
                answer: 1,
            },
            {
                question: "MB_KQVVR_L2_009. Phát biểu nào sau đây đúng khi nói về sự khác nhau giữa virus độc và virus ôn hòa?",
                options: [
                    "A. Virus độc không thể nhân lên nhưng tiết chất độc phá vỡ tế bào chủ. Virus ôn hòa cũng không thể nhân lên nhưng tiết chất dinh dưỡng để nuôi tế bào chủ.",
                    "B. Virus độc không thể nhân lên nhưng tiết chất độc phá vỡ tế bào chủ. Virus ôn hòa thì có thể nhân lên và làm phá vỡ tế bào chủ.",
                    "C. Virus độc xâm nhập, nhân lên và phá vỡ tế bào chủ. Virus ôn hòa gắn bộ gen vào bộ gen tế bào chủ, không tạo thành virus mới và không phá vỡ tế bào chủ.",
                    "D. Virus độc gắn bộ gen vào bộ gen tế bào chủ, không tạo thành virus mới và không phá vỡ tế bào chủ. Virus ôn hòa xâm nhập, nhân lên và phá vỡ tế bào chủ."
                ],
                answer: 2,
            },
        ],
        level3: [
            {
                question: "MB_KQVVR_L3_001. Franken và Conrat đã tiến hành thí nghiệm tách lõi RNA ra khỏi vỏ protein của hai chủng virus A và B.Sau đó, tiến hành lấy lõi nucleic acid của chủng A kết hợp với vỏ capsid của chủng B để tạo thành virus lai. Nhiễm chủng virus lai vào cây thuốc lá thì cây sẽ bị bệnh. Theo lí thuyết, khi tiến hành phân lập từ lá cây bị bệnh sẽ thu được virus có cấu tạo gồm",
                options: ["A. lõi nucleic acid của chủng A và vỏ capsid của chủng B.",
                    "B. lõi nucleic acid của chủng B và vỏ capsid của chủng A.",
                    "C. lõi nucleic acid của chủng A và vỏ capsid của chủng A.",
                    "D. lõi nucleic acid của chủng B và vỏ capsid của chủng B."],
                answer: 2
            },

        ]
    },
    // Virus
    mcVR: {
        level1: [

            {
                question: "MB_VR_L1_001. Virus <b>không</b> được sử dụng trong ứng dụng nào dưới đây?",

                options: ["A. Chế tạo vaccine.",
                    "B. Sản xuất thuốc trừ sâu.",
                    "C. Làm vector trong công nghệ di truyền.",
                    "D. Sản xuất enzyme tự nhiên."],
                answer: 3
            },
            {
                question: "MB_VR_L1_002. Dưới góc độ phòng bệnh, tại sao nên tránh tiếp xúc với các động vật hoang dã?",

                options: ["A. Vì động vật hoang dã có thể là ổ chứa mầm bệnh truyền nhiễm.",
                    "B. Vì động vật hoang dã có thể tấn công gây nguy hiểm cho con người.",
                    "C. Vì động vật hoang dã có thể làm biến đổi gene của con người.",
                    "D. Vì động vật hoang dã có thể làm suy giảm hệ miễn dịch của con người."],
                answer: 0
            },
            {
                question: "MB_VR_L1_003. Bệnh do virus lây truyền bằng 2 phương thức là:",

                options: ["A. truyền dọc và truyền ngang.",
                    "B. truyền qua đường hô hấp và truyền qua đường tiêu hóa.",
                    "C. truyền qua đường tiêu hóa và truyền qua đường máu.",
                    "D. truyền qua đường hô hấp và truyền qua đường tình dục."],
                answer: 0
            },
            {
                question: "MB_VR_L1_004. Bệnh do virus nào sau đây <b>không</b> lây truyền qua đường hô hấp?",

                options: ["A. Bệnh SARS.",
                    "B. Bệnh AIDS.",
                    "C. Bệnh cúm.",
                    "D. Bệnh sởi."],
                answer: 1
            },
            {
                question: "MB_VR_L1_005. Virus <b>không</b> gây bệnh theo cơ chế nào sau đây?",

                options: ["A. Cơ chế nhân lên kiểu sinh tan phá hủy các tế bào cơ thể và các mô.",
                    "B. Cơ chế sản sinh các độc tố trong tế bào chủ làm biểu hiện triệu chứng bệnh.",
                    "C. Cơ chế nhân lên kiểu tiềm tan gây đột biến gene dẫn đến ung thư.",
                    "D. Cơ chế sản sinh các độc tố bên ngoài tế bào chủ làm biểu hiện triệu chứng bệnh."],
                answer: 3
            },
            {
                question: "MB_VR_L1_006. Virus gây hội chứng suy giảm miễn dịch mắc phải (AIDS) ở người là:",

                options: ["A. HIV.",
                    "B. SARS _ CoV _ 2.",
                    "C. Paramyxo virus.",
                    "D. Aphtho type A."],
                answer: 0
            },
            {
                question: "MB_VR_L1_007. Phát biểu nào sau đây <b>không</b> đúng khi nói về HIV/AIDS?",

                options: ["A. HIV tấn công và phá hủy các tế bào hệ miễn dịch, làm suy yếu khả năng miễn dịch của cơ thể.",
                    "B. HIV có khả năng tạo ra rất nhiều biến thể mới trong một thời gian ngắn khiến việc phòng và điều trị AIDS gặp nhiều khó khăn.",
                    "C. HIV lây truyền từ người sang người theo 3 con đường: đường hô hấp, đường tình dục và mẹ truyền sang con.",
                    "D. Trong những giai đoạn đầu, người nhiễm HIV thường không có biểu hiện triệu chứng rõ ràng dẫn đến nguy cơ lây nhiễm cao."],
                answer: 2
            },
            {
                question: "MB_VR_L1_008. Các chủng virus cúm khác nhau về:",

                options: ["A. chất cấu tạolõi nucleic acid.",
                    "B. chất cấu tạo lớp vỏ ngoài.",
                    "C. loại enzyme phiên mã ngược.",
                    "D. loại tổ hợp gai glycoprotein."],
                answer: 0
            },
            {
                question: "MB_VR_L1_009. Virus thực vật không thể xâm nhập vào trong tế bào qua con đường thực bào hoặc dung hợp màng tế bào là do:",

                options: ["A. tế bào thực vật có thành tế bào cứng chắc.",
                    "B. tế bào thực vật có màng tế bào cứng chắc.",
                    "C. virus thực vật không có lớp vỏ ngoài glycoprotein.",
                    "D. virus thực vật không có lớp vỏ capsid."],
                answer: 0
            },
            {
                question: "MB_VR_L1_010. Bệnh sốt xuất huyết lây lan do muỗi vằn truyền virus từ người bệnh sang người khỏe mạnh. Trong trường hợp này, muỗi vằn được gọi là",

                options: ["A. vật chủ.",
                    "B. phổ vật chủ.",
                    "C. vật trung gian.",
                    "D. tác nhân gây bệnh."],
                answer: 2
            },
            {
                question: "MB_VR_L1_011. Vật trung gian truyền bệnh lùn xoắn lá ở lúa là:",

                options: ["A. rầy nâu.",
                    "B. ong mắt đỏ.",
                    "C. ruồi giấm.",
                    "D. muỗi vằn."],
                answer: 0
            },
            {
                question: "MB_VR_L1_012. Biện pháp chủ động phòng tránh virus hiệu quả nhất ở người là:",

                options: ["A. tiêm vaccine.",
                    "B. vệ sinh môi trường sạch sẽ.",
                    "C. giữ gìn vệ sinh cơ thể.",
                    "D. ăn uống đủ chất."],
                answer: 0
            },
            {
                question: "MB_VR_L1_013. Bệnh SARS_CoV_2 có triệu chứng điển hình là:",

                options: ["A. gây suy giảm miễn dịch, ở giai đoạn cuối gây ra bệnh cơ hội dẫn đến tử vong.",
                    "B. sốt cao, đau đầu, nổi ban trên da, sợ nước và gió, tiêu chảy không ngừng.",
                    "C. đau đầu, khó thở, viêm phổi nặng, có thể dẫn tới suy hô hấp và tử vong.",
                    "D. bị ảo giác, lú lẫn, hành vi hung hăng, co thắt cơ bắp, nuốt khó, tử vong."],
                answer: 2
            },
            {
                question: "MB_VR_L1_014. Triệu chứng điển hình của cây trồng bị nhiễm virus là:",

                options: ["A. lá màu xanh đậm; thân cây mọc cao vống lên nhưng yếu và dễ đổ gãy.",
                    "B. lá bị xoăn; có những vết nâu, trắng hoặc vàng trên lá và quả; sinh trưởng chậm.",
                    "C. lá có màu vàng đỏ; thân cây xuất hiện nhiều u bướu nhỏ.",
                    "D. sinh trưởng chậm; lá cây vàng héo rồi rụng; số lượng hoa và quả đều giảm."],
                answer: 1
            },
            {
                question: "MB_VR_L1_015. Virus có hình thức sống là",

                options: ["A. kí sinh bắt buộc.",
                    "B. hoại sinh.",
                    "C. kí sinh không bắt buộc.",
                    "D. cộng sinh."],
                answer: 0
            },
            {
                question: "MB_VR_L1_016. Virus có nhiều hình dạng, được cấu tạo từ hai thành phần chính là lõi __(1)__  và lớp vỏ __(2)__ , một số virus có thêm vỏ ngoài. (1) và (2) trong câu lần lượt là",

                options: ["A. RNA, protein.",
                    "B. DNA, glycoprotein.",
                    "C. DNA / RNA, glycoprotein.",
                    "D. DNA / RNA, protein."],
                answer: 3
            },
            {
                question: "MB_VR_L1_017. Đặc điểm sinh sản của virus là",

                options: ["A. sinh sản bằng cách nhân đôi.",
                    "B. sinh sản dựa vào nguyên liệu tế bào chủ.",
                    "C. sinh sản hữu tính.",
                    "D. sinh sản tiếp hợp."],
                answer: 1
            },
            {
                question: "MB_VR_L1_018. Trình tự các giai đoạn trong chu trình nhân lên của virus là",

                options: ["A. hấp thụ - xâm nhập - lắp ráp - sinh tổng hợp - giải phóng.",
                    "B. xâm nhập - sinh tổng hợp - hấp thụ - lắp ráp - giải phóng.",
                    "C. hấp thụ - xâm nhập - sinh tổng hợp - lắp ráp - giải phóng.",
                    "D. giải phóng - hấp thụ - xâm nhập - sinh tổng hợp - lắp ráp."],
                answer: 2
            },
        ],
        level2: [

            {
                question: "MB_VR_L2_001. Sự lây nhiễm của virus cúm khác HIV ở điểm:",

                options: ["A. RNA của virus cúm được sử dụng trực tiếp để tạo ra RNA và protein của virus mới.",
                    "B. vỏ ngoài của virus được dung hợp với màng tế bào để đưa hạt virus vào trong tế bào chất.",
                    "C. các hạt virus mới được lắp ráp và giải phóng ra bên ngoài tế bào bằng con đường xuất bào.",
                    "D. sự hấp phụ được thực hiện nhờ các gai glycoprotein trên vỏ ngoài tương tác đặc hiệu với các thụ thể trên bề mặt của tế bào chủ."],
                answer: 0
            },
            {
                question: "MB_VR_L2_002. Các bệnh do virus thường có biểu hiện chung là:",

                options: ["A. sốt cao, đau nhức các bộ phận cơ thể.",
                    "B. suy giảm hệ thống miễn dịch của cơ thể.",
                    "C. sốt cao, tiêu chảy, đau họng.",
                    "D. tiêu chảy, đau nhức các bộ phận cơ thể."],
                answer: 0
            },
            {
                question: "MB_VR_L2_003. Virus có vật chất di truyền là RNA dễ phát sinh các chủng đột biến hơn virus có vật chất di truyền là DNA vì:",

                options: ["A. các virus RNA có khả năng tái tổ hợp với các virus RNA khác tạo ra loại virus mới.",
                    "B. các enzyme nhân bản RNA thường sao chép không chính xác và ít hoặc không có khả năng sửa chữa các sai sót.",
                    "C. các virus RNA có vỏ protein linh hoạt, dễ bị biến tính trong môi trường nội bào của tế bào chủ.",
                    "D. các lõi nucleic acid của virus RNA thường có khả năng chủ động tạo ra những đột biến theo hướng tăng cường khả năng xâm nhập của virus."],
                answer: 1
            },
        ],
        level3: [
            {
                question: "...",
                options: ["A. F2 thu được tỉ lệ kiểu hình khác tỉ lệ kiểu gene.", "B.Các cặp tính trạng di truyền phân li độc lập.", "C.F2 thu được tỉ lệ kiểu hình giống tỉ lệ kiểu gene.", "D.Kiểu gene của F1 là dị hợp tử đều."],
                answer: 2
            },

        ]
    },
    // Mở đầu
    tfMD: {
        level1: [

            {
                question: "DP_MĐ_L1_001. Cho các phát biểu về vai trò của sinh học trong phát triển kinh tế, phát biểu nào đúng, phát biểu nào sai?",
                statements: [
                    {
                        text: "Cung cấp các kiến thức, công nghệ xử lí ô nhiễm và cải tạo môi trường.", correct: false
                    },
                    {
                        text: "Tạo ra những giống cây trồng và vật nuôi có năng suất và chất lượng cao.", correct: true
                    },
                    {
                        text: "Đưa ra các biện pháp nhằm kiểm soát sự phát triển dân số cả về chất lượng và số lượng.", correct: false
                    },
                    {
                        text: "Góp phần xây dựng chính sách môi trường.", correct: false
                    }
                ]
            },
            {
                question: "DP_MĐ_L1_002. Khi nói về các phương pháp nghiên cứu và học tập môn sinh học, mỗi mệnh đề sau là đúng hay sai?",
                statements: [
                    {
                        text: "Có thể ghi chép dữ liệu bằng nhiều cách như ghi sổ tay, máy ghi âm, video,…", correct: true
                    },
                    {
                        text: "Micropipette là một dụng cụ cơ bản trong nghiên cứu và học tập môn Sinh học.", correct: true
                    },
                    {
                        text: "Khi thu thập dữ liệu người nghiên cứu chỉ được sử dụng một phương pháp nhất định.", correct: false
                    },
                    {
                        text: "Nếu dữ liệu được ghi chép dưới dạng số liệu thì chỉ cần ghi nhận số liệu một lần để tránh sai sót.", correct: false
                    }
                ]
            },
            {
                question: "DP_MĐ_L1_003. Khi nói về vai trò của kính hiển vi quang học, mỗi mệnh đề sau là đúng hay sai?",
                statements: [
                    {
                        text: "Dùng chữa các tật khúc xạ của mắt như cận thị, loạn thị và viễn thị.", correct: false
                    },
                    {
                        text: "Dụng cụ quang bổ trợ cho mắt, có tác dụng tạo ảnh có góc trông lớn đối với vật ở rất xa.", correct: false
                    },
                    {
                        text: "Dùng để quan sát cấu trúc của vật, vi sinh vật có kích thước nhỏ mắt thường không quan sát được.", correct: true
                    },
                    {
                        text: "Dùng để đọc chữ, quan sát kĩ các bộ phận của các vật thể có kích thước nhỏ được dùng nhiều trong trường học hoặc các phòng thí nghiệm.", correct: false
                    }
                ]
            },
        ],
        level2: [
            {
                question: "DP_MĐ_L2_001. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                statements: [
                    {
                        text: "Sinh học nghiên cứu về sự sống.", correct: true
                    },
                    {
                        text: "Lĩnh vực nghiên cứu sinh học được tìm hiểu trong lớp 10 là sinh học cơ thể.", correct: false
                    },
                    {
                        text: "Phát triển bền vững là sự phát triển đáp ứng được nhu cầu của xã hội hiện tại, nhưng không làm tổn hại đến khả năng tiếp cận với nhu cầu phát triển của các thế hệ tương lai.", correct: true
                    },
                    {
                        text: "Sinh học là cơ sở đưa ra biện pháp nâng cao tuổi thọ và sức khỏe của con người.", correct: false
                    }
                ]
            },
            {
                question: "DP_MĐ_L2_002. Mỗi mệnh đề sau là đúng hay sai khi nói về ứng dụng của tin sinh học?",
                statements: [
                    {
                        text: "Xác định quan hệ họ hàng giữa các loài.", correct: true
                    },
                    {
                        text: "Xây dựng ngân hàng sinh học.", correct: true
                    },
                    {
                        text: "So sánh trình tự protein.", correct: true
                    },
                    {
                        text: "So sánh hệ gene.", correct: true
                    }
                ]
            },

        ],

        level3: [
            {
                question: "DP_MĐ_L3_001. Mỗi nhận định sau là đúng hay sai khi nói về chức năng của cân được sử dụng trong phòng thí nghiệm?",

                statements: [
                    {
                        text: "Thiết bị dùng để cân trọng lượng của vật.", correct: true
                    },
                    {
                        text: "Thiết bị dùng để đo nồng độ của các chất điện giải trong cơ thể như: Na⁺, K⁺, Ca<sup>2+</sup>, Cl<sup>-</sup>, Li⁺.", correct: false
                    },
                    {
                        text: "Thiết bị dùng để đo các thông số máu như số lượng bạch cầu, số lượng tiểu cầu hoặc giá trị nồng độ.", correct: false
                    },
                    {
                        text: "Thiết bị dùng để tách hỗn hợp hai pha rắn – lỏng hoặc lỏng – lỏng thành các phần riêng biệt.", correct: false
                    }
                ]
            },
            {
                question: "DP_MĐ_L3_002. Khi nói về những hoạt động được thực hiện ở bước 1 trong nghiên cứu vấn đề thúc đẩy thanh long ra quả trái vụ, phát biểu nào đúng, phát biểu nào sai?",

                statements: [
                    {
                        text: "Ghi ngày bắt đầu và kết thúc thắp đèn, thời gian thắp đèn mỗi đêm.", correct: false
                    },
                    {
                        text: "Chọn phương pháp xử lí.", correct: true
                    },
                    {
                        text: "Chuẩn bị bóng đèn và dây dẫn đúng kĩ thuật.", correct: true
                    },
                    {
                        text: "Lựa chọn vườn thanh long để thực nghiệm.", correct: true
                    }
                ]
            },
        ]
    },
    // Phương pháp nghiên cứu và học tập môn Sinh học
    tfPPNCHT: {
        level1: [

            {
                question: "DP_PPNCHT_L1_001. Cho các phát biểu về phương pháp làm việc trong phòng thí nghiệm, phát biểu nào đúng, phát biểu nào sai?",
                statements: [
                    {
                        text: "Phương pháp làm việc trong phòng thí nghiệm là phương pháp chủ động tác động vào đối tượng nghiên cứu và các hoạt động của đối tượng đó nhằm kiểm soát sự phát triển của chúng có chủ đích.", correct: false
                    },
                    {
                        text: "Phương pháp làm việc trong phòng thí nghiệm là phương pháp sử dụng các dụng cụ, hóa chất, quy tắc an toàn trong phòng thí nghiệm để thực hiện các thí nghiệm khoa học.", correct: true
                    },
                    {
                        text: "Phương pháp làm việc trong phòng thí nghiệm được thực hiện bằng nhiều cách khác nhau căn cứ vào tính chất riêng của các chỉ tiêu chất lượng: đo trực tiếp, phương pháp phân tích hóa trị, phương pháp tính toán(tính năng suất, hiệu quả, giá thành, tuổi thọ, hao phí nguyên liệu…).", correct: false
                    },
                    {
                        text: "Phương pháp làm việc trong phòng thí nghiệm là phương pháp sử dụng tri giác để thu thập thông tin của đối tượng được quan sát.", correct: false
                    }
                ]
            },


        ],
        level2: [
            {
                question: "DP_PPNCHT_L2_001. Cho các phát biểu về phương pháp làm việc trong phòng thí nghiệm, phát biểu nào đúng, phát biểu nào sai?",
                statements: [
                    {
                        text: "Khi thu thập dữ liệu người nghiên cứu chỉ được sử dụng một phương pháp nhất định.", correct: false
                    },
                    {
                        text: "Có thể ghi chép dữ liệu bằng nhiều cách như ghi sổ tay, máy ghi âm, video.", correct: true
                    },
                    {
                        text: "Nếu dữ liệu được ghi chép dưới dạng số liệu thì chỉ cần ghi nhận số liệu một lần để tránh sai sót.", correct: false
                    },
                    {
                        text: "Micropipette là một dụng cụ cơ bản trong nghiên cứu và học tập môn Sinh học.", correct: true
                    }
                ]
            },

        ],

        level3: [
            {
                question: "...",

                statements: [
                    {
                        text: "Thế giới sống được tổ chức theo nguyên tắc từ đơn giản đến phức tạp.", correct: false
                    },
                    {
                        text: "Các cấp độ tổ chức sống là những hệ mở và tự điều chỉnh.", correct: true
                    },
                    {
                        text: "Thế giới sống liên tục tiến hóa.", correct: true
                    },
                    {
                        text: "Tổ chức từ loại chưa có cấu tạo tế bào như virus tới các sinh vật đa bào và không ngừng tiến hóa.", correct: false
                    }
                ]
            },

        ]
    },
    tfCCDTCS: {
        level1: [

            {
                question: "DP_CCĐTCS_L1_001. Mỗi nhận sau là đúng hay sai khi nói về đặc điểm chung của thế giới sống?",
                statements: [
                    {
                        text: "Liên tục tiến hóa.", correct: true
                    },
                    {
                        text: "Là một hệ thống kín.", correct: false
                    },
                    {
                        text: "Có khả năng tự điều chỉnh.", correct: true
                    },
                    {
                        text: "Tổ chức theo nguyên tắc thứ bậc.", correct: true
                    }
                ]
            },
            {
                question: "DP_CCĐTCS_L1_002. Cho các phát biểu về đặc điểm chung của thế giới sống, phát biểu nào đúng, phát biểu nào sai?",

                statements: [
                    {
                        text: "Thế giới sống được tổ chức theo nguyên tắc từ đơn giản đến phức tạp.", correct: false
                    },
                    {
                        text: "Các cấp độ tổ chức sống là những hệ mở và tự điều chỉnh.", correct: true
                    },
                    {
                        text: "Thế giới sống liên tục tiến hóa.", correct: true
                    },
                    {
                        text: "Tổ chức từ loại chưa có cấu tạo tế bào như virus tới các sinh vật đa bào và không ngừng tiến hóa.", correct: false
                    }
                ]
            },
            {
                question: "DP_CCĐTCS_L1_003. Mỗi nhận định sau là đúng hay sai khi nói về đặc điểm chung của thế giới sống?",

                statements: [
                    {
                        text: "Liên tục tiến hoá.", correct: true
                    },
                    {
                        text: "Là một hệ thống kín.", correct: false
                    },
                    {
                        text: "Có khả năng tự điều chỉnh.", correct: true
                    },
                    {
                        text: "Tổ chức theo nguyên tắc thứ bậc.", correct: true
                    }
                ]
            },
            {
                question: "DP_CCĐTCS_L1_004. Khi nói về các cấp độ tổ chức của thế giới sống, phát biểu nào đúng, phát biểu nao sai?",

                statements: [
                    {
                        text: "Các cấp tổ chức sống có những đặc trưng cơ bản như: chuyển hóa vật chất và năng lượng, sinh trưởng và phát triển, sinh sản,…", correct: false
                    },
                    {
                        text: "Các cấp độ tổ chức sống cơ bản gồm bào quan, cơ thể, quần thể, quần xã, hệ sinh thái.", correct: true
                    },
                    {
                        text: "Các đơn vị cấu tạo nên thế giới sống gọi là cấp độ tổ chức của thế giới sống.", correct: false
                    },
                    {
                        text: "Các cấp tổ chức sống chỉ có quan hệ về chức năng.", correct: true
                    }
                ]
            },
            {
                question: "DP_CCĐTCS_L1_005. Mỗi mệnh đề sau là đúng hay sai khi nói về các cấp độ tổ chức của thế giới sống?",

                statements: [
                    {
                        text: "Tổ chức sống cao hơn mang những điểm nổi trội.", correct: false
                    },
                    {
                        text: "Các cấp tổ chức sống được tổ chức theo nguyên tắc thứ bậc.", correct: false
                    },
                    {
                        text: "Tổ chức sống cấp trên làm cơ sở hình tố chức sống cấp dưới.", correct: true
                    },
                    {
                        text: "Đặc tính nổi trội hình thành do sự tương tác giữa các bộ phận cấu thành.", correct: false
                    }
                ]
            },
        ],
        level2: [
            {
                question: "DP_CCĐTCS_L2_001. Mỗi nhận sau là đúng hay sai khi nói về ví dụ để minh chứng cho đặc điểm tổ chức sống là hệ mở?",
                statements: [
                    {
                        text: "Khi trời nóng thì người đổ mồ hôi.", correct: false
                    },
                    {
                        text: "Hệ thần kinh ở động vật được cấu tạo từ các noron.", correct: false
                    },
                    {
                        text: "Sinh vật có hoạt động sinh sản khi đủ tuổi chín sinh lí.", correct: false
                    },
                    {
                        text: "Thực vật thực hiện quá trình hô hấp lấy khí O₂ và thải khí CO₂.", correct: true
                    }
                ]
            },
            {
                question: "DP_CCĐTCS_L2_002. Mỗi nhận định sau là đúng hay sai khi nói về ví dụ để minh chứng cho đặc điểm tổ chức sống là hệ mở?",
                statements: [
                    {
                        text: "Khi trời nóng thì người đổ mồ hôi.", correct: false
                    },
                    {
                        text: "Hệ thần kinh ở động vật được cấu tạo từ các noron.", correct: false
                    },
                    {
                        text: "Sinh vật có hoạt động sinh sản khi đủ tuổi chín sinh lí.", correct: false
                    },
                    {
                        text: "Thực vật thực hiện quá trình hô hấp lấy khí O₂ và thải khí CO₂.", correct: true
                    }
                ]
            },
            {
                question: "DP_CCĐTCS_L2_003. Khi nói về lí do các cấp tổ chức của thế giới sống đều là những hệ mở thì lí do nào đúng, lí do nào sai?",
                statements: [
                    {
                        text: "Thường xuyên trao đổi chất với môi trường.", correct: true
                    },
                    {
                        text: "Có khả năng sinh sản để duy trì nòi giống.", correct: false
                    },
                    {
                        text: "Có khả năng thích nghi với môi trường.", correct: false
                    },
                    {
                        text: "Phát triển và tiến hoá không ngừng.", correct: false
                    }
                ]
            },
            {
                question: "DP_CCĐTCS_L2_004. Khi đề cập đến ví dụ nói về khả năng tự điều chỉnh của tổ chức sống, phát biểu nào đúng, phát biểu nào sai?",
                statements: [
                    {
                        text: "Cây xanh hút khí CO₂, thải khí O₂.", correct: false
                    },
                    {
                        text: "Đến độ tuổi nhất định sinh vật có khả năng sinh sản.", correct: false
                    },
                    {
                        text: "Quần thể có mật độ quá đông sẽ có hiện tượng tách đàn làm giảm số lượng cá thể.", correct: true
                    },
                    {
                        text: "Nhiều cá thể cùng loài sống chung có quan hệ chặt chẽ với nhau tạo thành quần thể.", correct: false
                    }
                ]
            },
            {
                question: "DP_CCĐTCS_L2_005. Khi nói về nguyên tắc thứ bậc của các tổ chức sống, phát biểu nào đúng, phát biểu nao sai?",
                statements: [
                    {
                        text: "Tất cả các cấp tổ chức sống được xây dựng từ cấp tế bào.", correct: false
                    },
                    {
                        text: "Các cơ thể còn non phải phục tùng các cơ thể trưởng thành.", correct: false
                    },
                    {
                        text: "Kích thước của các tổ chức sống được sắp xếp từ nhỏ đến lớn.", correct: false
                    },
                    {
                        text: "Cấp tổ chức nhỏ hơn làm nền tảng để xây dựng cấp tổ chức cao hơn.", correct: true
                    }
                ]
            },
        ],

        level3: [
            {
                question: "DP_CCĐTCS_L3_001. Khi nói về lí do các cấp tổ chức của thế giới sống đều là những hệ mở thì lí do nào đúng, lí do nào sai?",

                statements: [
                    {
                        text: "Thường xuyên trao đổi chất với môi trường.", correct: true
                    },
                    {
                        text: "Có khả năng sinh sản để duy trì nòi giống.", correct: false
                    },
                    {
                        text: "Có khả năng thích nghi với môi trường.", correct: false
                    },
                    {
                        text: "Phát triển và tiến hóa không ngừng.", correct: false
                    }
                ]
            },
            {
                question: "DP_CCĐTCS_L3_002. Một con robot cũng có khả năng di chuyển, tương tác với môi trường xung quanh, làm việc nhà, thậm chí trả lời các câu hỏi và đưa ra lời khuyên hữu ích cho các bác sĩ trong việc điểu trị bệnh. Khi nói về đặc điểm khác nhau giữa con robot với vật sống, mỗi mệnh đề sau là đúng hay sai?",

                statements: [
                    {
                        text: "Các phản ứng của chúng là các thuật toán được con người cài sẵn.", correct: true
                    },
                    {
                        text: "Không có có khả năng giao phối, sinh sản tạo ra các thế hệ sau.", correct: true
                    },
                    {
                        text: "Robot không có khả năng tự sinh sản ra các thế hệ sau.", correct: true
                    },
                    {
                        text: "Không có khả năng lớn lên, phát triển theo thời gian.", correct: true
                    }
                ]
            },
            {
                question: "DP_CCĐTCS_L3_003. Mỗi nhận định sau là đúng hay sai khi nói về lí do mà giữa sinh vật và môi trường có mối quan hệ tác động lẫn nhau?",

                statements: [
                    {
                        text: "Sinh vật có cấu tạo phức tạp.", correct: false
                    },
                    {
                        text: "Sinh vật có các bào quan phát triển.", correct: false
                    },
                    {
                        text: "Quá trình tiến hóa để thích nghi.", correct: false
                    },
                    {
                        text: "Quá trình trao đổi chất và năng lượng.", correct: true
                    }
                ]
            },
        ]
    },
    // Nguyên tố hóa học và nước

    tfCNTHHVN: {
        level1: [
            {
                question: "DP_CNTHHVN_L1_001. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Các nguyên tố hóa học chỉ tham gia cấu tạo nên các đại phân tử sinh học.", correct: false
                    },
                    {
                        text: "Có khoảng 50% số nguyên tố hóa học là thiết yếu.", correct: false
                    },
                    {
                        text: "Có hai nhóm nguyên tố chính là nguyến tố đa lượng và nguyên tố vi lượng.", correct: true
                    },
                    {
                        text: "Carbon là nguyên tố có vai trò đặc biệt quan trọng đối với tế bào.", correct: true
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DP_CNTHHVN_L2_001. Cho các phát biểu sau về học thuyết tế bào. Phát biểu nào đúng và phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Tế bào là đơn vị nhỏ nhất, đơn vị cấu trúc và đơn vị chức năng cấu tạo nên mọi cơ thể sinh vật.", correct: true
                    },
                    {
                        text: "Tế bào chỉ được sinh ra từ sự phân chia các tế bào có trước.", correct: true
                    },
                    {
                        text: "Sự sống được tiếp diễn do có sự chuyển hóa và di truyền xảy ra bên trong các tế bào.", correct: true
                    },
                    {
                        text: "Tất cả mọi sinh vật đều được cấu tạo từ nhiều tế bào.", correct: false
                    }
                ]
            },

        ],

        level3: [
            {
                question: "DP_CNTHHVN_L3_001. Mỗi phát biểu dưới đây là đúng hay sai khi nói về đặc điểm của nguyên tố vi lượng trong cơ thể sống?",

                statements: [
                    {
                        text: "Là nguyên tố mà sinh vật chỉ cần một lượng rất nhỏ.", correct: true
                    },
                    {
                        text: "Chỉ cần cho thực vật ở giai đoạn sinh trưởng.", correct: false
                    },
                    {
                        text: "Thường tham gia cấu tạo nên enzyme trong tế bào.", correct: true
                    },
                    {
                        text: "Chiếm tỉ lệ lớn hơn 0,01% khối lượng chất sống của cơ thể.", correct: false
                    }
                ]
            },
        ]
    },
    // Các đại phân tử hữu cơ
    tfCDPTHC: {
        level1: [
            {
                question: "DP_CĐPTHC_L1_001. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Carbohydrate là hợp chất hữu cơ được cấu tạo bởi các nguyên tố C, H, O.", correct: true
                    },
                    {
                        text: "Người ta dựa vào số loại đơn phân có trong phân tử để chia saccharide ra thành ba loại là đường đơn, đường đôi và đường đa.", correct: false
                    },
                    {
                        text: "Cellulose là một polysaccharide không tan trong nước.", correct: true
                    },
                    {
                        text: "Saccharose có tên gọi là đường nho.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DP_CĐPTHC_L2_001.Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Glycogen là chất dự trữ của cơ thể động vật và nấm.", correct: true
                    },
                    {
                        text: "Glucose là nguyên liệu chủ yếu cho hô hấp tế bào.", correct: true
                    },
                    {
                        text: "Lipid là nhóm chất được cấu tại từ 3 nguyên tố C, H, O được nối với nhau bằng liên kết cộng hóa trị phân cực, có tính kị nước.", correct: false
                    },
                    {
                        text: "Dầu ăn và mỡ bôi trơn có cùng thành phần nguyên tố.", correct: false
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DP_CĐPTHC_L3_001. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Chất béo rắn là loại chất béo chứa hàm lượng lớn các gốc acid béo no.", correct: true
                    },
                    {
                        text: "Chất béo chứa các gốc acid không no thường là chất lỏng ở nhiệt độ thường và được gọi là mỡ.", correct: false
                    },
                    {
                        text: "Phospholipid và steroid thuộc loại lipid phức tạp.", correct: true
                    },
                    {
                        text: "Một phân tử phospholipid có cấu tạo bao gồm 1 phân tử glycerol và 1 phân tử acid béo và 1 nhóm phosphate.", correct: false
                    }
                ]
            },
        ]
    },
    // Tế bào nhân sơ

    tfTBNS: {
        level1: [
            {
                question: "DB_TBNS_L1_001. Khi nói về đặc điểm chung của tế bào nhân sơ, nhận định nào sau đây đúng, nhận định nào sai?",
                image: null,
                statements: [
                    {
                        text: "Kích thước lớn.", correct: false
                    },
                    {
                        text: "Tỉ lệ diện tích bề mặt/ thể tích cơ thể lớn.", correct: false
                    },
                    {
                        text: "Trao đổi chất, sinh trưởng và sinh sản nhanh.", correct: true
                    },
                    {
                        text: "Chưa có nhân hoàn chỉnh(chưa có màng nhân).", correct: true
                    }
                ]
            },
        ],
        level2: [
            {
                question: "DB_TBNS_L2_001. Khi nói về chức năng của thành tế bào vi khuẩn, nhận định nào sau đây đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Lưu trữ thông tin di truyền.", correct: false
                    },
                    {
                        text: "Tổng hợp protein.", correct: false
                    },
                    {
                        text: "Bảo vệ tế bào.", correct: true
                    },
                    {
                        text: "Quy định hình dạng tế bào.", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB_TBNS_L3_001. Mỗi nhận định sau đây đúng hay sai khi nói về tế bào nhân sơ?",
                image: null,
                statements: [
                    {
                        text: "Các tế bào nhân sơ có kích thước nhỏ nên sinh trưởng, sinh sản nhanh.", correct: true
                    },
                    {
                        text: "Thành tế bào cấu tạo chủ yếu là chitin.", correct: false
                    },
                    {
                        text: "Bào quan của tế bào nhân sơ không có màng bọc.", correct: true
                    },
                    {
                        text: "Tế bào nhân sơ chưa có hệ thống nội màng, chứa có màng nhân.", correct: true
                    }
                ]
            },
        ]
    },
    // Tế bào nhân thực

    tfTBNT: {
        level1: [
            {
                question: "DB_TBNT_L1_001. Quan sát hình ảnh sau về cấu tạo của tế bào, hãy cho biết các nhận định dưới đây là <b>Đúng</b> hay <b>Sai</b>?",
                image: "/media/Grade10/TBTVdien.png",
                statements: [
                    {
                        text: "Bào quan 6 được bao bọc bởi lớp màng đơn.", correct: false
                    },
                    {
                        text: "Bào quan 3 trong tế bào thường lớn, là nơi dự trữ nước, carbohydrate, protein, được bao bọc bởi lớp màng đơn.", correct: true
                    },
                    {
                        text: "Bào quan 4 có thành phần chủ yếu là cellulose.", correct: true
                    },
                    { text: "Bào quan 2 được coi là “nhà máy năng lượng” của tế bào.", correct: false }
                ]
            },
            {
                question: "DB_TBNT_L1_002. Quan sát hình ảnh sau về cấu tạo của tế bào, hãy cho biết các nhận định dưới đây là <b>Đúng</b> hay <b>Sai</b>?",
                image: "/media/Grade10/TBTVdien.png",
                statements: [
                    {
                        text: "Bào quan 6 là trung tâm điều khiển các hoạt động của tế bào, được bao bọc bởi lớp màng đơn.", correct: false
                    },
                    {
                        text: "Bào quan 6, 1, 5 được bao bọc bởi lớp màng kép.", correct: true
                    },
                    {
                        text: "Tế bào này là tế bào nhân thực.", correct: true
                    },
                    { text: "Tế bào này có chứa vùng nhân.", correct: false }
                ]
            },
            {
                question: "DB_TBNT_L1_003. Nhận định sau đây là <b>Đúng</b> hay <b>Sai</b> về tế bào nhân thực?",

                statements: [
                    {
                        text: "Ti thể có hai lớp màng: màng ngoài gấp nếp, màng trong phẳng và nhẵn.", correct: false
                    },
                    {
                        text: "Lysosome là bào quan dạng túi, có màng đơn.", correct: true
                    },
                    {
                        text: "Màng sinh chất cho phép tất cả các chất đi vào và đi ra khỏi tế bào.", correct: false
                    },
                    {
                        text: "Ribosome là bào quan không có màng bao bọc, giữ chức năng tổng hợp protein.", correct: true
                    }
                ]
            },
            {
                question: "DB_TBNT_L1_004. Nhận định sau đây là <b>Đúng</b> hay <b>Sai</b> về tế bào nhân thực?",

                statements: [
                    {
                        text: "Ribosome có thể tồn tại tự do trong tế bào hoặc đính với lưới nội chất hạt.", correct: true
                    },
                    {
                        text: "Nhân con là cấu trúc trong nhân tế bào có vai trò chính trong việc tổng hợp protein.", correct: false
                    },
                    {
                        text: "Các tế bào gan có chứa lưới nội chất hạt phát triển mạnh chứa các enzyme tham gia vào quá trình khử độc.", correct: false
                    },
                    {
                        text: "Bên trong lục lạp có chứa hệ thống các túi dẹp, được gọi là granum, các túi này xếp chồng và nối thông nhau bằng các màng tạo nên cấu trúc thylakoid.", correct: false
                    }
                ]
            },
            {
                question: "DB_TBNT_L1_005. Nhận định sau đây là <b>Đúng</b> hay <b>Sai</b>?",

                statements: [
                    {
                        text: "Tế bào chất của tế bào nhân thực chứa nhiều bào quan phức tạp.", correct: true
                    },
                    {
                        text: "Vi khuẩn E.coli có lưới nội chất.", correct: false
                    },
                    {
                        text: "Mạng lưới nội chất trơn có đính ribosome.", correct: false
                    },
                    {
                        text: "Mạng lưới nội chất có hạt tham gia tổng hợp protein.", correct: true
                    }
                ]
            },
            {
                question: "DB_TBNT_L1_006. Nhận định sau đây là <b>Đúng</b> hay <b>Sai</b>?",

                statements: [
                    {
                        text: "Vi khuẩn E.coli không có ribosome.", correct: false
                    },
                    {
                        text: "Ribosome của vi khuẩn và tế bào động vật là hoàn toàn giống nhau về kích thước và thành phần rRNA.", correct: false
                    },
                    {
                        text: "Trên thể Golgi có đính ribosome.", correct: false
                    },
                    {
                        text: "Protein không bị phân giải trong lysosome.", correct: false
                    }
                ]
            },
            {
                question: "DB_TBNT_L1_007. Nhận định sau đây là <b>Đúng</b> hay <b>Sai</b>?",

                statements: [
                    {
                        text: "Ti thể được bao bọc bởi một lớp màng.", correct: false
                    },
                    {
                        text: "Màng ngoài và màng trong của ti thể có cấu tạo và chức năng khác nhau.", correct: true
                    },
                    {
                        text: "Ti thể có chứa DNA trần dạng vòng.", correct: true
                    },
                    {
                        text: "Bộ khung xương của tế bào được cấu tạo gồm vi sợi, vi ống và sợi trung gian.", correct: true
                    }
                ]
            },

        ],
        level2: [

            {
                question: "DB_TBNT_L2_001. Mỗi nhận định sau đúng hay sai khi nói về chức năng của bộ máy Golgi?",

                statements: [
                    {
                        text: "Tiếp nhận, biến đổi, đóng gói và phân phối các sản phẩm của tế bào.", correct: true
                    },
                    {
                        text: "Phân giải các hợp chất hữu cơ phức tạp thành chất đơn giản sinh năng lượng.", correct: false
                    },
                    {
                        text: "Tổng hợp một số polysaccharide cấu tạo nên thành tế bào thực vật.", correct: true
                    },
                    {
                        text: "Tổng hợp protein sau đó đóng gói và phân phối đến màng sinh chất.", correct: false
                    }
                ]
            },
            {
                question: "DB_TBNT_L2_002. Mỗi nhận định sau đúng hay sai khi nói về ti thể và lục lạp?",

                statements: [
                    {
                        text: "Lục lạp có chức năng quang hợp, còn ti thể đảm nhận chức năng hô hấp.", correct: true
                    },
                    {
                        text: "Ti thể có chứa DNA còn lục lạp thì không.", correct: false
                    },
                    {
                        text: "Ti thể không có hệ sắc tố, còn lục lạp có hệ sắc tố.", correct: true
                    },
                    {
                        text: "Ti thể chỉ có ở tế bào động vật.", correct: false
                    }
                ]
            },
            {
                question: "DB_TBNT_L2_003. Mỗi nhận định sau đúng hay sai khi nói về khung xương tế bào?",

                statements: [
                    {
                        text: "Tổng hợp protein và enzyme cho tế bào.", correct: false
                    },
                    {
                        text: "Tham gia vào sự vận động của tế bào.", correct: true
                    },
                    {
                        text: "Nơi neo đậu của các bào quan và enzyme.", correct: true
                    },
                    {
                        text: "Làm giá đỡ cơ học, giúp duy trì hình dạng tế bào.", correct: true
                    }
                ]
            },

        ],
        level3: [
            {
                question: "DB_TBNT_L3_001. Hai mẫu tế bào khác nhau (mẫu A và mẫu B) được phân lập từ cùng một người để xử lí phá màng tế bào. Sau đó tiến hành li tâm phân đoạn các thành phần trong từng mẫu. Kết quả thí nghiệm được thể hiện như hình dưới đây. Hãy cho biết mỗi nhận định sau đây là <b>Đúng</b> hay <b>Sai</b>?",
                image: "/media/Grade10/dothilitam.png",
                statements: [
                    {
                        text: "Tế bào B có nhu cầu sử dụng năng lượng ATP cao hơn so với tế bào A.", correct: true
                    },
                    {
                        text: "Tế bào B có nhu cầu tổng hợp protein cao hơn so với tế bào A.", correct: false
                    },
                    {
                        text: "Lysosome trong tế bào A được bao bọc bởi lớp màng đơn.", correct: true
                    },
                    { text: "Tế bào B có nhiều lông nên nó là tế bào nhân sơ.", correct: false }
                ]
            },
        ]
    },
    // Vận chuyển các chất qua màng

    tfTDC: {
        level1: [
            {
                question: "DB_VCCCQM_L1_001. Khi nghiên cứu hiện tượng thẩm thấu, người ta tiến hành đặt tế bào hồng cầu và tế bào thực vật vào 3 loại môi trường khác nhau như hình bên trái. Hãy cho biết, mỗi kết luận dưới đây là đúng hay sai?",
                image: "/media/Grade10/vcccqmtbtv.jpg",
                statements: [
                    {
                        text: "Hình (a) _ nước bên trong tế bào hồng cầu di chuyển ra bên ngoài làm tế bào mất nước và bị co lại.", correct: true
                    },
                    {
                        text: "Hình(e) và(f) giúp giải thích vì sao lá rau bị héo khi mất nước và chỉ tươi khi trương nước.", correct: false
                    },
                    {
                        text: "Nếu đặt tế bào vi khuẩn và nấm vào môi trường giống hình(c) thì chúng sẽ bị vỡ do hút nước.", correct: false
                    },
                    {
                        text: "Nếu loại bỏ thành và đặt tế bào thực vật vào môi trường giống hình(b) thì tế bào có dạng hình cầu.", correct: true
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB_VCCCQM_L2_001. Hình dưới đây mô tả tóm tắt quá trình tổng hợp, hoàn thiện và vận chuyển protein ở tế bào nhân thực. Mỗi nhận định sau đây là <b>Đúng</b> hay <b>Sai</b> về thí nghiệm này?",
                image: "/media/Grade10/thinghiemtrung.png",
                statements: [
                    {
                        text: "Ở cốc 1, sau 24 giờ ngâm giấm rồi ngâm NaCl thì khối lượng quả trứng tăng 4,7g/giờ.", correct: true
                    },
                    {
                        text: "Ở cốc 2, quả trứng được ngâm trong dung dịch ưu trương nên muối di chuyển vào trong.", correct: false
                    },
                    {
                        text: "Ở cốc 3, nước đã di chuyển từ dung dịch NaCl vào quả trứng.", correct: true
                    },
                    { text: "Ở cốc 4, khối lượng quả trứng giảm do nước thẩm thấu qua màng vỏ ra bên ngoài.", correct: true }
                ]
            },
            {
                question: "DB_VCCCQM_L2_002. Hình dưới đây mô tả 3 hình thức vận chuyển các chất qua màng tế bào, kí hiệu là a, b, c. Mỗi nhận định sau đây là <b>Đúng</b> hay <b>Sai</b> về quá trình này?",
                image: "/media/Grade10/cachtvc.png",
                statements: [
                    {
                        text: "hình thức a, b là vận chuyển chủ động có sử dụng năng lượng ATP.", correct: false
                    },
                    {
                        text: "hình thức c là khuếch tán đơn giản qua lớp phospholipid kép.", correct: true
                    },
                    {
                        text: "hình thức b, c là vận chuyển không tiêu tốn năng lượng của tế bào.", correct: true
                    },
                    {
                        text: "Cả ba hình thức vận chuyển trên đều dựa trên sự khếch tán của các chất từ nơi có nồng độ cao đến nơi có nồng độ thấp.", correct: false
                    }
                ]
            },
            {
                question: "DB_VCCCQM_L2_003. Khi nói về các phương thức vận chuyển các chất tan vào trong màng tế bào, nhận định sau đây đúng hay sai?",

                statements: [
                    {
                        text: "Khuếch tán gián tiếp qua lớp kép phospholipid.", correct: false
                    },
                    {
                        text: "Nhờ sự biến dạng của màng tế bào.", correct: true
                    },
                    {
                        text: "Khuếch tán qua kênh protein xuyên màng.", correct: true
                    },
                    {
                        text: "Nhờ kênh protein đặc hiệu và tiêu hao ATP.", correct: true
                    }
                ]
            },
            {
                question: "DB_VCCCQM_L2_004. Khi nói về các hoạt động diễn ra trong tế bào có sử dụng năng lượng ATP, nhận định sau đây đúng hay sai?",

                statements: [
                    {
                        text: "Tổng hợp các chất cần thiết diễn ra trong tế bào.", correct: true
                    },
                    {
                        text: "Vận chuyển chủ động các chất qua màng tế bào.", correct: true
                    },
                    {
                        text: "Glucose khuếch tán qua màng tế bào.", correct: false
                    },
                    {
                        text: "Nước thẩm thấu vào tế bào khi tế bào ngập trong dung dịch nhược trương.", correct: false
                    }
                ]
            },
        ],
        level3: [
            {
                question: "<p>DB_VCCCQM_L3_001. Để nghiên cứu ảnh hưởng của nồng độ muối đến khối lượng của quả trứng gà, một thí nghiệm được tiến hành như sau:</p><p> (1) Ngâm ngập 4 quả trứng gà trong 24 giờ với giấm ăn(một loại acid yếu) để hòa tan lớp vỏ cứng.</p><p> (2) Vớt trứng ra, dùng khăn giấy lau khô, cân khối lượng từng quả trứng và ghi lại.</p><p>(3) Chuẩn bị 4 cốc, mỗi cốc có chứa 200 mL dung dịch NaCl với nồng độ khác nhau, đặt vào mỗi cốc 1 quả trứng và ngâm trong 1 giờ.</p><p>(4) Vớt trứng ra, dùng khăn giấy lau khô, cân khối lượng từng quả trứng và ghi lại. Kết quả thí nghiệm được thể hiện ở bảng dưới đây.</p><p>Mỗi nhận định sau đây là <b>Đúng</b> hay <b>Sai</b> về quá trình này?</p>",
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
        ]
    },
    // Truyền tin tế bào

    tfTTTB: {
        level1: [
            {
                question: "DB_TTTB_L1_001. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Giúp các tế bào đáp ứng lại với các kích thích của môi trường ngoại bào.", correct: true
                    },
                    {
                        text: "Giúp các tế bào truyền đạt, sao chép thông tin di truyền.", correct: false
                    },
                    {
                        text: "Giúp các tế bào trao đổi thông tin qua lại với nhau.", correct: true
                    },
                    {
                        text: "Giúp tế bào nhân lên, thay thế các tế bào bị thương, già chết.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB_TTTB_L2_001. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Tế bào tiếp nhận tín hiệu bằng các protein thụ thể trê màng tế bào.", correct: false
                    },
                    {
                        text: "Trong quá trình truyền thông tin giữa các tế bào, phân tử tín hiệu làm biến đổi hình dạng của thụ thể ở giai đoạn đáp ứng.", correct: false
                    },
                    {
                        text: "Sự truyền tín hiệu bên trong tế bào là sự chuyển đổi tín hiệu giữa các phân tử trong con đường truyền tin tế bào.", correct: true
                    },
                    {
                        text: "Theo hình thức cho - nhận, trong đó một tế bào tiết ra phân tử truyền tin và liên kết trực tiếp với thụ thể của tế bào khác.", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB_TTTB_L3_001. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Con đường truyền tin của phân tử gồm các bước chính: Tiếp nhận → Truyền tin → Đáp ứng.", correct: true
                    },
                    {
                        text: "Quá trình ở đó tín hiệu trên bề mặt tế bào được chuyển thành dạng thông tin hóa học.", correct: true
                    },
                    {
                        text: "Chất truyền tin gồm 2 loại chính đó là hormone và nước.", correct: false
                    },
                    {
                        text: "Chất truyền tin là các chất hoá học liên kết giữa các tế bào làm nhiệm vụ  mà đích của chúng là các tế bào liền kề.", correct: false
                    }
                ]
            },
        ]
    },
    // Chuyển hóa vật chất và năng lượng

    tfKQCHVCVNL: {
        level1: [
            {
                question: "DB_KQCHVCVNL_L1_001. Cho vào cốc mỏ 1ml nước bọt, 19ml nước cất. Lắc đều để tạo dung dịch nước bọt 1/20. Lấy 5 ống nghiệm lần lượt cho vào mỗi ống 1ml hồ tinh bột 1% và 0, 5ml dung dịch nước bọt 1/20. Để các ống nghiệm ở trên nhiệt độ thường hoặc đun cách thủy 37 độ. Tiến hành phản ứng với dung dịch Iodine như trong bảng dưới đây.Các nhận định rút ra từ thí nghiệm là đúng hay sai?",
                image: "/media/Grade10/thenzyme.png",
                statements: [
                    {
                        text: "Ở ống 1: sau thời gian đun cách nhiệt 1 phút, enzyme đã thủy phân hết hồ tinh bột, nên khi cho Iodine vào dung dịch có màu xanh tím đậm.", correct: false
                    },
                    {
                        text: "Ở ống 2, 3, 4 có màu nhạt dần do enzyme bị phân giải theo thời gian, lượng hồ tinh bột mất dần.", correct: true
                    },
                    {
                        text: "Ở ống 5: sau thời gian đun cách thủy 20 phút, lượng hồ tinh bột đã bị enzyme thủy phân hết tạo thành các dextrin và maltose.Vì vậy, ống nghiệm có màu vàng nhạt.", correct: true
                    },
                    { text: "Thời gian phản ứng tỉ lệ nghịch với lượng hồ tinh bột bị phân giải bởi enzyme amylase.", correct: false }
                ]
            },

        ],
        level2: [
            {
                question: "DB_KQCHVCVNL_L2_001. Mỗi nhận định dưới đây là đúng hay sai khi nói về ATP?",
                image: null,
                statements: [
                    {
                        text: "Liên kết P - P trong phân tử ATP là liên kết cao năng.", correct: true
                    },
                    {
                        text: "Năng lượng tích trữ trong các phân tử ATP là nhiệt năng.", correct: false
                    },
                    {
                        text: "Phân tử ATP có cấu tạo gồm: adenine, đường ribose và hai nhóm phosphate.", correct: false
                    },
                    {
                        text: "ATP là đồng tiền năng lượng tế bào.", correct: true
                    }
                ]
            },
            {
                question: "DB_KQCHVCVNL_L2_002. Mỗi nhận định dưới đây là đúng hay sai khi nói về enzyme?",
                image: null,
                statements: [
                    {
                        text: "Bản chất enzyme là protein hoặc protein kết hợp với các chất khác không phải là protein.", correct: false
                    },
                    {
                        text: "Enzyme là thành phần không thể thiếu trong sản phẩm của phản ứng sinh hóa mà nó xúc tác.", correct: true
                    },
                    {
                        text: "Enzyme làm tăng tốc độ phản ứng và sẽ bị phân hủy sau khi tham gia phản ứng.", correct: false
                    },
                    {
                        text: "Ở động vật và thực vật, enzyme do các tuyến tiết ra.", correct: true
                    }
                ]
            },

        ],
        level3: [

            {
                question: "...",
                image: "/media/Grade10/btquanghop.png",
                statements: [
                    {
                        text: "Pha (1) thực hiện nhờ hệ sắc tố quang hợp và chuỗi chuyền elctron quan hợp nằm xoang thylakoid.", correct: false
                    },
                    {
                        text: "Pha (2) diễn ra ở chất nền, oxi hóa CO₂ thành C6H12O6 nhờ ATP, NADPH.", correct: false
                    },
                    {
                        text: "Phân tử (5) sau khi được hình thành phải qua 4 lớp màng để ra khỏi tế bào thực vật.", correct: true
                    },
                    {
                        text: "Trong một thí nghiệm, một cây được cung cấp chất X có chứa đồng vị <sup>18</sup>O và các đồng vị này có mặt trong phân tử glucose. X có thể là phân tử (4).", correct: true
                    }
                ]
            },
        ]
    },
    // Chuyển hóa vật chất và năng lượng

    tfQTCHVCVNL: {
        level1: [
            {
                question: "DB_CHVCVNL_L1_001. Mỗi nhận định sau là đúng hay sai khi nói về đặc điểm của quá trình trao đổi chất và năng lượng ở cấp độ cơ thể?",

                statements: [
                    {
                        text: "Đây là chuỗi các phản ứng enzyme trong tế bào.", correct: false
                    },
                    {
                        text: "Xảy ra trong cơ thể, trong các hệ cơ quan trong cơ thể.", correct: true
                    },
                    {
                        text: "Biểu hiện ở mối quan hệ giữa các sinh vật trong chuỗi, lưới thức ăn.", correct: false
                    },
                    {
                        text: "Biểu hiện ở mối quan hệ giữa các cá thể cùng loài trong kiếm ăn, sinh sản, tự vệ,…", correct: false
                    }
                ]
            },

        ],
        level2: [

            {
                question: "DB_CHVCVNL_L2_001. Mỗi nhận định sau đây là đúng hay sai khi nói về vai trò của quang hợp?",
                image: null,
                statements: [
                    {
                        text: "Tổng hợp các chất và tích lũy năng lượng.", correct: true
                    },
                    {
                        text: "Chỉ đều hòa hàm lượng O₂ trong khí quyển.", correct: false
                    },
                    {
                        text: "Cung cấp nguồn dinh dưỡng nuôi sống gần như toàn bôh sinh giới.", correct: true
                    },
                    {
                        text: "Cung cấp nguồn nguyên liệu cho sản xuất công nghiệp, xây dựng và y học.", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB_CHVCVNL_L3_001. Mỗi nhận định sau đây là đúng hay sai khi nói về vai trò của quá trình tổng hợp các chất trong tế bào động vật?",

                statements: [
                    {
                        text: "Tích lũy năng lượng cho tế bào và cơ thể.", correct: true
                    },
                    {
                        text: "Cung cấp nguyên liệu cấu tạo nên tế bào và cơ thể sống.", correct: true
                    },
                    {
                        text: "Giải phóng năng lượng cung cấp cho các hoạt động sống.", correct: false
                    },
                    {
                        text: "Giải phóng oxygen cung cấp cho các quá trình sinh năng lượng ATP.", correct: false
                    }
                ]
            },
            {
                question: "DB_CHVCVNL_L3_002. Quá trình quang hợp ở thực vật là quá trình oxy hóa - khử gồm 2 pha và được thực hiện bởi bào quan lục lạp theo sơ đồ trong hình. Mỗi nhận định dưới đây là đúng hay sai?",
                image: "/media/Grade10/btquanghop.png",
                statements: [
                    {
                        text: "Pha (1) thực hiện nhờ hệ sắc tố quang hợp và chuỗi chuyền elctron quan hợp nằm xoang thylakoid.", correct: false
                    },
                    {
                        text: "Pha (2) diễn ra ở chất nền, oxi hóa CO₂ thành C6H12O6 nhờ ATP, NADPH.", correct: false
                    },
                    {
                        text: "Phân tử (5) sau khi được hình thành phải qua 4 lớp màng để ra khỏi tế bào thực vật.", correct: true
                    },
                    {
                        text: "Trong một thí nghiệm, một cây được cung cấp chất X có chứa đồng vị <sup>18</sup>O và các đồng vị này có mặt trong phân tử glucose. X có thể là phân tử (4).", correct: true
                    }
                ]
            },
        ]
    },
    // Chu kì tế bào và nguyên phân

    tfCKTBVNP: {
        level1: [
            {
                question: "DB_CKTBVNP_L1_001.... ",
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

        ],
        level2: [
            {
                question: "DB_CKTBVNP_L2_001. ...",
                image: null,
                statements: [
                    {
                        text: "Allele A và A1 có thể có số lượng nucleotide bằng nhau hoặc hơn kém nhau một nucleotide.", correct: true
                    },
                    {
                        text: "Nếu phân tử protein do allele A1 mã hóa có chức năng bị thay đổi thì có thể mang allele A1 là thể đột biến.", correct: false
                    },
                    {
                        text: "Nếu allele A và A1 có số nucleotide bằng nhau thì chuỗi polypeptide do hai allele này mã hóa có thể có số amino acid khác nhau.", correct: false
                    },
                    { text: "Nếu allele A1 là gene trội so với allele A thì thể đột biến có kiểu gene AA.", correct: true }
                ]
            },
        ],
        level3: [
            {
                question: "DB_CKTBVNP_L3_001. Mỗi nhận định sau là đúng hay sai khi nói về ý nghĩa của nguyên phân đối với sinh vật nhân thực đa bào?",
                image: null,
                statements: [
                    {
                        text: "Là cơ sở sinh sản vô tính.", correct: true
                    },
                    {
                        text: "Tạo nên sự đa dạng di truyền.", correct: false
                    },
                    {
                        text: "Giúp ổn định bộ nhiễm sắc thể qua các thế hệ.", correct: true
                    },
                    {
                        text: "Giúp thay thế các tế bào già, sai hỏng.", correct: true
                    }
                ]
            },
        ]
    },

    // Quá trình giảm phân

    tfQTGP: {
        level1: [
            {
                question: "DB_GP_L1_001. Mỗi nhận định dưới đây là đúng hay sai khi nói về sự giống nhau giữa kì sau I và kì sau II của quá trình giảm phân?",

                statements: [
                    {
                        text: "Các NST đều ở trạng thái đơn.", correct: false
                    },
                    {
                        text: "Các NST đều ở trạng thái kép.", correct: false
                    },
                    {
                        text: "Có sự dãn xoắn của các NST.", correct: false
                    },
                    {
                        text: "Có sự phân li các NST về hai cực của tế bào.", correct: true
                    }
                ]
            },
            {
                question: "DB_GP_L1_002. Khi nói về điểm khác nhau giữa kì giữa của nguyên phân và kì giữa I của giảm phân, phát biểu nào đúng, phát biểu nào sai?",

                statements: [
                    {
                        text: "Thoi phân bào từ mỗi cực chỉ đính vào tâm động của một NST kép của cặp NST kép tương đồng.", correct: true
                    },
                    {
                        text: "Các cặp nhiễm sắc thể kép tương đồng tập trung hình thành 2 hàng ở mặt phẳng xích đạo.", correct: true
                    },
                    {
                        text: "Thoi phân bào được hình thành, màng nhân tiêu biến.", correct: false
                    },
                    {
                        text: "Các nhiễm sắc thể kép co xoắn cực đại.", correct: false
                    }
                ]
            },
            {
                question: "DB_GP_L1_003. Mỗi nhận định sau là đúng hay sai khi nói về tế bào?",

                statements: [
                    {
                        text: "Tế bào là nơi diễn ra mọi hoạt động sống.", correct: true
                    },
                    {
                        text: "Tế bào chỉ được sinh ra bằng cách phân chia tế bào.", correct: true
                    },
                    {
                        text: "Tế bào có một hình thức phân chia duy nhất là nguyên phân.", correct: false
                    },
                    {
                        text: "Tế bào có khả năng trao đổi chất theo phương thức đồng hóa và dị hóa.", correct: true
                    }
                ]
            },
        ],
        level2: [
            {
                question: "DB_GP_L2_001. Khi nói về giảm phân, phát biểu nào đúng phát biểu nào sai?",

                statements: [
                    {
                        text: "Tất cả mọi tế bào đều có thể tiến hành giảm phân.", correct: false
                    },
                    {
                        text: "Quá trình giảm phân luôn tạo ra tế bào con có bộ NST đơn bội.", correct: false
                    },
                    {
                        text: "Sự phân bào giảm phân luôn dẫn tới quá trình tạo giao tử.", correct: false
                    },
                    {
                        text: "Từ 1 tế bào 2n qua giảm phân bình thường sẽ tạo ra bốn tế bào n.", correct: true
                    }
                ]
            },
            {
                question: "DB_GP_L2_002. Mỗi nhận định sau là đúng hay sai khi nói về lí do của sự đa dạng di truyền sinh sản hữu tính?",

                statements: [
                    {
                        text: "Sự phân li độc lập và tổ hợp tự do của các nhiễm sắc thể trong giảm phân và thụ tinh.", correct: true
                    },
                    {
                        text: "Sự phân li đồng đều của các nhiễm sắc thể trong nguyên phân và giảm phân.", correct: false
                    },
                    {
                        text: "Sự duy trì ổn định bộ nhiễm sắc thể lưỡng bội trong quá trình nguyên phân.", correct: false
                    },
                    {
                        text: "Sự trao đổi chéo các đoạn chromatid của cặp nhiễm sắc thể tương đồng.", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB_GP_L3_001. Phát biểu sau đây là đúng hay sai khi nói về giảm phân?",

                statements: [
                    {
                        text: "Giai đoạn thực chất làm giảm đi một nửa số lượng NST ở các tế bào con là giảm phân I.", correct: true
                    },
                    {
                        text: "Trong giảm phân có 2 lần nhân đôi NST ở hai kì trung gian.", correct: false
                    },
                    {
                        text: "Giảm phân sinh ra các tế bào con có số lượng NST giảm đi một nửa so với tế bào mẹ.", correct: true
                    },
                    {
                        text: "Bốn tế bào con được sinh ra đều có n NST giống nhau về cấu trúc.", correct: false
                    }
                ]
            },
        ]
    },
    // Công nghệ tế bào

    tfCNTB: {
        level1: [
            {
                question: "DB_CNTB_L1_001. Khi nói về thành tựu do ứng dụng của công nghệ tế bào, mỗi nhận định sau đây là đúng hay sai?",

                statements: [
                    {
                        text: "Tạo giống dâu tằm tam bội có năng suất tăng cao hơn so với dạng lưỡng bội bình thường.", correct: false
                    },
                    {
                        text: "Tạo ra nhiều cá thể từ một phôi ban đầu.", correct: true
                    },
                    {
                        text: "Nhân nhanh các giống cây quý hiếm đồng nhất về kiểu gene.", correct: true
                    },
                    {
                        text: "Tạo ra giống Táo má hồng từ Táo Gia Lộc.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB_CNTB_L2_001. Cừu Dolly (05/07/1996) là động vật có vú đầu tiên được nhân bản vô tính trên thế giới. Mỗi nhận định dưới đây là đúng hay sai?",
                image: "/media/Grade10/cuubt.png",
                statements: [
                    {
                        text: "Cừu (S) là cừu Dolly và tế bào Y là tế bào soma.", correct: false
                    },
                    {
                        text: "Sản phẩm của bước 5 là hợp tử.", correct: true
                    },
                    {
                        text: "Bước 7 là chuyển gene vào cừu cái mang thai hộ.", correct: false
                    },
                    {
                        text: "Tế bào X là tế bào tuyến vú.", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB_CNTB_L3_001. Mỗi nhận định sau là đúng hay sai khi nói về ý nghĩa của việc ứng dụng nhân giống vô tính trong ống nghiệm ở cây trồng?",
                image: "/media/Grade10/ngvtton.png",
                statements: [
                    {
                        text: "Giúp tạo ra giống có nhiều ưu điểm như sạch nấm bệnh, đồng đều về đặc tính của giống gốc.", correct: true
                    },
                    {
                        text: "Giúp bảo tồn một số nguồn gene thực vật quý hiếm có nguy cơ tuyệt chủng.", correct: true
                    },
                    {
                        text: "Giúp nhân nhanh giống cây trồng đáp ứng yêu cầu của sản xuất.", correct: true
                    },
                    {
                        text: "Giúp tạo ra nhiều biến dị tốt.", correct: false
                    }
                ]
            },
        ]
    },
    // Đa dạng và PPNC VSV
    tfDDPPNCVSV: {
        level1: [
            {
                question: "DB_ĐDVPPNCVSV_L1_001. Mỗi phát biểu dưới đây là đúng hay sai khi nói về đặc điểm đặc trưng chung của vi sinh vật?",
                image: null,
                statements: [
                    {
                        text: "Tốc độ trao đổi chất nhanh.", correct: true
                    },
                    {
                        text: "Sinh trưởng và sinh sản nhanh hơn thực vật và động vật.", correct: true
                    },
                    {
                        text: "Cấu tạo cơ thể phức tạp.", correct: false
                    },
                    {
                        text: "Tốc độ trao đổi chất chậm.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB_ĐDVPPNCVSV_L2_001. ...",
                image: null,
                statements: [
                    {
                        text: "Vi khuẩn Nitrate hóa.", correct: true
                    },
                    {
                        text: "Vi khuẩn lam.", correct: false
                    },
                    {
                        text: "Trùng roi.", correct: false
                    },
                    {
                        text: "Vi khuẩn oxy hóa hydrogen.", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB_ĐDVPPNCVSV_L3_001. Mỗi phát biểu dưới đây là đúng hay sai khi nói về đặc điểm của vi sinh vật?",

                statements: [
                    {
                        text: "Có kích thước lớn.", correct: false
                    },
                    {
                        text: "Có tỉ lệ S/V lớn.", correct: true
                    },
                    {
                        text: "Đều có khả năng tự dưỡng.", correct: false
                    },
                    {
                        text: "Sinh trưởng nhanh.", correct: true
                    }
                ]
            },
        ]
    },
    // Sinh trưởng và sinh sản VSV
    tfSTSSVSV: {
        level1: [

            {
                question: "DB_STSSVSV_L1_001. Khi nói về sinh sản ở vi sinh vật, mỗi phát biểu sau đây là Đúng hay Sai?",

                statements: [
                    {
                        text: "Phân đôi là hình thức sinh sản phổ biến ở vi khuẩn.", correct: true
                    },
                    {
                        text: "Nảy chồi là hình thức sinh sản có ở cả vi sinh vật nhân sơ và nhân thực.", correct: false
                    },
                    {
                        text: "Một số nguyên sinh vật có cả 2 hình thức sinh sản vô tính và hữu tính.", correct: true
                    },
                    { text: "Bản chất của quá trình sinh sản vô tính ở vi sinh vật là quá trình nguyên phân.", correct: true }
                ]
            },

        ],
        level2: [
            {
                question: "DB_STVSSOVSV_L2_001. Các nhận định dưới đây về quần thể vi sinh vật là đúng hay sai?",
                image: null,
                statements: [
                    {
                        text: "Ở vi sinh vật, protein được tổng hợp bằng cách kết hợp giữa glycerol và acid béo.", correct: false
                    },
                    {
                        text: "Phân đôi là hình thức sinh sản của vi sinh vật, trong đó một tế bào mẹ phân chia thành hai tế bào con giống nhau.", correct: true
                    },
                    {
                        text: "Vi sinh vật có kích thước nhỏ, ưu thế của đặc điểm này là giúp vi sinh vật chuyển hóa các chất, sinh trưởng và sinh sản nhanh.", correct: true
                    },
                    {
                        text: "Trong môi trường nuôi cấy không liên tục quần thể vi sinh vật không trải qua pha suy vong.", correct: false
                    }
                ]
            },

        ],
        level3: [
            {
                question: "...",

                statements: [
                    {
                        text: "Mối quan hệ sinh thái giữa loài chim và loài chuột là cạnh tranh khác loài.", correct: false
                    },
                    {
                        text: "Mèo rừng là loài chủ chốt trong quần xã.", correct: true
                    },
                    {
                        text: "Trong thí nghiệm 1, tổng số cá thể của quần xã đạt giá trị cao nhất khi quần xã đạt trạng thái ổn định.", correct: false
                    },
                    {
                        text: "Kết quả nghiên cứu cho thấy việc loại bỏ một loài có thể xác định được vai trò sinh thái của loài đó trong quần xã.", correct: true
                    }
                ]
            },
        ]
    },
    // Vai trò và ứng dụng của VSV
    tfVTUDVSV: {
        level1: [
            {
                question: "DB_VTVUDVSV_L1_001. Khi nói về quá trình sản xuất tương, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Quá trình sản xuất tương gồm 4 giai đoạn.", correct: false
                    },
                    {
                        text: "Cần bổ sung các loại mốc đen, xanh, hồng vào xôi nếp sau khi để nguội.", correct: false
                    },
                    {
                        text: "Trong giai đoạn ủ tương nên cho thêm muối ăn để tương không bị thối.", correct: true
                    },
                    {
                        text: "Loại nấm mốc thường được sử dụng để sản xuất tương là <em>Aspergillus oryzae</em>.", correct: true
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB_VTVUDVSV_L2_001. Khi nói về vai trò của mốc vàng hoa cau <em>Aspergillus oryzae</em> trong sản xuất tương, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Tạo ra enzyme để thủy phân tinh bột và protein có trong đậu tương.", correct: true
                    },
                    {
                        text: "Làm cho tương có màu vàng như màu của nấm mốc.", correct: false
                    },
                    {
                        text: "Tạo độ pH thấp làm tương không bị thối.", correct: false
                    },
                    {
                        text: "Lên men tạo vị chua cho tương.", correct: false
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB_VTVUDVSV_L3_001. Mỗi nhận định sau là đúng hay sai khi nói về cơ sở khoa học sản xuất pho mát (fromage/cheese)?",
                statements: [
                    {
                        text: "Vi khuẩn lactic lên men lactose làm đông tụ sữa.", correct: true
                    },
                    {
                        text: "Enzyme rennin lên men casein làm protein đông vón.", correct: false
                    },
                    {
                        text: "Enzyme rennin thủy phân casein làm protein đông vón.", correct: true
                    },
                    {
                        text: "Vi khuẩn lactic lên men protein trong sữa làm đông tụ sữa.", correct: false
                    }
                ]
            },
        ]
    },
    // Thực hành về VSV
    tfTHVSV: {
        level1: [
            {
                question: "DB_THVSV_L1_001. ...",
                image: null,
                statements: [
                    {
                        text: "Quá trình sản xuất tương gồm 4 giai đoạn.", correct: false
                    },
                    {
                        text: "Cần bổ sung các loại mốc đen, xanh, hồng vào xôi nếp sau khi để nguội.", correct: false
                    },
                    {
                        text: "Trong giai đoạn ủ tương nên cho thêm muối ăn để tương không bị thối.", correct: true
                    },
                    {
                        text: "Loại nấm mốc thường được sử dụng để sản xuất tương là <em>Aspergillus oryzae</em>.", correct: true
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB_THVSV_L2_001. ...",
                image: null,
                statements: [
                    {
                        text: "Tạo ra enzyme để thủy phân tinh bột và protein có trong đậu tương.", correct: true
                    },
                    {
                        text: "Làm cho tương có màu vàng như màu của nấm mốc.", correct: false
                    },
                    {
                        text: "Tạo độ pH thấp làm tương không bị thối.", correct: false
                    },
                    {
                        text: "Lên men tạo vị chua cho tương.", correct: false
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB_THVSV_L3_001. ...",
                statements: [
                    {
                        text: "Vi khuẩn lactic lên men lactose làm đông tụ sữa.", correct: true
                    },
                    {
                        text: "Enzyme rennin lên men casein làm protein đông vón.", correct: false
                    },
                    {
                        text: "Enzyme rennin thủy phân casein làm protein đông vón.", correct: true
                    },
                    {
                        text: "Vi khuẩn lactic lên men protein trong sữa làm đông tụ sữa.", correct: false
                    }
                ]
            },
        ]
    },
    // Khái quát về virus
    tfKQVR: {
        level1: [
            {
                question: "...",
                image: null,
                statements: [
                    {
                        text: "Quá trình sản xuất tương gồm 4 giai đoạn.", correct: false
                    },
                    {
                        text: "Cần bổ sung các loại mốc đen, xanh, hồng vào xôi nếp sau khi để nguội.", correct: false
                    },
                    {
                        text: "Trong giai đoạn ủ tương nên cho thêm muối ăn để tương không bị thối.", correct: true
                    },
                    {
                        text: "Loại nấm mốc thường được sử dụng để sản xuất tương là <em>Aspergillus oryzae</em>.", correct: true
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB_KQVR_L2_002. Hình sau đây là một ví dụ về quá trình nhân lên của virus trong tế bào chủ, cho biết mỗi nhận định sau đây là đúng hay sai khi nói về quá trình này?",
                image: "/media/Grade10/ctnhanlenvr.png",
                statements: [
                    {
                        text: "Virus trong hình là thể thực khuẩn.", correct: true
                    },
                    {
                        text: "Hình ảnh trên mô tả chu kì tiềm tan ở virus.", correct: false
                    },
                    {
                        text: "Giai đoạn 2 là giai đoạn xâm nhập, trong giai đoạn này tất cả các bộ phận của virus được đưa vào trong tế bào vật chủ.", correct: false
                    },
                    {
                        text: "Giai đoạn 3 là giai đoạn tổng hợp các bộ phận của virus.", correct: true
                    }
                ]
            },
        ],
        level3: [
            {
                question: "...",
                statements: [
                    {
                        text: "Vi khuẩn lactic lên men lactose làm đông tụ sữa.", correct: true
                    },
                    {
                        text: "Enzyme rennin lên men casein làm protein đông vón.", correct: false
                    },
                    {
                        text: "Enzyme rennin thủy phân casein làm protein đông vón.", correct: true
                    },
                    {
                        text: "Vi khuẩn lactic lên men protein trong sữa làm đông tụ sữa.", correct: false
                    }
                ]
            },
        ]
    },

    // Virus

    tfVR: {
        level1: [
            {
                question: "DB_VR_L1_001. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Virus viêm gan A, B, C lây chủ yếu qua đường hô hấp.", correct: false
                    },
                    {
                        text: "Con đường qua nhau thai là con đường lây lan bằng phương thức truyền dọc đối với người và động vật.", correct: true
                    },
                    {
                        text: "Vector truyền bệnh lùn xoắn lá ở lúa là ốc.", correct: false
                    },
                    {
                        text: "Vector gây bệnh vàng xoăn lá cà chua là ong.", correct: false
                    }
                ]
            },

        ],
        level2: [
            {
                question: "DB_VR_L2_001. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Virus có khả năng gây bệnh rất nhanh.", correct: true
                    },
                    {
                        text: "Có hai phương thức chính lây truyền bệnh do virus ở người, động vật, thực vật, ...", correct: true
                    },
                    {
                        text: "Virus lây lan qua đường tiêu hóa gồm: viêm gan A, B, C, ...", correct: true
                    },
                    {
                        text: "Bệnh viêm phổi do virus gây ra là chủ yếu.", correct: false
                    }
                ]
            },
        ],
        level3: [
            {
                question: "DB_VR_L3_001. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Phage kí sinh ở E.coli là loại virus thuộc nhóm virus kí sinh ở người và động vật.", correct: false
                    },
                    {
                        text: "Virus kí sinh ở thực vật lan sang các tế bào khác thông qua cấu trúc cầu sinh chất.", correct: true
                    },
                    {
                        text: "Bệnh đốm trắng ở tôm không lây qua con đường từ tôm mẹ sang con.", correct: true
                    },
                    {
                        text: "Peroxisome là hạt có mặt trong các tế bào nhân thực hiếu khí, có vật chất di truyền riêng.", correct: false
                    }
                ]
            },
            {
                question: "DB_VR_L3_002 [30-4-03]. Cho các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
                image: null,
                statements: [
                    {
                        text: "Giảm phân là sự phân bào làm giảm số lượng nhiễm sắc thể xảy ra ở giảm phân II.", correct: false
                    },
                    {
                        text: "Hiện tượng thực bào thường thấy ở vi khuẩn.", correct: false
                    },
                    {
                        text: "Trong suốt quá trình nhiễm phage (thực khuẩn thể) đến giai đoạn tổng hợp tất cả các thành phần của phage, người ta không tìm thấy phage trong tế bào vi khuẩn.", correct: true
                    },
                    {
                        text: "Lang ben là bệnh do virus gây ra.", correct: false
                    }
                ]
            },
        ]
    },

    // Mở đầu

    saMD: {
        level1: [
            {
                question: "TB_MĐ_L1_001. Sinh học nghiên cứu bao nhiêu đối tượng trong số các đối tượng sau: đồ dùng học tập, vi khuẩn, quần áo, nấm, động vật, thực vật, địa hình, con người?",
                answer: "5"
            },
            {
                question: "TB_MĐ_L1_002. Có bao nhiêu loại kính hiển vi?",
                answer: "2"
            },

            
        ],
        level2: [
            {
                question: "TB_MĐ_L2_001. Cấu tạo cơ bản của tế bào gồm có mấy thành phần chính?",
                answer: "3"
            },

            {
                question: "TB_MĐ_L2_002. Tại sao phẩm chất trung thực rất quan trọng trong nghiên cứu khoa học? Cho ví dụ.",
                answer: "Trong nghiên cứu khoa học, người nghiên cứu cần có phẩm chất trung thực để đảm bảo kết quả nghiên cứu chính xác và khách quan, không làm giả số liệu để tránh sai lệch kết quả nghiên cứu; đảm bảo quyền lợi và quyền tác giả của người khác bằng việc không sao chép phương pháp hay kết quả nghiên cứu của người khác; đảm bảo được tính chính xác của các kiến thức khoa học cũng như đảm bảo được niềm tin của cộng đồng đối với kết quả nghiên cứu."
            },
        ],
        level3: [
            {
                question: "TB_MĐ_L3_001. Trong số các trang bị sau, có bao nhiêu trang bị cá nhân cần thiết khi làm việc trong phòng thí nghiệm: ủng, áo choàng, cuốc, găng tay, sẻng, kính bảo hộ, mặt nạ.",
                answer: "4"
            },

            {
                question: "TB_MĐ_L3_002. Để hỗ trợ cho việc điều tra các vụ án hình sự, các nhà pháp y có thể sử dụng phương pháp nghiên cứu nào? Cho ví dụ.",
                answer: "Các nhà pháp y có thể sử dụng phương pháp quan sát hoặc phương pháp làm việc trong phòng thí nghiệm.\nVí dụ: Phương pháp quan sát: khám nghiệm tử thi thể xác định các vết thương, quan sát các vật chứng ở hiện trường, ...; Phương pháp làm việc trong phòng thí nghiệm: xét nghiệm DNA từ mẫu máu, tóc, ...từ hiện trường hoặc trên hung khí gây án, ..."
            },
            
        ],
        level4: [
            {
                "question": "TB_MĐ_L4_001. Môn sinh học là gì?",
                "answer": "Môn sinh học là môn khoa học nghiên cứu về sự sống và các hiện tượng liên quan đến sự sống."
            },
            {
                "question": "TB_MĐ_L4_002. Mục tiêu của môn sinh học là gì?",
                "answer": "Mục tiêu là giúp học sinh hiểu biết về các quá trình sống và các sinh vật."
            },
            {
                "question": "TB_MĐ_L4_003. Sinh học nghiên cứu những đối tượng nào?",
                "answer": "Sinh học nghiên cứu các sinh vật sống như vi khuẩn, động vật, thực vật, và con người."
            },
            {
                "question": "TB_MĐ_L4_004. Sinh học là môn khoa học như thế nào?",
                "answer": "Sinh học là một môn khoa học thực nghiệm, dựa trên nghiên cứu và quan sát."
            },

            {
                "question": "TB_MĐ_L4_005. Sinh học có ảnh hưởng như thế nào đến cuộc sống con người?",
                "answer": "Sinh học giúp phát triển y học, nông nghiệp và bảo vệ môi trường."
            },
            {
                "question": "TB_MĐ_L4_006. Sinh học có mối liên hệ gì với các môn học khác?",
                "answer": "Sinh học có mối liên hệ với hóa học, vật lí, và môi trường."
            },
            {
                "question": "TB_MĐ_L4_007. Môn sinh học giúp ích gì trong việc phát triển nền y học?",
                "answer": "Sinh học giúp nghiên cứu các bệnh lí và phương pháp chữa trị."
            },
            {
                "question": "TB_MĐ_L4_008. Chức năng của tế bào là gì?",
                "answer": "Tế bào thực hiện các chức năng sống như trao đổi chất, sinh sản và phản ứng với môi trường."
            },
            {
                "question": "TB_MĐ_L4_009. Môi trường là gì trong sinh học?",
                "answer": "Môi trường là tất cả các yếu tố tự nhiên ảnh hưởng đến sự sống của sinh vật."
            },
            {
                "question": "TB_MĐ_L4_010. Các sinh vật có đặc điểm gì chung?",
                "answer": "Tất cả sinh vật đều có khả năng sinh sản, trao đổi chất và đáp ứng với kích thích từ môi trường."
            },

            {
                "question": "TB_MĐ_L4_011. Khái niệm 'hệ sinh thái' là gì?",
                "answer": "Hệ sinh thái là tập hợp các sinh vật sống và môi trường sống của chúng."
            },
            {
                "question": "TB_MĐ_L4_012. Di truyền học nghiên cứu gì?",
                "answer": "Di truyền học nghiên cứu sự di truyền các đặc tính từ thế hệ này sang thế hệ khác."
            },
            {
                "question": "TB_MĐ_L4_013. Sinh học giúp gì trong bảo vệ môi trường?",
                "answer": "Sinh học giúp nghiên cứu và bảo tồn các loài sinh vật và hệ sinh thái."
            },
            {
                "question": "TB_MĐ_L4_014. Khái niệm 'sinh sản' trong sinh học là gì?",
                "answer": "Sinh sản là quá trình tạo ra cá thể mới từ cá thể sinh vật mẹ."
            },
            {
                "question": "TB_MĐ_L4_015. Các yếu tố ảnh hưởng đến sự sống của sinh vật là gì?",
                "answer": "Các yếu tố gồm nhiệt độ, ánh sáng, nước và thức ăn."
            },
            {
                "question": "TB_MĐ_L4_016. Sự phát triển của sinh học ảnh hưởng như thế nào đến nông nghiệp?",
                "answer": "Sinh học giúp cải thiện giống cây trồng và vật nuôi, tăng năng suất."
            },

            {
                "question": "TB_MĐ_L4_017. Quá trình quang hợp có vai trò gì đối với sinh vật?",
                "answer": "Quá trình quang hợp giúp thực vật sản xuất ra năng lượng từ ánh sáng mặt trời."
            },
            {
                "question": "TB_MĐ_L4_018. Vai trò của enzyme trong cơ thể là gì?",
                "answer": "Enzyme là các chất xúc tác giúp tăng tốc các phản ứng sinh hóa trong cơ thể."
            },
            {
                "question": "TB_MĐ_L4_019. Khái niệm sinh thái học là gì?",
                "answer": "Sinh thái học nghiên cứu mối quan hệ giữa sinh vật và môi trường sống."
            },
            {
                "question": "TB_MĐ_L4_020. Quá trình hô hấp tế bào là gì?",
                "answer": "Hô hấp tế bào là quá trình chuyển hóa glucose thành năng lượng dưới dạng ATP."
            },

            {
                "question": "TB_MĐ_L4_021. Khái niệm 'sinh học phân tử' là gì?",
                "answer": "Sinh học phân tử nghiên cứu cấu trúc và chức năng của các phân tử trong tế bào sống."
            },
            {
                "question": "TB_MĐ_L4_022. Tại sao phải học sinh học?",
                "answer": "Học sinh học giúp hiểu rõ về sự sống và bảo vệ sức khỏe con người."
            },
            {
                "question": "TB_MĐ_L4_023. Cấu tạo cơ bản của tế bào gồm những thành phần nào?",
                "answer": "Tế bào gồm màng tế bào, tế bào chất và nhân tế bào."
            },
            {
                "question": "TB_MĐ_L4_024. Mối quan hệ giữa sinh vật và môi trường như thế nào?",
                "answer": "Sinh vật và môi trường có mối quan hệ tương tác mật thiết, ảnh hưởng lẫn nhau."
            },
            {
                "question": "TB_MĐ_L4_025. Các nguyên tố hóa học nào cần thiết cho sự sống?",
                "answer": "Các nguyên tố như carbon, hydro, oxygen, nitrogen, và phosphorus cần thiết cho sự sống."
            },
        ],
        level5: [
            {
                question: "TB-CGSV-CW-001 (https://nhantri.top/Crossword/cwCGSV.html). Trò chơi ô chữ về Các giới sinh vật.",
                answer: "Động vật, giới, nguyên sinh, khởi sinh, nấm, họ, Linnaeus, thực vật, tự dưỡng, dị dưỡng."
            },

        ],

    },
    saPPNCHT: {
        level1: [

            {
                "question": "TB_PPNCVHTSH_L1_001. Có bao nhiêu phương pháp phổ biến được sử dụng trong nghiên cứu sinh học?",
                "answer": "3"
            },
            {
                "question": "<p>TB_PPNCVHTSH_L1_002. Có bao nhiêu ý sau đây là ứng dụng của Tin sinh học?</p><p>(1) So sánh hệ gene.</p><p>(2) So sánh trình tự protein.</p><p>(3) Xác định quan hệ họ hàng giữa các loài.</p><p>(4) Xây dựng ngân hàng sinh học.</p>",
                "answer": "4"
            },

            // Thêm các câu hỏi PPNC và HT môn Sinh học level 1 khác...
        ],
        level2: [
            {
                "question": "TB_PPNCVHTSH_L2_001. Cho các hình thức: ghi trên giấy, ghi trực tuyến, tự ghi nhớ, ghi âm và quay video. Có thể lưu giữ kết quả quan sát bằng bao nhiêu hình thức kể trên?",
                "answer": "4"
            },

            // Thêm các câu hỏi PPNC và HT môn Sinh học level 2...
        ],
        level3: [
            {
                "question": "TB_PPNCVHTSH_L3_001. Có các dụng cụ: mô hình, ống nghe, kính hiển vi và Micropipette. Có bao nhiêu dụng cụ dùng trong nghiên cứu và học tập môn sinh học?",
                "answer": "3"
            },

            // Thêm các câu hỏi PPNC và HT môn Sinh học level 3...
        ],
        level4: [
            {
                "question": "TB_PPNCVHTSH_L4_001. Phương pháp đầu tiên trong nghiên cứu sinh học là gì?",
                "answer": "Phương pháp quan sát."
            },
            {
                "question": "TB_PPNCVHTSH_L4_002. Đối tượng quan sát trong nghiên cứu sinh học có thể là gì?",
                "answer": "Các sinh vật và quá trình sống."
            },
            {
                "question": "TB_PPNCVHTSH_L4_003. Công cụ nào được sử dụng trong phương pháp quan sát?",
                "answer": "Giác quan và thiết bị hỗ trợ như kính hiển vi, máy ghi âm."
            },

            {
                "question": "TB_PPNCVHTSH_L4_004. Các bước thực hiện phương pháp quan sát bao gồm những gì?",
                "answer": "Lựa chọn đối tượng, lựa chọn công cụ quan sát, và ghi chép số liệu."
            },
            {
                "question": "TB_PPNCVHTSH_L4_005. Mục đích của phương pháp làm việc trong phòng thí nghiệm là gì?",
                "answer": "Đảm bảo an toàn và kết quả chính xác trong các thí nghiệm."
            },

            {
                "question": "TB_PPNCVHTSH_L4_006. Những trang bị cá nhân nào cần thiết khi làm việc trong phòng thí nghiệm?",
                "answer": "Áo choàng, găng tay, kính bảo hộ, mặt nạ."
            },
            {
                "question": "TB_PPNCVHTSH_L4_007. Phương pháp giải phẫu giúp hiểu rõ điều gì trong sinh học?",
                "answer": "Cấu trúc cơ thể và các bộ phận của tế bào."
            },

            {
                "question": "TB_PPNCVHTSH_L4_008. Một số phương pháp thực nghiệm khoa học trong sinh học là gì?",
                "answer": "Phân loại sinh vật, tách chiết, nuôi cấy."
            },
            {
                "question": "TB_PPNCVHTSH_L4_009. Phương pháp nghiên cứu phân loại sinh vật bao gồm những gì?",
                "answer": "Định danh hình thái, phân tích gene, và phân lập."
            },
            {
                "question": "TB_PPNCVHTSH_L4_010. Phương pháp nuôi cấy sử dụng để làm gì?",
                "answer": "Nuôi cấy vi khuẩn, mô tế bào, động vật và thực vật."
            },
            {
                "question": "TB_PPNCVHTSH_L4_011. Kính hiển vi dùng để làm gì trong nghiên cứu sinh học?",
                "answer": "Quan sát các vật thể nhỏ mà mắt thường không thể thấy."
            },
            {
                "question": "TB_PPNCVHTSH_L4_012. Có những loại kính hiển vi nào?",
                "answer": "Hai loại Kính hiển vi quang học và kính hiển vi điện tử."
            },
            {
                "question": "TB_PPNCVHTSH_L4_013. Máy li tâm được sử dụng trong kĩ thuật nào?",
                "answer": "Phân đoạn tế bào."
            },
            {
                "question": "TB_PPNCVHTSH_L4_014. Máy li tâm tách bào quan dựa trên yếu tố gì?",
                "answer": "Tách dựa trên khối lượng của các bào quan."
            },
            {
                "question": "TB_PPNCVHTSH_L4_015. Quá trình sử dụng máy li tâm gồm những bước gì?",
                "answer": "Phá vỡ tế bào, li tâm, phân tách các bào quan."
            },
            {
                "question": "TB_PPNCVHTSH_L4_016. Các thiết bị đơn giản nào thường được sử dụng trong môn Sinh học?",
                "answer": "Kính lúp, pipet, ống hút."
            },
            {
                "question": "TB_PPNCVHTSH_L4_017. Tại sao việc thu thập dữ liệu trong quan sát cần phải kiên trì và thận trọng?",
                "answer": "Để đảm bảo tính chính xác và đáng tin cậy của dữ liệu."
            },
            {
                "question": "TB_PPNCVHTSH_L4_018. Làm thế nào để đặt câu hỏi trong quá trình nghiên cứu khoa học?",
                "answer": "Dựa trên số liệu thu thập được từ quan sát."
            },
            {
                "question": "TB_PPNCVHTSH_L4_019. Tại sao ghi chép số liệu quan sát là quan trọng?",
                "answer": "Để có dữ liệu khách quan và có thể xử lý bằng phương pháp thống kê."
            },
            {
                "question": "TB_PPNCVHTSH_L4_020. Cần lưu ý gì khi làm việc với hóa chất dễ bay hơi trong phòng thí nghiệm?",
                "answer": "Làm việc ở nơi có tủ hút khí độc hoặc nơi thoáng khí."
            },
            {
                "question": "TB_PPNCVHTSH_L4_021. Cách nào giúp đảm bảo an toàn cháy nổ trong phòng thí nghiệm?",
                "answer": "Tuân thủ quy tắc pha hóa chất và kiểm tra thiết bị an toàn."
            },
            {
                "question": "TB_PPNCVHTSH_L4_022. Tại sao cần ghi nhật kí khi vận hành thiết bị phòng thí nghiệm?",
                "answer": "Để theo dõi tình trạng hoạt động và tránh hư hỏng thiết bị."
            },
            {
                "question": "TB_PPNCVHTSH_L4_023. Cắt mẫu mô thành lát mỏng trong phương pháp tiêu bản tế bào để làm gì?",
                "answer": "Để quan sát tế bào dưới kính hiển vi."
            },
            {
                "question": "TB_PPNCVHTSH_L4_024. Phương pháp tiêu bản tươi giúp quan sát cái gì?",
                "answer": "Quan sát nhiễm sắc thể của tế bào."
            },
            {
                "question": "TB_PPNCVHTSH_L4_025. Phương pháp thực nghiệm khoa học được thực hiện ở đâu?",
                "answer": "Thực hiện tại thực địa hoặc trong phòng thí nghiệm."
            },
        ],
        level5: [
            {
                question: "TB_PPNCVHTSH_KTTT_001. ...",

                answer: "..."
            },


        ],

    },
    saCCDTCS: {
        level1: [
            {
                "question": "TB_CCĐTCS_L1_001. Có bao nhiêu cấp độ tổ chức sống cơ bản?",
                "answer": "5 (tế bào, cơ thể, quần thể, quần xã và hệ sinh thái)"
            },
            {
                "question": "TB_CCĐTCS_L1_002. Dựa vào đặc điểm chung, các loài sinh vật được chia thành bao nhiêu lãnh giới?",
                "answer": "3 (vi khuẩn, vi khuẩn cổ và nhân thực)"
            },
            // Thêm các câu hỏi SA level 1 khác...
        ],
        level2: [

            {
                "question": "TB_CCĐTCS_L2_001. Cho các tổ chức sống: tim, não, phổi, lục lạp và ribosome.Có bao nhiêu tổ chức sống là bào quan?",
                "answer": "2 (lục lạp và ribosome)"
            },



            // Thêm các câu hỏi SA level 2...
        ],
        level3: [
            {
                "question": "<p>TB_CCĐTCS_L3_001. Sự đa dạng của sinh giới thể hiện ở bao nhiêu đặc điểm sau đây?</p><p>(1) Đa dạng về sinh quyển.</p><p>(2) Đa dạng về hệ sinh thái.</p><p>(3) Đa dạng về loài, về nguồn gene.</p><p>(4) Đa dạng về lưới và chuỗi thức ăn.</p>",
                "answer": "3 (2, 3, 4)"
            },
            {
                "question": "<p>TB_CCĐTCS_L3_002. Có bao nhiêu đặc điểm sau đây chỉ có ở tổ chức sống mà không có ở vật vô sinh?</p><p>(1) Liên tục tiến hóa.</p><p>(2) Tổ chức theo nguyên tắc thứ bậc.</p><p>(3) Có khả năng cảm ứng và vận động.</p><p>(4) Là hệ mở, có khả năng tự điều chỉnh.</p><p>(5) Là hệ kín, có tính ổn định và bền vững.</p><p>(6) Thường xuyên trao đổi chất với môi trường.</p>",
                "answer": "5 (trừ 5)"
            },
            // Thêm các câu hỏi SA level 3...
        ],
        level4: [
            {
                "question": "TB_CCĐTCS_L4_001. Cấp tổ chức sống cơ bản nhất là gì?",
                "answer": "Tế bào."
            },
            {
                "question": "TB_CCĐTCS_L4_002. Cấp độ tổ chức sống cao nhất trên Trái Đất là gì?",
                "answer": "Sinh quyển."
            },
            {
                "question": "TB_CCĐTCS_L4_003. Cấp độ tổ chức nào bao gồm nhiều cơ thể cùng loài sống cùng một khu vực?",
                "answer": "Quần thể."
            },
            {
                "question": "TB_CCĐTCS_L4_004. Tế bào được cấu tạo từ những gì?",
                "answer": "Bào quan."
            },
            {
                "question": "TB_CCĐTCS_L4_005. Cấp độ tổ chức sống lớn hơn tế bào là gì?",
                "answer": "Mô."
            },
            {
                "question": "TB_CCĐTCS_L4_006. Cấp độ tổ chức sống nào là một hệ thống gồm nhiều cơ quan phối hợp với nhau?",
                "answer": "Hệ cơ quan."
            },
            {
                "question": "TB_CCĐTCS_L4_007. Quần xã sinh vật là gì?",
                "answer": "Nhiều quần thể khác loài sống cùng một khu vực."
            },
            {
                "question": "TB_CCĐTCS_L4_008. Hệ sinh thái là gì?",
                "answer": "Tương tác giữa quần xã sinh vật và môi trường sống."
            },
            {
                "question": "TB_CCĐTCS_L4_009. Mọi cấp độ tổ chức sống đều có khả năng gì để tồn tại?",
                "answer": "Tự điều chỉnh."
            },
            {
                "question": "TB_CCĐTCS_L4_010. Cơ thể là cấp độ tổ chức của sinh vật đơn bào hay đa bào?",
                "answer": "Đa bào."
            },
            {
                "question": "TB_CCĐTCS_L4_011. Ví dụ của cấp độ phân tử là gì?",
                "answer": "DNA."
            },
            {
                "question": "TB_CCĐTCS_L4_012. Chức năng của mô là gì?",
                "answer": "Thực hiện chức năng sinh học chuyên biệt."
            },
            {
                "question": "TB_CCĐTCS_L4_013. Hệ cơ quan tiêu hóa thuộc cấp độ nào?",
                "answer": "Hệ cơ quan."
            },
            {
                "question": "TB_CCĐTCS_L4_014. Sinh quyển bao gồm những gì?",
                "answer": "Tất cả hệ sinh thái trên Trái Đất."
            },
            {
                "question": "TB_CCĐTCS_L4_015. Cấp độ tổ chức nào được hình thành từ các bào quan?",
                "answer": "Tế bào."
            },

            {
                "question": "TB_CCĐTCS_L4_016. Các cấp độ tổ chức sống có tổ chức theo nguyên tắc gì?",
                "answer": "Thứ bậc."
            },
            {
                "question": "TB_CCĐTCS_L4_017. Quần xã sinh vật hình thành từ những gì?",
                "answer": "Các quần thể sinh vật."
            },

            {
                "question": "TB_CCĐTCS_L4_018. Mối quan hệ giữa các cấp độ tổ chức sống như thế nào?",
                "answer": "Cấp trên được hình thành từ cấp dưới."
            },
            {
                "question": "TB_CCĐTCS_L4_019. Lấy ví dụ về cấp độ tổ chức bào quan trong tế bào.",
                "answer": "Ti thể."
            },

            {
                "question": "TB_CCĐTCS_L4_020. Hệ sinh thái gồm những thành phần nào?",
                "answer": "Sinh vật và môi trường."
            },
            {
                "question": "TB_CCĐTCS_L4_021. Cấp độ tổ chức sống nào tồn tại độc lập và có khả năng thích nghi?",
                "answer": "Cơ thể."
            },
            {
                "question": "TB_CCĐTCS_L4_022. Cấp độ tổ chức nào bao gồm hệ cơ quan?",
                "answer": "Cơ thể."
            },
            {
                "question": "TB_CCĐTCS_L4_023. Quần thể là cấp độ tổ chức ở giữa cấp độ cá thể và cấp độ tổ chức nào?",
                "answer": "Quần xã."
            },
            {
                "question": "TB_CCĐTCS_L4_024. Tại sao nói tổ chức sống là hệ thống mở, tự điều chỉnh và liên tục tiến hóa?",
                "answer": "Hệ thống mở vì mọi cấp độ tổ chức sống đều không ngừng trao đổi vật chất và năng lượng với môi trường, luôn có sự tương tác giữa cơ thể với môi trường (Cơ thể ↔ MT); Tự điều chỉnh vì mọi cấp độ tổ chức sống đều có các cơ chế tự điều chỉnh, đảm bảo duy trì và điều hòa sự cân bằng động trong hệ thống sống. Ví dụ ở người, nhiệt độ cơ thể 37<sup>o</sup>C; [NaCl] = 0, 9%,… Thế giới sống liên tục tiến hóa vì thế giới sinh vật liên tục sinh sôi nảy nở và không ngừng tiến hóa → vô cùng phong phú, đa dạng trong sự thống nhất. Nguyên nhân là do tất cả các sinh vật trên Trái Đất đều có đặc điểm chung do có chung nguồn gốc (tính thống nhất). Tuy nhiên, do sự phát sinh những biến dị di truyền và sự thay đổi của điều kiện môi trường → thế giới sống đa dạng và phong phú."
            },
            {
                "question": "TB_CCĐTCS_L4_025. Cấp độ tổ chức nào là đơn vị tiến hóa cơ sở?",
                "answer": "Quần thể."
            },
            {
                "question": "TB_CCĐTCS_L4_026. Cấp độ tổ chức nào thực hiện các chức năng sống cơ bản?",
                "answer": "Cơ thể."
            },
            {
                "question": "TB_CCĐTCS_L4_027 [HSGLC2526 - 0.5 điểm]. Em hãy sắp xếp các đối tượng sau đây vào các cấp độ tổ chức sống tương ứng từ thấp đến cao: <em>1. dạ dày; 2. bó cơ đùi ếch; 3. neuron; 4. con gà; 5. Cellulose; 6. Đàn kiến; 7. Rừng Amazon; 8. Lysosome.</em>",
                "answer": "<p>Thứ tự sắp xếp các đối tượng vào các cấp độ tổ chức sống từ thấp đến cao:</p><p>5. Cellulose  thuộc cấp độ phân tử.</p><p>8. Lysosome thuộc cấp độ bào quan.</p><p>3. Neuron là tế bào.</p><p>2. Bó cơ đùi ếch  là mô.</p><p>1. Dạ dày là cơ quan.</p><p>4. Con gà là cơ thể.</p><p>6. Đàn kiến là quần thể.</p><p>7. Rừng Amazon là quần xã - hệ sinh thái.</p><p>Sắp xếp đúng từ 6 - 7 bậc: 0, 25 điểm; đúng 8 bậc: 0, 5 điểm.</p>"
            },
            {
                "question": "TB_CCĐTCS_L4_028 [HSGLC2324 - 0.5 điểm]. Sắp xếp các đối tượng dưới đây theo thứ tự tăng dần về cấp độ tổ chức sống: con kiến, bó cơ đùi ếch, đàn bướm, cánh đồng, neuron, hemoglobin, ribosome.",
                "answer": "Hemoglobin → ribosome → neuron → bó cơ đùi ếch → con kiến → đàn bướm → cánh đồng."
            },
        ],
        level5: [
            {
                question: "TB-CCĐTCS-CW-001 (https://nhantri.top/Dientu/cctcs.html). Ghép các từ vào chỗ trống về Khái niệm các cấp độ tổ chức sống.",
                answer: "Vật chất - cấp bậc - trung gian - cơ bản - hệ sinh thái - tế bào."
            },
            {
                question: "TB-CCĐTCS-CW-002 (https://nhantri.top/Dientu/CaccapTCS.html). Ghép các từ vào đúng vị trí trên hình về Các cấp độ tổ chức sống.",
                answer: "Nguyên tử - phân tử - bào quan - tế bào - mô - cơ quan - hệ cơ quan - cơ thể - quần thể - quần xã - hệ sinh thái - sinh quyển."
            },
            {
                question: "TB-CCĐTCS-CW-003 (https://nhantri.top/Crossword/cwCCDTCS.html). Trò chơi ô chữ về Các cấp độ tổ chức sống.",
                answer: "Quần thể, trao đổi chất, cơ quan, phân tử, cảm ứng, cơ thể, hệ sinh thái, tự điều chỉnh, quần xã, hệ thống mở."
            },
        ],
    },
    // Các nguyên tố hóa học và nước
    saCNTHHVN: {
        level1: [
            {
                "question": "TB_CNTHHVN_L1_001. ...",
                "answer": "..."
            },

            // Thêm các câu hỏi SA Mendel level 1 khác...
        ],
        level2: [
            {
                question: "TB_CNTHHVN_L2_001. Trong phân tử nước có mấy nguyên tử hydrogen?",
                answer: "2"
            },
            {
                question: "TB_CNTHHVN_L2_002. Trong phân tử nước có mấy nguyên tử oxygen?",
                answer: "1"
            },
            {
                question: "TB_CNTHHVN_L2_003. Trong phân tử đường glucose có mấy nguyên tử oxygen?",
                answer: "6"
            },
            {
                question: "TB_CNTHHVN_L2_004. Trong phân tử đường glucose có mấy nguyên tử hydrogen?",
                answer: "12"
            },
            {
                question: "TB_CNTHHVN_L2_005. Trong phân tử đường glucose có mấy nguyên tử carbon?",
                answer: "6"
            },
            // Thêm các câu hỏi SA Mendel level 2...
        ],
        level3: [
            {
                "question": "TB_CNTHHVN_L1_001. ...",
                "answer": "..."
            },

            // Thêm các câu hỏi SA Mendel level 3...
        ],
        level4: [
            {
                "question": "TB_CNTHHVN_L4_001. Ai là những nhà sinh học đầu tiên đưa ra học thuyết tế bào?",
                "answer": "Matthias Jakob Schleiden và Theodor Schwann."
            },
            {
                "question": "TB_CNTHHVN_L4_002. Tất cả sinh vật đều được cấu tạo từ yếu tố nào?",
                "answer": "Tất cả sinh vật đều được cấu tạo từ một hoặc nhiều tế bào."
            },
            {
                "question": "TB_CNTHHVN_L4_003. Tế bào chỉ được sinh ra từ đâu?",
                "answer": "Tế bào chỉ sinh ra từ sự phân chia các tế bào có trước."
            },
            {
                "question": "TB_CNTHHVN_L4_004. Các quá trình nào diễn ra trong tế bào?",
                "answer": "Các quá trình trao đổi chất, chuyển hóa năng lượng, truyền tin và di truyền diễn ra trong tế bào."
            },
            {
                "question": "TB_CNTHHVN_L4_005. Có bao nhiêu % số lượng nguyên tố hóa học trong tự nhiên là thiết yếu cho sinh vật?",
                "answer": "Có khoảng 20 - 25% các nguyên tố hóa học trong tự nhiên là thiết yếu cho sinh vật."
            },
            {
                "question": "TB_CNTHHVN_L4_006. Có sự khác biệt gì giữa các tế bào của các loài sinh vật khác nhau?",
                "answer": "Có sự khác biệt về hàm lượng và thành phần các nguyên tố hóa học."
            },
            {
                "question": "TB_CNTHHVN_L4_007. Các nguyên tố trong cơ thể sinh vật được chia thành những nhóm nào?",
                "answer": "Hai nhóm nguyên tố đại lượng và nguyên tố vi lượng."
            },
            {
                "question": "TB_CNTHHVN_L4_008. Thiếu nguyên tố nào có thể gây bệnh bướu cổ ở người?",
                "answer": "Thiếu iodin có thể gây bệnh bướu cổ."
            },
            {
                "question": "TB_CNTHHVN_L4_009. Thiếu nguyên tố nào gây bệnh vàng lá ở cây?",
                "answer": "Thiếu sắt (Fe) gây bệnh vàng lá ở cây."
            },
            {
                "question": "TB_CNTHHVN_L4_010. Tế bào có vai trò gì đối với cơ thể sống?",
                "answer": "Tế bào là đơn vị cấu trúc và chức năng cơ bản của cơ thể sống."
            },
            {
                "question": "TB_CNTHHVN_L4_011. Vai trò của nguyên tố carbon trong tế bào là gì?",
                "answer": "Carbon là thành phần quan trọng trong cấu tạo tế bào và hình thành các hợp chất hữu cơ."
            },
            {
                "question": "TB_CNTHHVN_L4_012. Nguyên tử carbon có bao nhiêu electron hóa trị?",
                "answer": "Nguyên tử carbon có 4 electron hóa trị."
            },
            {
                "question": "TB_CNTHHVN_L4_013. Nguyên tử carbon có khả năng gì đặc biệt trong cấu tạo tế bào?",
                "answer": "Tạo liên kết cộng hóa trị với các nguyên tử khác để tạo thành các hợp chất hữu cơ đa dạng."
            },
            {
                "question": "TB_CNTHHVN_L4_014. Khung hydrocarbon được tạo thành như thế nào?",
                "answer": "Được tạo thành khi nguyên tử carbon liên kết với các nguyên tử hydrogen."
            },
            {
                "question": "TB_CNTHHVN_L4_015. Nước có tính chất gì đặc biệt?",
                "answer": "Nước có tính phân cực, sức căng bề mặt lớn, nhiệt dung riêng cao và nhiệt bay hơi cao."
            },
            {
                "question": "TB_CNTHHVN_L4_016. Tại sao nước có sức căng bề mặt lớn?",
                "answer": "Do các phân tử nước liên kết với nhau bằng liên kết hydrogen."
            },
            {
                "question": "TB_CNTHHVN_L4_017. Nước có tác dụng gì trong các phản ứng chuyển hóa vật chất?",
                "answer": "Nước là nguyên liệu và môi trường cho các phản ứng chuyển hóa vật chất trong tế bào."
            },
            {
                "question": "TB_CNTHHVN_L4_018. Tính phân cực của nước giúp gì cho sinh vật?",
                "answer": "Giúp nước hòa tan các chất cần thiết cho tế bào và hỗ trợ các phản ứng sinh hóa trong cơ thể."
            },
            {
                "question": "TB_CNTHHVN_L4_019. Phân tử nước bao gồm những nguyên tử nào?",
                "answer": "Phân tử nước bao gồm một nguyên tử oxygen và hai nguyên tử hydrogen."
            },
            {
                "question": "TB_CNTHHVN_L4_020. Cấu trúc của phân tử nước có gì đặc biệt?",
                "answer": "Hình chóp, với hai nguyên tử hydrogen liên kết với một nguyên tử oxygen."
            },
            {
                "question": "TB_CNTHHVN_L4_021. Tại sao nước có khả năng hòa tan nhiều chất?",
                "answer": "Vì nước có tính phân cực, nên nó có thể hòa tan nhiều chất phân cực và ion."
            },
            {
                "question": "TB_CNTHHVN_L4_022. Nước có vai trò gì trong việc duy trì cấu trúc phân tử?",
                "answer": "Nước giúp định hình cấu trúc không gian của nhiều phân tử hữu cơ trong tế bào."
            },
            {
                "question": "TB_CNTHHVN_L4_023. Lượng nước trong cơ thể sống có vai trò gì?",
                "answer": "Nước là thành phần chủ yếu cấu tạo nên tế bào và cơ thể sống."
            },
            {
                "question": "TB_CNTHHVN_L4_024. Vai trò của nước đối với các enzyme là gì?",
                "answer": "Nước giúp duy trì hình dạng của các enzyme và là môi trường cho các phản ứng enzyme."
            },
            {
                "question": "TB_CNTHHVN_L4_025. Nguyên tử nào trong phân tử nước có tính hút điện mạnh hơn?",
                "answer": "Nguyên tử oxygen có tính hút điện mạnh hơn nguyên tử hydrogen."
            },
        ],
        level5: [
            {
                question: "TB-CNTHHVN-Fill-001 (https://nhantri.top/Dientu/CnTBVK.html). Ghép các từ vào chỗ trống để hoàn thành nội dung về các nguyên tố hóa học và nước.",
                answer: "Tế bào - điều hòa - có trước - cơ bản - cấu tạo - phân cực."
            },
            {
                question: "TB-CNTHHVN-CW-001 (https://nhantri.top/Crossword/cwCNTHHvaN.html). Trò chơi ô chữ về Các nguyên tố hóa học và nước.",
                answer: "Vi lượng, đại lượng, enzyme, chất diệp lục, carbon, hydrogen, cộng hoá trị, phân cực, nhiệt dung riêng cao, dung môi tốt."
            },
                     
            {
                question: "<p>TB-TPHH của TB-BTHSG-001. G° là sự thay đổi trong năng lượng tự do chuẩn khi một chất phản ứng chuyển thành sản phẩm. Dựa trên giá trị này, phản ứng nào dưới đây là dễ xảy ra nhất?</p><p>A. ADP + Pi → ATP (ΔG° = +7,3 kcal/mole) </p><p>B. Glucose 1 - phosphate → glucose 6 - phosphate (ΔG° = -1,7 kcal/mole)</p><p>C. Glucose + fructose → surose (ΔG° = +5,5 kcal/mole)</p><p>D. Glucose → CO₂ + H₂O (ΔG° = - 686 kcal/mole)</p>",
                answer: "D. Vì có ΔG° âm lớn hơn, đây là phản ứng tỏa nhiệt, phản ứng thuận lợi về mặt năng lượng."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-002. Dựa trên hai phản ứng dưới đây, hãy cho biết những phát biểu dưới đây là ĐÚNG hay SAI?</p><p>1: ATP + Y → Y - P + ADP (ΔG = -100 kcal/mole).</p><p>2: Y - P + A → B (ΔG = 50 kcal/mole)</p><p>A. Phản ứng 1 là phản ứng thuận lợi vì ΔG âm hơn liên quan đến sự thủy phân ATP.</p><p>B. Phản ứng 2 là một ví dụ của phản ứng không thuận lợi (cần năng lượng đưa vào để xúc tác phản ứng).</p><p>C. Phản ứng 1 có thể xảy ra theo chiều ngược lại khi bổ sung thêm AMP.</p><p>D. Phản ứng 2 có thể được sử dụng để thúc đấy phản ứng 1 theo hướng ngược lại.</p>",
                answer: "A. Đúng; B. Đúng; C. Sai, bổ sung ADP mới có thể thúc đẩy phản ứng theo chiều ngược lại; D. Sai, phản ứng 2 sử dụng sản phẩm của phản ứng 1, tạo ra ít năng lượng hơn để thúc đẩy phản ứng ngược lại."
            },
            {
                question: "TB-TPHH của TB-BTHSG-003. Một phân tử nước có thể hình thành tối đa bao nhiêu liên kết hydrogen?",
                answer: "4"
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-004. Khi polyme X - X - X - ... bị phân hủy các monomer, nó bị phosphoryl hóa chứ không phải thủy phân, được thể hiện trong phản ứng dưới đây:</P><p>X - X - X - ... + P → X - P + X - X - X - ... (Phản ứng 1).</p><p>Cho các giá trị G° của các phản ứng, tỉ lệ dự kiến của X - phosphate (X - P) trên phosphate tự do (P) ở trạng thái cân bằng cho phản ứng 1 là bao nhiêu?</p><p>X - X - X - ... + H₂O → X + X - X - ... (ΔG° = -4.5 kcal/mole)</p><p>X + ATP → X - P + ADP (ΔG° = -2.8 kcal/mole)</p><p>ATP + H₂O → ADP + Pi(ΔG° = -7,3 kcal/mole)</p><p>A. 1 : 10⁶</p><p>B. 1 : 10⁴</p><p>10⁴ : 1</p><p>1 : 1</p>",
                answer: "C. Do ΔG° của hai phải ứng thủy phân đầu tiên (X-P) diễn ra đồng thời là = -7,3 kcal/mole; ΔG° của phản ứng thứ 3 (P) cũng = -7,3 kcal/mole. Vì vậy, tỉ lệ là 1 : 1."
            },
            {
                question: "TB-TPHH của TB-BTHSG-005. Tại sao tiết mồ hôi lại làm mát cơ thể?",
                answer: "Khi nước từ trạng thái lỏng thành trạng thái khí, đây là phản ứng thu nhiệt để phá vỡ các liên kết nên nó sẽ lấy nhiệt từ cơ thể, làm cơ thể mát hơn."
            },
            {
                question: "TB-TPHH của TB-BTHSG-006. Tại sao đá/băng lại nôi trên mặt nước?",
                answer: "Trong đá/băng có mật độ phân tử thấp hơn so với trong nước, vì vậy khối lượng riêng nhẹ hơn so với nước nên nó sẽ nôi trên mặt nước."
            },
            {
                question: "TB-TPHH của TB-BTHSG-007. Tại sao đá/băng lại có thể cách nhiệt giữa môi trường không khí với môi trường nước?",
                answer: "Trong đá/băng có mật độ phân tử thấp hơn so với trong nước, vì vậy khả năng truyền nhiệt kém, tạo lớp cách nhiệt với môi trường không khí khi nhiệt độ rất lạnh, khiến các sinh vật vẫn có thể sống được trong nước."
            },
            {
                question: "TB-TPHH của TB-BTHSG-008. Ghép các phương trình tổng quát sau với sơ đồ năng lượng mô tả tốt nhất sự chuyển đổi năng lượng tự do dọc theo đường dẫn phản ứng. Sau khi đã xác định đồ thị tương ứng với mỗi phương trình, hãy xác định vị trí của A, B và C (nếu có) trên các đường cong năng lượng tự do này và giải thích?",
                image: "/media/Grade10/Go.png",
                answer: "2-3-4-1; A - B - C."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-009. Một học sinh đang nghiên cứu một con đường sinh hóa đòi hỏi ATP làm nguồn năng lượng. Thật không may, các phản ứng sớm dừng lại, một phần vì ATP bị sử dụng hết nhanh chóng và một phần vì lượng ADP dư thừa tích tụ và ức chế các enzyme liên quan. Dựa vào thông tin của các phản ứng dưới đây:</p><p>Enzyme A: Creatin + ATP → Creatine phosphate + ADP (ΔG° = +3 kcal/mole)</p><p>Enzyme B: ATP + H₂O → ADP + phosphate (ΔG° = -7.3 kcal/mole)</p><p>Enzyme C: Pyrophosphate + H₂O → 2 phosphate + ADP (ΔG° = -7 kcal/mole)</p><p>Enzyme D: Glucose 6 - phosphate + H₂O → glucose + phosphate (ΔG° = -3.3 kcal/mole)</p> <p>Những thuốc thử nào sau đây có khả năng làm kích hoạt lại phản ứng cao nhất?</p><p>A. Một lượng lớn ATP dư thừa.</p><p>Glucose 6 - phosphate và enzyme D.</p><p>C. Creatine phosphate và enzyme A.</p><p>D. Pyrophosphate.</p>",
                answer: "C. Do hai chất này tăng lên sẽ làm tăng ATP và làm giảm ADP, giải quyết được các hạn chế lam dừng sớm phản ứng."
            },
            {
                question: "TB-TPHH của TB-BTHSG-010. Tại sao phần lớn thuốc chữa bệnh được sản xuất dưới đạng muối?",
                answer: "Thuốc được sản xuất dưới dạng muối vì liên kết ion bền vững, lâu bị hỏng. Khi uống thuốc, nước sẽ làm yếu các liên kết ion nên cơ thể sẽ dễ dàng hấp thụ (sinh khả dụng)."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-011. Anhydride được hình thành giữa một carboxylic acid và một phosphate (Hình A) là một chất trung gian giàu năng lượng cho một số phản ứng trong đó ATP là nguồn năng lượng. Arsenate cũng có thể được kết hợp vào một chất trung gian giàu năng lượng tương tự thay cho phosphate. Hình C cho thấy các đường cong phản ứng cho quá trình thủy phân của hai chất trung gian giàu năng lượng này. Ảnh hưởng của việc thay thế arsenate cho phosphate trong phản ứng này là gì? Giải thích.</p><p>A. Nó tạo thành một phản ứng trung gian có năng lượng hoạt hóa cao hơn.</p><p>B. Nó tạo thành một phản ứng trung gian có năng lượng hoạt hóa ngang nhau.</p><p>C. Nó tạo thành một phản ứng trung gian có năng lượng hoạt hóa hấp hơn, giúp bị thủy phân một cách tự phát nhanh hơn so với phosphate.</p><p>D. Nó làm tăng độ ổn định của phản ứng, giúp liên kết với cơ chất bền hơn.</p>",
                image: "/media/Grade10/1625.png",
                answer: "C."
            },
            
            {
                question: "<p>TB-TPHH của TB-BTHSG-012. Xu hướng của các phâ tử nước hình thành liên kết hydrogen với nhau là yếu tố chính chịu trách nhiệm cho tất cả các tính chất sau, ngoại trừ:</p><p>A. nhiệt độ sôi cao bất thường.</p><p>B. nhiệt độ bay hơi cao.</p><p>C. sức căng bề mặt cao.</p><p>D. khả năng hòa tan các hydrocarbon.</p><p>E. sự nở ra khi đông đặc.</p>",
                answer: "D. Các hydrocarbon thường không phân cực nên kị nước."
            },
                        {
                question: "<p>TB-TPHH của TB-BTHSG-013. Một đồ thị Lineweaver - Burk (đồ thị nghịch đảo kép) được trình bày dưới đây, mô tả hoạt động của một enzyme vi khuẩn khi đơn độc và khi có mặt của hai chất khác nhau, A và B. Giao điểm trên trục y (y-intercept) của mỗi đường biểu thị 1/Vmax của enzyme trong các điều kiện khác nhau. Phát biểu nào sau đây về enzyme này là đúng dựa trên đồ thị Lineweaver-Burk được trình bày ở trên?</p><p>A. Chất A là chất ức chế không cạnh tranh, trong khi chất B là chất ức chế cạnh tranh.</p><p>B. Chất A là chất ức chế cạnh tranh trong khi chất B là chất ức chế không cạnh tranh.</p><p>C. Chất A là yếu tố đồng hoạt hóa, trong khi chất B là chất ức chế cạnh tranh.</p><p>D. Chất B là yếu tố đồng hoạt hóa, trong khi chất A là chất ức chế cạnh tranh.</p><p>E. Cả hai chất A và B đều là các yếu tố đồng hoạt hóa.</p>",
                image: "/media/Grade10/1621.png",
                answer: "B. Chất A là chất ức chế cạnh tranh, tranh giành trung tâm hoạt động với cơ chất, vì có cùng Vmax nên giao điểm Y không đổi = 1/Vmax; Chất B là chất ức chế không cạnh tranh, liên kết với vị trí dị lập thể Allosteric làm giảm hiệu suất xúc tác mà không ảnh hưởng đến ái lực Km, giao điểm X không đổi = 1/Km."
            },
            
        ],

    },
    // Các đại phân tử hữu cơ

    saCDPTHC: {
        level1: [
            {
                question: "TB_CĐPTHC_L1_001. Ghép tên phân tử với đặc điểm của phân tử đó.",
                image: "/media/Grade10/ghepnoidpthc.png",
                answer: "a_3; b_4; c_1; d_2; e_5"
            },
            {
                question: "TB_CĐPTHC_L1_002. Có mấy phân tử hữu cơ chính trong tế bào?",
                answer: "4"
            },
            {
                question: "TB_CĐPTHC_L1_003. Carbohydrate có mấy loại?",
                answer: "3"
            },
            {
                question: "TB_CĐPTHC_L1_004. Protein có mấy bậc cấu trúc?",
                answer: "4"
            },
            {
                question: "TB_CĐPTHC_L1_005. Có mấy loại nucleic acid?",
                answer: "2"
            },
            {
                question: "TB_CĐPTHC_L1_006. Có mấy loại RNA?",
                answer: "3"
            },
            {
                "question": "TB_CĐPTHC_L1_007. Phân tử sinh học là gì?",
                "answer": "Các phân tử hữu cơ tồn tại và tham gia vào các hoạt động sống trong tế bào."
            },
            {
                "question": "TB_CĐPTHC_L1_008. Các phân tử sinh học chính trong tế bào là gì?",
                "answer": "Các phân tử sinh học chính là protein, lipid, carbohydrate và nucleic acid."
            },
            {
                "question": "TB_CĐPTHC_L1_009. Đặc điểm chung của các phân tử sinh học là gì?",
                "answer": "Kích thước lớn, cấu tạo từ nhiều đơn phân, chủ yếu chứa carbon và hydrogen."
            },
            {
                "question": "TB_CĐPTHC_L1_010. Carbohydrate là gì?",
                "answer": "Hợp chất hữu cơ cấu tạo từ carbon, hydrogen và oxygen với tỉ lệ 1:2:1."
            },
            {
                "question": "TB_CĐPTHC_L1_011. Các phân tử nào tham gia vào việc tổng hợp protein trong tế bào?",
                "answer": "mRNA, tRNA và ribosome tham gia vào quá trình tổng hợp protein."
            },
            {
                "question": "TB_CĐPTHC_L1_012. Đơn phân chủ yếu của carbohydrate là gì?",
                "answer": "Đơn phân chủ yếu của carbohydrate là glucose, fructose và galactose."
            },
            {
                "question": "TB_CĐPTHC_L1_013. Carbohydrate có những loại nào?",
                "answer": "Carbohydrate có ba loại: đường đơn, đường đôi và đường đa."
            },
            {
                "question": "TB_CĐPTHC_L1_014. Chức năng của carbohydrate trong tế bào là gì?",
                "answer": "Carbohydrate cung cấp năng lượng cho tế bào và cơ thể."
            },
            {
                "question": "TB_CĐPTHC_L1_015. Lipid là gì?",
                "answer": "Nhóm chất hữu cơ cấu tạo từ carbon, hydrogen và oxygen, thường có tính kị nước."
            },
            {
                "question": "TB_CĐPTHC_L1_016. Mỡ và dầu khác nhau như thế nào?",
                "answer": "Mỡ là chất béo chứa acid béo no, rắn, còn dầu chứa acid béo không no, lỏng."
            },
            {
                "question": "TB_CĐPTHC_L1_017. Phospholipid có cấu tạo như thế nào?",
                "answer": "Một phân tử glycerol, hai acid béo và một nhóm phosphate."
            },
            {
                "question": "TB_CĐPTHC_L1_018. Steroid là gì?",
                "answer": "Một loại lipid không chứa acid béo, có cấu trúc gồm 4 vòng carbon liên kết với nhau."
            },
            {
                "question": "TB_CĐPTHC_L1_019. Chức năng của cholesterol trong cơ thể là gì?",
                "answer": "Cholesterol tham gia vào cấu trúc màng tế bào."
            },
            {
                "question": "TB_CĐPTHC_L1_020. Carotenoid là gì?",
                "answer": "Sắc tố màu vàng cam trong thực vật, có thể chuyển thành vitamin A trong cơ thể."
            },
            {
                "question": "TB_CĐPTHC_L1_021. Protein là gì?",
                "answer": "Hợp chất hữu cơ cấu tạo từ amino acid, tham gia vào nhiều chức năng sinh lý."
            },
            {
                "question": "TB_CĐPTHC_L1_022. Chức năng chính của protein là gì?",
                "answer": "Tham gia cấu trúc tế bào, xúc tác, bảo vệ, vận động, tiếp nhận thông tin và điều hòa."
            },
            {
                "question": "TB_CĐPTHC_L1_023. Protein được cấu tạo như thế nào?",
                "answer": "Cấu tạo từ các chuỗi amino acid liên kết với nhau bằng liên kết peptide."
            },
            {
                "question": "TB_CĐPTHC_L1_024. Amino acid là gì?",
                "answer": "Đơn phân của protein, gồm một nhóm amino, nhóm carboxyl và một chuỗi bên."
            },
            {
                "question": "TB_CĐPTHC_L1_025. Có khoảng bao nhiêu loại amino acid tham gia cấu tạo protein?",
                "answer": "Có 20 loại amino acid tham gia cấu tạo protein."
            },
            {
                "question": "TB_CĐPTHC_L1_026. Bậc cấu trúc thứ nhất của protein là gì?",
                "answer": "Bậc 1 của protein là trình tự các amino acid trong chuỗi polypeptide."
            },
            {
                "question": "TB_CĐPTHC_L1_027. Biến tính protein là gì?",
                "answer": "Hiện tượng protein mất cấu trúc không gian và chức năng do thay đổi điều kiện môi trường."
            },
            {
                "question": "TB_CĐPTHC_L1_028. Nucleic acid là gì?",
                "answer": "Là các phân tử đại phân tử (DNA và RNA), lưu trữ và truyền đạt thông tin di truyền."
            },
            {
                "question": "TB_CĐPTHC_L1_029. DNA có cấu trúc như thế nào?",
                "answer": "Xoắn kép, cấu tạo từ hai chuỗi polynucleotide liên kết với nhau bằng liên kết hydrogen."
            },
            {
                "question": "TB_CĐPTHC_L1_030. Chức năng của DNA là gì?",
                "answer": "DNA mang, bảo quản và truyền đạt thông tin di truyền trong tế bào."
            },
            {
                "question": "TB_CĐPTHC_L1_031. Chức năng của mRNA là gì?",
                "answer": "mRNA mang thông tin di truyền từ DNA đến ribosome để tổng hợp protein."
            }
            // Thêm các câu hỏi CĐPTHC level 1 khác...
        ],
        level2: [

            {
                question: "TB_CĐPTHC_L2_002. Ribosome có cấu tạo gồm mấy tiểu phần?",
                answer: "2"
            },
            // Thêm các câu hỏi CĐPTHC level 2...
        ],
        level3: [
            {
                question: "<p>TB_CĐPTHC_L3_001. Có bao nhiêu thông tin dưới đây là đúng về các phân tử sinh học? </p><p> (1) Sự thay đổi màu trong ống nghiệm khi đun nóng dung dịch glucose với dung dịch Benedict thì màu của dung dịch sẽ chuyển dần từ xanh lục sang vàng và cam rồi xuất hiện kết tủa đỏ gạch.</p><p>(2) Có thể sử dụng chuối chín hoặc đường để thực hiện thí nghiệm nhận biết sự có mặt của glucose.</p><p>(3) Một trong các nguyên lí của thí nghiệm nhận biết protein bằng phép thử Biuret là những nguyên tử nitrogen liên kết với $Cu_2$$^+$ tạo thành phức chất có màu đỏ.</p><p>(4) Trong thí nghiệm nhận biết lipid bằng phép thử nhũ tương, khi cho dầu ăn vào cồn và lắc đều sẽ thấy dầu ăn với cồn tách thành 2 lớp riêng biệt, không hòa tan với nhau.</p>",
                answer: "2"
            },
            {
                question: "TB_CĐPTHC_L3_002. Hãy chỉ ra sự khác biệt cơ bản trong cấu trúc phân tử của tinh bột và cellulose.",
                answer: "Tinh bột: do nhiều phân tử glucose liên kết với nhau dưới dạng phân nhánh và không phân nhánh. Cellulose: do nhiều phân tử glucose liên kết với nhau bởi các liên kết glycosid tạo ra cấu trúc mạch thẳng."
            },
            {
                question: "TB_CĐPTHC_L3_003. Vì sao khi bảo quản trứng sống, người ta dùng phương pháp bảo quản lạnh chứ không dùng phương pháp bảo quản nóng?",
                answer: "Trong trứng có nhiều protein, cấu trúc không gian của pr được hình thành bởi các liên kết hydrogen, không bền với nhiệt độ cao, …	Dùng phương pháp bảo quản lạnh là bảo quản trứng trong điều kiện nhiệt độ thấp: trong điều kiện nhiệt độ thấp, liên kết hydrogen không bị đứt, cấu trúc không gian của pr không bị phá vỡ, nó chỉ ức chế và làm giảm hoạt tính của pr nên trứng lâu bị hỏng. Không dùng phương pháp bảo quản nóng (bảo quản trứng trong điều kiện nhiệt độ cao): nhiệt độ cao làm cho liên kết hydrogen bị phá vỡ, cấu trúc không gian protein bị phá vỡ và protein mất hoạt tính, làm cho trứng nhanh bị hỏng."
            },
            {
                question: "TB_CĐPTHC_L3_004. Khi phân tích thành phần % nucleotide của vật chất di truyền ở các loài sinh vật khác nhau người ta thu được bảng số liệu. Hãy cho biết loại vật chất di truyền của mỗi loài. Giải thích.",
                image: "/media/Grade10/cautaonucleicacid.png",
                answer: "Loài I và loài II có DNA cấu trúc 2 mạch vì trong phân tử có 4 loại nucleotide A, T, G, C; A = T và G = C; Loài III có DNA cấu trúc 1 mạch vì trong phân tử có 4 loại nucleotide A, T, G, C; A khác T và G khác C; Loài IV có cấu trúc 2 mạch RNA vì trong phân tử có 4 loại nucleotide A, U, G, C; A = U và G = C; Loài V có RNA cấu trúc 1 mạch vì trong phân tử có 4 loại nucleotide A, U, G, C; A khác U và G khác C."
            },
            {
                question: "TB_CĐPTHC_L3_005. Trong tế bào động vật, các loại cấu trúc dưới tế bào nào có chứa cả protein và nucleic acid? Hãy nêu sự khác nhau giữa các nucleic acid có trong các loại cấu trúc đó về: số mạch, dạng cấu trúc, loại đơn phân.",
                answer: "Ở tế bào động vật, ba loại cấu trúc dưới tế bào có chứa protein và acid nucleic là: Ribosome (chứa rRNA và protein), Ti thể/lục lạp (chứa DNA vòng và protein); Nhân tế bào (chứa DNA và protein). Trong ribosome, rRNA có Mạch đơn, dạng cuộn xoắn, 4 loại nitrogenus base (U, A, G, C). Trong ti thể/lục lạp, DNA mạch kép, dạng vòng, 4 loại nitrogenus base (T, A, G, C). DNA trong nhân có mạch kép, dạng thẳng, 4 loại nitrogenus base (T, A, G, C)."
            },
            // Thêm các câu hỏi CĐPTHC level 3...
        ],
        level4: [

            {
                question: "<p>TB_CĐPTHC_L4_001. Hình sau mô tả cấu trúc của một số phân tử lipid.</p><p>a. Hãy nêu tên của các loại lipid I, II, III.</p><p>b. Nêu tên của các phần A, B của I và C, D của phân tử II.</p><p>c. Nêu một chức năng quan trọng của kiểu lipid I và kiểu lipid II</p>",
                image: "/media/Grade10/cacloailipid.png",
                answer: "<p>a.Tên các loại lipid: I là Phospholipid; II là triglyceride; III là Steroid.</p><p>b.Các thành phần của I: A là đầu ưa nước, B là đuôi kị nước; Các thành phần của II: C là glycerol, D là acid béo.</p><p>c.Chức năng của I: Cấu tạo nên màng sinh học; Chức năng của II: dự trữ năng lượng.</p>"
            },
            {
                question: "TB_CĐPTHC_L4_002. Hoạt tính của protein do cấu trúc không gian của nó quyết định. Bằng kĩ thuật di truyền người ta tạo được 2 phân tử protein đơn phân có trình tự acid amin giống hệt nhau nhưng ngược chiều (từ đầu N đến đầu C). Hai phân tử protein này có cấu trúc không gian và hoạt tính giống nhau không? Tại sao?",

                answer: "Hai phân tử protein này không có cấu trúc không gian và hoạt tính giống nhau. Vì liên kết peptid có tính phân cực từ đầu N đến đầu C hai chuỗi polipeptide có trình tự giống nhau nhưng ngược chiều sẽ có gốc R hướng về các hướng khác nhau nên cấu trúc bậc 2, 3 hoàn toàn khác nhau làm cho hoạt tính protein thay đổi hoặc không có hoạt tính."
            },
            {
                question: "TB_CĐPTHC_L4_003 [HSGTPHN2526 - 1.5 điểm]. Nêu vai trò của liên kết hydrogen trong các phân tử: cellulose, DNA và protein.",

                answer: "<p>a. Vai trò của liên kết hydrogen:</p><p>Trong cellulose: liên kết hydrogen giữa các phân tử ở các mạch hình thành nên các bó dài dạng vi sợi sắp xếp xen phủ tạo nên cấu trúc dai và vững chắc.</p><p>- Trong DNA: Các nucleotide giữa hai mạch của DNA liên kết với nhau bằng liên kết hydrogen theo nguyên tắc bổ sung (A liên kết với T bằng 2 liên kết hydrogen và G liên kết với C bằng 3 liên kết hydrogen và ngược lại).Đây là các liên kết yếu nhưng có số lượng lớn đảm bảo cho DNA vừa có tính bền vững lại dễ dàng có thể bị cắt đứt để tạo điều kiện cho DNA thực hiện các chức năng sinh học và dễ phát sinh các đột biến, làm nguyên liệu cho tiến hóa.</p><p>- Trong protein: Các amino acid trong chuỗi polypeptid bậc 1 hình thành liên kết hydrogen giữa nhóm C- O và N - H ở các vòng xoắn gần nhau tạo nên cấu trúc bậc 2 của protein.</p>"
            },
            {
                question: "TB_CĐPTHC_L4_004 [HSGTPHN2526 - 1.5 điểm]. Dung dịch trong mỗi ống nghiệm 1, 2, và 3 có chứa một trong các chất sau: glucose, hồ tinh bột, lòng trắng trứng, các điều kiện thí nghiệm xảy ra. Dựa vào các kết quả trong Bảng 1, kiểm tra bằng các thuốc thử, em hãy xác định mỗi ống nghiệm có một chất nào ở trên (Biết rằng kí hiệu + là kết quả có phản ứng, - là không phản ứng). Giải thích.",
                image: "/media/Grade10/thuhchc.png",
                answer: "<p>- Ống nghiệm 1 có lòng trắng trứng, vì lòng trắng trứng chứa protein albumin, khi thử nghiệm Biuret sẽ cho kết tủa màu tím.</p><p>- Ống nghiệm 2 có hồ tinh bột, vì hồ tinh bột khi gặp thuốc thử Lugol (KI) sẽ chuyển màu từ màu vàng sang màu xanh tím đặc trưng.</p><p>- Ống nghiệm 3 có glucose, vì khi glucose là loại đường khử, khi gặp thuốc thử Benedict sẽ tạo kết tủa màu đỏ gạch.</p>"
            },
            {
                question: "TB_CĐPTHC_L4_005 [HSGLC2526 - 0.5 điểm]. Hình sau mô tả một bậc cấu trúc của một phân tử sinh học phổ biến trong các tế bào. Hãy cho biết tên phân tử sinh học được mô tả trong hình, Hình ảnh mô tả cấu trúc bậc nào của phân tử sinh học đó?",
                image: "/media/Grade10/proteinhsg2526.png",
                answer: "<p>Tên phân tử sinh học được mô tả là protein. Hình mô tả cấu trúc bậc 3 của phân tử này.</p><p>Hình vẽ thể hiện cấu trúc không gian 3 chiều của một chuỗi polypeptide, được ổn định bởi nhiều loại liên kết khác nhau như liên kết hydrogen, liên kết ion, cầu disulfide và tương tác kị nước. Đây là đặc điểm của cấu trúc bậc 3.</p><p> Mỗi ý 0.25 điểm.</p>"
            },
            {
                question: "TB_CĐPTHC_L4_005 [HSGLC2526 - 2 điểm]. Nêu 8 vai trò sinh học chính của phân tử được mô tả trong hình dưới đây.",
                image: "/media/Grade10/proteinhsg2526.png",
                answer: "<p>Các vai trò sinh học chính của protein bao gồm:</p><p>- Cấu tạo: Là thành phần cấu tạo chủ yếu của tế bào và cơ thể (màng sinh chất, NST...).</p><p>- Xúc tác: Hầu hết các enzyme có bản chất là protein, xúc tác cho các phản ứng sinh hóa.</p><p>- Điều hòa: Nhiều hormone là protein, có vai trò điều hòa các quá trình trao đổi chất.</p><p>- Bảo vệ: Các kháng thể (immunoglobulin) bảo vệ cơ thể chống lại tác nhân gây bệnh.</p><p>- Vận chuyển: Vận chuyển các chất (ví dụ: hemoglobin vận chuyển oxygen).</p><p>- Vận động: Tham gia vào sự vận động của cơ thể và tế bào (ví dụ: actin, myosin).</p><p>- Tiếp nhận thông tin tế bào: protein đóng vai trò là thụ thể tiếp nhận tín hiệu từ bên trong hay bên ngoài tế bào.</p><p>- Dự trữ: Dự trữ các amino acid (ví dụ: albumin trong trứng).</p><p> Mỗi ý 0.25 điểm.</p>"
            },
            {
                question: "<p>TB_CĐPTHC_L4_005 [HSGLC2526 - 2 điểm]. </p><p>Để tìm hiểu sự thay đổi của tế bào quả trong quá trình chín, người ta tiến hành cắt 1 lát chuối chín và 1 lát chuối xanh (cùng loài), sau đó nhuộm bằng dung dịch lugol có potassium iodide và quan sát kết quả trên kính hiển vi. Các phát biểu sau đây về thí nghiệm trên là đúng hay sai? Giải thích.</p><p>(a) Mẫu nhuộm lát chuối chín cho màu xanh tím.</p><p>(b) Hàm lượng glucose trong lát chuối xanh cao hơn lát chuối chín.</p><p>(c) Bào quan bắt màu xanh tím quan sát được dưới kính hiển vi là lạp bột (bào quan lưu trữ các hạt tinh bột).</p><p>(d) Mẫu lát chuối xanh có nhiều hạt tinh bột hơn mẫu lát chuối chín.</p>",

                answer: "<p>(a) Sai. Vì ở quả chuối đã chín, lượng tinh bột giảm, nhuộm với lugol không bắt màu xanh tím đặc trưng.</p><p>(b) Sai. Vì tế bào quả chuối đã chín, lượng tinh bột trong bột lạp giảm do chuyển thành glucose nên lượng glucose trong chuối chín cao hơn chuối xanh.</p><p>(c) Đúng. Vì bột lạp là bào quan dự trữ tinh bột.</p><p>(d) Đúng. Vì các dạng lạp thể (kể cả bột lạp) trong tế bào thực vật có dự trữ tính bột.</p><p>(HS trả lời đúng đáp án nhưng giải thích sai hoặc không giải thích: 0, 25 điểm/ ý).</p>"
            },
            {
                question: "<p>TB_CĐPTHC_L4_005 [HSGLC2324 - 2 điểm]. </p><p>Cấu trúc không gian của DNA được duy trì bởi các liên kết hydrogen (H). Khi nâng nhiệt độ lên, các liên kết H sẽ bị phá hủy làm cho hai mạch đơn DNA tách nhau ra gọi là hiện tượng biến tính, ngược lại, khi hạ nhiệt độ kèm một số điều kiện đặc biệt, hai sợi đơn có thể kết cặp trở lại, gọi là hiện tượng hồi tính (như hình sau). Có hai mẫu DNA cùng bị biến tính hoàn toàn ở nhiệt độ 89°C. Khi làm biến tính hai mẫu này ở nhiệt độ 89°C trong cùng một môi trường, rồi hạ dần nhiệt độ và thêm một số điều kiện để xảy ra hiện tượng hồi tính, các sợi đơn DNA bắt cặp lại với nhau. Tuy nhiên, khi nâng nhiệt lần thứ hai để gây biến tính, người ta nhận thấy nhiệt độ biến tính giảm xuống còn 72°C.</p><p>a. Em hãy đưa ra lí do giải thích nhiệt độ biến tính ở lần sau thấp hơn lần đầu.</p><p>b. Nếu nhiệt độ biến tính ở lần sau bằng với lần đầu, em có nhận xét gì về cấu trúc của hai mẫu DNA trên? Giải thích.</p>",
                image: "/media/Grade10/bientinhhoitinh.png",
                answer: "<p>a. - Các mạch của mỗi mẫu bắt cặp lại với nhau nhưng bị lệch nên số liên kết hidrogen được hình thành ít hơn, làm giảm nhiệt nóng biến tính.</p><p> - Mạch đơn của mẫu DNA này bắt cặp với mạch đơn của mẫu kia nhưng do trình tự không giống nhau hoàn toàn nên bắt cặp ít, số liên kết hydrogen được hình thành ít hơn. Do đó nhiệt độ biến tính giảm.</p><p> b. - Hai mẫu DNA có trình tự nucoeltide hoàn toàn giống nhau và trong mỗi mẫu không có trình tự lặp lại. Khi bắt cặp có thể các mạch của một mẫu hoặc các mạch khác mẫu vẫn tạo ra các mẫu mới có trình tự giống ban đầu. Do đó, nhiệt độ biến tính không thay đổi.</p><p>- Hai mẫu ADN có trình tự nucoeltide hoàn toàn khác nhau và trong mỗi mẫu không có trình tự lặp lại. Khi bắt cặp chỉ các mạch cùng mẫu bắt cặp với nhau tạo ra mẫu giống ban đầu. Do đó, nhiệt độ biến tính không thay đổi.</p>"
            },
            {
                question: "TB_CĐPTHC_L4_006 [HSGLC2324 - 1 điểm]. Cho các mẫu vật chứa các phân tử sinh học và các hóa chất là thuốc thử đặc trưng (Ethanol 90%; Lugol; Fehling; Hỗn hợp NaOH 10% + CuSO4 1%) được sử dụng để nhận biết các phân tử đó. Biết rằng có đủ các điều kiện để phản ứng nhận biết diễn ra. Em hãy kẻ bảng vào giấy thi, điền tên hóa chất vào cột B tương ứng với các mẫu vật ở cột A và cho biết dấu hiệu đặc trưng khi phản ứng diễn ra ở cột C.",
                image: "/media/Grade10/bangthuhc.png",
                answer: "<p>1. Mẫu vật: Lòng trắng trứng gà; Hóa chất: Hỗn hợp NaOH 10% + CuSO₄ 1%; Dấu hiệu: Phản ứng tạo dung dịch màu tím.</p><p>2. Mẫu vật: Dầu lạc; Hóa chất: Ethanol 90%; Dấu hiệu: Nhũ tương dầu trong nước.</p><p>3. Mẫu vật: Dịch chiết chuối chín; Hóa chất: Fehling; Dấu hiệu: Kết tủa màu đỏ gạch.</p><p>4. Mẫu vật: Lát cắt quả chuối xanh; Hóa chất: Lugol; Dấu hiệu: Phức chất màu xanh tím.</p>"
            },

        ],
        level5: [
            {
                question: "TB-CCĐTCS-CW-001 (https://nhantri.top/Dientu/CacPTSH.html). Ghép các từ vào đúng vị trí trên hình về Các đại phân tử hữu cơ.",
                answer: "Carbohydrate - lipid - protein - nucleic acid."
            },
            {
                question: "TB-CĐPTHC-L5-001 (https://nhantri.top/Biologyexp/Thuduongkhu.html). <b>Thử đường khử:</b> Nghiên cứu mô phỏng về thí nghiệm xác định sử có mặt của đường khử (glucose). Mô tả lại thí nghiệm và giải thích tại sao thuốc thử Benedict hoặc Fehling có thể kết tủa đường khử tạo màu đỏ gạch?",
                answer: "<p>(1) CuSO₄ + 2 NaOH → Cu(OH)₂↓ + Na₂SO₄</p><p>(2) C₆H₁₂O₆ + 2 Cu(OH)₂ → C₆H₁₂O₇ + Cu₂O↓ + 2 H₂O.</p>"
            },
            {
                question: "TB-CĐPTHC-L5-002 (https://nhantri.top/Biologyexp/Thuiodine.html). <b>Thử tinh bột bằng Iodine:</b> Nghiên cứu mô phỏng về thí nghiệm thử hồ tinh bột bằng iodine. Mô tả lại thí nghiệm và giải thích tại sao thuốc thử iodine khi gặp hồ tinh bột lại đổi màu? Tại sao khi đung lên dung dịch lại mất màu và tại sao khi để nguội dung dịch lại đổi màu?",
                answer: "I₂ + Amylose (hồ tinh bột) ⇌ Hợp chất màu xanh tím. Khi đung nóng, cấu trúc amylose bị phá vỡ nên dung dịch mất màu. Khi để nguội, cấu trúc amylose được tái tạo nên dung dịch lại có màu xanh tím."
            },
            {
                question: "TB-CĐPTHC-L5-003 (https://nhantri.top/Biologyexp/Thutinhbot.html). <b>Thử tinh bột bằng Iodine:</b> Nghiên cứu mô phỏng về thí nghiệm thử hồ tinh bột bằng iodine. Mô tả lại thí nghiệm và giải thích kết quả thí nghiệm trong các tình huống khác nhau.",
                answer: "Che nửa lá; Lá đốm; Thiếu carbonic."
            },
           
          
            {
                question: "<p>TB-TPHH của TB-BTHSG-001. Các nhà khoa học nhân bản gene tạo ra protein hồng cầu mà họ nghi ngờ là protein màng. Từ trình tự nucleotide của gene, họ biết trình tự amino acid. Và từ trình tự này, làm thế nào họ đánh giá được khả năng protein này là một protein nguyên vẹn? Giả sử rằng đây là một protein không thể thiếu với một đoạn xuyên màng. Đề xuất các thí nghiệm sinh hóa hoặc hóa học có thể cho phép họ xác định xem protein được định hướng với đầu amino acid ở bên ngoài hay bên trong tế bào.",

                answer: "<p><b>Đánh giá khả năng protein có phải là protein hoàn chỉnh hay không:</b></p><p>1) Xác định các peptide tín hiệu:</p><p>- Các nhà nghiên cứu có thể tìm kiếm một peptide tín hiệu ở đầu N - terminal của chuỗi protein. Đoạn peptide này thường cho biết protein được định hướng về phía màng.</p><p>- Các công cụ dự đoán peptide tín hiệu (như signal P) có thể giúp xác định các chuỗi tín hiệu có thể có.</p><p>2) Dự đoán miến xuyên màng:</p><p>- Sử dụng các công cụ tính toán (TMHMM hoặc các biểu đồ hydropathy) để xác định các miền xuyên màng. Các protein với nhiều đoạn kị nước thường là protein xuyên màng.</p><p>- Nếu xác định được miền xuyên màng, ta có thể suy ra rằng protein này tương ứng với một protein hoàn chỉnh.</p><p>3) Phân tích các miền chức năng:</p><p>- Kiểm tra sự hiện diện của các miền chức năng đã biết trong chuỗi amino acid bằng cách sử dụng các cơ sở dữ liệu như Pfam hoặc SMART.</p><p>- Sự hiện diện của các miền bảo thủ tương ứng với các protein màng đã biết có thể cho ta biết rằng đây là một protein hoàn chỉnh.</p><p>4) Kiểm tra các biến đổi sau dịch mã:</p><p>Phân tích chuỗi để tìm các motif có thể là vị trí cho các biến đổi sau dịch mã (như phosphoryl hóa hoặc glycosyl hóa), đây là những biến đổi thường gặp ở các protein màng.</p><p><b>Thí nghiệm định hướng của protein</b></p><p>1) Sử dụng protease</p><p>Cho protein biểu hiện trong một dòng tế bào và xử lí tế bào với protease. Protease chỉ có thể tiếp xúc với miền ngoại bào. Nếu đầu N của protein bị cắt, đầu N sẽ nằm bên ngoài tế bào.Ngược lại, nếu nó vẫn nguyên vẹn, đầu N hướng vào bên trong.</p><p>2) Gắn kháng nguyên</p><p>Thêm một kháng nguyên gắn vào đầu N của protein.Nếu kháng nguyên có thể được phát hiện bằng một kháng thể không thâm nhập qua màng, đầu N có thể nằm ở phía ngoài tế bào.</p><p>Nếu không có tín hiệu, đầu N có thể nằm ở trong tế bào.</p><p>3) Gắn tín hiệu huỳnh quang</p><p>Gắn một protein huỳnh quang vào đầu N hoặc đầu C và quan sát sự phân bố huỳnh quang bằng cách sử dụng kính hiển vi huỳnh quang phù hợp. Nếu đầu N được quan sát bên ngoài tế bào thì đầu N nằm ở phía ngoại bào.</p><p>4) Xác định chức năng của protein</p><p>Nhiều protein có các tương tác đã biết (các phân tử mà protein có khả năng liên kết), thực hiện các thí nghiệm liên kết với protein đã cho.Vị trí của đầu N (ở phía trong hay phía ngoài) có thể ảnh hưởng đến chức năng hoặc điểm liên kết.</p><p>5) Kính hiển vi Electron Freeze Fracture</p><p>Kĩ thuật này có thể giúp quan sát các protein màng trong môi trường tự nhiên của chúng. Các mặt gãy khác biệt có thể cung cấp thông tin về định hướng dựa trên phân bố protein.</p>"
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-002. Các nhà khoa học đã phân lập được một loại protein có kích thước 31 kDa từ một loài vi khuẩn, kí hiệu là protein X. Họ đã tiêm protein X vào thỏ để kích thích hệ miễn dịch của thỏ sản sinh ra kháng thể đặc hiệu với protein X (kháng thể anti-X). Kháng thể anti-X được gắn lên một loại hạt nhựa đặc biệt để tạo thành một cột ái lực. Mô gan của chuột được nghiền nhỏ thành hỗn hợp đồng nhất (homogenate). Hỗn hợp này được cho chảy qua cột ái lực. Kháng thể anti-X trên cột sẽ bắt giữ các protein từ gan chuột có tương tác với protein X. Sau đó, họ tách các protein đã liên kết với kháng thể ra khỏi cột. Protein thu được (kí hiệu Y) sau khi giải tách sẽ được chạy điện di trên gel polyacrylamide SDS. Kết quả cho thấy một dải duy nhất trên gel, tương ứng với protein Y có kích thước 45 kDa. Thực hiện tương tự với mô gan bò, họ cũng thu được một protein (kí hiệu Z) có kích thước 45 kDa. Ba protein X (vi khuẩn), Y (chuột), Z (bò) được xử lí với một lượng nhỏ enzyme Trypsin. Tuy nhiên, protein X của vi khuẩn không bị cắt bởi Trypsin. Ngược lại, protein Y (chuột) và Z (bò) đều bị cắt thành các đoạn nhỏ hơn có kích thước 31 kDa và 14 kDa.</p><p>Trình tự amino acid của các đoạn polypeptide (protein đã bị cắt) được phân tích. Kết quả cho thấy 48% các amino acid trong protein X của vi khuẩn giống với các amino acid trong đoạn 31 kDa của chuột và 43% giống với đoạn 31 kDa của bò. So sánh các đoạn 31 kDa của chuột và bò cho thấy chúng có tới 89% amino acid giống nhau. Tương tự các đoạn 14 kDa của chuột và bò cũng có tới 92% amino acid giống nhau.</p><p>a) Dựa vào thông tin, hay cho biết trong số các protein trên, hai protein nào có quan hệ họ hàng gần gũi nhất? Giải thích.</p><p>b) Đoạn văn gợi ý gì về sự khác biệt trong cấu trúc miền (domain) của các protein?</p><p>c) Dữ liệu gợi ý gì về một cơ chế tiến hóa có thể xảy ra cho protein Y và Z?",

                answer: "<p>a) Protein Y (chuột) và Z (bò) là hai protein có quan hệ gần gũi nhất.</p><p>Giải thích:</p><p>- Sau khi xử lí Trypsin, cả Y và Z đều bị cắt thành hai đoạn 31 kDa và 14 kDa. Trình tự các amino acid của các đoạn này giống nhau tới 89% (đoạn 31 kDa) và 92% (đoạn 14 kDa), cho thấy sự tương đồng rất cao.</p><p>- Trong khi đó, protein X(vi khuẩn) chỉ có 48 % và 43 % tương đồng với đoạn 31 kDa của Y và Z, chứng tỏ X tiến hóa xa hơn so với Y và Z.</p><p>- Y và Z thuộc hai loài động vật có vú (chuột và bò), nên chúng có chung tổ tiên gần, dẫn đến sự bảo tồn cao về cấu trúc protein.</p><p>b) Protein X có cấu trúc đơn miền, protein Y và Z có cấu trúc hai miền.</p><p>Giải thích:</p><p>Protein X (vi khuẩn): có kích thước 31 kDa và không bị cắt bởi Trypsin, cho thấy nó có cấu trúc đơn miền (không chứa vị trí cắt Trypsin).</p><p>Protein Y và Z (chuột và bò): có kích thước 45 kDa, bị Trypsin cắt thành hai đoạn 31 kDa và 14 kDa. Do đó, chúng có cấu trúc hai miền:</p><p>- Miền 31 kDa tương đồng với protein X (có chức năng được bảo tồn)</p><p>- Miền 14 kDa là phần mở rộng, đặc trưng ở động vật có vú, chứa vị trí cắt Trypsin.</p><p>c) Dữ liệu cho thấy sự kết hợp miền hoặc hợp nhất gene trong quá trình tiến hóa.</p><p>Giải thích:</p><p>- Đoạn 31 kDa của Y và Z rất giống nhau (89 %) và có một phần tương đồng với protein X (48 - 43 %), gợi ý miền này được kế thừa từ một protein tổ tiên chung với X.</p><p>- Đoạn 14 kDa (giống nhau 92 % giữa Y và Z) có thể là miền mới được thêm vào sau khi phân nhánh giữa vi khuẩn và các động vật có vú, thông qua cơ chế sau:</p><p>+ Kết hợp exon mã hóa miền 31 kDa (tương tự X) với exon mã hóa miền 14 kDa mới.</p><p>+ Sáp nhập hai gene độc lập thành một gene mã hóa protein đa miền.</p><p>+ Sự bảo tồn cao giữa Y và Z phản ánh chọn lọc tự nhiên duy trì cấu trúc và chức năng của cả hai miền ở động vật có vú.</p>"
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-003. Tác động của nhiệt độ và thành phần lipid đối với tính linh hoạt của màng thường được nghiên cứu bằng cách sử dụng màng nhân tạo chỉ chứa một hoặc một vài loại lipid và không có protein. Giả sử các nhà khoa học đã tạo ra các màng nhân tạo sau:</p><p>- Màng 1: Được tạo hoàn toàn từ phosphatidylcholine với các acid béo no 16 carbon.</p><p>- Màng 2: Giống như màng 1, ngoại trừ việc mỗi acid béo 16 carbon có một liên kết đôi cis đơn.</p><p>- Màng 3: Giống như màng 1, ngoại trừ việc mỗi acid béo no chỉ có 14 nguyên tử carbon.</p><p>Sau khi xác định nhiệt độ chuyển pha của các mẫu đại diện cho mỗi màng, họ phát hiện ra rằng cộng sự phòng thí nghiệm của họ đã quên ghi lại các mẫu tương ứng với màng nào.Ba giá trị họ xác định được là - 36℃, 23℃ và 41℃. Hãy gán mỗi nhiệt độ chuyển pha này cho màng nhân tạo chính xác và giải thích.",

                answer: "<p>- 36℃: Màng 2 (acid béo 16 carbon với liên kết đôi cis đơn)</p><p>Giải thích: liên kết đôi cis làm giảm tính bão hòa của acid béo và giảm độ dày màng, dẫn đến tăng tính linh hoạt của màng. Do đó, màng này sẽ có nhiệt độ chuyển pha thấp hơn.</p><p>- 23℃: Màng 3 (acid béo 14 carbon)</p><p>Giải thích: Mặc dù acid béo này ngắn hơn (14 carbon) nhưng nó không có liên kết đôi, điều này làm co màng ít linh hoạt hơn so với màng có liên kết đôi. Nhiệt độ chuyển pha ở mức trung bình cho thấy sự cân bằng giữa chiều dài chuỗi carbon và độ bão hòa.</p><p>- 41℃: Màng 1 (acid béo no 16 carbon)</p><p>Giải thích: màng này có acid béo no 16 carbon nên có độ dày màng tăng, dẫn đến sự sắp xếp chặt chẽ hơn và ít linh hoạt hơn. Do đó, nhiệt độ chuyển pha cao hơn (vì màng cần nhiệt độ cao hơn để chuyển từ trạng thái gel sang trạng thái lỏng).</p>"
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-004. Dưới đây là các phân tử hóa học, hãy quan sát và trả lời các câu hỏi.</p><p>a) Cho biết mỗi chữ cái của một phân tử phù hợp với mỗi mô tả sau. Mỗi cấu trúc có thể phù hợp với nhiều mô tả.</p><p>i. Dạng mà carbohydrate được vận chuyển qua mạch rây ở thực vật.</p><p>ii. Dạng mà carbohydrate được dự trữ ở động vật.</p><p>iii. Một phân tử không tan trong nước.</p><p>iv. Một phân tử liên kết với các phân tử khác để tạo thành một polypeptide.</p><p>v. Một phân tử chứa liên kết ester.</p><p>b) Giải thích làm thế nào cấu trúc của phân tử nước làm cho nước trở thành một dung môi tốt.</p><p>c) Cấu trúc E có bao nhiêu đồng phân quang học?",
                image: "/media/Grade10/1626.png",
                answer: "<p>a) i. B - sucrose</p><p>ii. C - glycogen</p><p>iii. C - glycogen và D - lipid</p><p>iv. E - amino acid (valine)</p><p>v. D - lipid</p><p>b) Cấu trúc phân tử nước, với tính phân cực và khả năng tạo liên kết hydrogen, cho phép nước hoạt động như một dung môi tuyệt vời đối với nhiều loại chất, đặc biệt là các chất phân cực và ion. Điều này làm cho nước trở thành dung môi quan trọng trong nhiều quá trình sinh hóa.</p><p>c) Valine có một C bất đối (C liên kết với 4 nhóm chức khác nhau) nên có 2 đồng phân quang học.</p>"
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-005. Chuỗi bên của amino acid Histidine có vai trò rất quan trọng trong hoạt tính của một loại enzyme. Tuy nhiên chưa biết liệu trạng thái của chuỗi bên R của amino acid này cần ở dạng tích điện hay không tích điện để enzyme có thể hoạt động. Để trả lời câu hỏi, các nhà khoa học đã đo hoạt tính của enzyme ở các điều kiện pH khác nhau. Kết quả được biểu hiện trong hình 1 dưới đây. Biết rằng Histidine là một amino acid có chuỗi bên R mang nhóm HN⁺ nên khi pH tăng sẽ khiến các nhóm OH⁻ liên kết với chuỗi bên R dẫn tới khử điện tích của amino acid.</p><p>a) Histidine ở dạng nào cần thiết cho hoạt động của enzyme? Giải thích.</p><p>b) Vì sao sự thay đổi pH có thể làm thay đổi cấu hình protein?</p><p>c) Hãy nêu các yếu tố có thể làm thay đổi cấu trúc protein.</p><p>d) Một đường cong chuẩn độ cho sự mở ra của enzyme ribonuclease được hiển thị trong hình dưới. Được chồng lên đó là đường cong titration dự kiến cho sự ion hóa của chuỗi bên histidine với pK khoảng 4, điều này điển hình cho một histidine bị chôn vùi (pK cho chuỗi bên của amino acid tự do là 6). Đường cong chuẩn độ cho sự biến tính rõ ràng dốc hơn nhiều so với chuỗi bên. Với sự khác biệt giữa các đường cong chuẩn độ cho sự proton hóa histidine, làm thế nào có thể nói rằng sự proton hóa histidine gây ra sự mở ra của protein?</p>",
                image: "/media/Grade10/1627.png",
                answer: "<p>a) Histidine ở dạng proton hóa (tích điện dương) cần cho enzyme có thể hoạt động hiệu quả.</p><p>Giải thích: Histidine có một nhóm imidazole trong chuỗi bên R, có khả năng nhận hoặc cho proton tùy thuộc vào pH môi trường. Ở pH thấp, Histidine có thể tồn tại dưới dạng tích điện (HN⁺), giúp tương tác tốt hơn với cơ chất hoặc các nhóm chức khác trong enzyme làm tăng hoạt tính enzyme. Khi pH tăng, Histidine có thể mất điện tích, dẫn đến giảm khả năng tương tác và hoạt tính của enzyme.</p><p>b) Sự thay đổi pH có thể làm thay đổi cấu hình protein vì:</p><p>- Điện tích của nhóm chức: pH ảnh hưởng đến trạng thái ion hóa của các nhóm chức trong chuỗi bên R của amino acid.Khi pH thay đổi, các nhóm chức có thể nhận hoặc mất proton, dẫn đến sự thay đổi điện tích.</p><p>- Tương tác giữa các amino acid: Sự thay đổi điện tích có thể ảnh hưởng đến các tương tác giữa các amino acid trong protein, như liên kết ion, liên kết hydrogen và tương tác kị nước. Điều này có thể làm thay đổi cấu trúc không gian của protein.</p><p>- Biến đổi cấu trúc bậc 1, 2, 3, 4: Sự thay đổi cấu trúc có thể dẫn đến mất hoạt tính của enzyme hoặc thay đổi chức năng của protein.</p><p>c) Các yếu tố có thể làm thay đổi cấu trúc protein bao gồm:</p><p>1.	Thay đổi pH: Thay đổi pH ảnh hưởng đến điện tích và tương tác giữa các amino acid.</p><p>2.	Nhiệt độ: Nhiệt độ cao có thể làm mất cấu trúc bậc 2, 3 và 4 của protein(biến tính).</p><p>3. Nồng độ ion: Sự thay đổi nồng độ muối có thể ảnh hưởng đến tương tác giữa các amino acid và giữa các phân tử protein.</p><p>4. Tác nhân hóa học: Các chất hóa học như dung môi hữu cơ, chất khử hoặc oxy hóa có thể làm thay đổi cấu trúc protein.</p><p>5. Ánh sáng: Ánh sáng mạnh (tia UV, tia cực tím, tia X, ...) có thể gây ra sự biến đổi trong cấu trúc protein.</p><p>6. Tác động cơ học: Căng thẳng cơ học cũng có thể làm thay đổi cấu trúc protein.</p><p>7. Chất điều hòa dị lập thể: Chất hoạt hóa hoặc ức chế làm thay đổi cấu hình không gian enzyme.</p><p>d) Protein bị biến tính khi pH tăng từ 4 - 7</p><p>Histidine bị proton hóa bắt đầu từ pH khoảng 3,5 đến pH khoảng 7.</p><p>Có sự tương đồng giữa khoảng pH mà Histidine bị proton hóa và protein bị biến tính.</p><p>Quá trình biến tính của protein diễn ra nhanh hơn có thể là do khi một Histidine bị proton hóa, nó nhanh chóng kéo theo các Histidine khác bị proton hóa, làm protein biến tính nhanh chóng.</p><p>Lưu ý rằng cũng ngay khi một Histidine bị chôn vùi (pK là 4 trong ví dụ này) trở nên tiếp xúc với dung môi, pK của nó sẽ dịch chuyển về giá trị bình thường là 6, làm cho đường cong titration trở nên dốc hơn đáng kể.</p>"
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-006. Sự tổng hợp glutamine từ glutamic acid đòi hỏi việc tạo ra một chất trung gian được hoạt hóa, sau đó là một bước ngưng tụ để hoàn thành quá trình. Cả hai amino acid được hiển thị trong hình dưới đây. Trong bước ngưng tụ, ... được thay thế bởi ...</p><p>A. OH, NH₃.</p><p>B. ADN, NH₂</p><p>C. ATP, NH₃.</p><p>D. phosphate, NH₃.</p>",
                image: "/media/Grade10/1624.png",
                answer: "D. Cần có bước sử dụng ATP trước khi ngưng tụ."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-007. Con đường sinh tổng hợp cho hai amino acid E và H được thể hiện trong sơ đồ dưới đây. Một học sinh quan sát thấy rằng chất E ức chế enzyme V và chất H ức chế enzyme X. Vậy thì enzyme T có nhiều khả năng chịu sự ức chế người phản hồi bởi chất nào?</p><p>A. H.</p><p>B. B</p><p>C. C.</p><p>D. E.</p>",
                image: "/media/Grade10/1622.png",
                answer: "C. E tăng ức chế V, C không chuyển thành D mà chuyển thành F, F tăng làm H tăng, ức chế X làm C tăng. C tăng sẽ ức chế T."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-008. Tại sao gạo nếp lại có tính dẻo cao?",
                answer: "Vì gạo nếp có nhiều sợi amilopectin. Ngoại trừ mạch thẳng còn có cấu trúc phân nhánh. Cứ 24 - 30 phân tử glucose lại phân nhánh một lần nhờ liên kết α 1-6 glucoside."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-009. Sự phân cực, điện tích và khối lượng của các phân tử có thể ảnh hưởng đến tốc độ khuếch tán thụ động qua màng tế bào. Các amino acid và các thuốc như aspirin khác nhau cả về hiệu quả và vị trí hấp thụ. Hình dưới đây trình bày cấu trúc hóa học và giá trị pka của aspirin và arginine. Mỗi phát biểu dưới đây là đúng hay sai?</p><p>A. Aspirin khuếch tán qua màng chủ yếu trong dạ dày vì các phân tử aspirin ở dạng khử proton tại pH khoảng 1,6 có nhiều hơn trong dạ dày.</p><p>B. Dựa vào khối lượng phân tử, người ta có thể mong đợi rằng aspirin khuếch tán qua màng dễ dàng hơn arginine.</p><p>C. Dải pH tối ưu để hấp thụ arginine bằng khuếch tán thụ động là từ 2,18 đến 9,04.</p><p>D. Omeprazole, là chất ức chế bơm proton ngăn chặn sự hấp thụ aspirin vào máu trong ít phút đầu sau khi uống thuốc.</p><p>E. sự nở ra khi đông đặc.</p>",
                image: "/media/Grade10/1623.png",
                answer: "A. Sai (trạng thái proton hóa); B. Sai (C₉H₈O₄=180 > C₆H₁₄N₄O₂=174); C. Sai (COO⁻: -1; NH₃⁺: +1; NH₂⁺: +1; Tổng điện tích +1 nên phân cực, không phải dải hấp thụ bằng khuếch tán thụ động.); D. Đúng. Khi pka lớn hơn pH của môi trường, phân tử nhận H⁺ và tồn tại ở trạng thái acid, ngược lại khi pka nhỏ hơn pH của môi trường thì phân tử nhường H⁺ và tồn tại ở trạng thái base. Omeprazole tăng pH dạ dày, làm aspirin nhương H⁺ và phân cực, tích điện, không vận chuyển chủ động và thụ động được. Tuy nhiên, do acid dạ dày luôn được tiết ra nên nó chỉ hiệu quả trong ít phút."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-010. Dung dịch sucrose 0,3 M và dung dịch glycerol 0,3 M đều có áp suất thẩm thấu tương đương với áp suất thấm thấu bên trong tế bào hồng cầu (RBC) của người. Tuy nhiên khi treo (có giá đỡ) RBC vào các dung dịch riêng biệt trong khoảng một giờ, các tế bào treo trong dung dịch glycerol bị vỡ (hemo-lysis). Những kết luận nào sau đây là chính xác?</p><p>A. Glycerol ưa nước hơn sucrose.</p><p>B. Nước từ dung dịch glycerol đi vào tế bào, đẩy dung dịch glycerol ra ngoài thành dung dịch ưu trương.</p><p>C. Glycerol thẩm thấu qua màng tế bào dễ dàng hơn sucrose.</p><p>D. Sucrose là một disaccharide cần protein vận chuyển đặc hiệu để đi qua màng tế bào hồng cầu.</p>",
                answer: "C, D. Glycerol phân cực nhẹ, khối lượng nhỏ hơn so với surose."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-011. Thành tế bào của nhiều vi khuẩn được bao phủ được một lớp màng nhầy có thành phần polysaccharide hoặc protein. Người ta tiến hành nghiên cứu sự tổng hợp hyaluronan, một loại polysaccharide có thể cấu tạo nên màng nhầy, gồm có hai loại đơn phân N-acetylglucosamine (GlcNAc) và acid glucuronic (GlcUA) xếp xen kẽ nhau, dưới tác dụng của enzyme hyaluronan synthase trên màng tế bào.</p><p>Hyaluronan sythase được trộn với cơ chất ban đầu - một tetrasaccharide có đánh dấu phóng xạ (như hình 1 dưới đây) trong các điều kiện: không bổ sung, có bổ sung riêng lẻ, bổ sung hỗn hợp các phân tử đường ở dạng hoạt hóa cần thiết cho sự tổng hợp GlcNAc, GlcUA. Sau thời gian ủ, người ta tiến hành sắc kí bản mỏng sản phẩm thu được ở các điều kiện thí nghiệm (như hình 2 dưới đây), các chữ số bên trái thể hiện số gốc đường trong phân tử carbohydrate được xác định dựa trên chất chuẩn. Mỗi nhận định dưới đây là Đúng hay Sai?</p><p>A. Hyaluronan synthase xúc tác việc gắn thêm các gốc đường ở dạng disaccharide.</p><p>B. Các gốc đường được gắn vào đầu khử của tetrasaccharide ban đầu.</p><p>C. Do tốc độ gắn các gốc GlcUA nhanh hơn nhiều so với GlcNAc nên các sản phẩm trung gian có gốc GlcNAc ở đầu không khử sẽ tích lũy, do đó, các sản phẩm này có gốc đường là số lẻ.</p><p>D. Khả năng cố định đạm của vi khuẩn sống tự do trong đất <em>Azotobacter vinelandii</em> ở các điều kiện sống X có độ dày lớp màng nhầy 0,01 μm cao hơn ở điều kiện Y 0,05 μm vì dễ dàng lấy lực khử cho quá trình này.</p>",
                image: "/media/Grade10/1618.png",
                answer: "A. Sai; B. Sai; C. Sai (tốc độ gắn của GlcUA chậm hơn); D. Sai (màng càng dày thì càng kị khí, cố định đạm càng tốt)."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-012. Để xác định vai trò của amino acid trong hoạt động xúc tác của enzyme, người ta thường sử dụng công nghệ DNA tái tổ hợp để tạo ra các dạng đột biến thay thế amino acid trong phân tử enzyme, sau đó phân tích cấu trúc, chức năng của enzyme đột biến và so sánh với enzyme kiểu dại. Trong một nghiên cứu, các nhà khoa học đã phân tích cấu trúc trung tâm hoạt động của enzyme lactase dehydrogenase (LDH), xúc tác cho quá trình khử pyruvate thành lactate. Liên kết giữa các gốc amino acid trong trung tâm hoạt động với pyruvate và NADH được thể hiện ở hình 1 dưới đây (Gln: glutamin; Arg: arginine; His: histidine; Asp: aspartate; Thr: threonine; Ile: isoleucine; chữ số trên từng amino acid biểu thị vị trí của nó trên chuỗi polypeptide; dấu = giữa các nguyên tử O và H biểu thị liên kết hydrogen). Công thức cấu tạo của một số gốc amino acid và oxaloacetate được biểu diễn ở hình 2 dưới đây.</p><p>A. Glycerol ưa nước hơn sucrose.</p><p>B. Nước từ dung dịch glycerol đi vào tế bào, đẩy dung dịch glycerol ra ngoài thành dung dịch ưu trương.</p><p>C. Glycerol thẩm thấu qua màng tế bào dễ dàng hơn sucrose.</p><p>D. Sucrose là một disaccharide cần protein vận chuyển đặc hiệu để đi qua màng tế bào hồng cầu. Hãy trả lời các câu hỏi sau:</p><p>1) Tác động của sự hay thế Arg¹⁰⁹ bằng Gln lên enzyme LDH là:</p><p>A. giảm hoạt tính và khả năng liên kết của LDH với pyruvate.</p><p>B. giảm hoạt tính của LDH.</p><p>C. giảm khả năng liên kết của LDH với pyruvate.</p><p>D. không ảnh hưởng đến LDH.</p><p>E. tăng hoạt tính và khả năng liên kết của LDH với pyruvate.</p><p>F. tăng khả năng liên kết của LDH với pyruvate.</p><p>2) Tác động của sự thay thế Arg¹⁷¹ bằng Lys trên enzyme LDH là:</p><p>A. giảm hoạt tính và khả năng liên kết của LDH với pyruvate.</p><p>B. giảm hoạt tính của LDH.</p><p>C. giảm khả năng liên kết của LDH với pyruvate.</p><p>D. không ảnh hưởng đến LDH.</p><p>E. tăng hoạt tính và khả năng liên kết của LDH với pyruvate.</p><p>F. tăng khả năng liên kết của LDH với pyruvate.</p><p>3) Liên kết giữa Ile²⁵⁰ với NADH trong trung tâm hoạt động enzyme là:</p>A. tương tác kị nước.</p><p>B. cầu bisulfate.</p><p>C. liên kết hydrogen.</p><p>D. liên kết ion.</p><p>4) Khi thay thế Gln¹⁰² bằng Arg, enzyme có khả năng chuyển hóa oxaloacetate mà không phải là pyruvate vì:</p><p>A. nhóm methyl kị nước của pyruvate sẽ tương tác với nhóm guanidinium ưa nước của Arg. Enzyme đột biến lại gắn kết với oxaloacetate nhờ vào tương tác ion mạnh giữa chuỗi bên của Arg và nhóm carboxyl của oxaloacetate.</p><p>B. Nhóm methyl kị nước của pyruvate sẽ không tương tác với nhóm guanidinium ưa nước của Arg. Enzyme đột biến lại gắn kết với oxaloacetate nhờ vào tương tác ion mạnh giữa chuỗi bên của Arg và nhóm carboxyl của oxaloacetate.</p><p>C. Nhóm methyl kị nước của pyruvate sẽ không tương tác với nhóm guanidinium ưa nước của Arg. Enzyme đột biến lại gắn kết với oxaloacetate nhờ vào tương tác ion yếu giữa chuỗi bên của Arg và nhóm carboxyl của oxaloacetate.</p><p>5) Một bạn học sinh cho rằng việc thay thế một amino acid lớn hơn trong vị trí hoạt động cho phép một cơ chất lớn hơn liên kết. Nhận định này là Đúng hay Sai?</p>",
                image: "/media/Grade10/1619.png",
                answer: "<p>1) A, vì Arg tham gia vào liên kết ở vùng trung tâm hoạt động, Arg có gốc NH₂ tích điện còn Gln không tích điện; </p><p>2) D, vì Arg có 2 nhóm NH₂ tích điện, tạo liên kết hydro với trung tâm hoạt động, Lysine cũng có gốc NH₃ tích điện để hình thành liên kết hydrogen với trung tâm hoạt động của enzyme; </p><p>3) A, Ile không phân cực nên không thể là liên kết hydrogen, không gắn trực tiếp với NADH nên không thể là liên kết ion, không có S nên không thể là cầu bisulfate, NADH cũng không phân cực nên tương tác với Ile bằng tương tác kị nước; </p><p>4) B, vì Arg có NH₂ tích điện, ưa nước còn Gln không phân cực, kị nước (tương tác kị nước chuyển thành liên kết ion); </p><p>5) Đúng. Vì trung tâm hoạt động mở rộng sẽ có khả năng hình thành nhiều liên kết hơn với cơ chất.</p>"
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-013. Glycogen (và amylopectin) là polymer của glucose và có phân nhánh. Chuỗi mạch thẳng của polymer này bao gồm các liên kết α (1 → 4) và chuỗi phân nhánh được hình thành bởi liên kết α (1 → 6) như trong hình 1 dưới đây. Trong quá trình phân giải, các gốc glucose được giải phóng lần lượt từ đầu tận cùng của chuỗi bởi enzyme phosphorylase cho đến phía vị trí phân nhánh. Sau đó, liên kết α (1 → 6) của nhánh bị cắt bởi enzyme cắt nhánh. Hãy cho biết mỗi nhận định sau là Đúng hay Sai?</p><p>A. Cho một phân tử glucose gồm 10000 gốc glucose, cứ 10 gốc thì phân nhánh, vậy có 489 chuỗi nhánh ở đầu tận cùng được cắt bởi phosphorylase.</p><p>B. Cho một phân tử glucose gồm 10000 gốc glucose, cứ 10 gốc thì phân nhánh, vậy có 482 chuỗi nhánh ở đầu tận cùng được cắt bởi phosphorylase.</p><p>C. Đồ thị 3 ở hình 2 thích hợp cho sự phân cắt của enzyme phosphorylase. Giả sử rằng phosphorylase phân cắt lần lượt tất cả các gốc glucose của một chuỗi thẳng không phân nhánh.</p><p>D. Đồ thị 2 ở hình 2 thích hợp cho sự phân cắt của enzyme cắt nhánh.</p>",
                image: "/media/Grade10/1620.png",
                answer: "<p>A. Đúng, vì số enzyme cắt nhánh sẽ là 1 + 2 + 4 + ... + 2⁸ = 511; Số chuỗi nhánh được cắt bởi phosphorylase là 489; </p><p>B. Sai; </p><p>C. Đúng vì tỉ lệ xấp xỉ 1 : 1; </p><p>D. Sai, vì enzyme cắt nhánh chỉ cắt liên kết α (1 → 4) để một polymer lớn được cắt thành các polymer nhỏ.</p>"
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-014. Các phân tử phổ biến nhất trong các tế bào là</p><p>A. lipids.</p><p>B. carbohydrate.</p><p>C. nucleic acid.</p><p>D. nước.</p>",
                answer: "D."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-015. Tất cả carbohydrate</p><p>A.là một polymers.</p><p>B. là một hay nhiều đường đơn.</p><p>C. được tìm thấy ở màng sinh học.</p><p>D. hòa tan trong các dung môi không phân cực hơn trong nước.</p>",
                answer: "B."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-016. Các câu dưới đây về cấu trúc bậc một protein là không đúng?</p><p>A. Nó có thể được phân nhánh.</p><p>B. Nó được tổ chức với nhau bằng liên kết.</p><p>C. Nó xác định cấu trúc bậc ba của protein.</p><p>D. Nó mang trình tự amino acid của protein.</p>",
                answer: "A."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-017. Câu nào dưới đây về phản ứng trùng hợp là không đúng?</p><p>A. Cơ sở quá trình tổng hợp polysaccharide và protein.</p><p>B. Chúng liên quan đến liên kết cộng hóa trị.</p><p>C. Phản ứng sử dụng nước một chất tham gia.</p><p>D. Phản ứng trùng hợp khác nhau sản xuất ra các sản phẩm khác nhau.</p>",
                answer: "D."
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-018. Hình dưới mô tả đường đơn lactose. Có rất nhiều phân tử carbon. Xem như bạn chưa nhìn thấy cấu trúc này bao giờ. Lactose là một loại đường khử tìm thấy trong sữa. Nó được tạo ra bằng phản ứng giữa 2 đường đơn glucose và galactose.</p><p>a.	Đề xuất 2 chức năng mà lactose có thể có.</p><p>b.Tên phản ứng tạo nên lactose là gì?</p><p>c. Xác định liên kết X trong hình vẽ.</p><p>d. Vẽ hình mô tả cấu trúc của các phân tử đường glucose và galactose.</p><p>e. Dùng thông tin trong hình vẽ, α - glucose hay β - glucose được dùng để tạo lactose? Giải thích.</p><p>f. Giống như lactose, sucrose cũng là đường đôi. Nếu bạn được giao một dung dịch lactose và một dung dịch sucrose, làm thế nào bạn có thể phân biệt chúng.</p>",
                image: "/media/Grade10/0805.png",
                answer: "<p>a. Lactose có thể là nguồn năng lượng; nó có thể chuyển hóa thành glucose và galactose, cung cấp nguồn nguyên liệu  xây dựng cho các phân tử lớn hơn, cấu trúc tế bào.</p><p>b. Phản ứng trùng ngưng.</p><p>c. Liên kết glycosidic.</p><p>d. Vẽ hình.</p><p>e. Alpha glucose, do nhóm –OH nằm phía dưới.</p><p>Dựa vào tính khử để phân biệt lactose và sucrose. Thực hiện thí nghiệm Benedict’s, lactose cho màu nâu đỏ, sucrose thì không.</p>"
            },
            {
                question: "<p>TB-TPHH của TB-BTHSG-019. Protein có những bậc cấu trúc nào? Nêu các loại liên kết và tương tác hóa học có vai trò chính trong sự hình thành và duy trì mỗi bậc cấu trúc đó.</p>",
                answer: "<p>- Protein có 4 bậc cấu trúc: bậc 1 là trình tự các amino acid trên chuỗi pholypeptide, bậc 2 là dạng xoắn alpha và mặt phẳng beta, bậc 3 là cấu hình dạng không gian của chuỗi polypeptide để tạo thành phân tử protein biểu hiện chức năng.</p><p>- Cấu trúc bậc 1 được tạo ra bởi liên kết peptide là liên kết cộng hóa trị.</p><p>- Cấu trúc bậc 2 được hình thành chủ yếu nhờ liên kết hydrogen giữa các nguyên tử H với N hoặc O là thành phần của các liên kết peptide (khung polipeptide).</p><p>- Cấu trúc bậc 3 được hình thành chủ yếu nhờ tương tác kị nước giữa các nhóm R không phân cực và nhờ liên kết hydrogen giữa các nhóm R phân cực hoặc tích điện (các amino acid có tính kiềm và acid) của các amino acid.</p><p>Cấu trúc bậc 4 phổ biến được hình thành chủ yếu  do các  tương tác  tương tác van der Waals  giữa các tiểu phần (chuỗi) polypeptide với nhau. Cầu disulfide (- S - S -) được hình thành giữa các amino acid cystein là thành phần của các protein có vai trò hình thành ổn định ở các cấu trúc bậc 3 hoặc 4 của các protein nhất định.</p>",
            },
            {
                question: "TB-TPHH của TB-BTHSG-020. Histone là một protein nằm trong số các các protein được bảo tồn cao nhất sinh vật nhân chuẩn. Histone H4 được quan sát từ một hạt đậu và một con bò, chỉ khác 2 trong số 102 amino acid. So sánh các trình tự gene cho thấy nhiều khác biệt hơn, nhưng chỉ có hai thay đổi trình tự amino acid. Những quan sát này cho biết các đột biến thay đổi amino acid phải được chọn trong quá trình tiến hóa. Tại sao cho rằng các đột biến thay đổi amino acid trong histone gene có hại?",
                answer: "<p>- Protein histone là thành phần cấu tạo nên nhiễm sắc thể, một tiến hóa nhỏ tất nhiên sẽ ảnh hưởng rất lớn đến toàn bộ cơ thể sinh vật. Chính vì vậy, sự thay đổi ở bất kì vị trí nào sẽ là có hại cho tế bào. Trong khi với hệ gene vô cùng lớn, một đột biến xảy ra một cách ngẫu nhiên, có thể có hại hoặc ngược lại, đó là nguồn nguyên liệu có ý nghĩa trong chọn lọc thích nghi.</p><p>Một nghiên cứu cho rằng H4 hầu như không thay đổi sau hàng trăm triệu năm, kể từ khi có sự phân hướng động vật và thực vật trong quá trình tiến hóa.Những cải biến sau dịch mã như: methyl hóa, phosphoryl hóa, acetyl hóa các gốc R của amino acid có thể làm giảm điện tích dương của histone, làm thay đổi tương tác giữa histone và DNA cũng có thể cải biến biểu hiện gene.</p>",
            },
            {
                question: "TB-TPHH của TB-Em có biết?",
                answer: "<p>Khoảng 68 triệu năm trước, Tyrannosaurus rex, những con khủng long đáng sợ mà chúng ta chỉ nhìn thấy trong phim ảnh đã chết. Sau thời gian dài, khối thịt khổng lồ bị chôn vùi dưới 60 feet.</p><p>Năm 2003, chiếc xương đùi của nó đã được tìm thấy bởi thợ săn khủng long hóa thạch nổi tiếng, nhà sinh vật học, John Horner. Mary Schweitzer, một nhà cổ sinh vật học phân tử, đang thăm phòng thí nghiệm Montana của Horner từ Đại học bang Bắc Carolina. Cô ấy cắt vào xương và thấy rằng nó chứa tàn dư của các mô mềm (như tủy xương). Phát hiện này đáng chú ý, bởi vì cho đến khi đó các nhà khoa học vẫn nghĩ rằng sau khoảng một triệu năm, tất cả các mô mềm trong xương đều trở thành khoáng chất.</p><p>Trở lại bờ biển phía đông, Lewis Cantley, một nhà hóa sinh tại Đại học Harvard, đọc về nghiên cứu của Schweitzer trên một tờ báo và lần đầu thấy khả năng có thể phân lập và nghiên cứu các phân tử phức tạp của các mô mềm từ một sinh vật đã tuyệt chủng. Anh ta yêu cầu Schweitzer gửi cho anh ta một mẫu, và khi anh và các đồng nghiệp phân tích hóa thạch khủng long, họ đã tìm thấy những mảnh phân tử protein.</p><p>Các phân tử protein bao gồm các chuỗi dài riêng lẻ được gọi là các amino acid. Các mảnh protein lấy từ  T.rexbone được xác định là collagen, một chất được tìm thấy trong nhiều loài động vật hiện nay. Hơn thế nữa, trình tự của các amino acid trong các mảnh collagen khủng long có mối liên hệ chặt chẽ với collagen ở gà, và collagen khủng long xếp thành hình dạng rất giống với hình dạng của collagen ở chim. Việc giống với chim là không quá ngạc nhiên, bởi vì, dựa trên bằng chứng, các nhà khoa học tin rằng chim liên quan chặt chẽ đến tiến hóa khủng long. Phân tích phân tử của Cantley tiếp tục khẳng định niềm tin này. Protein là một trong bốn đại phân tử chính cấu trúc nên hệ thống sống.</p><p>Các đại phân tử này, bao gồm carbohydrate, lipid và acid nucleic. Đầu tiên, chúng lớn hơn; trọng lượng phân tử của một số nucleic acid đạt tới hàng tỉ dalton. Thứ hai, tất cả các phân tử đều chứa các nguyên tử carbon, và do đó thuộc về một nhóm của những gì được gọi là hóa chất hữu cơ. Thứ ba, các nguyên tử của các đại phân tử riêng lẻ liên kết với nhau chủ yếu là do liên kết cộng hóa trị, khiến chúng có cấu trúc ổn định và hình học đặc trưng ba chiều. Những hình dạng đặc biệt này là cơ sở của nhiều chức năng của các đại phân tử, đặc biệt các protein. Cuối cùng, carbohydrate, protein, chất béo và acid nucleic là những gì cơ bản của thế giới sống.</p>",
            },
        ],
    },
    // Tế bào nhân sơ

    saTBNS: {
        level1: [
            {
                "question": "TB_TBNS_L1_001. Tế bào nhân sơ có kích thước bao nhiêu?",
                "answer": "Tế bào nhân sơ có kích thước từ 1 µm đến 5 µm."
            },
            {
                "question": "TB_TBNS_L1_002. Tế bào nhân sơ có những hình dạng phổ biến nào?",
                "answer": "Tế bào nhân sơ có hình cầu, hình que và hình xoắn."
            },
            {
                "question": "TB_TBNS_L1_003. Lông của tế bào nhân sơ có cấu tạo như thế nào?",
                "answer": "Lông của tế bào nhân sơ ngắn hơn roi và có số lượng nhiều."
            },
            {
                "question": "TB_TBNS_L1_004. Lông trong tế bào nhân sơ có chức năng gì?",
                "answer": "Giúp tế bào bám dính và tiếp hợp với nhau hoặc bám vào bề mặt tế bào khác."
            },
            {
                "question": "TB_TBNS_L1_005. Roi của tế bào nhân sơ có cấu tạo như thế nào?",
                "answer": "Cấu tạo từ sợi protein, dài hơn lông và có thể có một hoặc nhiều roi."
            },
            {
                "question": "TB_TBNS_L1_006. Chức năng của roi trong tế bào nhân sơ là gì?",
                "answer": "Roi giúp vi khuẩn di chuyển về phía trước."
            },
            {
                "question": "TB_TBNS_L1_007. Màng ngoài của tế bào nhân sơ có cấu tạo như thế nào?",
                "answer": "Màng ngoài của tế bào nhân sơ chủ yếu cấu tạo từ lipopolysaccharide."
            },
            {
                "question": "TB_TBNS_L1_008. Chức năng của màng ngoài tế bào nhân sơ là gì?",
                "answer": "Màng ngoài bảo vệ tế bào khỏi sự tấn công của tế bào bạch cầu."
            },
            {
                "question": "TB_TBNS_L1_009. Thành tế bào của tế bào nhân sơ có cấu tạo như thế nào?",
                "answer": "Thành tế bào của tế bào nhân sơ được cấu tạo từ peptidoglycan."
            },
            {
                "question": "TB_TBNS_L1_010. Độ dày của thành tế bào nhân sơ là bao nhiêu?",
                "answer": "Thành tế bào nhân sơ có độ dày từ 10 nm đến 20 nm."
            },
            {
                "question": "TB_TBNS_L1_011. Màng tế bào của tế bào nhân sơ cấu tạo như thế nào?",
                "answer": "Màng tế bào của tế bào nhân sơ cấu tạo từ lớp kép phospholipid và protein."
            },
            {
                "question": "TB_TBNS_L1_012. Chức năng của màng tế bào nhân sơ là gì?",
                "answer": "Trao đổi chất có chọn lọc và diễn ra các quá trình chuyển hóa vật chất."
            },
            {
                "question": "TB_TBNS_L1_013. Tế bào chất trong tế bào nhân sơ có thành phần chủ yếu nào?",
                "answer": "Bào tương, một dạng keo lỏng chứa nước và các hợp chất hữu cơ và vô cơ."
            },
            {
                "question": "TB_TBNS_L1_014. Chức năng của tế bào chất là gì?",
                "answer": "Nơi diễn ra các phản ứng hóa sinh và duy trì hoạt động sống của tế bào."
            },
            {
                "question": "TB_TBNS_L1_015. Vùng nhân trong tế bào nhân sơ có cấu tạo như thế nào?",
                "answer": "Vùng nhân không có màng bao bọc và chứa một phân tử DNA dạng vòng."
            },
            {
                "question": "TB_TBNS_L1_016. DNA trong vùng nhân tế bào nhân sơ có cấu trúc như thế nào?",
                "answer": "DNA trong vùng nhân của tế bào nhân sơ có dạng vòng, mạch kép."
            },
            {
                "question": "TB_TBNS_L1_017. Ngoài DNA trong vùng nhân, tế bào nhân sơ có chứa DNA nào khác không?",
                "answer": "Tế bào nhân sơ còn chứa các plasmid, là các phân tử DNA nhỏ, dạng vòng."
            },
            {
                "question": "TB_TBNS_L1_018. Plasmid trong tế bào nhân sơ có chức năng gì?",
                "answer": "Mang các gen bổ sung cho tế bào, giúp chúng có khả năng chống lại kháng sinh."
            },

            {
                "question": "TB_TBNS_L1_019. Vi khuẩn Gram dương có thành tế bào như thế nào?",
                "answer": "Thành tế bào dày hơn và chứa nhiều peptidoglycan."
            },
            {
                "question": "TB_TBNS_L1_020. Tế bào nhân sơ phân chia bằng phương pháp nào?",
                "answer": "Tế bào nhân sơ phân chia bằng phương pháp phân chia nhị phân."
            },
            {
                "question": "TB_TBNS_L1_021. Vùng nhân trong tế bào nhân sơ có nhiệm vụ gì?",
                "answer": "Chứa thông tin di truyền và điều khiển các hoạt động sống của tế bào."
            },
            {
                "question": "TB_TBNS_L1_022. Lớp màng ngoài của tế bào nhân sơ có chức năng gì?",
                "answer": "Màng ngoài bảo vệ tế bào khỏi sự tấn công của các tế bào bạch cầu."
            },


            // Thêm các câu hỏi SA Tế bào nhân sơ level 1 khác...
        ],
        level2: [
            {
                "question": "TB_TBNS_L2_001. Tế bào nhân sơ có thể chia thành mấy loại vi khuẩn dựa trên cấu tạo thành tế bào?",
                "answer": "2."
            },
            {
                "question": "TB_TBNS_L2_002. Tế bào nhân sơ có hệ thống nội màng không?",
                "answer": "Tế bào nhân sơ không có hệ thống nội màng."
            },
            // Thêm các câu hỏi SA Tế bào nhân sơ level 2...
        ],
        level3: [
            {
                "question": "TB_TBNS_L3_001. Tế bào nhân sơ có thể sống ở môi trường nào?",
                "answer": "Sống trong nhiều môi trường khác nhau, bao gồm cả môi trường khắc nghiệt."
            },
            // Thêm các câu hỏi SA Tế bào nhân sơ level 3...
        ],
        level4: [
            {
                "question": "TB_TBNS_L4_001 [30-4-00]. Nêu cấu tạo và chức năng của màng sinh chất.",
                "answer": "<p>- Theo Davson – Danielli: Gồm hai lớp protein (trong – ngoài), hai lớp phospholipid ở giữa và màng có nhiều lỗ.</p><p>- Theo Singer – Nicolson (Cấu trúc khảm động): Gồm hai lớp phospholipid, các phân tử protein dính ở mặt ngoài, mặt trong hoặc xuyên màng.</p><p> - Chức năng: Bảo vệ tế bào, giúp tế bào trao đổi chất và truyền tin.</p>"
            },
            {
                "question": "TB_TBNS_L4_002 [HSGLC2324 - 0.5 điểm]. Dựa vào đâu mà Schleiden và Schwann có thể đưa ra kết luận <em>Mọi sinh vật sống đều được cấu tạo từ tế bào và các sản phẩm của tế bào</em>?",
                "answer": "Họ dựa vào kết quả công trình nghiên cứu của mình thấy được sự tương đồng về cấu tạo của tế bào thực vật và tế bào động vật. Trên cơ sở đó họ đã đưa ra học thuyết tế bào với nội dung: <em>Mọi sinh vật sống đều được cấu tạo từ tế bào và các sản phẩm của tế bào</em>."
            },
        ],
        level5: [
            {
                question: "TB-TBNS-Matching-001 (https://nhantri.top/Dientu/CnTBVK.html). Ghép các từ vào chỗ trống để hoàn thành bảng nội dung về tế bào nhân sơ.",
                answer: "Màng sinh chất - Lông nhung - Vùng nhân - Tế bào chất - Lông roi."
            },
        ],
    },
    // Tế bào nhân thực

    saTBNT: {
        level1: [
            {
                question: "TB_TBNT_L1_001. Quan sát hình ảnh sau và cho biết, bào quan số mấy là nơi tập trung chế biến, lắp ráp, đóng gói các phân tử protein, lipid rồi phân phối chúng đến nơi cần thiết.",
                image: "/media/Grade10/ndbmgg.png",
                answer: "6"
            },
            {
                question: "TB_TBNT_L1_002. Trong số các bào quan: ti thể, ribosome, peroxisome, lục lạp, có bao nhiêu bào quan không có màng bao bọc?",

                answer: "1"
            },
            {
                question: "TB_TBNT_L1_003. Cho các bào quan: bộ máy Golgi, nhân, lục lạp, ribosome, thành tế bào, ti thể. Có bao nhiêu bào quan có ở cả tế bào động vật và tế bào thực vật?",

                answer: "4"
            },
            {
                question: "TB_TBNT_L1_004. Cho các bào quan sau: bộ máy Golgi, lục lạp, ti thể, ribosome, nhân, lysosome, peroxisome, mạng lưới nội chất. Có bao nhiêu bào quan có chứa vật chất di truyền (DNA)?",

                answer: "3"
            },
            {
                question: "TB_TBNT_L1_005. Cho các cấu trúc: bộ máy Golgi, nhân, lục lạp, ribosome, thành tế bào, ti thể. Có bao nhiêu cấu trúc có ở cả tế bảo động vật và tế bào thực vật?",

                answer: "4"
            },
            {
                question: "TB_TBNT_L1_006. Trong số các đặc điểm sau đây, có bao nhiêu đặc điểm có ở tế bào nhân thực? (1) Có màng sinh chất; (2) Có vùng nhân chưa hoàn chỉnh; (3) Có các bào quan có màng bao bọc; (4) Có ribosome; (5) Có màng nhân; (6) Có thành peptidoglycan.",

                answer: "4"
            },
            {
                question: "TB_TBNT_L1_007. Trong số các đặc điểm dưới đây, có bao nhiêu đặc điểm có ở tế bào động vật? (1) Có màng sinh chất; (2) Tự dưỡng; (3) Dị dưỡng; (4) Có hệ thống nội màng; (5) Có thành chitin; (6) Có màng nhân; (7) Có thành peptidoglycan; (8) Có ribosome; (9) Có DNA; (10) Có thành cellulose.",

                answer: "6"
            },
            {
                question: "TB_TBNT_L1_008. Có bao nhiêu nhận định nhận định sau đây đúng khi nói về điểm khác nhau giữa ti thể và lục lạp? (1) Lục lạp có vai trò chính trong quang hợp, còn ti thể đảm nhận chức năng trong quá trình hô hấp tế bào. (2) Màng trong của ti thể gấp nếp, còn màng trong của lục lạp thì trơn nhẵn. (3) Ti thể không có hệ sắc tố, còn lục lạp có hệ sắc tố. (4) Ti thể chỉ có ở tế bào động vật còn lục lạp chỉ có ở tế bào thực vật. (5) Ti thể có chứa DNA còn lục lạp thì không.",

                answer: "3"
            },
            {
                question: "TB_TBNT_L1_009. Quan sát hình ảnh sau và cho biết, bào quan số mấy là hệ thống mạng lưới các túi dẹt và ống thông nhau, nơi đính gắn của ribosome?",
                image: "/media/Grade10/ndbmgg.png",
                answer: "9"
            },
            {
                question: "TB_TBNT_L1_010. Quan sát hình ảnh sau và cho biết, bào quan số mấy là dịch đặc bên trong nhân, chứa sợi nhiễm sắc (DNA và protein), điều khiển các hoạt động sống của tế bào?",
                image: "/media/Grade10/ndbmgg.png",
                answer: "8"
            },
            {
                question: "TB_TBNT_L1_011. Quan sát hình ảnh sau và cho biết, bào quan số mấy Bào quan được coi là nhà máy năng lượng của tế bào?",
                image: "/media/Grade10/ndbmgg.png",
                answer: "1"
            },
            {
                question: "TB_TBNT_L1_012. Quan sát hình ảnh sau và cho biết bào quan số mấy là nơi tập trung chế biến, lắp ráp, đóng gói các phân tử protein, lipid rồi phân phối chúng đến nơi cần thiết?",
                image: "/media/Grade10/ndbmgg.png",
                answer: "6"
            },
            {
                "question": "TB_TBNT_L1_013. Tế bào nhân thực có kích thước như thế nào?",
                "answer": "Tế bào nhân thực có kích thước khoảng 10 – 100 µm."
            },

            {
                "question": "TB_TBNT_L1_014. Nhân tế bào nhân thực có cấu trúc như thế nào?",
                "answer": "Có màng nhân bao bọc và chứa DNA cùng các hạch nhân."
            },
            {
                "question": "TB_TBNT_L1_015. Ribosome có chức năng gì trong tế bào?",
                "answer": "Ribosome là nơi tổng hợp protein."
            },

            {
                "question": "TB_TBNT_L1_016. Ribosome có cấu tạo như thế nào?",
                "answer": "Gồm hai tiểu phần, một lớn và một nhỏ, không có màng bao bọc."
            },
            {
                "question": "TB_TBNT_L1_017. Lưới nội chất có vai trò gì trong tế bào?",
                "answer": "Tham gia tổng hợp, vận chuyển và phân phối các sản phẩm sinh học."
            },
            {
                "question": "TB_TBNT_L1_018. Lưới nội chất có những loại nào?",
                "answer": "Lưới nội chất gồm lưới nội chất hạt và lưới nội chất trơn."
            },
            {
                "question": "TB_TBNT_L1_019. Bộ máy Golgi có chức năng gì?",
                "answer": "Phân loại, đóng gói và phân phối các protein và lipid."
            },
            {
                "question": "TB_TBNT_L1_020. Lysosome có vai trò gì trong tế bào?",
                "answer": "Lysosome phân hủy các chất thải và tái chế các bào quan cũ."
            },
            {
                "question": "TB_TBNT_L1_021. Không bào có chức năng gì ở tế bào thực vật?",
                "answer": "Điều hòa áp suất thẩm thấu và lưu trữ các chất như carbohydrate và muối."
            },
            {
                "question": "TB_TBNT_L1_022. Peroxysome có chức năng gì?",
                "answer": "Phân giải H₂O₂ và các chất độc trong tế bào."
            },
            {
                "question": "TB_TBNT_L1_023. Ti thể có vai trò gì trong tế bào?",
                "answer": "Nơi thực hiện hô hấp tế bào và sản xuất ATP."
            },
            {
                "question": "TB_TBNT_L1_024. Ti thể có cấu tạo như thế nào?",
                "answer": "2 màng, màng ngoài trơn và màng trong gấp nếp, chứa nhiều enzyme tổng hợp ATP."
            },
            {
                "question": "TB_TBNT_L1_025. Lục lạp có chức năng gì?",
                "answer": "Quang hợp, chuyển hóa năng lượng ánh sáng thành năng lượng hóa học."
            },
            {
                "question": "TB_TBNT_L1_026. Lục lạp có cấu tạo như thế nào?",
                "answer": "Lục lạp có màng kép và chứa các thylakoid xếp thành granum."
            },
            {
                "question": "TB_TBNT_L1_027. Tế bào chất có chức năng gì?",
                "answer": "Nơi diễn ra các hoạt động sống của tế bào."
            },
            {
                "question": "TB_TBNT_L1_028. Bộ khung xương tế bào có cấu tạo như thế nào?",
                "answer": "Gồm các sợi vi ống, vi sợi và sợi trung gian."
            },
            {
                "question": "TB_TBNT_L1_029. Trung thể có vai trò gì trong tế bào động vật?",
                "answer": "Tham gia hình thành thoi phân bào trong quá trình phân chia tế bào."
            },
            {
                "question": "TB_TBNT_L1_030. Trung thể có cấu tạo như thế nào?",
                "answer": "Gồm hai trung tử xếp vuông góc với nhau, mỗi trung tử chứa các vi ống."
            },
            {
                "question": "TB_TBNT_L1_031. Màng tế bào có cấu tạo như thế nào?",
                "answer": "Gồm lớp kép phospholipid và protein màng."
            },
            {
                "question": "TB_TBNT_L1_032. Màng tế bào có chức năng gì?",
                "answer": "Kiểm soát sự trao đổi chất giữa tế bào và môi trường, nhận tín hiệu từ môi trường."
            },
            {
                "question": "TB_TBNT_L1_033. Thành tế bào có chức năng gì trong tế bào thực vật?",
                "answer": "Bảo vệ và định hình tế bào thực vật."
            },
            {
                "question": "TB_TBNT_L1_034. Thành tế bào nấm được cấu tạo từ chất nào?",
                "answer": "Thành tế bào nấm được cấu tạo từ chitin."
            },
            {
                "question": "TB_TBNT_L1_035. Mối nối kín có chức năng gì?",
                "answer": "Ngăn không cho chất đi qua khe giữa các tế bào."
            },
            // Thêm các câu hỏi SA TBNT level 1 khác...
        ],
        level2: [
            {
                "question": "TB_TBNT_L2_001. Tế bào nhân thực có gì khác biệt so với tế bào nhân sơ?",
                "answer": "Có nhân chính thức, cấu trúc phức tạp hơn và có nhiều bào quan."
            },
            {
                question: "TB_TBNT_L2_002. Quan sát hình dưới đây và cho biết, tế bào ở hình số mấy là tế bào nhân sơ?",
                image: "/media/Grade10/chonnhanso.png",
                answer: "3"
            },
            {
                question: "TB_TBNT_L2_003. Hình dưới đây mô tả cấu trúc tế bào thực vật. Cấu trúc số mấy thực hiện quang hợp?",
                image: "/media/Grade10/ndluclap.jpg",
                answer: "2"
            },
            {
                question: "TB_TBNT_L2_004. Quan sát hình sau và cho biết nhân con là cấu trúc số mấy?",
                image: "/media/Grade10/ndnhan.png",
                answer: "4"
            },

            // Thêm các câu hỏi SA TBNT level 2...
        ],
        level3: [
            {
                question: "TB_TBNT_L3_001. Một nhà sinh học đã tiến hành lấy nhân của tế bào sinh dưỡng của tế bào 1 rồi cấy vào tế bào trứng của loài 2 đã bị hủy nhân. Sau nhiều lần thí nghiệm ông đã thu được các con ếch con từ tế bào đã chuyển nhân.Hãy cho biết các con ếch con này có đặc điểm của loài số mấy?",

                answer: "1"
            },
            {
                question: "TB_TBNT_L3_002. Phân biệt lưới nội chất hạt và lưới nội chất trơn về cấu trúc và chức năng.",

                answer: "Lưới nội chất hạt: là hệ thống xoang, trên màng có đính các ribosome, tổng hợp protein xuất bào và vận chuyển các chất trong tế bào, nằm gần nhân. Lưới nội chất trơn: là hệ thống ống phân nhánh, không đính hạt ribosome, có nhiều loại enzyme, là nơi tổng hợp lipid, chuyển hóa đường và phân hủy các chất độc hại, nằm gần màng sinh chất."
            },
            {
                question: "TB_TBNT_L3_003. Điểm khác nhau trong cấu trúc của tế bào động vật và tế bào thực vật dẫn đến sự khác nhau trong quá trình trao đổi nước của hai loại tế bào này như thế nào?",

                answer: "Tế bào TV có thành tế bào, tạo sức trương nước nên S = P - T, tế bào không bị vỡ trong môi trường nhược trương. Tế bào động vật không có thành nên S = P, tế bào có thể bị vỡ trong môi trường nhược trương. Tế bào TV mất nước gây co nguyên sinh, không làm thay đổi hình dạng tế bào. Tế bào ĐV khi mất nước bị biến dạng, tế bào bị nhăn nheo."
            },
            {
                question: "TB_TBNT_L3_004. Protein lạ xuất hiện trong máu người thường bị các tế bào bạch cầu phát hiện và phân hủy. Hãy cho biết tế bào bạch cầu phân hủy protein này theo cơ chế nào? Tại sao chỉ có protein lạ bị bạch cầu phân hủy còn các protein của cơ thể thì không?",

                answer: "Protein lạ bị phân hủy theo cơ chế thực bào: màng tế bào tiếp xúc với protein, lõm vào hình thành túi nhập bào → túi nhập bào di chuyển vào tế bào chất → dung hợp với lysosome, các enzyme thủy phân trong lysosome sẽ phân hủy protein lạ. Bạch cầu có thể phân biệt được protein lạ và protein của cơ thể nhờ các thụ thể trên màng tế bào bạch cầu. Chỉ những protein liên kết đặc hiệu được với thụ thể trên màng tế bào bạch cầu mới bị phân hủy."
            },
            {
                question: "TB_TBNT_L3_005. Erythropoetin (EPO) là loại hormone do thận tiết ra để kích thích việc sản sinh ra hồng cầu. Biết rằng EPO là một loại protein tiết, được glyco hóa nhiều. Cho biết cấu trúc nào làm nhiệm vụ tổng hợp và hoàn thiện EPO? Giải thích.",

                answer: "Mạng lưới nội chất hạt vì chức năng của lưới nội chất hạt là tổng hợp protein. Các protein sau khi được tổng hợp ở mạng lưới nội chất hạt sẽ được tập trung vào lòng túi để vận chuyển đến phức hệ Golgi. Tại đây chúng tiếp tục được hoàn chỉnh bằng cách được gắn thêm carbohydrate (glyco hóa), sau đó chúng được phóng thích đến màng sinh chất hay các lysosome hoặc được tiết ra ngoài."
            },
            {
                question: "TB_TBNT_L3_006. Chứng minh rằng lục lạp có cấu trúc phù hợp với chức năng.",

                answer: "Cấu trúc màng kép, bên trong là chất trền stroma trong suốt → Ánh sáng dễ dàng đi qua → Thuận lợi cho quá trình quang hợp; Đơn vị của các hạt grana là túi thylakoid, trên màng thylakoid có hệ sắc tố quang hợp → Tăng tổng diện tích bề mặt → hấp thu được nhiều photon ánh sáng; Có nhiều loại enzyme quang hợp → Xúc tác cho các phản ứng trong quá trình quang hợp, đặc biệt là pha tối; Có bộ máy di truyền độc lập: DNA, RNA, ribosome, enzyme,… → Di truyền độc lập trong tế bào chất (có khả năng tự phân chia để tăng số lượng lục lạp phù hợp với nhu cầu tổng hợp chất của cây); Có khả năng bị thoái hoá thành dạng sắc lạp khác → Tích luỹ chất màu (ở hoa, quả,…) giúp cây thụ phấn và phát tán hạt."
            },
            {
                question: "TB_TBNT_L3_007. Hãy chú thích các thành phần cấu tạo của tế bào động vật và thực vật trong hình sau:",
                image: "/media/Grade10/tbdvtv.png",
                answer: "TBĐV: 1 - ti thể; 2 - màng tế bào; 3 - tế bào chất; 4 - nhân; 5 - không bào nhỏ; 6 - trung thể; 7 - lysosome. TBTV: 1 - ti thể; 2 - màng tế bào; 3 - tế bào chất; 4 - nhân; 5 - không bào trung tâm; 8 - thành tế bào; 9 - lục lạp."
            },
            {
                question: "TB_TBNT_L3_008. Điền từ vào chỗ trống để hoàn thành sơ đồ cấu trúc của nhân.",
                image: "/media/Grade10/diennhan.png",
                answer: "1 - màng nhân; 2 - lỗ nhân; 3 - nhiễm sắc thể; 4 - nhân con."
            },
            {
                question: "TB_TBNT_L3_009. Điền vào chỗ trống các cấu trúc bên dưới đây bằng các từ gợi ý: Lưới nội chất trơn, lưới nội chất hạt, ribosome, màng nhân.",
                image: "/media/Grade10/cacbophan.png",
                answer: "1 - nhân; 2 - mạng lưới nội chất trơn; 3 - mạng lưới nội chất hạt; 4 - ribosome."
            },
            {
                question: "TB_TBNT_L3_010. Điền vào chỗ trống các cấu trúc bên dưới đây bằng các từ gợi ý: Lưới nội chất trơn, lưới nội chất hạt, ribosome, màng nhân.",
                image: "/media/Grade10/thanhphantb.png",
                answer: "1 - mạng lưới nội chất hạt; 2 - nhân; 3 - màng nhân; 4 - lỗ nhân; 5 - ribosome; 6 - mạng lưới nội chất trơn; 7 - lysosome; 8 - túi tiết (bóng tải); 9 - màng tế bào; 10 - bộ máy Golgi."
            },
            {
                question: "TB_TBNT_L3_011. Chú thích hình cấu trúc ti thể bằng các từ gợi ý sau: mào, chất nền, DNA, màng trong, màng ngoài, ribosome.",
                image: "/media/Grade10/dientithe.png",
                answer: "1 - màng trong; 2 - màng ngoài; 3 - DNA; 4 - chất nền; 5 - mào; 6 - ribosome"
            },
            {
                question: "TB_TBNT_L3_012. Hoàn thành cấu trúc lục lạp bằng các từ gợi ý: DNA, màng trong, thylakoid, màng ngoài, stroma, ribosome.",
                image: "/media/Grade10/dienluclap.png",
                answer: "1 - màng trong; 2 - màng ngoài; 3 - DNA; 4 - chất nền (stroma); 5 - ribosome; 6 - thylakoid"
            },
            {
                question: "TB_TBNT_L3_013*. Tại sao nói tế bào là đơn vị cấu trúc của sự sống?",

                answer: "<p>- Mọi sinh vật đều được cấu tạo từ tế bào, tế bào là đơn vị sống bé nhất.</p><p>- Mọi quá trình sống đều diễn ra trong tế bào.</p><p>- Tế bào chỉ có thể được sinh ra từ những tế bào đã tồn tại trước.Trong lịch sử tiến hóa, chỉ giai đoạn xuất hiện tế bào thì sự sống mới biểu hiện đầy đủ các đặc tính của sự sống.</p>"
            },
            {
                question: "TB_TBNT_L3_014*. Vì sao tế bào binh thường không gia tăng mãi về kích thước? Điều kiện nào thì chọn lọc tự nhiên có thể làm cho sinh vật đơn bào gia tăng kích thước?",

                answer: "<p>- Tế bào không thể gia tăng mãi về kích thước vì khi có kích thước lớn thì tỉ lệ S/ V sẽ giảm làm giảm tốc độ trao đổi chất của tế bào với môi trường.</p><p>- Khi tế bào có kích thước quá lớn thì sự khuếch tán của các chất tới các nơi bên trong tế bào cũng cần nhiều thời gian hơn.</p><p>- Khi tế bào có kích thước lớn thì đáp ứng của tế bào với các tín hiệu từ bên ngoài cũng sẽ chậm hơn vì tế bào thu nhận và đáp ứng lại các tín hiệu từ môi trường chủ yếu dựa trên con đường truyền tin hoá học.</p><p>- Trong điều kiện sinh vật đơn bào này sống chung với những loài sinh vật đơn bào ăn thịt chúng thì những tế bào nào có kích thước lớn hơn sẽ ít bị ăn thịt hơn.</p>"
            },
            {
                question: "TB_TBNT_L3_015*. Hãy mô tả tiến trình thí nghiệm dung hợp hai tế bào của hai loài động vật khác nhau để chứng minh các phân tử prôtêin của màng sinh chất có khả năng di chuyển hay không.",

                answer: "<p>Trước tiên người ta phải đánh dấu protein màng của hai loài khác nhau sao cho có thể phân biệt được chúng (đánh dấu bằng đồng vị phóng xạ hoặc bằng chất phát quang), sau đó cho các tế bào của hai loài tiếp xúc và dung hợp với nhau(nhờ sự trợ giúp của các chất nhất định).</p><p> Sau từng khoảng thời gian một, quan sát các dấu chuẩn của từng loài trên tế bào lai dưới kính hiển vi. Nếu protein màng của các loài đan xen với nhau trên tế bào lai thì chứng tỏ các protein màng đã dịch chuyển. Tuy nhiên, nếu các protein của từng loài không pha trộn vào nhau mà vẫn nằm ở hai phía riêng biệt của tế bào lai thì ta vẫn chưa thể kết luận chắc chắn là protein màng không di chuyển. Vì protein của cùng một loài có thể vẫn di chuyển trong loại tế bào đó nhưng khó có thể di chuyển sang màng tế bào của loài khác.</p>"
            },
            {
                question: "TB_TBNT_L3_016*. Nêu các chức năng chủ yếu của lưới nội chất. Cho một ví dụ về một loại tế bào của người có lưới nội chất hạt phát triển, một loại tế bào có lưới nội chất trơn phát triển và giải thích chức năng của các loại tế bào này.",

                answer: "Chức năng chính của lưới nội chất hạt là tổng hợp các loại prôtêin dùng để tiết ra ngoài tế bào hoặc protein của màng tế bào cũng như protein của các lisosome. Chức năng của lưới nội chất trơn: Chứa các enzyme tham gia vào quá trình tổng hợp lipid, chuyển hoá đường và giải độc. Tế bào bạch cầu có lưới nội chất hạt phát triển vì chúng có chức năng tổng hợp và tiết ra các kháng thể. Tế bào gan có lưới nội chất trơn phát triển vì gan có chức năng giải độc."
            },

            // Thêm các câu hỏi SA TBNT level 3...
        ],
        level4: [
            {
                question: "TB_TBNT_L4_001. Phân biệt tế bào nhân sơ và tế bào nhân thực",

                answer: "<p>- Tế bào nhân sơ: Kích thước bé 0.2 - 10μm; Có ở vi khuẩn; Thành tế bào cấu tạo bằng; Peptitdoglycan; Một số có vỏ nhầy; Lông và roi được cấu tạo đơn giản từ các protein có tính đàn hồi; Tế bào chất không có hệ thống nội màng và các bào quan có màng bao bọc, không có hiện tượng chuyển động chất nguyên sinh; Có màng sinh chất gấp nếp thành mesosome; Ribosome có độ lắng li tâm 70S; Vùng nhân chưa có màng bao bọc, DNA dạng vòng không liên kết với protein histon; Có plasmid.</p><p>- Tế bào nhân thực: Kích thước 5 - 10μm; Có ở động vật, thực vật và nấm; Thành tế bào thực vật cấu tạo bằng cellulose, tế bào nấm cấu tạo bằng chitin, tế bào động vật không có thành tế bào; Không có vỏ nhầy; Lông và roi có cấu tạo phức tạp bằng hệ vi ống kiểu cấu trúc 9+2; Tế bào chất có hệ thống nội màng và các bào quan có màng bao bọc, có hiện tượng chuyển động của chất nguyên sinh; Không có mesosome; Ribosome có độ lắng li tâm 80S; Nhân có màng bao bọc, có nhân con; DNA thẳng liên kết với protein histon; Không có plasmid.</p>"
            },
            {
                question: "TB_TBNT_L4_002. Phân biệt cấu trúc, chức năng của protein xuyên màng và protein bám màng. Vì sao nói hai loại protein này có ảnh hưởng đến tính linh động của màng sinh chất?",

                answer: "<p>- Protein xuyên màng: có cấu tạo xuyên qua lớp phospholipid của màng một lần hoặc nhiều lần; có sự phân hóa các vùng ưa nước; vùng kị nước không phân cực nằm sâu trong lớp kép phospholipid; vùng phân cực ưa nước lộ ra bề mặt màng. Chức năng của protein xuyên màng là vận chuyển các chất qua màng; truyền tín hiệu và có hoạt tính enzyme.</p><p>- Protein bám màng bám vào phía mặt trong và mặt ngoài của màng; Không có vùng kị nước. Protein bám màng có chức năng tín hiệu nhận biết các tế bào, giúp tế bào ghép nối với nhau; xác định hình dạng tế bào; giữ một số protein vào các vị trí nhất định.</p><p>- Nói hai loại protein này có ảnh hưởng đến tính linh động của màng sinh chất vì: hai loại protein này có thể thay đổi vị trí, hình dạng trong không gian → tạo nên tính linh động, mềm dẻo cho màng; Các phân tử protein có khả năng chuyển động quay, lên xuống giữa hai lớp màng; Ngoài ra các phân tử protein phân bố tương đối đều trên màng, nhưng khi có sự thay đổi nào đó nào đó của môi trường thì protein lại có khả năng di chuyển tập hợp lại với nhau.</p>"
            },
            {
                question: "TB_TBNT_L4_003. Hãy nêu các bằng chứng ủng hộ giả thiết ti thể có nguồn gốc cộng sinh từ vi khuẩn. Tại sao nhiều nhà khoa học cho rằng Ti thể xuất hiện trước lạp thể trong quá trình tiến hóa?",

                answer: "<p>Bằng chứng ủng hộ giả thiết ti thể có nguồn gốc từ vi khuẩn: Ti thể chứa DNA giống DNA của vi khuẩn: các phân tử DNA vòng, trần không kết hợp với protein; Ti thể chứa ribosome giống ribosome của vi khuẩn: dạng ribosome có độ lắng 70S; Cơ chế tổng hợp protein trong ti thể tương tự như ở vi khuẩn; Ti thể có cấu trúc màng kép và phân đôi giống vi khuẩn: Trên màng của ti thể và màng của vi khuẩn đều có hệ enzyme hô hấp. </p><p>Nói ti thể xuất hiện trước lạp thể trong quá trình tiến hóa bởi vì: Toàn bộ giới sinh vật nhân thực: động vật, thực vật và nấm đều có ti thể nhưng chỉ có một nhóm sinh vật nhân thực (tảo và thực vật) có lạp thể → lạp thể xuất hiện sau trong quá trình tiến hóa.</p>"
            },
            {
                question: "TB_TBNT_L4_004. Nêu các chức năng chủ yếu của lưới nội chất. Cho một ví dụ về loại tế bào của người có lưới nội chất hạt phát triển, một loại tế bào có lưới nội chất trơn phát triển và giải thích chức năng của các loại tế bào này.",

                answer: "<p>- Chức năng chính của lưới nội chất hạt là tổng hợp các loại protein dùng để tiết ra ngoài màng tế bào hoặc protein của màng tế bào cũng như protein của các lysosome.</p><p>- Chức năng của lưới nội chất trơn: Chứa các enzyme tham gia vào quá trình tổng hợp lipid, chuyển hóa đường và giải độc cho tế bào.</p><p>- Tế bào bạch cầu có lưới nội chất hạt phát triển vì chúng có chức năng tổng hợp và tiết ra các kháng thể.</p><p>- Tế bào gan có lưới nội chất trơn phát triển vì có chức năng giải độc.</p>",
            },
            {
                question: "TB_TBNT_L4_005. Loại bào quan trong tế bào nhân thực có chức năng làm cho tế bào có thể gia tăng kích thước nhanh chóng nhưng lại tiêu tốn ít năng lượng.Hãy giải thích chức năng của loại bào quan này.",

                answer: "<p>- Bào quan đó là không bào. Không bào lớn (không bào trung tâm) hút nước và gia tăng kích thước làm cho thành tế bào trương lên khi thành tế bào đã được axit hóa làm giãn ra. Do vậy tế bào có thể nhanh chóng gia tăng kích thước rồi sau đó mới tổng hợp thêm các chất cần thiết.</p><p>- Loại bào quan này ở thực vật còn có các chức năng dự trữ các chất dinh dưỡng, chứa các chất độc hại đối với các tế bào, là kho dự trữ các ion cần thiết cho tế bào; không bào ở cánh hoa còn chứa sắc tố giúp côn trùng đến thụ phấn và chứa các chất độc giúp thực vật chống lại các động vật ăn thực vật.</p>"
            },
            {
                question: "TB_TBNT_L4_006. Các tế bào động vật không có lysosome, trong khi ở thực vật không có bào quan này. Loại bào quan nào ở tế bào thực vật có thể thay thế chức năng của lysosome? Giải thích.",

                answer: "<p>Tế bào thực vật không có lysosome nhưng có không bào trung tâm. Loại bào quan này có ở tế bào thực vật có thể thay thế chức năng của lysosome ở tế bào động vật.</p><p>Vì không bào cũng có nhiều enzyme thủy phân và có chức năng phân giải các chất hữu cơ cũng như thủy phân các bào quan và tế bào già.</p>"
            },
            {
                question: "TB_TBNT_L4_007. Trong tế bào động vật có hai loại bào quan thực hiện chức năng khử độc, đó là hai loại bào quan nào? Cơ chế khử độc của hai loại bào quan đó có gì khác nhau?",

                answer: "<p>- Hai loại bào quan thực hiện chức năng khử độc trong tế bào động vật là: lưới nội chất trơn, và peroxysome. </p><p>- Lưới nội chất trơn khử độc bằng cách gắn nhóm (-OH) vào chất độc chuyển thành chất dẽ bị đào thải ra khỏi tế bào; peroxysome chỉ tham gia phân giải H₂O₂ sản phẩm độc hại thành nước nhờ enzyme catalase.</p>"
            },
            {
                question: "TB_TBNT_L4_008. Bào quan lysosome ở tế bào động vật được hình thành từ đâu? Tế bào cơ, tế bào thần kinh, tế bào hồng cầu, tế bào bạch cầu loại tế bào nào chứa nhiều lysosome nhất? Giải thích.",

                answer: "<p>- Bào quan lysosome ở tế bào nhân thực được hình thành từ bộ máy golgi. Cấu tạo dạng túi, màng đơn, chứa nhiều enzyme thủy phân làm nhiệm vụ tiêu hóa nội bào.</p><p>- Tế bào bạch cầu chứa lysosome nhiều nhất và nó đảm nhiệm chức năng tiêu diệt vi khuẩn, tế bào già, tế bào bị tổn thương.</p>"
            },
            {
                question: "TB_TBNT_L4_009. Bào quan nào chỉ có ở tế bào động vật, không có ở tế bào thực vật? Nêu cấu tạo và chức năng của bào quan trên? Tế bào thực vật có thực hiện được chức năng này không? Tại sao?",

                answer: "<p>- Bào quan đó là trung thể.</p><p>- Cấu tạo: Mỗi trung thể gồm hai trung tử xếp thẳng góc với nhau theo trục dọc. Trung tử là ống hình trụ, rỗng, dài có đường kính khoảng 0,13 μm gồm nhiều bộ ba vi ống xếp thành vòng.</p><p>- Chức năng: hình thành nên thoi vô sắc trong quá trình phân bào.</p><p>- Tế bào thực vật không có trung thể nhưng vẫn hình thành thoi phân bào vì tế bào thực vật vẫn có trung tâm tổ chức vi ống nhưng ở trạng thái phân tán.</p>"
            },
            {
                question: "TB_TBNT_L4_010. Trong cơ thể người, loại tế bào nào không có nhân, loại tế bào nào có nhiều nhân? Trình bày khái quát sự hình thành loại tế bào này.",

                answer: "Tế bào không nhân là hồng cầu, hình thành từ tê bào tủy xương (có 1 nhân) sau đó bị lysosome phân giải để thực hiện chức năng; tế bào nhiều nhân là tế bào bạch cầu."
            },
            {
                question: "TB_TBNT_L4_011. So sánh vị trí, cấu trúc, chức năng của màng sinh chất và màng nhân? Hãy cho biết dòng di chuyển của protein từ nơi tổng hợp đến màng sinh chất?",

                answer: "<p>Đều được cấu trúc bởi các thành phần giống nhau: lớp kép phospholipid và các phân tử protein khảm - động trong lớp kép phospholipid, carbohyđrate; Đều có chức năng bảo vệ, có các lỗ màng để thực hiện trao đổi chất.</p><p>Màng sinh chất: Vị trí: Bao bọc khối sinh chất bên trong tế bào; Cấu trúc: Có cấu trúc màng đơn; Có các dấu chuẩn glycoprotein; Chức năng: Thực hiện sự trao đổi chất giữa tế bào với môi trường ngoài tế bào; Bảo vệ toàn bộ khối sinh chất trong tế bào.</p><p>Màng nhân: Vị trí: Bao bọc nhân và ngăn cách giữa nhân và khối sinh chất; Cấu trúc: Có cấu trúc màng kép; Chức năng: Thực hiện sự trao đổi chất giữa nhân và tế bào chất; Bảo vệ nhân.</p><p>Dòng di chuyển của prôtêin từ nơi tổng hợp đến màng sinh chất: protein thường được tổng hợp tại ribosome trên lưới nội chất hạt rồi tạo thành các túi tiết đưa tới bộ máy Golgi để bao gói rồi đưa ra màng sinh chất.</p>"
            },
            {
                question: "TB_TBNT_L4_012. So sánh lưới nội chất ở tế bào bạch cầu và lưới nội chất ở tế bào gan của người.Giải thích sự khác nhau về lưới nội chất ở hai loại tế bào đó.",

                answer: "<p>- Giống nhau: Đều là hệ thống màng bên trong tế bào nhân thực, tạo thành hệ thống các ống xoang dẹp và ống thông với nhau, ngăn cách phần còn lại của tế bào chất.</p><p>- Khác nhau: Ở tế bào bạch cầu có lưới nội chất hạt phát triển còn ở tế bào gan có lưới nội chất trơn phát triển.</p><p>Giải thích sự khác nhau: Lưới nội chất hạt có chức năng chính là tổng hợp các loại protein dùng để tiết ra ngoài tế bào hoặc protein của màng tế bào cũng như protein của các lysosome; Lưới nội chất trơn chứa các enzyme tham gia vào quá trình tổng hợp lipid, chuyển hoá đường và giải độc; Tế bào bạch cầu có lưới nội chất hạt phát triển vì chúng có chức năng tổng hợp và tiết ra các kháng thể; Tế bào gan có lưới nội chất trơn phát triển vì chúng có chức năng giải độc.</p>"
            },
            {
                question: "TB_TBNT_L4_013. Phân biệt túi vận chuyển (bóng tải), lysosome, peroxysome và không bào.",

                answer: "<p>- Bóng tải: là các túi vận chuyển đưa các chất đi khắp tế bào.</p><p>- Lysosome chứa enzyme thủy phân phân giải các thể lạ hoặc các chất cần cho tái chế.</p><p>- Peroxysome chứa nhiều enzyme dùng để gải độc các chất như ancol và tạo catalase để trung hòa hydroperoxide; </p><p>- Không bào là bào quan dự trữ một số chất cho tế bào, có thể tham gia vào việc tiêu hóa thức ăn ở một số loại tế bào.</p>"
            },
            {
                question: "TB_TBNT_L4_014. Các tế bào nhận biết nhau bằng các dấu chuẩn có trên màng sinh chất, theo em các dấu chuẩn là hợp chất hóa học nào? Chất này được tổng hợp và vận chuyển tới màng sinh chất như thế nào?",

                answer: "Dấu chuẩn là hợp chất glycoprotein: protein kết hợp với carbohydrate. Protein được tổng hợp ở các ribosome trên màng lưới nội chất hạt, sau đó được đưa vào trong xoang của lưới nội chất hạt → tạo thành túi → bộ máy Golgi. Carbohydrate được tổng hợp tại lưới nội chất trơn sau đó được chuyển đến bộ máy Golgi. Tại đây protein được hoàn thiện cấu trúc.Gắn thêm hợp chất polysaccharide → glycoprotein hoàn chỉnh → đống gói → đưa ra bên ngoài bằng cách xuất bào."
            },
            {
                question: "TB_TBNT_L4_015. Trong tế bào nhân thực những bào quan nào có khả năng tổng hợp ATP? So sánh cấu trúc và chức năng của các bào quan đó?",

                answer: "<p>Trong tế bào nhân thực bào quan có khả năng tổng hợp ATP là ti thể và lục lạp: ti thể tổng hợp ATP trong chu trình Krebs và chuỗi chuyền e hô hấp; còn lục lạp tổng hợp ATP trong pha sáng của quang hợp.</p><p>Giống nhau: Đều là bào quan có cấu trúc màng kép trong tế bào nhân thực; Bên trong chứa DNA dạng vòng, ribosome, protein và enzyme; Đều có nguồn gốc cộng sinh từ vi khuẩn trong tế bào nhân thực; Đều là bào quan chuyển hóa năng lượng trong tế bào.</p><p>Khác nhau: vị trí; cấu tạo màng trong; hệ enzyme; vị trí của ion H⁺</p>"
            },
            {
                question: "TB_TBNT_L4_016. So sánh cấu trúc của tế bào thực vật và tế bào động vật. Sự giống nhau và khác nhau đó phản ánh điều gì?",

                answer: "<p>- Giống nhau: thành phần chính; nhân hoàn chỉnh; các bào quan. </p><p>- Khác nhau: thành tế bào, chất nền ngoại bào, lục lạp, không bào trung tâm, chất dự trữ, trung thể.</p>"
            },
            {
                question: "TB_TBNT_L4_017. Nếu một người uống thuốc penicillin với một lượng lớn thì chỉ vài ngày trong tế bào gan có một loại bào quan tăng gấp đôi, số lượng bào quan này chỉ trở lại bình thường trong vòng 5 ngày khi thôi dùng thuốc.Điều này chứng tỏ penicillin là chất như thế nào đối với cơ thể? Tên gọi, cấu tạo và chức năng của bào quan có sự thay đổi đó?",

                answer: "<p>Pelicillin là chất độc đối với cơ thể và gan có chức năng khử độc. Bào quan có sự thay đổi là mạng lưới nội chất trơn.</p><p>Cấu tạo: Lưới nội chất là hệ thống màng tạo thành các ống và xoang dẹt thông nhau; Trong xoang có chứa nhiều enzyme tổng hợp lipid, chuyển hóa carbohydrate và enzyme khử độc thuốc và chất độc. </p><p>Chức năng: Tổng hợp lipid: dầu thực vật, phospholipid, hormone có thành phần là steroid như hormone sinh dục ở động vật có xương sống, tuyến thượng thận; Chuyển hóa carbohydrate; Khử độc: phương thức chủ yếu là bổ sung thêm nhóm OH, làm cho nó rễ tan do vậy đào thải khỏi cơ thể.</p>"
            },
            {
                question: "TB_TBNT_L4_018. Trong cấu trúc của một tế bào thực vật điển hình có hai bào quan tham gia quá trình chuyển hóa năng lượng.Phân biệt những chi tiết quan trọng nhất liên quan đến cấu trúc và chức năng của hai bào quan đó.",

                answer: "<p>- Trong tế bào thực vật điển hình, hai bào quan tham gia vào chuyển hóa vật chất và năng lượng là ti thể và lục lạp, giữa hai bào quan này, phân biệt về mặt cấu trúc và chức năng bao gồm: - Đều có màng kép, song màng trong ti thể gấp nếp còn màng trong lục lạp trơn, không đóng vai trò trong hoạt động chuyển hóa năng lượng.</p><p>- Bên trong hệ thống màng kép, ti thể không có hệ thống nội màng, ở lục lạp có các túi dẹt xếp chồng lên nhau tạo ra hệ thống grana.</p><p>- Các thành phần enzyme của chuỗi vận chuyển điện tử trên màng thylakoid và màng trong ti thể cũng như hệ thống các enzyme trong chất nền lục lạp và chất nền ti thể khác nhau. </p><p>- Ti thể có vai trò phân giải chất hữu cơ, chuyển hóa năng lượng trong chất hữu cơ thành hóa năng trong các lực khử và hóa năng trong ATP cung cấp các hoạt động sống, lục lạp có vai trò chuyển quang năng thành hóa năng dự trữ trong các hợp chất hữu cơ.</p>"
            },
            {
                question: "TB_TBNT_L4_019. Sơ đồ mô tả lát cắt của một tế bào niêm mạc ruột non ở người. Tế bào này thích nghi với 3 chức năng: Vận chuyển chủ động các chất từ tế bào vào dòng máu; Tổng hợp các enzyme; Khuếch tán nhanh chóng các cơ chất từ xoang ruột vào tế bào chất của tế bào niêm mạc. Dựa trên hình ảnh về cấu trúc của tế bào niêm mạc ruột này, giải thích sự phù hợp giữa cấu trúc và 3 chức năng kể trên.",
                image: "/media/Grade10/niemmacruot.png",
                answer: "<p>- Để vận chuyển chủ động các chất từ tế bào chất vào dòng máu, tế bào cần sự có mặt của ti thể cung cấp ATP cho hoạt động vận chuyển chủ động. </p><p>- Để tổng hợp các enzyme, tế bào cần có hệ thống lưới nội chất hạt, trên đó có các hạt ribosome tiến hành tổng hợp các chuỗi polypeptide cấu thành enzyme. Tế bào cần sử dụng bộ máy golgi để hoàn thiện enzyme đó tạo ra sản phẩm hoàn thiện.</p><p>- Để khuếch tán nhanh các chất từ xoang ruột vào trong tế bào chất của tế bào niêm mạc cần có màng sinh chất với diện tích lớn, tế bào thích ứng bằng cách tạo ra các vi nhung làm tăng tổng diện tích khuếch tán.</p>"
            },
            
            {
                question: "TB_TBNT_L4_020 [HSGTPHN2526-1.5 điểm]. Khi uống nhiều rượu hoặc uống thuốc quá liều thì loại tế bào nào, bào quan nào trong cơ thể người phải tích cực làm việc để khử độc cho tế bào của cơ thể? Hãy cho biết cơ chế khử độc của bào quan đó.",

                answer: "<p>Khi uống nhiều rượu hoặc uống thuốc quá liều:</p><p>- Loại tế bào làm việc tích cực: Tế bào gan.</p><p>- Hai loại bào quan tích cực để khử độc trong tế bào là: mạng lưới nội chất trơn và peroxisome </p><p>- Cơ chế:</p><p>+ Mạng lưới nội chất trơn khử độc bằng cách gắn thêm nhóm hydroxyl (-OH) vào để làm tăng khả năng hòa tan trong nước, khiến chúng dễ dàng bị đẩy ra khỏi cơ thể.</p><p>+ Peroxysome khử chất độc rượu và các chất độc khác bằng cách chuyển hydrogen tới oxygen để hình thành peroxide (H₂O₂), chất này ngay lập tức được enzyme catalase phân giải thành nước và oxygen.</p>"
            },
            {
                question: "<p>TB_TBNT_L4_021 [HSGTPHN2526-1.5 điểm]. Bảng 1 cho biết thành phần chủ yếu của thành tế bào và cấu tạo cơ thể của 4 sinh vật (kí hiệu A, B, C và D). </p><p>a. Sinh vật A, B, C và D tương ứng với các sinh vật nào sau đây: thực vật, động vật, nấm, vi khuẩn.</p><p>b.Cho biết vật chất di truyền của các sinh vật trên.</p>",
                image: "/media/Grade10/thanhtbsv.png",
                answer: "<p>a. Sinh vật A là nấm; sinh vật B là thực vật; sinh vật C là vi khuẩn; sinh vật D là động vật.</p><p>b.Vật chất di truyền của sinh vật A, B, D (nấm, thực vật, động vật) là DNA kép, dạng thẳng có kết hợp với protein Histon tạo NST.</p><p>Vật chất di truyền của sinh vật C(vi khuẩn) là DNA kép, dạng vòng không kết hợp với protein.</p>"
            },
            {
                question: "<p>TB_TBNT_L4_022 [HSGTPHN2526-2.5 điểm]. Hình 1 mô tả cấu trúc màng sinh chất của sinh vật.</p><p>a.Hãy chỉ rõ các thành phần(1), (2), (3), (4).</p><p>b.Theo em, cấu trúc màng sinh chất mô tả trong Hình 2 là của tế bào động vật hay tế bào thực vật ? Giải thích.</p><p>c.Điều gì có thể xảy ra nếu thành phần(4) chiếm số lượng lớn trong cấu trúc màng sinh chất?</p>",
                image: "/media/Grade10/dienmsc.png",
                answer: "<p>a. Chú thích: (1) protein(xuyên màng); (2) phospholipid; (3) carbohydrate(hoặc glicoprotein); (4) Cholesterol.</p><p>b.Đây là màng tế bào động vật vì bên ngoài màng có cholesterol (chỉ có ở tế bào động vật).</p><p>c.Nếu thành phần 4 (cholesterol) có nhiều trong màng tế bào sẽ làm màng tế bào trở nên ổn định, vững chắc hơn. </p><p>Số cholesterol càng nhiều thì độ linh hoạt của màng càng kém, màng càng cứng và dễ vỡ.</p><p>Ví dụ: người béo phì thường có lượng cholesterol trong thành mạch máu cao.Khi cholesterol ở mạch máu cao (đặc biệt là ở não và tim) có thể gây vỡ mạch máu và dẫn tới đột qụy.</p>"
            },
            {
                question: "TB_TBNT_L4_023 [HSGLC2526-1.5 điểm]. Hoàn thành các chú thích từ A đến F trong sau để làm rõ cấu trúc màng sinh chất của tế bào. Kí hiệu nào có thể là enzyme và cũng có thể là kênh vận chuyển các chất qua màng hoặc là thụ thể tiếp nhận thông tin của tế bào? Giải thích.",
                image: "/media/Grade10/msc2526.png",
                answer: "<p>A- đầu ưa nước của phospholipid; B- đuôi kị nước của phospholipid; C – phospholipid kép; D – glycolipid; E – protein xuyên màng; F – carbohydrate.</p><p>(HS chú thích đúng 4 - 5 kí hiệu được 0, 25 điểm; 6: 0, 5 điểm)</p><p>Kí hiệu E có thể là enzyme trên màng, có thể là kênh vận chuyển, cũng có thể là thụ thể tiếp nhận thông tin của tế bào.</p><p>Giải thích: E là protein xuyên màng nên có thể có nhiều vai trò khác nhau.</p><p>(Mỗi ý 0.25 điểm).</p>"
            },
            {
                question: "<p>TB_TBNT_L4_024 [HSGLC2324-2.5 điểm]. Hình sau mô tả cấu trúc tế bào động vật điển hình.</p><p> a. Em hãy cho biết tên các cấu trúc X, Y, Z và T.</p><p>b. Giả sử có một phân tử amino acid có đánh dấu đồng vị phóng xạ được đưa vào tế bào và phân tử này sẽ tham gia cấu trúc protein xuất bào.Em hãy cho biết sự phối hợp giữa các cấu trúc X, Y, Z và T trong việc sử dụng phân tử amino acid trên.</p><p>c. Ở người bình thường, tế bào nào chứa nhiều cấu trúc Y nhất trong số các loại tế bào cơ tim, da, tụy? Giải thích.</p><p>d. Cấu trúc Z và T có lớp màng tương tự nhau, điều này có ý nghĩa gì trong việc phối hợp hoạt động giữa các bào quan trong tế bào?</p>",
                image: "/media/Grade10/cautrucxyzt.png",
                answer: "<p>a. X: nhân tế bào, Y: ti thể, Z: lưới nội chất, T: Golgi.</p><p>b. Nhân chứa DNA tổng hợp ra mRNA quy định cấu trúc protein xuất bào; Lưới nội chất (Z) là nơi liên kết các amino acid tổng hợp protein xuất bào dựa trên khuôn mRNA; Bộ máy Golgi là nơi lắp ráp, tạo cấu trúc không gian cho protein và đóng gói xuất bào. Ti thể là nơi cung cấp năng lượng ATP cho các hoạt động trên. </p><p>c. Ở người bình thường, tế bào cơ tim chứa nhiều ti thể nhất, vì ti thể cung cấp năng lượng ATP cho tế bào mà tế bào cơ tim hoạt động liên tục, cần nhiều năng lượng ATP nhất so với các tế bào da, tụy.</p><p>d. Lưới nội chất tạo sản phẩm rồi đưa vào túi tiết chuyển đến bộ máy Golgi. Nhờ cấu trúc màng giống nhau nên túi tiết dễ dàng nhập vào bộ máy Golgi, đưa sản phẩm từ lưới nội chất vào Golgi để biến đổi.</p>"
            },
            {
                question: "TB_TBNT_L4_025 [HSGLC2324-1.5 điểm]. Có 3 mẫu tế bào ở người bị đột biến liên quan cấu trúc của tế bào: Tế bào lông ruột không hấp thu được các ion; Tế bào gan không tiếp nhận được insulin của tuyến tụy; Tế bào gan tích tụ nhiều glycoprotein trong tế bào. Hãy cho biết mỗi loại tế bào trên bị đột biến cấu trúc nào? Giải thích.",

                answer: "Tế bào lông ruột không hấp thu được ion là do protein vận chuyển ion trên màng bị mất chức năng → đột biến gene quy định tổng hợp protein màng. Tế bào gan không tiếp nhận insulin của tuyến tụy do đột biến mất chức năng protein thụ thể trên màng tế bào. Tế bào gan tích tụ nhiều glycoprotein do lysosome không phân giải hoặc chỉ phân giải một phần do đột biến gene liên quan đến lysosome."
            },
        ],
        level5: [
            {
                question: "TB-TBNT-L5-001 (https://nhantri.top/Biologyexp/QStebao.html). Nghiên cứu mô phỏng về quan sát tế bào. Kể tên các thành phần chính của một tế bào và cho biết chức năng của các thành phần đó. Việc nhuộm tế bào có tác dụng gì?",
                answer: "Màng tế bào giúp tế bào trao đổi chất và thông tin; Chất tế bào là nơi diễn ra mọi phản ứng sinh hóa của tế bào; Nhân tế bào chứa thông tin di truyền và điều khiển mọi hoạt động sống của tế bào."
            },
            {
                question: "TB-TBNT-BT-001. Hãy trình bày các hình thức di chuyển chủ yếu của protein trong tế bào.",
                answer: "<p>Việc tổng hợp hầu hết các protein trong tế bào bắt đầu trên các ribosome trong tế bào chất. Trong đó, một số ít protein của ti thể và lục lạp được tổng hợp trên các ribosome bên trong các bào quan này. Tuy nhiên, phần lớn protein của ty thể và lục lạp vẫn được tổng hợp trong tế bào chất và sau đó được nhập vào trong bào quan.</p><p>Số phận của bất kì phân tử protein nào được tổng hợp trong tế bào chất phụ thuộc vào trình tự amino acid của nó.Trình tự này có thể chứa một tín hiệu định vị giúp protein được vận chuyển đến bào quan thích hợp.Những protein không có tín hiệu này sẽ ở lại tế bào chất vĩnh viễn trong khi những protein có tín hiệu định vị sẽ di chuyển từ tế bào chất đến bào quan tương ứng.Các tín hiệu định vị khác nhau sẽ hướng dẫn protein vào nhân, ti thể, lục lạp(trong thực vật), peroxisome và lưới nội chất (ER).</p><p>Các hình thức di chuyển chủ yếu của protein trong tế bào:</p><p>1. Vận chuyển qua lỗ nhân: Protein di chuyển từ tế bào chất vào nhân được vận chuyển qua các lỗ nhân.Các lỗ này hoạt động như những cổng chọn lọc, cho phép các đại phân tử đặc hiệu nhưng vẫn cho phép các phân tử nhỏ khuếch tán tự do.</p><p>2. Vận chuyển qua các protein vận chuyển: Protein di chuyển từ tế bào chất vào lưới nội chất(ER), ti thể hoặc lục lạp sẽ được vận chuyển qua màng bào quan nhờ các bộ vận chuyển protein nằm trong màng.Không giống như quá trình vận chuyển qua lỗ nhân, protein cần phải đi qua vùng kị nước của màng.</p><p>3. Vận chuyển bằng túi màng: Protein di chuyển tiếp từ lưới nội chất (ER) và từ một ngăn trong hệ thống nội màng đến ngăn khác sẽ được vận chuyển bằng một cơ chế hoàn toàn khác.Những protein này được chuyển chở bằng các túi vận chuyển.Túi này tách ra từ màng của một ngăn và sau đó hòa nhập với màng của ngăn thứ hai.Trong quá trình này, túi vận chuyển mang theo cả các protein hòa tan lẫn các protein và lipid thuộc về màng của túi.</p>"
            },
            {
                question: "TB-TBNT-BT-002. Hãy trình bày các trình tự tín hiệu hướng protein đến bào quan đích.",
                answer: "<p>- Tín hiệu định vị điển hình trên một protein là một đoạn liên tục của chuỗi amino acid, thường dài từ 15 đến 60 amino acid. Chúng hoạt động như mã bưu điện sinh học, hướng dẫn protein đến đúng bào quan đích. Các trình tự này thường nằm ở đầu N hoặc C của protein và mang các đặc điểm hóa học đặc trưng như giàu amino acid kị nước, tích điện dương hoặc âm, hoặc tạo thành cấu trúc xoắn alpha ổn định để được nhận diện bởi các thụ thể vận chuyển chuyên biệt.</p><p>- Trình tự tín hiệu thường (nhưng không phải lúc nào cũng) bị loại bỏ sau khi protein được vận chuyển. Ví dụ:</p><p>+ Protein định vị nhân: Tín hiệu định vị nhân(Nuclear Localization Signal – NLS) giàu lysine và arginine, không bị cắt bỏ sau khi vào nhân. Điều này cho phép protein có thể di chuyển ra – vào nhân nhiều lần. Một ví dụ điển hình là protein histone hoặc các yếu tố phiên mã.</p><p>+ Protein định vị ti thể: Tín hiệu định vị ti thể (Mitochondrial targeting signal) thường ở đầu N, tạo thành xoắn alpha giàu amino acid tích điện dương và kị nước xen kẽ. Khi protein nhập vào ti thể, enzyme peptidase trong ti thể sẽ cắt bỏ tín hiệu này để protein đạt trạng thái trưởng thành. Ví dụ: cytochrome c oxidase subunit IV. </p><p>+ Protein định vị lưới nội chất (ER): Tín hiệu định vị ER thường là đoạn peptide kị nước ở đầu N(signal peptide).Khi protein đang được tổng hợp, tín hiệu này được nhận diện bởi SRP (signal recognition particle) để dẫn ribosome đến màng ER. Sau khi protein được đưa vào lòng ER, tín hiệu sẽ bị cắt bỏ bởi signal peptidase. Ví dụ: insulin tiền chất (preproinsulin).</p><p>+ Protein định vị lysosome: Protein cần đến lysosome thường mang tín hiệu mannose- 6 - phosphate (không phải chuỗi amino acid mà là tín hiệu carbohydrate), được nhận diện bởi thụ thể đặc hiệu trong Golgi để vận chuyển đến lysosome. Ví dụ: enzyme thủy phân acid hydrolase.</p><p>Tầm quan trọng của tín hiệu định vị được chứng minh rõ qua thí nghiệm: nếu xóa bỏ tín hiệu định vị ER khỏi một protein vốn dĩ được tiết ra ngoài tế bào, protein đó sẽ không đi vào ER nữa mà nằm lại trong tế bào chất.Ngược lại, nếu gắn tín hiệu định vị ER vào một protein nội bào như GFP (Green Fluorescent Protein), nó sẽ được vận chuyển vào ER và vì vậy phát sáng trong ER thay vì phát sáng trong bào tương. Những ví dụ này cho thấy tín hiệu định vị là cần thiết và đủ để xác định vị trí cuối cùng của protein trong tế bào.Chúng đảm bảo mỗi protein thực hiện chức năng đúng nơi, đúng lúc – một nguyên tắc cơ bản cho sự sống còn và hiệu quả hoạt động của tế bào.</p>"
            },
            {
                question: "<p>TB-TBNT-BT-003. Người ta tiến hành thí nghiệm đánh dấu protein bề mặt màng tế bào bằng thuốc nhuộm huỳnh quang, sau đó dùng tia laze tẩy màu ở một vùng nhỏ trên màng (đã được đánh dấu) rồi quan sát sự phục hồi màu huỳnh quang trên vùng bị tẩy theo thời gian. Kết quả thu được như hình sau.</p><p>a) Nêu nhận xét và giải thích kết quả thí nghiệm.</p><p>b) Trong một thí nghiệm khác, thay vì đánh dấu tất cả các protein trên màng, người ta chỉ đánh dấu một loại protein duy nhất và tiến hành thí nghiệm như trên, kết quả nhận thấy vùng bị tẩy màu không có hiện tượng phục hồi huỳnh quang. Hãy nêu giả thuyết giải thích các hiện tượng trên. Biết rằng tế bào được đánh dấu không liên kết với các tế bào khác.</p>",
                image: "/media/Grade10/1318.png",
                answer: "<p>a) Nhận xét và giải thích:</p><p>- Nhận xét: Màu huỳnh quang được phục hồi ở vùng bị tẩy, tỉ lệ phục hồi là 50%.</p><p>- Giải thích: Màu huỳnh quang được phục hồi là do các protein được đánh dấu ở vùng không bị tẩy màu di chuyển đến vùng bị tẩy. Tỉ lệ phục hồi chỉ đạt 50% do trong thời gian thí nghiệm, số protein di chuyển đến vùng bị tẩy chỉ chiếm 50% tổng số protein của vùng. Nguyên nhân có thể do mật độ protein đã bão hòa hoặc thời gian chưa đủ dài.</p><p>b) Đề xuất giả thuyết và giải thích:</p><p>- Vùng bị tẩy không có hiện tượng phục hồi huỳnh quang chứng tỏ các protein được đánh dấu ở ngoài vùng bị tẩy không di chuyển được vào trong vùng bị tẩy.</p><p>- Nguyên nhân: các protein này đã được neo giữ cố định trên màng nhờ hệ thống khung xương tế bào hoặc các protein kết nối nằm ở mặt trong hoặc mặt ngoài màng.</p>"
            },
        ],
    },
    // Vận chuyển các chất qua màng

    saTDC: {
        level1: [
            {
                question: "<p>TB_VCCCQM_L2_002. Có bao nhiêu cách vận chuyển sau đây thuộc hình thức vận chuyển thụ động?</p><p>(1) CO₂, O₂ khuếch tán qua lớp phospholipid.</p><p>(2) Vận chuyển glucose ngược chiều gradient nồng độ qua màng tế bào.</p><p>(3) Vận chuyển các chất có kích thước lớn qua màng tế bào bằng xuất – nhập bào.</p><p>(4) Thẩm thấu: Khuếch tán của phân tử nước qua kênh aquaporin.</p><p>(5) Vận chuyển Na⁺, K⁺ bằng bơm protein qua màng tế bào.</p>",

                answer: "2"
            },

            // Thêm các câu hỏi SA Vận chuyển các chất qua màng level 1 khác...
        ],
        level2: [
            {
                question: "TB_VCCCQM_L2_001. Cho các chất: oxygen, glucose, vitamin, protein, carbodioxide. Có bao nhiêu chất được vận chuyển trực tiếp qua lớp phospholipid kép ở màng sinh chất?",

                answer: "2"
            },

            {
                question: "<p>TB_VCCCQM_L2_003. Trong các phương thức vận chuyển dưới đây, có mấy phương thức đưa các chất vào trong tế bào theo hình thức vận chuyển chủ động?</p><p>(1) Khuếch tán trực tiếp qua lớp kép phospholipid.</p><p>(2) Khuếch tán qua kênh protein xuyên màng.</p><p>(3) Nhờ sự biến dạng của màng tế bào.</p><p>(4) Nhờ kênh protein đặc hiệu và sử dụng ATP.</p>",

                answer: "2"
            },


            // Thêm các câu hỏi SA Vận chuyển các chất qua màng level 2...
        ],
        level3: [
            {
                question: "<p>TB_VCCCQM_L2_004. Trong các hoạt động dưới đây, số hoạt động cần sự tham gia của vận chuyển chủ động là?</p><p>(1) Hấp thụ nước ở rễ cây.</p><p>(2) Vận chuyển các ion khoáng ở rễ cây.</p><p>(3) Vận chuyển oxygen từ phế nang vào máu.</p><p>(4) Tái hấp thu các chất trong ống thận.</p>",

                answer: "2"
            },
            // Thêm các câu hỏi SA Vận chuyển các chất qua màng level 3...
        ],
        level4: [
            {
                "question": "TB_TĐCQM_L4_001. Trao đổi chất qua màng tế bào là gì?",
                "answer": "Là quá trình vận chuyển các chất vào và ra khỏi tế bào qua màng tế bào."
            },

            {
                "question": "TB_TĐCQM_L4_002. Trao đổi chất qua màng tế bào có vai trò gì trong tế bào?",
                "answer": "Giúp tế bào nhận các chất cần thiết và đào thải các chất thải."
            },
            {
                "question": "TB_TĐCQM_L4_003. Những vật chất nào có thể được tế bào trao đổi với môi trường?",
                "answer": "Có thể là các ion, đại phân tử sinh học, hoặc thậm chí là một tế bào khác."
            },
            {
                "question": "TB_TĐCQM_L4_004. Vận chuyển thụ động là gì?",
                "answer": "Vận chuyển chất từ nơi có nồng độ cao đến nơi có nồng độ thấp."
            },
            {
                "question": "TB_TĐCQM_L4_005. Có những hình thức vận chuyển thụ động nào?",
                "answer": "Khuếch tán đơn giản, khuếch tán tăng cường, thẩm thấu."
            },
            {
                "question": "TB_TĐCQM_L4_006. Khuếch tán đơn giản là gì?",
                "answer": "Các phân tử đi qua lớp lipid kép màng tế bào mà không cần sự trợ giúp của protein."
            },
            {
                "question": "TB_TĐCQM_L4_007. Khuếch tán tăng cường là gì?",
                "answer": "Vận chuyển chất qua màng nhờ sự hỗ trợ của các protein xuyên màng."
            },
            {
                "question": "TB_TĐCQM_L4_008. Thẩm thấu là gì?",
                "answer": "Là sự khuếch tán của phân tử nước qua màng tế bào."
            },
            {
                "question": "TB_TĐCQM_L4_009. Cơ chế thẩm thấu hoạt động như thế nào?",
                "answer": "Nước di chuyển từ vùng có nồng độ chất tan thấp sang vùng có nồng độ chất tan cao."
            },
            {
                "question": "TB_TĐCQM_L4_010. Tốc độ thẩm thấu của nước phụ thuộc vào yếu tố nào?",
                "answer": "Áp suất thẩm thấu của tế bào."
            },
            {
                "question": "TB_TĐCQM_L4_011. Môi trường ưu trương có đặc điểm gì?",
                "answer": "Môi trường có nồng độ chất tan cao hơn trong tế bào."
            },
            {
                "question": "TB_TĐCQM_L4_012. Vận chuyển chủ động là gì?",
                "answer": "Quá trình vận chuyển các chất từ nơi có nồng độ thấp đến nơi có nồng độ cao."
            },
            {
                "question": "TB_TĐCQM_L4_013. Vận chuyển chủ động cần yếu tố nào?",
                "answer": "Protein kênh vận chuyển và năng lượng từ ATP."
            },
            {
                "question": "TB_TĐCQM_L4_014. Ví dụ nào cho thấy tế bào sử dụng vận chuyển chủ động?",
                "answer": "Tế bào thận sử dụng năng lượng để lọc máu và tái hấp thu amino acid và glucose."
            },
            {
                "question": "TB_TĐCQM_L4_015. Tế bào niêm mạc dạ dày sử dụng vận chuyển chủ động để làm gì?",
                "answer": "Bơm H⁺ và Cl<sup>-</sup> vào dạ dày tạo môi trường axit để tiêu hóa thức ăn."
            },
            {
                "question": "TB_TĐCQM_L4_016. Vận chuyển vật chất nhờ biến dạng màng tế bào là gì?",
                "answer": "Vận chuyển các chất có kích thước lớn hoặc không thể qua các protein xuyên màng."
            },
            {
                "question": "TB_TĐCQM_L4_017. Có những hình thức vận chuyển nào qua biến dạng màng tế bào?",
                "answer": "Thực bào, ẩm bào và xuất bào."
            },
            {
                "question": "TB_TĐCQM_L4_018. Thực bào là gì?",
                "answer": "Tế bào đưa các phân tử lớn vào trong tế bào, bao bọc chúng trong túi màng."
            },
            {
                "question": "TB_TĐCQM_L4_019. Màng tế bào có thể chọn lọc các chất như thế nào?",
                "answer": "Nhờ vào các protein thụ thể và các kênh protein xuyên màng."
            },
            {
                "question": "TB_TĐCQM_L4_020. Các protein xuyên màng giúp gì cho tế bào trong quá trình trao đổi chất?",
                "answer": "Chúng giúp các phân tử lớn hoặc ion đi qua màng tế bào dễ dàng."
            },
            {
                "question": "TB_TĐCQM_L4_021. Tại sao tế bào không thể tồn tại nếu không có hoạt động trao đổi chất?",
                "answer": "Vì tế bào cần các chất cần thiết cho hoạt động sống và cần thải bỏ các chất thải."
            },
            {
                "question": "TB_TĐCQM_L4_022. Lí do tế bào cần thực hiện xuất bào là gì?",
                "answer": "Để thải các chất không cần thiết hoặc các sản phẩm tiêu hóa ra ngoài môi trường tế bào."
            },
            {
                "question": "TB_TĐCQM_L4_023. Tại sao tế bào cần có tính chọn lọc trong quá trình trao đổi chất?",
                "answer": "Để kiểm soát và điều hòa môi trường nội bào, duy trì hoạt động sống của tế bào."
            },
            {
                "question": "TB_TĐCQM_L4_024. Nước có thể qua màng tế bào bằng cách nào?",
                "answer": "Nước vào trong tế bào nhờ kênh aquaporin."
            },
            {
                "question": "TB_TĐCQM_L4_025. Phân biệt phương thức vận chuyển thụ động và vận chuyển chủ động các chất qua màng sinh chất.",
                "answer": "Vận chuyển thụ động: vận chuyển các chất theo chiều gradient nồng độ; không tiêu tốn năng lượng ATP; khuếch tán trực tiếp qua lớp photpholipit hoặc khuếch tán qua kênh protein xuyên màng; tốc độ khuếch tán phụ thuộc chênh lệch nồng độ giữa trong và ngoài tế bào. Vận chuyển chủ động: vận chuyển các chất ngược chiều gradient nồng độ; tiêu tốn năng lượng ATP; cần protein đặc chủng cho từng chất vận chuyển; tốc độ vận chuyển phụ thuộc vào nhu cầu sinh lí của tế bào."
            },
            {
                "question": "TB_TĐCQM_L4_026. Tại sao muốn giữ rau tươi, ta phải thường xuyên vẩy nước vào rau?",
                "answer": "Khi vẩy nước vào rau, tạo môi trường nhược trương → nước sẽ thẩm thấu vào tế bào làm cho tế bào trương lên → tăng sức căng bề mặt → rau tươi lên, không bị héo."
            },
            {
                "question": "TB_TĐCQM_L4_027. Vai trò của vận chuyển chủ động trong tế bào là gì?",
                "answer": "Giúp tế bào lấy các chất cần thiết và điều hòa nồng độ các chất."
            },
            {
                "question": "TB_TĐCQM_L4_028. Loại bỏ thành tế bào của các loại vi khuẩn có hình dạng khác nhau rồi cho các tế bào này vào môi trường đẳng trương, sau đó làm tiêu bản các tế bào đó và quan sát bằng kính hiển vi quang học, em sẽ quan sát thấy gì? Giải thích.",
                "answer": "Quan sát thấy các tế bào đều có dạng hình cầu. Giải thích: thành tế bào có chức năng cố định hình dạng tế bào và tạo hình dạng khác nhau cho các loài vi khuẩn, khi mất thành và thả vào môi trường đẳng trương, nước vào tế bào đạt trạng thái cân bằng, áp suất thẩm thấu tác động đều lên bề mặt màng sinh chất làm cho tế bào căng tròn ra."
            },
            {
                "question": "TB_TĐCQM_L4_029. Tế bào niêm mạc ruột có 3 chức năng là: khuếch tán nhanh chóng các chất từ xoang ruột vào tế bào chất, vận chuyển chủ động các chất từ tế bào vào máu, tổng hợp các enzyme. Nêu đặc điểm cấu trúc của tế bào niêm mạc ruột phù hợp với các chức năng nói trên. Giải thích.",
                "answer": "Để khuếch tán nhanh các chất từ xoang ruột vào trong tế bào chất của tế bào niêm mạc ruột, tế bào cần có màng sinh chất với diện tích lớn → tế bào thích ứng bằng cách tạo ra các vi nhung mao (gấp nếp nhiều lần) làm tăng tổng diện tích khuếch tán. Để vận chuyển chủ động các chất từ tế bào chất vào máu, tế bào cần có nhiều ti thể để cung cấp ATP cho hoạt động vận chuyển chủ động. Để tổng hợp các enzyme, tế bào cần phát triển hệ thống lưới nội chất hạt, trên đó có các hạt ribosome để tổng hợp các chuỗi polypeptide cấu thành nên enzyme. Tế bào cũng cần bộ máy Golgi để hoàn thiện enzyme."
            },
            {
                "question": "TB_TĐCQM_L4_030. Tại sao khi xào rau thì rau thường bị quắt lại? Làm thế nào để xào rau không bị quắt lại mà vẫn xanh, giòn?",
                "answer": "Gia vị (ưu trương); Lửa to (tránh mất nước)."
            },
            {
                "question": "TB_TĐCQM_L4_031. Một học sinh muốn cây rau cải của mình trồng nhanh lớn nên đã hòa nước giải để tưới cho cây nhưng cây lại bị héo. Em hãy cho biết học sinh đó đã mắc sai lầm gì? Nêu cách khắc phục.",
                "answer": "Nước giải có ion khoáng cao (ưu trương); Pha loãng nước giải để làm giảm nồng độ ion khoáng → sau đó mới tưới cho cây."
            },
            {
                "question": "TB_TĐCQM_L4_032*. Để điều trị bệnh loét dạ dày do thừa acid, người ta có thể sử dụng thuốc ức chế hoạt động loại protein nào của màng tế bào niêm mạc dạ dày? Giải thích.",
                "answer": "<p>Tế bào niêm mạc dạ dày tạo ra acid HCl bằng cách có một số bơm H⁺ (bơm proton) và một số khác bơm Cl– vào trong dạ dày để rồi các ion này kết hợp với nhau tạo ra HCl trong dịch vị dạ dày.</p><p>Nếu vì lí do nào đó việc tiết các ion này tăng lên quá mức sẽ khiến cho dạ dày bị dư thừa acid và bị loét. Do vậy, chúng ta có thể dùng thuốc ức chế các bơm proton trên màng sinh chất để giảm bớt acid của dạ dày.</p>"
            },
            {
                question: "TB_TĐCQM_L4_33. Người ta cho một tế bào của khoai tây và một tế bào hồng cầu của người vào nước.Điều gì sẽ xảy ra? Giải thích tại sao lại có hiện tượng đó.",

                answer: "<p>Nước được coi là môi trường quá nhược trương đối với tế bào → khi cho tế bào khoai tây (thực vật) và hồng cầu vào nước, thì nước ở ngoài môi trường sẽ đi vào tế bào, làm tế bào tăng thể tích.</p><p>Tế bào thực vật có thành cellulose vững chắc nên chỉ hút nước đến giới hạn nhất định → không bị vỡ, còn tế bào hồng cầu sau khi tăng thể tích đến một mức độ nhất định thì sẽ bị vỡ ra.</p>"
            },
            {
                question: "<p>TB_TĐCQM_L4_034 [HSGTPHN2526-2.5 điểm]. Hình 1.1 mô tả các kiểu vận chuyển các chất qua màng tế bào, Hình 1.2 mô tả cơ chế vận chuyển đường saccharose vào trong tế bào thực vật, Hình 1.3 mô tả ảnh hưởng của nồng độ chất tan bên ngoài đến tốc độ hấp thu chất tan đó.</p><p>a. Gọi tên các kiểu vận chuyển I, II, III. </p><p>b. Cơ chế hấp thu đường saccharose của tế bào thực vật có thể xếp vào kiểu vận chuyển nào trong các kiểu đó? Giải thích.</p><p>c. Các đường a, b, c ở Hình 1.3 tương ứng với kiểu vận chuyển nào trong Hình 1.1? Giải thích.</p><p>d. Có hai dòng tế bào thực vật bị đột biến mất khả năng hấp thu saccharose trong môi trường trung tính. Khi đưa tế bào vào môi trường acid thì các tế bào dòng 1 hấp thu được saccharose còn các tế bào dòng 2 không hấp thu được. Đột biến ở mỗi dòng đã làm hỏng chức năng của protein nào? Giải thích.</p><p>e. Một dòng tế bào bình thường bị xử lí chất độc A làm mất khả năng hấp thu glucose. Biết rằng chất độc đã tác động đến bộ máy Golgi. Giải thích vì sao chất độc A làm cho tế bào mất khả năng hấp thụ glucose?</p>",
                image: "/media/Grade10/vcccquanmangtb.png",
                answer: "<p>a. Tên các kiểu vận chuyển:</p><p>- Kiểu I: Khuếch tán đơn giản (khuếch tán trực tiếp qua lớp phospholipid).</p><p>- Kiểu II: Khuếch tán qua kênh (khuếch tán tăng cường).</p><p>- Kiểu III: Vận chuyển chủ động.</p><p>b. Cơ chế hấp thụ saccharose thuộc kiểu vận chuyển chủ động (kiểu III) vì quá trình vận chuyển đi ngược chiều nồng độ và có sự tiêu tốn ATP.</p><p>c. Kiểu vận chuyển của các đường a, b, c trong hình III:</p><p>- Đường a (kiểu III): Vận chuyển chủ động, vì tốc độ vận chuyển cao và không phụ thuộc vào nồng độ chất tan bên ngoài tế bào.</p><p>- Đường b (kiểu II): Khuếch tán qua kênh (qua protein màng), vì tốc độ vận chuyển tăng nhanh theo sự tăng nồng độ chất tan bên ngoài, đồng thời có hiện tượng bão hòa tốc độ vận chuyển.</p><p>- Đường c (kiểu I): Khuếch tán đơn giản, vì tốc độ vận chuyển tăng tỉ lệ thuận với nồng độ chất tan bên ngoài tế bào và không có hiện tượng bão hòa.</p><p>d. Các dòng đột biến mất khả năng hấp thụ saccharose trong môi trường trung tính → đột biến làm hỏng chức năng của bơm H⁺ hoặc protein vận chuyển Saccharose.</p><p>- Trong môi trường pH acid, dòng 1 hấp thu được saccharose → dòng 1 bị hỏng bơm H⁺.</p><p>- Dòng 2 không thể hấp thu saccharose mặc dù pH bên ngoài thấp hơn bên trong → nhiều khả năng đột biến làm hỏng chức năng của protein vận chuyển saccharose.</p><p>e. Glucose được vận chuyển vào trong tế bào nhờ protein vận chuyển trên màng.</p><p>- Các protein màng đều được tổng hợp ở lưới nội chất hạt, sau đó vận chuyển sang bộ máy Golgi để hoàn thiện cấu trúc và phân phối đến màng tế bào.</p><p>- Chất độc A tác động đến bộ máy Golgi, làm hỏng chức năng của Golgi, protein vận chuyển glucose không được hoàn thiện hoặc không được phân phối đến màng tế bào → tế bào không hấp thu được glucose.</p>"
            },
            {
                question: "<p>TB_TĐCQM_L4_035. Hãy xác định:</p><p>a) Tên các thành phần cơ bản cấu tạo nên tế bào.</p><p>b) Xác định vị trí, kích thước và cấu tạo của màng tế bào.</p>",
                image: "/media/Grade10/Tbthucvatdien.png",
                answer: "1. Màng tế bào; 2. Tế bào chất; 3. Nhân; 4 Thành tế bào."
            },
            {
                question: "<p>TB_TĐCQM_L4_036. Hãy cho biết:</p><p>a) Quá trình trao đổi chất ở tế bào có thể chia thành những giai đoạn nào? </p><p>b) Tại sao các chất dinh dưỡng sau khi vào tế bào được tổng hợp thành chất hữu cơ, chất hữu cơ lại bị phân giải? Điều đó có lãng phí không?</p>",
                image: "/media/Grade10/Sdotdctb.png",
                answer: "<p>a. Quá trình hấp thu các chất dinh dưỡng; Quá trình tổng hợp các chất hữu cơ đặc trưng; Quá trình phân giải các chất hữu cơ trong tế bào; Quá trình đào thải các chất ra khỏi tế bào.</p><p>b. Quá trình này không hề lãng phí vì cơ thể cần phải tổng hợp các chất hữu cơ đặc trưng cho cơ thể, giúp cơ thể sinh trưởng, phát triển. Khi cần có năng lượng, tế bào mới phân giải chúng thông qua quá trình hô hấp tế bào.</p>"
            },
            {
                question: "<p>TB_TĐCQM_L4_037. Hình sau biểu diễn hiện tượng khuếch tán. Trong đó, màng bán thấm là một loại màng  cho phép những chất nhất định đi qua theo phương thức khuếch tán. Quan sát hình rồi trả lời các câu hỏi sau:</p><p>a) So sánh nồng độ chất tan hai bên màng bán thấm lúc ban đầu.</p><p>b) So sánh nồng độ chất tan hai bên màng bán thấm sau một thời gian. c) Tại sao sau một thời gian thí nghiệm, có sự chênh lệch chiều cao cột nước giữa hai bên màng bán thấm?</p><p>d) Thế nào là hiện tượng khuếch tán?</p>",
                image: "/media/Grade10/timhieukhuechtan.png",
                answer: "<p>a. Ban đầu, nồng độ chất tan chênh lệch nhau nhiều. </p><p>b. Sau một thời gian, nồng độ chất tan chênh lệch nhau ít hơn.</p><p>c. Vì nước đã di chuyển từ cột nước có nồng độ chất tan thấp sang phía có nống độ chất tan cao.</p><p>d. Khuếch tán là hiện tượng các chất được vận chuyển từ nơi có nồng độ cao đến nơi có nồng độ thấp.</p>"
            },
            {
                question: "<p>TB_TĐCQM_L4_038. Hình sau biểu diễn sự vận chuyển thụ động của các chất qua màng tế bào theo nguyên lí khuếch tán. </p><p>a) So sánh chiều hướng vận chuyển của các chất tan và phân tử nước. Tại sao lại có sự khác biệt đó? </p><p>b) Thế nào là hiện tượng thẩm thấu và hiện tượng thẩm tách?</p>",
                image: "/media/Grade10/thamthauthamtach.png",
                answer: "<p>a. Di chuyển theo hai hướng ngược nhau. Nước đi từ nơi nhiều nước đến nới ít nước; Chất tan di chuyển từ nơi nhiều chất tan đến nơi có ít chất tan.</p><p>b. Hiện tượng thẩm tách là hiện tượng vận chuyển thụ động của các chất hòa tan từ nơi có nồng độ cao đến nơi có nồng độ thấp.</p>"
            },
            {
                question: "TB_TĐCQM_L4_039 [30-4-98]. Vì sao tế bào lông hút của cây xanh có thể hút nước theo cách thẩm thấu?",
                answer: "Tế bào lông hút của cây xanh có thể hút nước theo cách thẩm thấu vì: Màng tế bào lông hút có tính thấm chọn lọc (màng bán thấm tương đối)."
            },
            {
                question: "TB_TĐCQM_L4_040 [30-4-98]. Trên một vùng đất ngập mặn ta thấy các loài cây sú, vẹt, đước phát triển tốt còn lúa thì phát triển rất kém. Em hãy giải thích hiện tượng vừa nêu?",
                answer: "Không bào của các cây chịu mặn (sú, vẹt, đước) chứa dịch bào tạo áp suất thẩm thấu rất lớn, do tích trữ một lượng muối lớn ⇒ lấy được nước của môi trường có nồng độ muối thấp hơn. Các cây khác có áp suất thẩm thấu thấp hơn ⇒ không lấy được nước mà còn bị mất nước."
            },
            {
                question: "TB_TĐCQM_L4_041 [30-4-00]. Trình bày cơ chế vận chuyển các chất qua màng sinh chất.",
                answer: "<p>- Vận chuyển thụ động: bao gồm khuếch tán đơn giản, khuếch tán tăng cường, thầm thấu; vận chuyển thuận chiều nồng độ, cần chất mang và không tiêu tốn năng lượng.</p><p>- Vận chuyển chủ động: bao gồm vận chuyển đơn cảng, đồng cảng, đối cảng; vận chuyển ngược chiều nồng độ, không cần chất mang và tiêu tốn năng lượng;</p><p>- Biến dạng màng: bao gồm xuất bào và nhập bào (ẩm bào, thực bào); là hình thức đặc biệt của vận chuyển chủ động.</p>"
            },
            {
                question: "TB_TĐCQM_L4_042 [30-4-01]. Thế nào là hiện tượng co nguyên sinh? Quan sát hiện tượng co nguyên sinh của tế bào giúp ta biết được điều gì? Giải thích hiện tượng cây bị héo khi bón quá nhiều phân.",
                answer: "<p>- Co nguyên sinh là hiện tượng tế bào mất nước khi đặt tế bào trong môi trường ưu trương.</p><p>- Quan sát hiện tượng co nguyên sinh của tế bào giúp ta biết tế bào sống hay chết (nếu tế bào chết, màng nguyên sinh mất tính bán thấm, không gây hiện tượng co nguyên sinh); Độ nhớt của chất nguyên sinh thay đổi, từ đó thay đổi cường độ trao đổi chất của tế bào.</p><p> - Giải thích hiện tượng cây bị héo khi bón quá nhiều phân: nồng độ dịch đất tăng cao so với nồng độ dịch bào nên nước từ bên ngoài không vào được bên trong tế bào. Do sự thoát hơi nước vẫn xảy ra nhưng nước không được bù đắp lại nên sức trương nước của tế bào giảm và cây bị héo.</p>"
            },
            {
                question: "<p>TB_TĐCQM_L4_043 [HSGLC2526-2.75 điểm]. Khi phân tích hàm lượng các ion khoáng trong không bào và trong môi trường sống của hai loài tảo Nitella và Valonia người ta thu được kết quả được thể hiện ở sau.</p><p>a. Ion nào được cả hai loài dự trữ chủ yếu trong không bào?</p><p>b. Kết quả thí nghiệm đã chứng minh rằng sự phân bố ion trong tế bào tảo không tuân theo quá trình khuếch tán như thế nào? Tại sao tế bào của hai loài tảo trên có thể duy trì được nồng độ ion như vậy?</p><p>c. Mỗi loài tảo trên sống trong môi trường nước ngọt hay nước mặn? Giải thích.</p><p>d. Sự thiếu oxygen (O₂) trong nước có ảnh hưởng đến quá trình tích luỹ ion của hai loài hay không? Giải thích.</p>",
                image: "/media/Grade10/hailoaitao.png",
                answer: "<p>a. Ion K+ và Cl ̶  được cả hai loài dự trữ chủ yếu trong không bào.</p><p>b. Kết quả của quá trình khuếch tán là sự cân bằng nồng độ ion hai bên màng. Số liệu thu được ở cả hai loài tảo cho thấy nồng độ ion khác nhau giữa bên trong và bên ngoài tế bào.</p><p>Nhờ quá trình vận chuyển chủ động/ tích cực, trong đó các prôtêin màng dùng năng lượng để hấp thu (hoặc đào thải) các ion một cách có chọn lọc không phụ thuộc gradient nồng độ.</p><p>c. Tảo Nitella sống trong nước ngọt, tảo Valonia sống trong nước mặn. Vì môi trường tảo Nitella có nồng độ ion Na⁺ và Cl<sup>-</sup> thấp hơn nhiều so với nồng độ tương ứng trong môi trường tảo Valonia. </p><p>d. Có ảnh hưởng. Vận chuyển chủ động cần tiêu tốn năng lượng ATP.Sự thiếu O₂ dẫn đến giảm cường độ hô hấp và do đó giảm lượng ATP cung cấp cho quá trình này.</p>"
            },
            {
                question: "<p>TB_TĐCQM_L4_044 [HSGLC2526-1 điểm]. Các dung dịch trong hai nhánh của ống chữ U trong hình sau, được ngăn cách bởi một lớp màng cho phép nước và glucose đi qua nhưng không cho sucrose đi qua. Nồng độ các chất trong dung dịch được thể hiện trong hình. Ban đầu mực nước ở hai nhánh bằng nhau.</p><p>a. Ở thời điểm ban đầu, dung dịch bên nhánh A là ưu trương, đẳng trương hay nhược trương so với dung dịch bên nhánh B nếu hệ số phân li của các chất là như nhau? Giải thích.</p><p>b. Sau một thời gian, mực nước ở hai nhánh có thể thay đổi thế nào so với ban đầu? Giải thích.</p>",
                image: "/media/Grade10/vcccqm2526.png",
                answer: "<p>a. Dung dịch nhánh A là đẳng trương so với dung dịch nhánh B. Do tổng nồng độ chất tan hai bên dung dịch bằng nhau.</p><p>b. Nước sẽ dâng lên ở nhánh A. Do màng thấm với glucose nên glucose từ ống B sẽ di chuyển sang nhánh A khiến dung dịch nhánh A ưu trương hơn so với nhánh B.Nước sẽ di chuyển từ nhánh B sang nhánh A làm mực nước nhánh A dâng lên.</p>"
            },
        ],
        level5: [
            {
                question: "TB_TĐCQM_HSG_001. Trong sự di chuyển của các chất qua màng tế bào, phương thức khuếch tán qua kênh protein có những ưu thế gì so với phương thức khuếch tán qua lớp phospholipid kép?",

                answer: "<p>- Khuếch tán qua kênh protein có tính đặc hiệu cao hơn so với khuếch tán qua lớp phospholipid. Mỗi kênh protein thông thường chỉ cho một hoặc một số chất tán giống nhau đi qua.</p><p>- Khuếch tán qua kênh protein cho phép các chất (phân tử) có kích thước lớn hoặc tích điện đi qua màng, trong khi đó phương thức khuếch tán thì không.</p><p>- Khuếch tán qua kênh protein có thể dễ dàng được điều hòa tùy thuộc vào nhu cầu của tế bào. Tế bào có thể điều hòa hoạt động này qua việc đóng mở các kênh, qua số lượng các kênh trên màng. Trong khi đó, khuếch tán qua lớp phospholipid kép hoàn toàn phụ thuộc vào sự chênh lệch nồng độ giữa bên trong và bên ngoài màng.</p><p>- Khuếch tán qua kênh protein diễn ra nhanh hơn so với khuếch tán qua lớp phospholipid kép."
            },
            {
                question: "<p>TB_TĐCQM_HSG_002. Một số loài vi khuẩn có thể sử dụng ethanol (CH₃-CH₂-OH) hoặc acetat (CH₃-COO⁻) làm nguồn carbon duy nhất trong quá trình sinh trưởng. Tốc độ hấp thụ ban đầu hai loại chất này của tế bào vi khuẩn được trình bày trong bảng sau.</p><p>Hãy cho biết:</p><p>a) Sự vận chuyển của hai chất A và B qua màng tế bào vi khuẩn theo cách nào? Giải thích.</p><p>b) Hai chất A và B, chất nào là ethanol và chất nào là acetate? Giải thích.</p>",
                image: "/media/Grade10/1414.png",
                answer: "<p>a) Con đường vận chuyển:</p><p>+ Sự hấp thụ chất B: có tốc độ vận chuyển các chất vào trong tế bào lúc đầu tăng cùng với việc tăng nồng độ các chất. Nhưng đến một giai đoạn nhất định thì tốc độ phản ứng gần như không tăng ngay kể cả khi nồng độ chất tan tiếp tục tăng lên. → Chất B được vận chuyển qua kênh protein và việc vận chuyển của chất B không tăng ở giai đoạn sau là hiện tượng bão hòa kênh. </p><p>+ Sự hấp thụ chất A: tốc độ vận chuyển chất tan phụ thuộc tuyến tính vào nồng độ chất tan.</p><p>→ Điều này chỉ ra rằng chất A được khuếch tán trực tiếp qua lớp lipid kép của màng tế bào mà không cần phải qua kênh protein xuyên màng.</p><p>b) Xác định tên chất:</p><p>+ Chất A là ethanol vì ethanol là chất phân tử nhỏ, không tích điện nên có thể khuếch tán trực tiếp qua lớp lipid kép của màng tế bào dễ dàng hơn rất nhiều so với acetate.</p><p>+ Chất B là acetate vì là chất tích điện nên sẽ khó khuếch tán trực tiếp qua lớp lipid kép của màng tế bào vì lớp phospholipid kép có chứa các đuôi hydrocarbon kị nước (không phân cực).</p>"
            },
                    ],
    },


    // Truyền tin tế bào

    saTTTB: {
        level1: [
            {
                "question": "TB_TTTB_L1_001. Truyền tin tế bào là gì?",
                "answer": "Là sự phát tán và nhận các phân tử tín hiệu qua lại giữa các tế bào."
            },
            {
                "question": "TB_TTTB_L1_002. Truyền tin tế bào có vai trò gì?",
                "answer": "Đảm bảo sự điều chỉnh, phối hợp hoạt động của các tế bào trong cơ thể."
            },

            {
                "question": "TB_TTTB_L1_003. Truyền tin tế bào ở cơ thể đa bào có vai trò gì?",
                "answer": "Tạo cơ chế điều chỉnh, phối hợp hoạt động đảm bảo tính thống nhất của cơ thể."
            },
            {
                "question": "TB_TTTB_L1_004. Các tín hiệu truyền tin giữa các tế bào có thể là gì?",
                "answer": "Các tín hiệu hóa học, như amino acid, peptide,... thậm chí là chất khí như NO."
            },
            {
                "question": "TB_TTTB_L1_005. Có những hình thức truyền tin tế bào phổ biến nào trong cơ thể đa bào?",
                "answer": "Truyền tin trực tiếp, cận tiết, nội tiết, qua synapse."
            },
            {
                "question": "TB_TTTB_L1_006. Truyền tin cận tiết là gì?",
                "answer": "Là sự truyền tín hiệu giữa các tế bào liền kề."
            },
            {
                "question": "TB_TTTB_L1_007. Truyền tin nội tiết là gì?",
                "answer": "Là tín hiệu hormone được tiết vào máu và truyền tới các tế bào đích ở xa."
            },
            {
                "question": "TB_TTTB_L1_008. Giai đoạn tiếp nhận tín hiệu trong tế bào là gì?",
                "answer": "Là khi phân tử tín hiệu liên kết với thụ thể đặc hiệu trên tế bào đích."
            },
            {
                "question": "TB_TTTB_L1_009. Thụ thể trong tế bào là gì?",
                "answer": "Là các protein kênh xuyên màng, enzyme, hoặc các protein."
            },
            {
                "question": "TB_TTTB_L1_010. Có bao nhiêu loại thụ thể trong tế bào?",
                "answer": "Có 2 loại: thụ thể trên màng tế bào và thụ thể trong tế bào chất."
            },
            {
                "question": "TB_TTTB_L1_011. Thụ thể trong tế bào chất nhận tín hiệu như thế nào?",
                "answer": "Phân tử tín hiệu đi qua màng và liên kết với thụ thể tạo thành phức hợp tín hiệu - thụ thể."
            },
            {
                "question": "TB_TTTB_L1_012. Các phân tử tín hiệu nào có thể liên kết với thụ thể trong tế bào chất?",
                "answer": "Các hormone steroid như estrogen, testosterone hoặc các chất khí như NO."
            },
            {
                "question": "TB_TTTB_L1_013. Thụ thể trên màng tế bào nhận tín hiệu như thế nào?",
                "answer": "Phân tử tín hiệu liên kết với thụ thể ở bên ngoài tế bào."
            },
            {
                "question": "TB_TTTB_L1_014. Các phân tử tín hiệu nào có thể liên kết với thụ thể trên màng tế bào?",
                "answer": "Các chất vô cơ như Ca²⁺, các chất hữu cơ như amino acid, hoặc các kháng nguyên."
            },
            {
                "question": "TB_TTTB_L1_015. Quá trình truyền tín hiệu trong tế bào là gì?",
                "answer": "Là sự chuyển đổi tín hiệu giữa các phân tử trong con đường truyền tin của tế bào."
            },
            {
                "question": "TB_TTTB_L1_016. Khi phân tử tín hiệu liên kết với thụ thể, điều gì xảy ra?",
                "answer": "Cấu hình của thụ thể bị thay đổi, và thụ thể hoạt động tác động lên phân tử liền kề."
            },
            {
                "question": "TB_TTTB_L1_017. Quá trình truyền tín hiệu có ảnh hưởng đến phân tử nào trong tế bào?",
                "answer": "Dẫn đến sự hoạt hóa phân tử đích cuối cùng trong chuỗi chuyển đổi tín hiệu."
            },
            {
                "question": "TB_TTTB_L1_018. Đáp ứng tín hiệu trong tế bào là gì?",
                "answer": "Là kết quả của quá trình truyền tín hiệu, thể hiện qua sự thay đổi trong tế bào."
            },

            {
                "question": "TB_TTTB_L1_019. Các tế bào có thể thay đổi đáp ứng tín hiệu bằng cách nào?",
                "answer": "Thông qua việc điều chỉnh các thụ thể hoặc các con đường truyền tín hiệu."
            },
            {
                "question": "TB_TTTB_L1_020. Các yếu tố nào ảnh hưởng đến quá trình tiếp nhận tín hiệu?",
                "answer": "Loại thụ thể, nồng độ phân tử tín hiệu, và tính khả dụng của các protein đáp ứng."
            },
            {
                "question": "TB_TTTB_L1_021. Sự tương tác giữa phân tử tín hiệu và thụ thể như thế nào?",
                "answer": "Phân tử tín hiệu liên kết đặc hiệu với thụ thể, giống như 'chìa khóa với ổ khóa'."
            },
            {
                "question": "TB_TTTB_L1_022. Hormone có thể ảnh hưởng đến tế bào như thế nào?",
                "answer": "Đi qua màng tế bào và liên kết với thụ thể trong tế bào, kích thích hoạt động của gene."
            },

            // Thêm các câu hỏi SA Truyền tin tế bào level 1 khác...
        ],
        level2: [
            {
                "question": "TB_TTTB_L2_001. Truyền tin tế bào xảy ra như thế nào ở cơ thể đơn bào?",
                "answer": "Tế bào vi khuẩn tập hợp lại thành cụm để hỗ trợ lẫn nhau khi gặp môi trường bất lợi."
            },
            {
                "question": "TB_TTTB_L2_002. Tại sao tế bào cần có khả năng điều chỉnh mức độ tiếp nhận tín hiệu?",
                "answer": "Để đáp ứng linh hoạt với các thay đổi trong môi trường hoặc nhu cầu của cơ thể."
            },

            // Thêm các câu hỏi SA Truyền tin tế bào level 2...
        ],
        level3: [
            {
                "question": "TB_TTTB_L3_001. Tại sao cùng một tín hiệu lại có thể gây ra các đáp ứng khác nhau?",
                "answer": "Vì các loại thụ thể và con đường truyền tín hiệu khác nhau ở mỗi tế bào."
            },
            {
                "question": "<p>TB_TTTB_L3_002. Ở người, hormone insulin do tuyến tụy tiết ra có tác dụng tăng hấp thu glucose vào tế bào gan để dự trữ, làm giảm lượng glucose tự do trong máu bằng cách kích thích tế bào gan tổng hợp túi mang protein vận chuyển glucose rồi gắn túi vào màng sinh chất của tế bào (như hình minh họa).</p><p>a. Kể tên các giai đoạn 1, 2 và 3 trong hình. Túi mang protein vận chuyển glucose gắn vào màng sinh chất của tế bào hoạt động trong giai đoạn nào của quá trình truyền tin từ insulin?</p><p>b. Nếu đưa insulin vào trong tế bào gan thì tế bào có tổng hợp ra túi mang protein vận chuyển glucose không? Giải thích.</p><p>c. Ở người có thụ thể insulin trên màng tế bào gan bị bất hoạt sẽ mắc bệnh lí điển hình nào? Giải thích.</p>",
                image: "/media/Grade10/truyentinins.png",
                "answer": "<p>a. Các giai đoạn:<p></p>+ GĐ1: Tiếp nhận: insulin gắn với thụ thể trên màng tế bào.<p></p>+ GĐ2: Truyền tin: thông tin được truyền vào trong tế bào.<p></p>+ GĐ3: Đáp ứng.TB tổng hợp túi mang protein vận chuyển glucose và gắn vào màng sinh chất để vận chuyển glucose vào tế bào gan.<p></p>Túi mang protein vận chuyển glucose gắn vào màng sinh chất hoạt động trong giai đoạn đáp ứng của quá trình truyền tin bắt đầu từ insulin.<p></p>b. Nếu bơm trực tiếp insulin vào tế bào gan thì túi mang protein vận chuyển glucose không được tạo ra.<p></p>- Giải thích: Quá trình tổng hợp túi mang chỉ được kích hoạt khi insulin liên kết với thụ thể trên màng sinh chất, gây ra quá trình truyền tin vào trong tế bào. <p></p>Insulin được đưa thẳng vào tế bào gan nên không có thụ thể tiếp nhận và không gây ra các phản ứng kích hoạt quá trình truyền tin.<p></p>c. Người bị đột biến làm bất hoạt thụ thể insulin trên màng tế bào gan → tế bào không tiếp nhận được insulin → glucose trong máu tăng quá mức → bệnh tiểu đường type 2.</p>"
            },
        ],
        level4: [
            {
                question: "TB_TTTB_L4_001 [HSGTPHN2526 - 1.5 điểm]. <p>a. Nêu tên các giai đoạn của quá trình truyền tin trong tế bào.</p><p>b. Kể tên các loại thụ thể để tế bào tiếp nhận thông tin từ môi trường.</p><p>c. Một nhà khoa học đã tiến hành gây đáp ứng tế bào gan bằng hormone insulin để kích thích chuyển hóa glucose thành glycogen. Ông đã tiến hành hai thí nghiệm như sau:</p><p>- Thí nghiệm 1: Cho tế bào gan(A) còn nguyên vẹn vào môi trường có chứa insulin và glucose.</p><p>- Thí nghiệm 2: Tiêm trực tiếp insulin vào trong tế bào gan (B) rồi cho vào môi trường có chứa glucose.</p><p>Sau khi quan sát kết quả, ông nhận thấy glycogen xuất hiện ở một trong hai tế bào trên. Tế bào nào đã xuất hiện glycogen? Tại sao glycogen không xuất hiện ở tế bào còn lại?</p>",

                answer: "<p>a. Các giai đoạn truyền tin tế bào gồm: tiếp nhận tín hiệu, truyền tín hiệu và đáp ứng tín hiệu.</p><p>b.Các loại thụ thể: thụ thể trên màng tế bào và thụ thể trong tế bào chất.</p><p>c. Tế bào xuất hiện glycogen là tế bào A, vì insulin tác động vào thụ thể trên màng tế bào A, kích hoạt con đường truyền tín hiệu vào bên trong tế bào gây đáp ứng tế bào chuyển hóa glucose thành glycogen.</p><p>Tế bào B, insulin đã được tiêm vào trong tế bào nên không tác động vào thụ thể trên bề mặt tế bào được, vì vậy tế bào không chuyển hóa glucose thành glycogen.</p>"
            },
            {
                question: "TB_TTTB_L4_002 [HSGLC2526-1 điểm]. Hãy giải thích tại sao chất adrenalin gây đáp ứng ở tế bào gan bằng phản ứng phân giải glycogen thành glucose, nhưng khi tiêm adrenalin vào tế bào gan thì không gây được đáp ứng đó?",
                answer: "<p>- Adrenalin tác động lên tế bào gan bằng cách liên kết đặc thù với thụ thể màng tạo thành phức hệ adrenalin - thụ thể, phức hệ này hoạt hóa các enzyme của quá trình truyền tin, gây đáp ứng tế bào, tổng hợp enzyme phân giải glycogen thành glucose.</p><p>- Khi tiêm adrenaline vào tế bào, adrenalin không kết hợp được với thụ thể trên màng nên không hoạt hóa các enzyme của quá trình truyền tin, không tổng hợp được enzyme phân giải glycogen thành glucose.</p>"
            },
        ],
        level5: [
            {
                question: "TB_TTTB_HSG_001. Trong cơ thể động vật, hai tế bào nhận biết nhau dựa vào đặc điểm cấu tạo nào trên tế bào? Nêu một số vai trò quan trọng của sự nhận biết tế bào trong các hoạt động sống của động vật?",

                answer: "<p>- Các tế bào nhận biết các tế bào khác bằng các chuỗi hydratecarbon trên màng sinh chất. Chuỗi hydratecarbon thường ngắn, nhô ra phía ngoài màng. Hầu hết chuỗi hydratecarbon liên kết cộng hóa trị với protein màng tạo thành glycoprotein. Một số liên kết cộng hóa trị với lipid màng tạo thành các phân tử glycolipid.</p><p>- Tính đa dạng và vị trí của các phân tử hydratecarbon trên bề mặt màng tế bào giúp cho chúng có chức năng như những dấu chuẩn để phân biệt tế bào này với tế bào khác.</p><p>- Các hydratecarbon là khác nhau giữa các loại tế bào của cùng một cá thể, giữa các cá thể cùng loài và giữa các loài.</p><p>- Một số vai trò: phân loại các tế bào vào các mô và các cơ quan ở phôi động vật; cơ sở để loại bỏ các tế bào lạ nhờ hệ thống miễn dịch; tinh trùng nhận ra tế bào trứng trong quá trình thụ tinh, ...</p>"
            },
            {
                question: "TB_TTTB_HSG_002. <p>Ở một thí nghiệm, người ta gắn protein phát huỳnh quang CFP (bước sóng hấp thụ: 440nm, bước sóng phát ra: 489nm) lên tiểu phần Gα của protein G, và YFP (bước sóng hấp thụ: 490nm, bước sóng phát ra: 527nm) lên tiểu phần Gβγ. Nếu CFP và YFP ở gần nhau thì sẽ xảy ra hiện tượng truyền năng lượng huỳnh quang, theo đó, năng lượng phát ra từ CFP có thể được YFP hấp thụ (hình a). Chất độc của Vibrio cholerae (VT) gây mất khả năng phân giải GTP của Gα kích thích. Chất độc của Bordetalla pertussis (BT) gây mất khả năng giải phóng GDP của Gα ức chế. Các tế bào gắn huỳnh quang được nuôi trong môi trường không bổ sung chất độc (đường liền)/có bổ sung VT/có bổ sung BT. Bể nuôi được chiếu ánh sáng có bước sóng 440nm. Kết quả đo huỳnh quang 527nm theo thời gian được thể hiện ở hình b.</p><p>a. Đường nào ở hình 4 thể hiện môi trường có bổ sung VT và môi trường có bổ sung BT? Giải thích.</p><p>b. VT và BT dù có cách tác động khác nhau nhưng đều gây ra sự tăng nồng độ cAMP trong tế bào.Giải thích vì sao 2 chất độc trên lại giống nhau về hậu quả tác động.</p>",
                image: "/media/Grade10/1904.png",
                answer: "<p>a. - VT gây mất khả năng phân giải GTP của Gα, khiến cho Gα luôn tách ra khỏi Gβγ, nên không xảy ra sự truyền năng lượng huỳnh quang khi loại bỏ chất gắn. Như vậy, đường số 2 thể hiện môi trường có bổ sung VT.</p><p>- BT gây mất khả năng giải phóng GDP của Gα, khiến cho Gα và Gβγ luôn gắn với nhau, nên sự bổ sung chất gắn không làm giảm sự truyền năng lượng huỳnh quang.Như vậy, đường số 1 thể hiện môi trường có bổ sung BT.</p><p>b. - VT gây mất khả năng phân giải GTP của Gα kích thích, khiến Gα kích thích luôn ở trạng thái hoạt động, dẫn đến sự hoạt hóa liên tục adenylyl cyclase → tăng nồng độ cAMP.</p><p>- BT gây mất khả năng giải phóng GDP của Gα ức chế, khiến Gα ức chế luôn ở trạng thái bất hoạt, dẫn đến sự hoạt hóa liên tục adenylyl cyclase → tăng nồng độ cAMP.</p>"
            },
            {
                question: "TB_TTTB_HSG_003. <p>Một học sinh đang phân tích một con đường truyền tin (ở hình dưới đây) dẫn đến phát sinh ung thư với hi vọng tìm ra chất ức chế ngăn cản con đường này và ứng dụng nó trong điều trị ung thư.</p><p>a. Hãy cho biết tên của thành phần A, B, C ở con đường truyền tin trên là gì?</p><p>b. Nếu thay thụ thể kinase- tyrosine bằng thụ thể kết cặp G - protein thì A, B, C là gì? </p><p>c. Phân biệt cơ chế truyền tin, ngắt con đường truyền tin và vai trò chủ yếu của hai con đường truyền tin tương ứng với hai loại thụ thể trên?</p><p>d. Nếu con đường truyền tin này hoạt động mạnh trong các tế bào ung thư, thì ở tế bào bình thường con đường này có thể tham gia vào các quá trình nào dưới đây?</p><p>(1) Ức chế tế bào phân chia.</p><p>(2) Ức chế tế bào gốc biệt hóa.</p><p>(3) Methyl hóa một số gene ức chế khối u.</p><p>(4) Hoạt hóa các yếu tố phiên mã của một gene gây khối u.</p><p>(5) Dừng chu kì tế bào ở điểm kiểm tra pha S.</p><p>(6) Ức chế biểu hiện của một số gene sửa chữa DNA.</p>",
                image: "/media/Grade10/1905.png",
                answer: "<p>a. A, B, C: các protein kinase A.</p><p>b. - A: G- protein</p><p>- B: cyclase hoặc phospholipase.</p><p>- C: Chất truyền tin thứ 2 (IP3, DAG, Ca²⁺, cAMP, cGMP)</p><p>c. Phân biệt:</p><p>- Thụ thế kinase - tyrosine:</p><p>+ Cơ chế truyền tin: Phosphoryl hóa chuyển nhóm phosphate của ATP sang protein.</p><p>+ Cơ chế ngắt con đường truyền tin: Khử phosphryl hóa.</p><p>+ Vai trò: Chủ yếu tham gia điều hòa quá trình tổng hợp protein.</p><p>- Thụ thể kết cặp G - protein:</p><p>+ Cơ chế truyền tin: Hình thành chất truyền tin thứ 2 IP3, DAG, Ca²⁺, cAMP, cGMP.</p><p>+ Cơ chế ngắt con đường truyền tin: G - protein có hoạt tính GTPase (GTP → GDP), nhờ hoạt tính enzyme phosphodiesterase.</p><p>+ Vai trò: Chủ yếu tham gia quá trình điều hòa hoạt tính của protein.</p><p>d. 2, 4, 6.</p>"
            },
            {
                question: "TB_TTTB_HSG_004. <p>Sơ đồ dưới đây mô tả quá trình chuyển hóa một hợp chất có vai trò quan trọng trong truyền tin tế bào.</p><p>a. Giải thích cơ chế quá trình chuyển hóa trên và cho biết vai trò của hợp chất đó trong quá trình truyền tin của tế bào.</p><p>b. Điều gì xảy ra nếu enzyme phosphodiesterase bị mất hoạt tính?</p><p>c. Tại sao phản ứng phosphoryl hóa có thể làm thay đổi hoạt tính của một enzyme?",
                image: "/media/Grade10/1907.jpg",
                answer: "<p>a. Hợp chất có vai trò quan trọng trong truyền tin tế bào là cAMP (AMP vòng)</p><p>- Cơ chế hình thành cAMP: Khi một tín hiệu ngoại bào liên kết với protein thụ thể đặc hiệu trên màng sinh chất, protein thụ thể sẽ hoạt hóa enzyme adenylyl cyclase.Enzym này xúc tác phản ứng tổng hợp nhiều phân tử cAMP từ ATP. cAMP tiếp tục hoạt hóa con đường truyền tín hiệu vào trong tế bào chất.</p><p>- Chuyển hóa cAMP: cAMP tạo ra chỉ tồn tại thời gian ngắn rồi bị phân giải bởi enzyme phosphodiesterase thành AMP mất hoạt tính. Do đó nếu không có tín hiệu mới từ môi trường thì tác động của cAMP ngừng sau một thời gian ngắn.</p><p>- Vai trò của cAMP: là chất truyền tin thứ hai có vai trò khuếch đại thông tin (nhận được từ chất truyền tin thứ nhất – tín hiệu ngoại bào) lên gấp 20 lần. Sau đó truyền thông tin vào tế bào chất bằng cách hoạt hóa một protein kinase A. Protein này sẽ hoạt hóa các enzyme khác trong tế bào chất bằng cách phosphoryl hóa, tùy từng loại tế bào gây ra các đáp ứng tương ứng.</p><p>b. Nếu enzyme phosphodiesterase bị bất hoạt thì cAMP được duy trì ở trạng thái hoạt hóa và tiếp tục phát tín hiệu.</p><p>c. Sự phosphoryl hóa có thể làm thay đổi cấu dạng của phân tử enzyme vì gốc phosphate mang điện tích âm có thể hấp dẫn một nhóm các amino acid mang điện tích dương.</p><p>→ Sự phosphate hóa có thể ảnh hưởng đến cấu trúc của trung tâm hoạt động của enzyme, làm tăng hoặc giảm khả năng kết hợp với chất dẫn đến thay đổi hoạt tính enzyme.</p>"
            },
            {
                question: "TB_TTTB_HSG_005. Tại sao nói AMP vòng là chất truyền tin thứ hai? Chất này hoạt động theo cơ chế như thế nào?",
               
                answer: "<p>- AMP vòng (cAMP) là chất truyền tin thứ hai vì nó là chất khuếch đại thông tin của chất truyền tin thứ nhất.</p><p>- Cơ chế hoạt động:</p><p>+ Chất truyền tin thứ nhất (hormone) kết hợp với thụ thể đặc hiệu trên màng sinh chất của tế bào đích gây kích thích hoạt hóa enzyme adenilyl cyclase.</p>"
            },
            {
                question: "TB_TTTB_HSG_006. Có các phân tử tín hiệu là hormone estrogen, testosterone, insulin, adrenaline. Mỗi phân tử tín hiệu đó phù hợp với loại thụ thể nào? Vì sao?",
                
                answer: "<p>- Hormone estrogen, testosterone là các hormone steroid, tan trong lipid nên có thể đi qua lớp kép phospholipid do đó phù hợp với protein thụ quan nội bào.</p><p>- Insulin, adrenaline là protein có kích thước lớn, không qua màng do đó phù hợp với protein thụ quan màng.</p>"
            },
            {
                question: "TB_TTTB_HSG_007. Gen p53 tổng hợp protein p53 có vai trò ức chế tế bào người ở pha G1 khi có sự hư hỏng DNA. Kết hợp nguyên nhân ở cột A với kết quả tương ứng ở cột B và giải thích?",
                image: "/media/Grade10/1908.png",
                answer: "<p>- DNA hư hỏng nhẹ → tế bào bị ách lại ở pha G1.</p><p>p53 thường tồn tại với lượng rất ít vừa đủ để bám vào yếu tố kiểm tra tương ứng của DNA và hoạt hóa sự phiên mã, Sự hư hỏng DNA làm bền vững hóa p53, nồng độ của chúng tăng cao kích thích sự phiên mã của gen mã hóa cho protein ức chế CIP p21 là protein ức chế hoạt tính của phức hệ cyclin - kinase. Kết quả làm tế bào bị ách lại ở pha G1 cho tới khi DNA hư hỏng được sửa chữa.</p><p>- DNA hư hỏng nặng, gen p53 hoạt động bình thường → tế bào tự chết theo chương trình.</p><p>Protein p53 đáp ứng sự hư hỏng nặng của tế bào bằng cách tham gia hoạt hóa gen dẫn đến sự tự chết theo chương trình của tế bào.</p><p>- DNA hư hỏng nặng, gene p53 bị đột biến ở cả hai allele → phát triển ung thư.</p><p>Gene p53 bị đột biến không tạo sản phẩm hoặc sản phẩm không có chức năng khiến tế bào vẫn vượt qua pha G1 để vào pha S, DNA hư hỏng nặng vẫn nhân đôi tạo đột biến và tái sắp xếp DNA dẫn đến nguy cơ cao phát triển ung thư.</p>"
            },
            {
                question: "TB_TTTB_HSG_008. Trong tế bào động vật, ion Ca²⁺ được sử dụng nhiều hơn cả cAMP trong vai trò của hệ thống tín hiệu thứ hai. Con đường truyền tín hiệu này có sự tham gia của các phân tử quan trọng như inositol triphosphates (IP3) và diacylglycerol (DAG). Chỉ ra 2 vị trí trong tế bào chất mà ở đó duy trì nồng độ cao của ion Ca²⁺?",
                
                answer: "Hai vị trí trong tế bào chất duy trì nồng độ Ca²⁺ cao bao gồm: Lưới nội chất trơn và ti thể."
            },
            {
                question: "TB_TTTB_HSG_009. Khi một xung tín hiệu truyền dọc sợi trục của tế bào thần kinh đến chùy synapse, tín hiệu sẽ tác động đầu tiên đến thụ thể bắt cặp G-protein, hãy mô tả con đường khiến Ca²⁺ trong các bể chứa được giải phóng ra ngoài tế bào chất để xung thần kinh được truyền liên tục?",
              
                answer: "<p>+ Khi tín hiệu tác động đến thụ thể bắt cặp G-protein, G-protein bị phosphoryl hóa và hoạt hóa phospholipase C.</p><p>+ Enzyme phospholipase C thủy phân phospholipid trên màng tạo ra DAG và IP3 là chất truyền tin thứ 2.</p><p>+ IP3 gắn vào kênh Ca²⁺ trên màng ER và hoạt hóa kênh, Ca²⁺ sẽ chuyển từ xoang ER vào tế bào chất và kích hoạt các con đường truyền tín hiệu thần kinh tiếp theo.</p>"
            },
            {
                question: "TB_TTTB_HSG_010. Sự truyền tín hiệu lân cận, tuyến nội tiết khác nhau như thế nào?",
              
                answer: "<p>- Truyền tín hiệu lân cận: Phân tử tín hiệu được tế bào phóng thích có thể khuếch tán thông qua dịch tế bào sang các tế bào khác. Tín hiệu tác động tại chỗ, thời gian ngắn, là tín hiệu lân cận.</p><p>- Truyền tín hiệu nội tiết: Phân tử tín hiệu được giải phóng vẫn ở trong dịch ngoại bào, thâm nhập vào hệ tuần hoàn của cơ thể và đi đến mọi nơi trong cơ thể. Tín hiệu tác động lên các tế bào ở rất xa tế bào phóng thích, tồn tại trong thời gian dài, là các hormone."
            },
            {
                question: "TB_TTTB_HSG_011. <p>Hệ truyền tín hiệu kéo theo thụ quan bề mặt tế bào có thể khá phức tạp và gián tiếp với việc sử dụng protein G, các tác nhân truyền tin thứ 2 và thường gồm nhiều giai đoạn của enzyme. Vậy ưu thế của các hệ phản ứng phức tạp này là gì?</p>",
               
                answer: "<p>Lợi thế của các hệ phản ứng phức tạp này là sự khuếch đại tín hiệu: Một đơn thụ quan bề mặt tế bào có thể hoạt hóa nhiều enzyme tham gia vào các phản ứng để thực hiện biến đổi tế bào.</p>"
            },
            {
                question: "TB_TTTB_HSG_012. Sự khác nhau giữa các phân tử tín hiệu tan trong nước và kị nước?",
                
                answer: "<p>- Tín hiệu tan trong nước: Gắn với những thụ thể trên bề mặt tế bào; Khi được phóng thích vào máu chỉ tồn tại vài phút, số khác vài giây hay mili giây ngay khi xâm nhập vào khoảng giữa màng tế bào; Gây phản ứng ngắn hạn.</p><p>- Tín hiệu kị nước: Tan trong lipid, khi được các protein tải phóng thích, chúng dễ dàng ngấm qua màng của tế bào tiêu điểm; Tồn tại nhiều giờ hoặc nhiều ngày; Có phản ứng lâu dài hơn nhiều.</p>"
            },
            {
                question: "TB_TTTB_HSG_013. Trong quá trình truyền đạt thông tin qua màng, sự khác nhau giữ thụ thể kết cặp G–protein và thụ thể kinase–tyrosine như thế nào?",
               
                answer: "<p>- Thụ thể G-protein: </p><p>+ Gồm 7 chuỗi xoắn α xuyên màng sinh chất.</p><p>+ Có sự liên kết với G-protein.</p><p>+ Một phân tử tín hiệu (một chất gắn) chỉ kích thích hoạt động một con đường.</p><p>+ Thụ quan này chỉ có một chức năng là tiếp nhận thông tin.</p><p>+ Chỉ gắn được với loại chất gắn đặc hiệu.</p><p>+ Khi phân tử tín hiệu gắn vào thụ thể sẽ không xảy ra phosphoryl hóa thụ thể.</p><p>+ Có sự tham gia của cAMP.</p > <p>- Thụ thể kinase-tyrosine:</p><p>+ Gồm 2 chuỗi xoắn α xuyên màng sinh chất.</p><p>+ Không có liên kết với G-protein.</p><p>+ Một phân tử tín hiệu (một chất gắn) kích thích hoạt động nhiều hơn một con đường.</p><p>+ Thụ quan có hai chức năng vừa tiếp nhận thông tin vừa có hoạt tính của enzyme kinase.</p><p>+ Có thể gắn được với nhiều loại chất gắn khác nhau.</p><p>+ Khi phân tử tín hiệu gắn vào thụ thể sẽ xảy ra phosphoryl hóa đuôi tyrosine của thụ thể.</p><p>+ Không có sự tham gia của cAMP.</p>"
            },
            {
                question: "TB_TTTB_HSG_014. Hãy chỉ ra 3 ưu thế quan trọng nhất trong việc có nhiều bước kinase trong dịch chuyển tín hiệu?",
               
                answer: "<p>Ba ưu thế để có nhiều bước kinase trong dịch chuyển tín hiệu:</p><p>- Mỗi một protein kinase được hoạt hóa có thể phosphoryl hóa nhiều protein mục tiêu, do vậy sự khuếch đại của tín hiệu diễn ra ở mỗi bước.</p><p>- Tín hiệu ở màng tế bào được chuyển đến nhân.</p><p>- Việc có được nhiều bước tác động các protein mục tiêu khác nhau cho phép nhiều loại phản ứng đáp trả bởi các tế bào khác nhau đến cùng tín hiệu đó.</p>"
            },
            {
                question: "TB_TTTB_HSG_015. Adrenalin là một loại hormone gây đáp ứng tế bào gan bằng phản ứng phân giải glycogen thành glucose còn hormone testosterone hoạt hóa các gen quy định tổng hợp enzyme gây hình thành các tính trạng sinh dục thứ cấp ở nam giới. Cơ chế thu nhận và truyền đạt thông tin qua màng đối với 2 loại hormone này có gì khác nhau?",
               
                answer: "<p>- Đối với adrenalin:</p><p>+ Không trực tiếp qua màng, nên được tế bào đích thu nhận nhờ các thụ thể đặc trưng trên màng → phức hệ adrenalin – thụ thể.</p><p>+ Phức hệ adrenalin – thụ thể hoạt hóa Protein Gs màng → hoạt hóa enzyme ađeninxiclaza → xúc tác chuyển hóa ATP thành AMP vòng → AMP vòng kích hoạt các enzyme phân giải glycôgen thành glucose.</p><p>- Đối với testosterone:</p><p>+ Thuộc loại hormone steroid được vận chuyển qua màng vào trong tế bào chất → liên kết với các thụ thể nội bào → phức hệ testosterone – thụ thể.</p><p>+ Phức hệ testosterone – thụ thể đi vào nhân tế bào và hoạt hóa các gen qui định tổng hợp các enzyme và protein gây phát triển các tính trạng sinh dục thứ cấp ở nam giới.</p>"
            },
            {
                question: "TB_TTTB_HSG_016. <p>Giải thích tại sao, người bị nhiễm khuẩn Vibrio cholerae nhanh chóng bị mắc tiêu chảy cấp và nếu không được điều trị đúng cách có thể dẫn đến tử vong do mất muối và nước? Biết rằng, độc tố tiêu chảy thực chất là một enzyme làm biến đổi hóa học G-protein liên quan đến điều tiết lượng muối và nước.</p>",
               
                answer: "<p>- Khi bị nhiễm khuẩn tả, vi khuẩn sẽ khu trú ở lớp lót của ruột non và sản sinh ra một độc tố. Độc tố này là một enzyme làm biến đổi hóa học G-protein liên quan đến điều tiết lượng muối và nước.</p><p>- Do G-protein bị biến đổi không còn khả năng thủy phân GTP thành GDP, nên nó bị luôn tồn tại ở trạng thái hoạt động và liên tục kích thích Adenylate cyclase sản sinh ra cAMP (chất thông tin thứ 2).</p><p>- Nồng độ cAMP cao trong ống tiêu hóa làm tế bào ruột tiết một lượng lớn muối và nước đi vào ống tiêu hóa theo nguyên tắc thẩm thấu  người mắc bệnh tiêu chảy cấp mất nhiều muối và nước.</p>"
            },
            {
                question: "TB_TTTB_HSG_017. <p>Epinephrine khởi đầu một con đường truyền tín hiệu liên quan đến sự sản sinh cAMP và dẫn đến sự phân giải glycogen thành glucose, một nguồn năng lượng chính của tế bào. Giả sử caffein ức chế hoạt động của enzyme cAMP phosphodiesterase, hãy giải thích cơ chế của việc dùng caffein làm đầu óc trở nên tỉnh táo hoặc mất ngủ.</p>",
                
                answer: "<p>- Epinephrine ở bên ngoài tế bào sẽ liên kết với thụ thể kết cặp G-protein để hoạt hóa protein Gs của màng, protein Gs này sẽ hoạt hóa adenylyl cylase nhằm xúc tác cho phản ứng tổng hợp các phân tử cAMP và dẫn đến sự phân giải glycogen thành glucose cung cấp năng lượng cho tế bào hoạt động.</p><p>- Sau khi phân tử cAMP phát tín hiệu để tế bào chất tiến hành phân giải glycogen thì chúng sẽ được enzyme cAMP phosphodiesterase biến đổi thành AMP.</p><p>- Caffein ức chế hoạt động của enzyme cAMP phosphodiesterase đã ngăn cản quá trình chuyển hóa cAMP thành AMP.</p><p>- cAMP không được phân giải khiến quá trình phân giải glycogen thành glucose tiếp tục diễn ra cung cấp năng lượng cho tế bào hoạt động.Các tế bào đặc biệt là tế bào thần kinh duy trì cường độ hoạt động cao sẽ làm đầu óc trở nên tỉnh táo hoặc mất ngủ."
            },
            {
                question: "TB_TTTB_HSG_018. <p>Epinephrin kích thích phân giải glycogen bằng cách hoạt hóa enzyme glycogen phosphorylase trong bào tương. Nếu epinephrin được trộn với glycogen phosphorylase và glycogen trong ống nghiệm thì glucozo-1-phosphate có được tạo ra không? Tại sao?</p>",
               
                answer: "<p>- Glucozo-1-phosphat không được tạo ra vì sự hoạt hóa enzyme cần tế bào nguyên vẹn với một thụ thể nguyên vẹn trên màng tế bào và một con đường truyền tin nguyên vẹn trong tế bào. Sự tương tác với phân tử tín hiệu trong ống nghiệm không đủ trực tiếp hoạt hóa enzyme.</p><p>- Enzyme adenilyl cyclase chuyển hóa ATP thành cAMP. cAMP làm thay đổi một hay nhiều quá trình phosphoryl hóa (hay hoạt hóa chuỗi enim). Nhờ vậy làm tín hiệu ban đầu được khuếch đại lên nhiều lần.</p>"
            },
            {
                question: "TB_TTTB_HSG_019. Vì sao thông tin qua các bước lại được khuếch đại và vì sao quá trình truyền tin lại được kết thúc?",
               
                answer: "<p>- Tại mỗi bước truyền tin số lượng các sản phẩm được hoạt hoá thường lớn hơn nhiều so với các bước trước đó do các phân tử protein được hoạt hoá duy trì ở trạng thái hoạt hoá đủ lâu để có thể biến đổi phân tử cơ chất trước khi chúng trở về trạng thái bất hoạt.</p><p>- Khi các phân tử tín hiệu rời khỏi thụ thể, thụ thể sẽ trở về trạng thái bất hoạt của nó, theo một số cách các phân tử truyền tin cũng chuyển về trạng thái bất hoạt ví dụ hoạt tính GTPase của G- protein sẽ thuỷ phân GTP liên kết với nó để nó trở về trạng thái bất hoạt, enzyme photphatdiestetase chuyển cAMP thành AMP, protein photphatase làm bất hoạt kinase.Kết quả là kết thúc quá trình truyền tin.</p>"
            },
            {
                question: "TB_TTTB_HSG_020. Điều gì sẽ xảy ra nếu một tế bào tạo ra các protein kinase-tyrosine thụ thể bị mất khả năng tạo thành các phức kép (gồm hai chuỗi polypeptide)?",
          
                answer: "<p>Tế bào mang các thụ thể sai hỏng không thể đáp ứng đúng với phân tử tín hiệu khi chúng xuất hiện. Điều này sẽ dẫn đến các hậu quả nghiêm trọng đối với tế bào, vì sự điều hòa tế bào bởi các thụ thể không thể diễn ra đúng.</p>"
            },
            {
                question: "TB_TTTB_HSG_021.<p>a.  Một chất truyền tin thứ hai dùng phổ biến trong tế bào gây nên các đáp ứng như co cơ, dẫn truyền thần kinh, phân chia tế bào… Hãy cho biết đó là chất nào? Cho biết các giai đoạn của quá trình truyền tin theo cách này?</p><p>b. Hãy thiết kế thí nghiệm để kiểm chứng nhận định của bạn về chất truyền tin đó?</p>",

                answer: "<p>a. Chất truyền tin thứ 2 đó là ion  Ca²⁺</p><p>* Các giai đoạn của quá trình truyền tin:</p><p>-  Phân tử tín hiệu liên kết vào thụ thể kết cặp G-protein làm hoạt hóa G-protein. G-prtein được hoạt hóa liên kết với phospholipase C.</p><p>- Phospholipase C được hoạt hóa cắt PIP2  thành:</p><p>+ DAG hoạt động như chất truyền tin thứ 2 ở con đường khác.</p><p>+ IP3 đi đến liên kết kết với kênh ion Ca²⁺ dẫn đến mở kênh.</p><p>- Ion Ca2 + từ luới nội chất theo gradient đi vào bào tương hoạt hóa protein tiếp theo từ đó gây các đáp ứng của tế bào.</p><p>b. Thiết kế thí nghiệm:</p><p>- Tách 2 mô cơ đùi ếch để trong dung dịch sinh lí.</p><p>- Bổ sung vào 2 mô cơ phân tử tín hiệu đáp ứng co cơ và bổ sung thêm chất ức chế hoạt tính enzyme phospholipase C ở mô cơ 1.</p><p>- Sau đó thấy kết quả:</p><p>+ Mô cơ 1: không có đáp ứng co cơ và nồng độ ion Ca²⁺ bào tương không thay đổi.</p><p>+ Mô cơ 2: đáp ứng co cơ và nồng độ ion Ca²⁺ bào tương tăng.</p>"
            },
            {
                question: "TB_TTTB_HSG_022. Người ta tiến hành nghiên cứu tác dụng của ba loại thuốc A, B và C đến quá trình truyền tin qua synapse thần kinh - cơ xương ở chuột. Kết quả thí nghiệm cho thấy : sử dụng thuốc A thì gây tăng giải phóng chất dẫn truyền thần kinh (chất trung gian hóa học), sử dụng thuốc B thì gây ức chế hoạt động của enzyme acetylcholinesterase và sử dụng thuốc C thì gây đóng kênh calci ở synapse. Hãy cho biết các thuốc này ảnh hưởng như thế nào đến hoạt động của cơ xương?",
            
                answer: "<p>- Thuốc A làm tăng giải phóng chất dẫn truyền thần kinh, làm cho thụ thể ở màng sau synapse bị kích thích liên tục và cơ tăng cường co giãn, gây mất nhiều năng lượng.</p><p>- Thuốc B gây ức chế hoạt động của enzyme acetylcholinesterase, dẫn đến acetylcholine không bị phân hủy và kích thích liên tục lên cơ. Cơ co giãn liên tục gây mất nhiều năng lượng và cuối cùng ngừng co (liệt cơ), có thể dẫn đến tử vong.</p><p>- Thuốc C đóng kênh Ca²⁺ làm Ca²⁺ không vào được tế bào, acetylcholine không giải phóng ra ở chùy synapse, dẫn đến cơ không co được.</p>"
            },
            {
                question: "TB_TTTB_HSG_023. Protein kinase là gì? Vai trò truyền tín hiệu của nó?",

                answer: "<p>Protein kinase là enzyme chuyển nhóm phosphate từ ATP sang một phân tử protein khác, thường làm hoạt hoá enzyme này, trong truyền tin là một protein kinase thứ 2, tạo nên chuỗi phản ứng tương tác. Chuỗi phản ứng phosphoryl hoá như vậy sẽ truyền tín hiệu từ bên ngoài vào các protein trong tế bào dẫn đến đáp ứng tế bào.</p>"
            },
            {
                question: "TB_TTTB_HSG_024.<p>a. Vì sao nói tế bào thần kinh là ví dụ về truyền tin cục bộ và truyền tin xa?</p><p>b. Vì sao trong quá trình phát triển phôi ở động vật có vú nhiều loại tế bào phải di chuyển vị trí mới có hình dạng và kích thước đặc trưng?</p>",

                answer: "<p>a. - Truyền tin trên tế bào thần kinh là ví dụ về truyền tin cục bộ vì thông tin được truyền qua synap thần kinh bởi các chất hóa học ở khoảng cách gần.</p><p>- Truyền tin trên tế bào thần kinh là ví dụ về truyền tin xa vì thông tin truyền trên sợi thần kinh dưới dạng điện được dẫn truyền đi với khoảng cách xa.</p><p>b. các tế bào trong quá trình phát triển phôi cảm nhận thông tin về vị trí của chúng, và các tín hiệu tại những vị trí đó làm thay đổi cơ chế biểu hiện gene của tế bào --> cần di chuyển đến vị trí xác định để biệt hóa về chức năng.</p>"
            },
            {
                question: "TB_TTTB_HSG_025. Các thụ thể tế bào có thụ thể trên màng và thụ thể trong tế bào. Cho những chất sau đây: Ostrogen, Insulin, glucagon, Adrealin, NO, CO.Thụ thể của chúng có mặt trong tế bào hay trên màng sinh chất vì sao?",

                answer: "<p>- Các thụ thể có mặt trên màng sinh chất: Adrealin, Insulin, glucagon.</p><p>- Các thụ thể có mặt trong tế bào: Ostrogen, NO, CO.</p><p>- Các phân tử tín hiệu có thụ thể trên màng sinh chất không đi qua màng tế bào nên phần lớn các chất tan trong nước, chất có kích thước lớn.</p><p>- Các phân tử tín hiệu có thụ thể trong tế bào chúng phải đi qua màng sinh chất nên thường là các phân tử nhỏ, kị nước, tan trong lipid.</p>"
            },
            {
                question: "TB_TTTB_HSG_026. <p>Môi trường đưa các phân tử tín hiệu như nhau đến các tế bào khác nhau trong cơ thể, tuy vậy mỗi tế bào sẽ có khả năng tiếp nhận tín hiệu một cách chọn lọc và cho dù tiếp nhận cùng một tín hiệu đi chăng nữa thì chúng cũng có thể đáp ứng tín hiệu theo cách riêng của mình. Hãy giải thích cơ sở của vấn đề nêu trên.</p>",

                answer: "<p>- Các tế bào tiếp nhận phân tử tín hiệu một cách chọn lọc do:</p><p>+ Thụ thể tiếp nhận tin khác nhau: Tế bào có các thụ thể nhân tin trên màng sinh chất hoặc trong tế bào.Các thụ thể có tính đặc trưng đối với từng loại tín hiệu.Có thể có sự phối hợp các thụ thể dạng phức hợp tạo khả năng chọn lọc tin chính xác.</p><p>+ Tiếp nhận tín hiệu thực chất là phản ứng gắn kết đặc hiệu của thụ thể và phân tử tín hiệu.Do vậy các tế bào khác nhau có các thụ thể nhận tin khác nhau nên việc tiếp nhận tín hiệu một cách chọn lọc.</p><p>- Đáp ứng khác nhau với cùng một tín hiệu:</p><p>+ Đáp ứng của tế bào đối với một tín hiệu phụ thuộc vào tập hợp đặc thù của các protein thụ thể, các protein truyền tin và protein đáp ứng.</p><p>+ Các tế bào đáp ứng khác nhau với cùng một tín hiệu là do có sự khác nhau ở một số loại protein nói trên.</p>"
            },
            {
                question: "TB_TTTB_HSG_027. <p>Tại sao cả tế bào gan và cơ tim cùng tiếp xúc với các hormon tuy nhiên chúng đáp ứng với tín hiệu này mà không đáp ứng với tín hiệu khác hay trong các tín hiệu đó có tín hiệu đồng thời kích thích sự đáp ứng của tế bào gan và cơ nhưng cách đáp ứng của chúng lại khác nhau?</p>",

                answer: "<p>Đáp ứng của tế bào phụ thuộc:</p><p>+ Đặc thù của protein thụ thể.</p><p>+ Đặc thù của các protein truyền tin.</p><p>+ Đặc thù của các protein thực hiện đáp ứng.</p><p>Như vậy sự đặc thù trong đáp ứng của tế bào đáp ứng là do:</p><p>+ Các tế bào khác nhau có các thụ thể khác nhau (do chúng biểu hiện các nhóm gene khác nhau).</p><p>+ Các tế bào khác nhau có thụ thể giống nhau, tiếp nhận kích thích giống nhau nhưng do protein truyền tin khác nhau nên đáp ứng khác nhau.</p><p>+ Các tế bào con có sự liên hệ chéo giữa các con đường truyền tin nên đáp ứng với các tín hiệu khác nhau.</p>"
            },
            {
                question: "TB_TTTB_HSG_028. Tại sao hormone ostrogen sau khi được tiết vào máu lại có tác dụng lên cơ quan đích chậm hơn nhiều so với hormone insulin?",

                answer: "<p>- Vì kiểu tác dụng của insulin theo cơ chế chất truyền tin thứ hai, theo cơ chế này lượng insulin được tiết ra trong máu với nồng độ thấp nhưng khi nó kết hợp với các thụ thể trên màng tế bào (cơ, gan) làm hoạt hoá kênh adenylxyclase xúc tác biến đổi ATP thành AMP vòng và AMP vòng hoạt động như một protein kinase kích hoạt được protein enzyme trong tế bào. Nhờ hiện tượng này mà tín hiệu thứ nhất (insulin) được khuếch đại nhiều lần mà không cần xâm nhập vào tế bào.</p><p>- Kiểu tác động của ostrogen theo kiểu hoạt hoá gene, hormone ostrogen vận chuyển qua tế bào chất kết hợp với thụ thể và điều chỉnh một phản ứng trong tế bào (điều chỉnh theo kiểu mô hình operon). Do hormon phải xâm nhập vào trong tế bào điều hóa hoạt động của gene do đó phản ứng mà hormon điều chỉnh diễn ra chậm hơn.</p>"
            },
            {
                question: "TB_TTTB_HSG_029. <p>Một chất hóa học X được sản sinh bởi tuyến thượng thận, nó gây đáp ứng ở tế bào gan bằng phản ứng phân giải glycogen thành glucose. Em hãy cho biết chất hóa học đó có thể là chất nào? Vẽ sơ đồ con đường truyền tín hiệu từ X đến phản ứng phân giải glycogen? Chất X tác dụng như thế nào trên tế bào cơ tim và tế bào phế quản?</p>",

                answer: "<p>- Chất X là Adrenaline (hoặc Epinephrin).</p><p>- Con đường truyền tín hiệu của Adrenaline:</p><p>Adrenaline --> Thụ thể màng --> Protein G --> adenylate cyclase (ATP --> cAMP); cAMP --> A- kinase --> glycogen phosphorylase: xúc tác cho phản ứng phân giải glycogen thành glucose.</p><p>- Đối với tế bào cơ tim: Adrenaline liên kết vào thụ thể beta - adrenergic trên tế bào cơ tim - đây là một loại thụ thể kết cặp G - protein.Sau khi liên kết, G - protein kích hoạt adenylate cyclase, enzyme này đến lượt mình chuyển hóa ATP thành cAMP (AMP vòng). Nồng độ cAMP trong tế bào chất tăng lên kích hoạt chất đáp ứng thứ 2 là PKA (protein kinase A). Từ đó là một loạt các hoạt động phosphoryl hóa gây ra sự co của cơ tim.</p><p>- Đối với tế bào phế quản: protein kinase A (PKA) lại phosphoryl hóa chuỗi protein kinase, khiến Ca²⁺ không thể liên kết với protein kinase, khiến cho myosin không liên kết được với actin và gây sự dãn cơ, dùng trong điều trị những người bị co thắt phế quản do hen.</p>"
            },
            {
                question: "TB_TTTB_HSG_030. <p>Tế bào gan và tế bào cơ tim đều đáp ứng với phân tử hormone enpinephrin, nhưng enpinephrin kích thích tế bào gan thuỷ phân glycogen còn đối với tế bào cơ tim thì đáp ứng chủ yếu là co cơ dẫn đến tăng nhịp tim. Sự khác biệt này được giải thích như thế nào?</p>",

                answer: "<p>- Sự khác biệt này là do các tế bào khác nhau biểu hiện các nhóm gene khác nhau dẫn đến có các tập hợp protein khác nhau. Đáp ứng của một tế bào nhất định đối với một tín hiệu phụ thuộc vào sự tập hợp đặc thù của protein thụ thể, protein truyền tin và các protein thực hiện đáp ứng.</p><p>- Như vậy tế bào gan và tế bào cơ tim có những tập hợp protein thụ thể, protein truyền tin và protein đáp ứng khác nhau nên có các đáp ứng khác nhau với cùng tín hiệu enpinephrin.</p>"
            },
            {
                question: "TB_TTTB_HSG_031. <p>Tại sao trong quá trình truyền tin, cùng một phân tử tín hiệu các tế bào khác nhau có những đáp ứng khác nhau? Cùng một loại hormone là epinephrine tác động tới tế bào gan, tế bào cơ tim, mạch máu ruột, mạch máu cơ vân thì các tế bào này đáp ứng như thế nào?</p>",

                answer: "<p>- Các loại tế bào khác nhau có tập hợp protein khác nhau: khác nhau về protein thụ thể, protein tham gia truyền tin, protein đáp ứng.</p><p>- Đáp ứng của tế bào đối với epinephrine:</p><p>+ Đối với tế bào gan: kích thích gan thủy phân glycogen thành glucose.</p><p>+ Đối với tế bào cơ tim: làm co cơ nên tăng nhịp tim.</p><p>+ Đối với mạch máu ruột: gây co mạch.</p><p>+ Đối với mạch máu cơ vân: gây giãn mạch.</p>"
            },
            {
                question: "TB_TTTB_HSG_032. <p>Có một số loại phân tử tín hiệu là hormone: oestrogen, testosterone, insulin. Hãy xác định loại thụ thể phù hợp với từng loại phân tử tín hiệu? Giải thích.</p>",

                answer: "<p>Thụ thể bề mặt tế bào: insulin (vì insulin có bản chất là chuỗi polypeptide, không thể đi qua màng tế bào); Thụ thể nội bào: oestrogen và testosterone (vì có bản chất là steroid, có thể đi qua màng phospholipid của tế bào).</p>"
            },
        ],
    },
    // Khái quát về chuyển hóa vật chất và năng lượng

    saKQCHVCVNL: {
        level1: [
            {
                "question": "TB_KQCHVCVNL_L1_001. Năng lượng là gì?",
                "answer": "Là khả năng sinh công hay khả năng tạo nên sự chuyển động của vật chất."
            },
            {
                "question": "TB_KQCHVCVNL_L1_002. Có bao nhiêu dạng năng lượng trong tế bào?",
                "answer": "Hai dạng năng lượng trong tế bào là động năng và thế năng."
            },
            {
                "question": "TB_KQCHVCVNL_L1_003. Động năng là gì?",
                "answer": "Năng lượng làm vật di chuyển hoặc thay đổi trạng thái."
            },
            {
                "question": "TB_KQCHVCVNL_L1_004. Thế năng là gì?",
                "answer": "Năng lượng tiềm ẩn do vị trí hoặc trạng thái của vật chất."
            },
            {
                "question": "TB_KQCHVCVNL_L1_005. Dạng năng lượng chính được tế bào sử dụng là gì?",
                "answer": "Hóa năng."
            },
            {
                "question": "TB_KQCHVCVNL_L1_006. ATP là gì?",
                "answer": "Là 'đồng tiền' năng lượng của tế bào, dự trữ năng lượng ngắn hạn."
            },
            {
                "question": "TB_KQCHVCVNL_L1_007. ATP gồm những thành phần nào?",
                "answer": "ATP gồm adenine, ribose và ba gốc phosphate."
            },
            {
                "question": "TB_KQCHVCVNL_L1_008. ATP có chức năng gì trong tế bào?",
                "answer": "Cung cấp năng lượng cho các hoạt động sống."
            },

            {
                "question": "TB_KQCHVCVNL_L1_009. Quá trình chuyển hóa vật chất trong tế bào là gì?",
                "answer": "Tập hợp các phản ứng hóa học trong tế bào chuyển đổi chất này thành chất khác."
            },
            {
                "question": "TB_KQCHVCVNL_L1_010. Chuyển hóa năng lượng trong tế bào là gì?",
                "answer": "Chuyển đổi năng lượng từ dạng này sang dạng khác theo quy luật nhiệt động học."
            },
            {
                "question": "TB_KQCHVCVNL_L1_011. Mối quan hệ giữa chuyển hóa vật chất và năng lượng trong tế bào là gì?",
                "answer": "Chuyển hóa vật chất luôn đi kèm với sự chuyển đổi năng lượng trong tế bào."
            },
            {
                "question": "TB_KQCHVCVNL_L1_012. Enzyme là gì?",
                "answer": "Chất xúc tác sinh học giúp tăng tốc độ phản ứng trong tế bào mà không bị biến đổi sau phản ứng."
            },
            {
                "question": "TB_KQCHVCVNL_L1_013. Enzyme có cấu trúc như thế nào?",
                "answer": "Enzyme có thể là protein hoặc kết hợp với cofactor."
            },
            {
                "question": "TB_KQCHVCVNL_L1_014. Trung tâm hoạt động của enzyme có vai trò gì?",
                "answer": "Nơi liên kết với cơ chất và thực hiện phản ứng xúc tác."
            },
            {
                "question": "TB_KQCHVCVNL_L1_015. Vai trò của enzyme trong chuyển hóa là gì?",
                "answer": "Xúc tác phản ứng sinh hóa, tăng tốc độ phản ứng và giảm năng lượng hoạt hóa."
            },

            {
                "question": "TB_KQCHVCVNL_L1_016. Các yếu tố nào ảnh hưởng đến hoạt tính của enzyme?",
                "answer": "Nồng độ enzyme và cơ chất, độ pH, nhiệt độ và chất điều hòa enzyme."
            },
            {
                "question": "TB_KQCHVCVNL_L1_017. Lấy ví dụ về enzyme có pH tối ưu cụ thể.",
                "answer": "Enzyme pepsin có pH tối ưu là 2."
            },
            {
                "question": "TB_KQCHVCVNL_L1_018. Chất điều hòa enzyme là gì?",
                "answer": "Có thể là chất ức chế hoặc chất hoạt hóa, ảnh hưởng đến hoạt tính của enzyme."
            },
            {
                "question": "TB_KQCHVCVNL_L1_019. Chất ức chế enzyme có tác dụng gì?",
                "answer": "Làm giảm hoặc mất hoạt tính của enzyme."
            },
            {
                "question": "TB_KQCHVCVNL_L1_020. Điều hòa quá trình chuyển hóa vật chất diễn ra như thế nào?",
                "answer": "Điều hòa quá trình chuyển hóa vật chất thông qua sự điều chỉnh hoạt tính của enzyme."
            },
            {
                "question": "TB_KQCHVCVNL_L1_021. ATP cung cấp năng lượng cho những hoạt động nào trong tế bào?",
                "answer": "Tổng hợp chất, vận chuyển chất qua màng và sinh công cơ học."
            },


            // Thêm các câu hỏi SA Chuyển hóa vật chất và năng lượng level 1 khác...
        ],
        level2: [
            {
                "question": "TB_KQCHVCVNL_L2_001. Tại sao ATP được gọi là đồng tiền năng lượng của tế bào?",
                "answer": "Vì ATP sinh ra liên tục và được sử dụng ngay cho mọi hoạt động sống của tế bào."
            },
            {
                "question": "TB_KQCHVCVNL_L2_002. Khi nào enzyme hoạt động hết công suất?",
                "answer": "Khi tất cả cơ chất đã liên kết và phản ứng được xúc tác hoàn toàn."
            },
            {
                "question": "TB_KQCHVCVNL_L2_003. ATP được sinh ra như thế nào trong tế bào?",
                "answer": "Trong các phản ứng trao đổi chất như hô hấp tế bào và quang hợp."
            },
            {
                "question": "TB_KQCHVCVNL_L2_004. Hình ảnh minh họa ảnh hưởng của nhiệt độ đến tốc độ phản ứng enzyme. X là gì và có giá trị trung bình khoảng bao nhiêu đối với các enzyme ở động vật có vú? Hoạt độ enzyme ở vùng B diễn ra như thế nào? Giải thích.",
                image: "/media/Grade10/sodopuenzyme.png",
                "answer": "X là giá trị nhiệt độ tối thích (thích hợp nhất, tối ưu) của phản ứng enzyme. Nó có tính đặc trưng enzyme – cơ chất. Khi enzyme bão hòa, nhiệt độ này là nhiệt độ mà tốc độ phản ứng enzyme là cao nhất. Đối với các enzyme của động vật có vú, X có giá trị trung bình là 37<sup>o</sup>C (một số trường hợp có thể lên đến 40<sup>o</sup>C). Nhận xét: Ở vùng B tốc độ phản ứng giảm dần khi nhiệt độ tăng lên vì khi nhiệt độ tăng vượt qua nhiệt độ tối ưu, cấu trúc của enzyme bị biến đổi, cơ chất giảm dần ái lực liên kết với enzyme (hoặc số lượng trung tâm hoạt động của enzyme giảm dần), do vậy tốc độ phản ứng giảm. Tốc độ phản ứng bằng 0 là do enzyme bị biến tính (mất hoạt tính hoàn toàn)."
            },
            {
                "question": "TB_KQCHVCVNL_L2_005. Người ta lần lượt cho vào 3 ống nghiệm các chất sau: Ống nghiệm 1: 5ml hồ tinh bột + 2ml nước cất; Ống nghiệm 2: 5ml hồ tinh bột + 2ml nước bọt; Ống nghiệm 3: 5ml hồ tinh bột + 2ml nước bọt + nhỏ vài giọt HCl 3 %. Các ống nghiệm trên đều đặt trong cốc nước ấm 37°C nhưng quên không đánh dấu.Trình bày cách nhận biết các ống nghiệm 1, 2, 3 và giải thích.",
                "answer": "Dùng dung dịch iodine và giấy quỳ để nhận biết: dùng thuốc thử iodine nhỏ vào tất cả các ống nghiệm, chỉ có một ống không có màu xanh tím mà có màu vàng nâu(của dung dịch iodine) là ống 2. Hai ống còn lại (ống 1 và ống 3) đều có màu xanh tím. Dùng giấy quỳ tím cho vào 2 ống nghiệm, ống nào giấy quỳ chuyển sang màu đỏ là ống 3 (có HCl), còn lại là ống 1 (có nước cất). Giải thích: Ống 1: hồ tinh bột không bị biến đổi do không có enzyme nên khi nhỏ thuốc thử iodine thì sẽ đổi sang màu xanh. Do không có tính acid/ base nên không làm đổi màu quỳ tím. Ống 2: không đổi màu khi nhỏ thuốc thử iodine do hồ tinh bột bị biến đổi thành đường mantose dưới tác động của enzyme amylase trong nước bọt. Ống 3: enzyme amylase trong nước bọt trong môi trường acid bị biến tính (mất chức năng) nên không thể biến đổi được hồ tinh bột, khi nhỏ iodine sẽ đổi màu xanh. Do có HCl nên khi dùng quỳ tím nhận biết sẽ đổi sang màu đỏ."
            },
            // Thêm các câu hỏi SA Chuyển hóa vật chất và năng lượng level 2...
        ],
        level3: [
            {
                "question": "TB_KQCHVCVNL_L3_001. Nếu thiếu enzyme, tế bào sẽ ra sao?",
                "answer": "Các phản ứng sinh hóa sẽ xảy ra rất chậm, không duy trì được hoạt động sống của tế bào."
            },
            {
                "question": "TB_KQCHVCVNL_L3_002. Bản chất của enzyme là gì? Vì sao enzyme có hoạt tính mạnh hơn chất xúc tác vô cơ?",
                "answer": "Bản chất của enzyme là protein. Với enzyme hai thành phần có thêm một lượng nhỏ coenzyme. Enzyme làm giảm mức năng lượng hoạt hóa cần cho phản ứng nên chỉ cần một lượng nhỏ."
            },
            {
                question: "TB_KQCHVCVNL_L3_003*. Bằng cơ chế nào tế bào có thể ngừng việc tổng hợp một chất nhất định khi cần?",

                answer: "Tế bào có thể điều khiển tổng hợp các chất bằng cơ chế ức chế ngược âm tính. Sản phẩm khi được tổng hợp ra quá nhiều sẽ trở thành chất ức chế quay lại ức chế enzyme xúc tác cho phản ứng đầu tiên của chuỗi phản ứng tạo ra sản phẩm đó."
            },
            {
                question: "TB_KQCHVCVNL_L3_004*. Thế nào là chất ức chế cạnh tranh và chất ức chế không cạnh tranh của một enzim? Nếu chỉ có các chất ức chế và cơ chất cùng dụng cụ xác định hoạt tính của enzim thì làm thế nào để có thể phân biệt hai loại chất ức chế này?",

                answer: "Chất ức chế cạnh tranh là chất có cấu hình phân tử giống với cơ chất của enzyme, vì thế chúng cạnh tranh với cơ chất trong việc chiếm vùng trung tâm hoạt động. Chất ức chế không cạnh tranh liên kết với một vùng nhất định(không phải trung tâm hoạt động), làm biến đổi cấu hình của phân tử nên enzim không liên kết được với cơ chất ở vùng trung tâm hoạt động. Ta có thể phân biệt được hai loại chất ức chế bằng cách cho một lượng enzyme nhất định cùng với cơ chất và chất ức chế vào một ống nghiệm, sau đó tăng dần lượng cơ chất thêm vào ống nghiệm, nếu tốc độ phản ứng gia tăng thì chất ức chế đó là chất ức chế cạnh tranh."
            },
            // Thêm các câu hỏi SA Chuyển hóa vật chất và năng lượng level 3...
        ],
        level4: [
            {
                question: "<p>TB_KQCHVCVNL_L4_001 [HSGTPHN2526 - 1.5 điểm]. Hình 1 ảnh (a) ở bên mô tả phản ứng của enzyme succinic dehydrogenase biến đổi chất succinate thành sản phẩm là fumarate. Tuy nhiên sản phẩm sẽ không được tạo ra nếu có mặt malonate ảnh (b). Cho biết tác dụng của malonate. Giải thích hiện tượng trên.</p>",
                image: "/media/Grade10/uccheenzyme.png",
                answer: "<p>Tác dụng của malonate: đây là chất ức chế cạnh tranh.</p><p>Giải thích:</p><p>- Malonate có cấu tạo và hình dạng khá giống với cơ chất(succinate).</p><p>- Khi có chất ức chế cạnh tranh(malonate), vùng trung tâm hoạt động của enzyme sẽ kết hợp với chất ức chế cạnh tranh mà không thể kết hợp được với cơ chất.Vì vậy mà enzyme succinic dehydrogenase sẽ không thể biến đổi succinate thành sản phẩm là fumarate.</p>"
            },
            {
                "question": "TB_KQCHVCVNL_L4_042 [30-4-02]. ATP là gì? Vì sao ATP được gọi là tiền tệ năng lượng của sinh giới?",

                "answer": "<p>- ATP là viết tắt của adenosine triphosphate</p><p>- Mọi cơ thể sống đều sử dụng năng lượng từ ATP.</p><p>- Quá trình sinh năng lượng biến đổi ADP thành ATP.</p><p>- Quá trình tiêu thụ năng lượng biến đổi ATP thành ADP.</p>"
            },
            {
                "question": "<p>TB_KQCHVCVNL_L4_043 [HSGLC2526 1,5 điểm]. Một học sinh chuẩn bị ba ống nghiệm về enzyme với các thành phần như sau:</p><p>- Ống nghiệm (1): 3 mL dung dịch hồ tinh bột 0,01M + 2 mL enzyme amylase.</p><p>- Ống nghiệm (2): 3 mL đường lactose 0,01M + 2 mL enzyme lactase.</p><p>- Ống nghiệm (3): 3 mL dung dịch hồ tinh bột 0,01M + 2 mL enzyme amylase + 2 mL enzyme mantase.</p><p>Biết rằng các điều kiện khác là phù hợp cho thí nghiệm. Sau thời gian thí nghiệm, em hãy trả lời và giải thích các ý dưới đây:</p><p>a. Ống nghiệm nào thu được đường đơn ? Ống nghiệm nào không thu được đường đơn?</p><p>b. Cho 5 mL dung dịch hồ tinh bột 0,01M vào ống nghiệm (4), tiếp tục nhỏ 5 giọt iodine vào ống nghiệm này, lắc nhẹ. Hơ ống nghiệm trên ngọn lửa đèn cồn. Kết quả ống nghiệm xuất hiện màu gì?</p>",

                "answer": "<p>a. Ống 2 và ống 3 xuất hiện đường đơn. Ống 1 không xuất hiện đường đơn.</p><p>Ống 1 chứa hồ tinh bột, enzyme amylase phân giải tinh bột thành đường maltose (đường đôi).</p><p>Ống 2: lactase sẽ phân giải đường lactose thành glucose và galactose.</p><p>Ống 3: enzyme amylase phân giải tinh bột thành đường maltose, enzyme maltase tiếp tục phân giải maltose thành glucose.</p><p>b. Ống 4 sẽ xuất hiện màu xanh tím. Vì Tinh bột chứa 2 thành phần là Amylose và amylopectin. Amylose có cấu trúc xoắn lò xo, khi nhỏ iodine thì iodine được giữ lại trong cấu trúc xoắn này bằng liên kết hydrogen nên làm dung dịch có màu xanh tím.</p>"
            },
            {
                question: "TB_KQCHVCVNL_L4_044 [HSGLC2324-1 điểm]. ATP là gì? Ở tế bào nhân thực, ATP có vai trò gì và ATP được hình thành bằng những cơ chế nào?",

                answer: "<p>- ATP là hợp chất cao năng chưa ba gốc phosphate.</p><p>- Vai trò: cung cấp năng lượng cho mọi hoạt động sống của tế bào: tổng hợp các chất, vận chuyển tích cực, sinh công cơ học. </p><p>- Các cơ chế hình thành ATP: phosphorin hóa cơ chất (gắn gốc phosphate vào ADP trong quá trình đường phân); phosphoryl hóa oxy hóa (tổng hợp ATP từ nguồn năng lượng oxy hóa các hợp chất hữu cơ trong ti thể) và quang phosphorin hóa (tổng hợp ATP trong lục lạp từ nguồn năng lượng ánh sáng).</p>"
            },
            {
                question: "TB_KQCHVCVNL_L4_045 [HSGLC2324-0.75 điểm]. Trong cơ thể người, enzyme hoạt động tối ưu ở nhiệt độ nào? Tại sao ở nhiệt độ cao trên 40<sup>o</sup>C, hoạt tính của các enzyme ở người lại giảm mạnh?",

                answer: "Ở người, enzyme hoạt động tối ưu ở khoảng 37<sup>o</sup>C. Enzyme được cấu tạo từ protein. Khi nhiệt độ trên 40<sup>o</sup>C làm biến tính các phân tử protein nên làm biến tính enzyme và làm giảm hoạt tính enzyme."
            },
            {
                question: "<p>TB_KQCHVCVNL_L4_046 [HSGLC2324-1.5 điểm]. Sơ đồ Hình sau mô tả con đường chuyển hoá diễn ra trong tế bào, từ chất A tạo ra sản phẩm cuối cùng là các chất F, G và H. Các enzyme xúc tác cho các phản ứng được kí hiệu từ E1 đến E7. Em hãy cho biết:</p><p>a. Khi lượng chất F dư thừa thì chất nào sẽ tăng bất thường? Giải thích.</p><p>b. Tế bào có thể tăng cường tổng hợp G bằng những cách nào? Giải thích.</p>",
                image: "/media/Grade10/uccheez.png",
                answer: "<p>a. Khi F dư thừa sẽ ức chế E2 nên B không tạo thành C nữa, làm tăng lượng B. Khi B tăng quá mức sẽ ức chế E1 làm cho A không tạo ra B nữa. Vậy A sẽ tạo ra H làm H tăng cao bất thường.</p><p>b. Tế bào có thể tăng cường tổng hợp G bằng cách:</p><p>- Tăng hoạt tính của E5, E6 kích thích chuyển hóa C thành D và G; </p><p>- Giảm hoạt tính của E3, E4. Do C tăng chuyển hóa thành D nên giảm lượng C bị chuyển hóa thành E, F, nhờ vậy hoạt tính E2 tăng lên, C được tạo ra nhiều hơn và sẽ chuyển hóa thành D rồi từ đó tổng hợp G.</p>"
            },
        ],
        level5: [
            {
                question: "TB_KQCHVCVNL_KTTT_001. ...",

                answer: "..."
            },


        ],
    },
    // Tổng hợp và phân giải các chất trong tế bào

    saQTCHVCVNL: {
        level1: [
            {
                "question": "TB_THVPGCC_L1_001. ...",
                "answer": "..."
            },


            // Thêm các câu hỏi SA Chuyển hóa vật chất và năng lượng level 1 khác...
        ],
        level2: [
            {
                "question": "<p>TB_THVPGCC_L2_001. Đồ thị sau đây biểu diễn sự thay đổi tỉ lệ tinh bột bị phân giải bởi amylase theo thời gian ở nhiệt độ 30°C.</p><p>a) Sản phẩm của phản ứng phân giải tinh bột là gì?</p><p>b) Tại sao đường biểu diễn dần trở nên nằm ngang?</p><p>c) Đường biểu diễn sẽ thay đổi như thế nào nếu phản ứng được tiến hành ở 20°C? Giải thích.</p><p>d) Đường biểu diễn sẽ thay đổi như thế nào nếu phản ứng được tiến hành ở 37°C? Giải thích.</p>",
                image: "/media/Grade10/1616.png",
                "answer": "<p>a) Sản phẩm của phản ứng phân giải tinh bột là glucose.</p><p>b) Đường biểu diễn dần nằm ngang vì tinh bột đã bị phân giải hoàn toàn.</p><p>c) Đường biểu diễn sẽ ít dốc hơn nếu phản ứng được tiến hành ở 20°C vì nhiệt độ thấp làm giảm hoạt tính của enzyme.</p><p>d) Đường biểu diễn sẽ dốc nhiều hơn nếu phản ứng được tiến hành ở 37°C vì nhiệt độ này làm tăng hoạt tính của enzyme.</p>"
            },

          
        ],
        level3: [
            {
                "question": "TB_THVPGCC_L3_001. Tại sao khi tập thể dục hoặc lao động nặng thì chúng ta lại thở mạnh?",
                "answer": "<p>- Các cơ hoạt động liên tục đòi hỏi phải được cung cấp một lượng lớn năng lượng ATP.</p><p>- Để đáp ứng nhu cầu năng lượng ATP, tế bào tăng cường hoạt động hô hấp tế bào, tăng hấp thu O₂ và tăng thải CO₂, do vậy ta thường thở mạnh.</p>"
            },
            {
                "question": "TB_THVPGCC_L3_002. Cyanide (CN) là một loại chất ức chế đặc hiệu chuỗi vận chuyển điện tử trong ty thể, bơm CN vào tế bào thì sự vận chuyển tích cực các chất qua màng có bị ảnh hưởng không? Giải thích.",
                "answer": "<p>- CN ức chế chuỗi VCĐT nên tế bào không tổng hợp được ATP.</p><p>- Quá trình vận chuyển tích cực các chất qua màng tiêu tốn nhiều ATP. Khi tế bào không tổng hợp được ATP nên giảm khả năng vận chuyển tích cực các chất qua màng.</p>"
            },
            {
                "question": "TB_THVPGCC_L3_003. Giải thích vì sao khi muối chua rau quả (lên men lactic) người ta thường đổ ngập nước và đậy kín?",
                "answer": "<p>- Khi muối chua rau quả (lên men lactic) người ta thường đổ ngập nước và đậy kín để tạo môi trường thiếu khí O₂ (môi trường yếm khí).</p> <p>- Môi trường yếm khí sẽ tạo điều kiện cho vi khuẩn lactic phát triển để thực hiện quá trình lên men lactic rau quả đồng thời hạn chế sự phát triển của vi khuẩn lên men thối.</p>"
            },

        ],
        level4: [
            {
                question: "TB_THVPGCC_L4_001 [HSGTPHN2526 - 1.5 điểm]. Trong quá trình hô hấp hiếu khí của tế bào nhân thực, ATP đã được tạo ra ở những giai đoạn nào? Giai đoạn nào tạo nhiều ATP nhất? Trình bày cơ chế tạo ATP ở giai đoạn đó.",

                answer: "<p>ATP được tạo ra ở những giai đoạn:</p><p>- Quá trình đường phân: tạo ra 2 ATP.</p><p>- Chu trình Krebs: tạo ra 2 ATP.</p><p>- Chuỗi vận chuyển điện tử: Tạo ra 34 ATP.</p><p>Giai đoạn chuỗi vận chuyển điện tử tạo ra nhiều ATP nhất.</p><p>Cơ chế: Sự vận chuyển điện tử trong hô hấp tạo ra động lực bơm H⁺ từ chất nền ti thể vào xoang gian màng, xuất hiện sự chênh lệch nồng độ từ xoang gian màng qua kênh ATP synthase vào chất nền tạo ATP từ ADP và phospho vô cơ.</p>"
            },
            {
                question: "<p>TB_THVPGCC_L4_002 [HSGTPHN2526 - 1.5 điểm]. Nghiên cứu về quá trình quang hợp của thực vật:</p><p>a.Chú thích các pha 1, pha 2; kí hiệu a, b, c, d; các chất A, B, C trong Hình 1.</p><p>b.Nếu tiến hành thí nghiệm môi trường không được chiếu sáng trong 1 giờ, sau đó tiếp tục không chiếu sáng và sục khí CO₂ đánh dấu phóng xạ C¹⁴ trong 25 phút thì glucose thu được tại thời điểm kết thúc sục khí có chứa C¹⁴ không? Giải thích.</p>",
                image: "/media/Grade10/dienquanghop.png",
                answer: "<p>a. Pha 1: Pha sáng; Pha 2: Pha tối.</p><p>a: ATP; b: NADPH; c: ADP; d: NADP.</p><p>A: nước; B: oxygen; C: carbon dioxide.</p><p>b.Không có C<sup>14</sup> trong glucose, do trong môi trường không được chiếu sáng sẽ không tạo ra ATP và NADPH. Vì vậy, không tạo ra nguyên liệu cho pha tối, quá trình cố định CO₂ không diễn ra được nên không có C<sup>14</sup> trong phân tử glucose.</p>"
            },
            {
                "question": "TB_THVPGCC_L4_003. Quá trình phân giải các chất trong tế bào là gì?",
                "answer": "Là quá trình phá vỡ các phân tử sinh học lớn thành các phân tử nhỏ, giải phóng năng lượng."
            },
            {
                "question": "TB_THVPGCC_L4_004. Phân giải các chất có vai trò gì trong tế bào?",
                "answer": "Cung cấp năng lượng cho các hoạt động sống và tạo nguyên liệu cho tổng hợp."
            },
            {
                "question": "TB_THVPGCC_L4_005. Có bao nhiêu con đường phân giải trong tế bào?",
                "answer": "Ba con đường: hô hấp tế bào, hô hấp kị khí và lên men."
            },
            {
                "question": "TB_THVPGCC_L4_006. Hô hấp tế bào cần yếu tố nào để diễn ra?",
                "answer": "Cần có oxygen (O₂)."
            },
            {
                "question": "TB_THVPGCC_L4_007. Quá trình hô hấp tế bào là gì?",
                "answer": "Là quá trình phân giải hoàn toàn glucose thành O₂ và nước, giải phóng năng lượng."
            },
            {
                "question": "TB_THVPGCC_L4_008. Hô hấp tế bào diễn ra ở đâu trong tế bào nhân thực?",
                "answer": "Diễn ra trong tế bào chất và ti thể."
            },
            {
                "question": "TB_THVPGCC_L4_009. Đường phân diễn ra ở đâu và cần O₂ không?",
                "answer": "Diễn ra trong tế bào chất và không cần O₂."
            },
            {
                "question": "TB_THVPGCC_L4_010. Chu trình Krebs xảy ra ở đâu?",
                "answer": "Trong chất nền của ti thể."
            },
            {
                "question": "TB_THVPGCC_L4_011. Sản phẩm chính của chu trình Krebs là gì?",
                "answer": "CO₂, NADH, FADH₂, ATP."
            },
            {
                "question": "TB_THVPGCC_L4_012. Chuỗi truyền electron diễn ra ở đâu trong tế bào?",
                "answer": "Diễn ra ở màng trong ti thể."
            },
            {
                "question": "TB_THVPGCC_L4_013. Lên men là quá trình gì?",
                "answer": "Là quá trình phân giải glucose không hoàn toàn để tạo năng lượng mà không có sự tham gia của CO₂."
            },
            {
                "question": "TB_THVPGCC_L4_014. Lên men diễn ra ở đâu trong tế bào?",
                "answer": "Diễn ra trong tế bào chất."
            },
            {
                "question": "TB_THVPGCC_L4_015. Quá trình lên men có bao nhiêu giai đoạn?",
                "answer": "Gồm hai giai đoạn: đường phân và lên men."
            },
            {
                "question": "TB_THVPGCC_L4_016. Lên men tạo ra bao nhiêu ATP từ một phân tử glucose?",
                "answer": "2 phân tử ATP."
            },
            {
                "question": "TB_THVPGCC_L4_017. Tổng hợp các chất trong tế bào là gì?",
                "answer": "Là quá trình tạo ra các hợp chất phức tạp từ các chất đơn giản, tiêu tốn năng lượng."
            },
            {
                "question": "TB_THVPGCC_L4_018. Quang hợp ở thực vật cần yếu tố gì?",
                "answer": "Cần CO₂, nước và năng lượng ánh sáng."
            },
            {
                "question": "TB_THVPGCC_L4_019. Pha sáng sử dụng nguyên liệu gì?",
                "answer": "H₂O, ADP, Pi, NADP⁺, ánh sáng."
            },
            {
                "question": "TB_THVPGCC_L4_020. Sản phẩm của pha sáng là gì?",
                "answer": "ATP, NADPH, H⁺ và O₂."
            },
            {
                "question": "TB_THVPGCC_L4_021. Pha tối phụ thuộc vào yếu tố nào?",
                "answer": "Phụ thuộc vào sản phẩm của pha sáng: ATP và NADPH."
            },
            {
                "question": "TB_THVPGCC_L4_022. Chu trình Calvin trong pha tối sử dụng nguyên liệu gì?",
                "answer": "CO₂, ATP, NADPH."
            },
            {
                "question": "TB_THVPGCC_L4_023. Quang khử là gì?",
                "answer": "Sử dụng năng lượng ánh sáng để khử CO₂ mà không cần nước và không giải phóng O₂."
            },
            {
                "question": "TB_THVPGCC_L4_024. Nêu khái niệm và viết phương trình tổng quát của quá trình quang hợp.",
                "answer": "Quang hợp là quá trình tổng hợp các chất hữu cơ phức tạp từ các chất vô cơ đơn giản dưới tác dụng của ánh sáng mặt trời và sự tham gia của hệ sắc tố thực vật. 6CO₂ + 12 H₂O → C₆H₁₂O₆ + 6H₂O + 6 O₂."
            },
            {
                "question": "TB_THVPGCC_L4_025. Sản phẩm chính của quá trình đường phân là gì?",
                "answer": "2 phân tử pyruvate, 2 ATP, 2 NADH."
            },
            {
                "question": "TB_THVPGCC_L4_026. Nguồn năng lượng và nguyên liệu cho quá trình tổng hợp đến từ đâu?",
                "answer": "Từ các sinh vật tự dưỡng như thực vật, tảo, một số vi khuẩn."
            },
            {
                "question": "TB_THVPGCC_L4_027. Vi khuẩn hóa tự dưỡng sử dụng năng lượng từ đâu?",
                "answer": "Sử dụng năng lượng từ các phản ứng oxy hóa hợp chất vô cơ."
            },
            {
                "question": "TB_THVPGCC_L4_028. Phân biệt pha sáng và pha tối của quá trình quang hợp.",
                "answer": "Pha sáng xảy ra ở màng thylakoid; Trong điều kiện có ánh sáng; sử dụng nguyên liệu là H₂O, ADP, Pi, NADP+; sản phẩm tạo ra gồm O₂, ATP, NADPH; vai trò chuyển hóa năng lượng ánh sáng thành năng lượng ATP và NADPH cung cấp cho pha tối. Pha tối: xảy ra ở chất nền lục lạp; không cần ánh sáng; nguyên liệu gồm CO₂, ATP, NADPH; sản phẩm gồm chất hữu cơ, ADP, Pi, NADP+; vai trò tổng hợp chất hữu cơ từ CO₂, tái sinh ADP, Pi, NADP + cung cấp cho pha sáng."
            },
            {
                "question": "TB_THVPGCC_L4_029. Thế nào là hô hấp tế bào? Tại sao người vận động quá sức thường thấy mỏi cơ?",
                "answer": "Hô hấp tế bào là quá trình phân giải nguyên liệu hữu cơ (chủ yếu là glucose) thành các chất đơn giản (CO₂, H₂O), giải phóng năng lượng cho các hoạt động sống. Khi vận động ta thường thấy mỏi cơ vì khi vận động quá sức, quá trình hô hấp ngoài không cung cấp đủ oxygen cho quá trình hô hấp tế bào nên các tế bào cơ phải sử dụng quá trình hô hấp kị khí để tạo năng lượng ATP. Sản phẩm của quá trình hô hấp kị khí là lactic acid, chất này tích lũy trong tế bào gây nên hiện tượng mỏi cơ."
            },
            {
                "question": "TB_THVPGCC_L4_030. Quá trình phân giải và tổng hợp có liên quan như thế nào?",
                "answer": "Phân giải cung cấp năng lượng và nguyên liệu cho quá trình tổng hợp."
            },
            {
                "question": "TB_THVPGCC_L4_031. Quá trình tổng hợp các chất của vi sinh vật được ứng dụng trong thực tiễn như thế nào?",
                "answer": "Quá trình tổng hợp các chất trong tế bào diễn ra nhanh: sản xuất sinh khối, thu protein đơn bào bổ sung vào thức ăn của người và vật nuôi. VSV có khả năng tổng hợp các amino acid, kể cả amino acid không thay thế: nuôi cấy VSV thu amino acid không thay thế.	VSV có khả năng tổng hợp polysaccharide tiết ra môi trường để bảo vệ TB: để sản xuất gôm sinh học dùng trong công nhghiệp thực phẩm, khai thác dầu mỏ, y học. VSV có khả năng tổng hợp nhiều sản phẩm sinh hoc có hoạt tính cao: nuôi cấy chúng để thu sản phảm có hoạt tính sinh học cao như enzyme ngoại bào, kháng sinh, … phục vụ đời sống."
            },
            {
                "question": "TB_THVPGCC_L4_032. Chất độc X có tác dụng ức chế các enzyme trong chu trình Calvin của tế bào thực vật. Nếu xử lí tế bào đang quang hợp bằng chất X thì lượng oxygen tạo ra từ tế bào này thay đổi như thế nào? Giải thích.",
                "answer": "Chu trình Calvin sử dụng ATP và NADPH, tạo ra ADP, Pi, NADP+ cung cấp trở lại cho pha sáng. Khi xử lý chất độc X, chu trình Calvin bị ngưng, lượng ADP, Pi, NADP+ không được tái tạo → pha sáng thiếu nguyên liệu → pha sáng ngừng → quá trình quang phân li nước giải phóng oxi bị ngừng trệ → lượng oxi tạo ra giảm dần đến 0."
            },
            {
                "question": "TB_THVPGCC_L4_033. Giải thích cơ sở khoa học của việc giảm thiểu cường độ hô hấp trong các biện pháp bảo quản nông sản (thực phẩm, rau quả, hạt,..). Có nên giảm cường độ hô hấp đến 0 không ? Giải thích tại sao.",
                "answer": "Phải giảm cường độ hô hấp vì hô hấp làm tiêu hao chất hữu cơ của đối tượng bảo quản, do đó làm giảm số lượng và chất lượng sản phẩm trong quá trình bảo quản. Hô hấp làm thay đổi thành phần không khí trong môi trường bảo quản. Khi hô hấp tăng thì O₂ giảm, CO₂ tăng. Khi O₂ giảm quá mức, CO₂ tăng quá mức thì hô hấp của nông sản sẽ chuyển sang dạng phân giải kị khí → sẽ bị phân hủy nhanh chóng. Hô hấp làm tăng nhiệt độ trong môi trường bảo quản → tăng tốc độ các phản ứng chuyển hóa → làm giảm số lượng và chất lượng trong quá trình bảo quản. Hô hấp làm tăng độ ẩm của nông sản → càng làm tăng cường độ hô hấp của nông sản. Ngoài ra việc tăng độ ẩm còn tạo điều kiện thuận lợi cho vi sinh vật bám trên nông sản phát triển, vi sinh vật phân giải làm hỏng sản phẩm. Không nên giảm cường độ hô hấp đến 0 vì nếu giảm đến 0 đối tượng bảo quản sẽ chết (không đáp ứng được mục tiêu bảo quản, nhất là đối với hạt củ giống)."
            },
            {
                "question": "<p>TB_THVPGCC_L4_034 [30-4-98]. Một học sinh đã viết hai quá trình lên men của vi sinh vật ở trạng thái kị khí (hiếm khí) như sau:</p><p>C₁₂H₂₂O₁₁ → CH₃CHOHCOOH  (1)</p><p>CH₃CH₂OH + O₂ → CH₃COOH + H₂O + Q (2)</p>",
                "answer": "<p>Bạn học sinh kia đã có sự nhầm lẫn sau:</p><p>Ở (1): + Là quá trình lên men lactic (lên men kị khí) do đó cơ chất phải là đường đơn (loại glucose C₆H₁₂O₆) chứ không phải đường đôi (saccharose) như đã viết.</p><p>Chất tạo thành là lactic acid.</p><p>Do vi khuẩn lactic.</p><p>Ở (2):</p><p>+ Là quá trình oxy hoá, không thể coi là sự lên men kị khí được, do đó đặt vào đây là không hợp đầu đề.</p><p>Cơ chất ở đây là rượu ethylic.</p><p>Chất tạo thành là acetic acid.</p><p>Do vi khuẩn acetic.</p>"
            },
            {
                "question": "TB_THVPGCC_L4_035 [30-4-98]. Sơ đồ sau đây mô tả cấu trúc của bào quan A. Hãy cho biết bào quan này là gì? Chú thích và nói sơ lược của các cấu trúc: 1, 2, 3, 4, 5, 6.",
                image: "/media/Grade10/luclapdien.png",
                "answer": "<p>Bào quan trên là lục lạp. Vị trí cấu tạo các thành phần cấu trúc:</p><p>1: màng trong; 2: màng ngoài, là màng kép lipoprotein bao bọc quanh lục lạp; 3: grana nằm rải rác trong khối cơ chất; 4: thylacoid là những túi dẹt chồng lên nhau tạo thành grana, màng bao túi dẹt là màng đơn chất nguyên sinh; 5: quangtasome nằm trên bề mặt của màng bao túi dẹt, bên trong chứa sắc tố và các enzyme; 6: chất nền (stroma).</p>"
            },
            {
                "question": "TB_THVPGCC_L4_036 [30-4-98]. Ở chú thích (5) xảy ra hiện tượng gì? Bao gồm những biến đổi cơ bản nào?",
                image: "/media/Grade10/luclapdien.png",
                "answer": "<p>Vị trí số (5) là quantasome, nằm trên màng thylakoid của grana. Đây là trung tâm thực hiện pha sáng của quang hợp, tạo ra nguyên liệu cho pha tối (diễn ra ở stroma).</p><p>Các biến đổi cơ bản:</p><p>- Ánh sáng tác động vào diệp lục làm diệp lục bị kích động (mất electron).</p><p>- Quang phân li nước: O₂ ← 2 H₂O → 4 H⁺ + O₂ + electron (bù lại quantasome).</p><p>- ATP và NADPH₂ được tổng hợp và dùng vào pha tối, xảy ra ở chất nền stroma, CO₂ đi vào chu trình Calvin, tổng hợp các hợp chất hữu cơ.</p>"
            },
            {
                "question": "TB_THVPGCC_L4_037 [30-4-99]. So sánh quá trình lên men rượu và lên men lactic.",

                "answer": "<p>Giống nhau: Đều do vi sinh vật thực hiện trong điều kiện kị khí, nguyên liệu là đường đơn (C₆H₁₂O₆) và đều trải qua giai đoạn đường phân.</p><p>Khác nhau:</p><p>Lên men rượu từ đường: tác nhân là nấm men; sản phẩm là rượu ethylic (C₂H₅OH) và CO₂ lactic acid), thời gian lâu hơn, phản ứng C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂</p><p>Lên men lactic: tác nhân là vi khuẩn lactic, thời gian nhanh hơn, sản phẩm là lactic acid CH₃CHOHCOOH, phản ứng: C₆H₁₂O₆ → 2 CH₃−CHOH−COOH.</p>"
            },
            {
                "question": "TB_THVPGCC_L4_038 [30-4-99]. Nêu quy trình của quá trình lên men để sản xuất rượu từ nguyên liệu gạo.",

                "answer": "<p>Giai đoạn 1: Đồ xôi gạo và rắc bánh men.</p><p>Giai đoạn 2: Chuyển hóa tinh bột thành đường nhờ nấm sợi trong điều kiện hiếu khí: (C₆H₁₀O₅)n + n H₂O → n C₆H₁₂O₆.</p><p>Giai đoạn 3: Chuyển hóa đường thành rượu nhờ nấm men trong điều kiện kị khí: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂.</p><p>Giai đoạn 4: Bổ sung nước và chưng cất.</p>"
            },
            {
                "question": "<p>TB_THVPGCC_L4_038 [30-4-99]. Trình bày thí nghiệm chứng minh ánh sáng cần cho quang hợp.</p><p>a) Dụng cụ thí nghiệm.</p><p>b) Các bước tiến hành.</p><p>c) Nhận xét về ảnh hưởng của ánh sáng đến quang hợp.</p>",

                "answer": "<p>a) Dung cụ: Cây đậu hoặc cây dâm bụt (có 4-5 lá, trồng ngoài vườn); Giấy đen hoặc giấy thiếc; kẹp; cồn; dung dịch iodine trong KI; bếp; nồi đun cách thủy; cốc thủy tinh.</p><p>b) Các bước tiến hành:</p><p>- Dùng giấy đen hay giấy thiếc bịt một phần của lá định làm thí nghiệm (trước vài ngày).</p><p>- Ngắt lá, bỏ giấy che, nhúng lá vào nước sôi từ 1 – 2 phút rồi cho vào cốc thủy tinh có cồn và đặt vào nồi, đun cách thủy.</p><p>- Khi lá mất màu hoàn toàn thì vớt ra, rửa sạch cồn và cho vào cốc đựng KI.</p><p>- Vớt lá ra khỏi dung dịch, quan sát.</p><p>c) Nhận xét: Chỉ những nơi lá không bị che bởi giấy thiếc, nhận đầy đủ ánh sáng thì khi nhuộm dung dịch iodine mới đổi thành màu xanh lơ, chứng minh ánh sáng cần cho quang hợp.</p><p>- Yếu tố quan trọng để đảm bảo kết quả chính xác: Lá phải được đun cách thủy trong cồn để tẩy sạch hoàn toàn màu của diệp lục. Nếu lá còn lẫn diệp lục, phản ứng hiện diện của tinh bột với thuốc thử iodine (màu xanh lơ) sẽ rất nhạt và khó quan sát.</p>"
            },
            {
                "question": "TB_THVPGCC_L4_039 [30-4-00]. Chứng minh nguồn gốc oxygen thải ra trong quang hợp. Cơ chế của quá trình trên? Quá trình trên xảy ra ở đâu?",

                "answer": "<p>Nguồn gốc oxygen thải ra trong quang hợp:</p><p>- Oxygen thải ra trong quang hợp từ nước, do sự quang phân li nước.</p><p>-Chứng minh:</p><p>+ Cung cấp H<sup>2</sub>O<sup>∗</sup> (có oxygen đánh dấu ∗: O<sup>18</sup>) và CO₂: oxygen giải phóng là O<sup>18</sup>.</p><p>+ Cung cấp H₂O và CO₂: oxygen giải phóng là O<sup>16</sup> (oxygen không đánh dấu).</p><p>Quá trình quang phân li nước: 2 H₂O → 4 H⁺ + 4 e<sup>−</sup> + O<sup>2</sub>↑.</p><p>Nơi xảy ra: tại các thylakoid của các grana.</p>"
            },
            {
                "question": "TB_THVPGCC_L4_040 [30-4-00]. Trình bày mối liên quan giữa pha sáng và pha tối trong quang hợp, mối liên quan giữa quang hợp và hô hấp.",

                "answer": "<p>- Giữa pha sáng và pha tối: Pha sáng cung cấp ATP và chất khử mạnh (NADPH₂) để khử CO₂ ở pha tối. Ngược lại, pha tối sử dụng sản phẩm của pha sáng để đồng hoá cacbon, tạo chất hữu cơ, đồng thời cung cấp ADP và NADP⁺ cho pha sáng.</p><p>- Giữa quang hợp và hô hấp:</p><p>+ Quá trình hô hấp (gồm hô hấp sáng ở lục lạp thực vật C3 và hô hấp ti thể) cung cấp nguyên liệu cho quang hợp.</p><p>+ Ở thực vật C3, hiện tượng hô hấp sáng làm phân hủy nhiều sản phẩm quang hợp, dẫn đến giảm năng suất cây trồng.</p><p>+ Trong tối, không có quang hợp, chỉ có hô hấp ti thể tạo ra nhiều sản phẩm trung gian cần thiết cho quang hợp.</p>"
            },
            {
                "question": "TB_THVPGCC_L4_041 [30-4-02]. Phân biệt pha sáng và pha tối của quá trình quang hợp.",

                "answer": "Kẻ bảng phân biệt pha sáng và pha tối ở các tiêu chí: vị trí, nguyên liệu, sản phẩm, chuyển đổi năng lượng."
            },
            {
                "question": "TB_THVPGCC_L4_042 [30-4-02]. Cho biết cơ chế và ý nghĩa của quá trình quang phân li nước.",

                "answer": "<p>- Cơ chế: 4 H₂O → 4 H⁺ + 4 OH⁻;  4 OH⁻ → 2 H₂O₂ + 4 electron; 2 H₂O₂ → H₂O + O₂. </p><p>- Ý nghĩa: bù electron bị mất cho diệp lục; cung cấp oxygen; tạo NADPH.</p>"
            },
            {
                "question": "TB_THVPGCC_L4_043 [30-4-02]. Trong tế bào có hai bào quan có khả năng tổng hợp ATP, đó là những bào quan nào? Trình bày cấu tạo của hai bào quan đó.",

                "answer": "<p>- Hai bào quan là lục lạp và ti thể. </p><p>- Cấu tạo: có hai lớp màng, chất nền, ribosome, DNA. Tuy nhiên, màng ti thể thì gấp nếp tạo các gờ răng lược chứa nhiều enzyme hô hấp còn trong lục lạp có grana được tạo bởi các tấm thylakoid có gắn quantasome.</p>"
            },
            {
                "question": "TB_THVPGCC_L4_044 [30-4-02]. ATP được tạo ra trong lục lạp và ti thể được sử dụng để làm gì?",

                "answer": "<p>- ATP trong lục lạp được tạo ra ở pha sáng và sử dụng cho pha tối để tổng hợp chất hữu cơ. </p><p>- ATP được tạo ra trong ti thể được sử dụng cho các hoạt động sinh tổng hợp các chất hữu cơ, hấp thu, vận chuyển các chất, ....</p>"
            },
            {
                "question": "TB_THVPGCC_L4_045 [30-4-02]. Cơ chế tạo ra ATP ở lục lạp có gì khác với ở ti thể",

                "answer": "<p>- ATP trong lục lạp được tạo ra do quang năng tác động lên lục lạp kích động các điện tử di chuyển qua các chất trung gian, một phần năng lượng mất đi dưới dạng nhiệt, một phần tạo ra ATP (4 H₂O + 2 ADP + 2 Pi + 2 NADP⁺ →  2 H₂O + O₂ + 2 ATP + 2 NADPH).</p><p>- ATP được tạo ra trong ti thể do quá trình vận chuyển điện tử tử chất cho đến chất nhận điện tử (AH₂ + B + ADP + Pi → A + BH₂ + ATP).</p>",
            },
            {
                "question": "TB_THVPGCC_L4_046. Cho phương trình tổng quát của quá trình quang hợp ở thực vật: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. Biết rằng, phân tử O₂ được giải phóng có nguồn gốc từ H₂O.Em hãy nêu cách chứng minh điều đó.",

                "answer": "<p>Sử dụng phương pháp đánh dấu đồng vị phóng xạ:</p><p>- Sử dụng nước có chứa oxygen phân tử là đồng vị <sup>18</sup>O (nước trong tự nhiên chưa oxygen đồng vị <sup>16</sup>O) để cung cấp cho quá trình quang hợp của cây.</p><p>- Sau đó thu và phân tích O₂ do tế bào quang hợp thải ra người ta nhận thấy tất cả O₂ thải ra đều chứa đồng vị <sup>18</sup>O.",
            },
            {
                "question": "<p>TB_THVPGCC_L4_047. Sơ đồ hình sau mô tả một chu trình diễn ra trong tế bào thực vật.</p><p>a. Gọi tên chu trình và cho biết các chất X, Y, Z, T là những chất gì?</p><p>b. Vì sao glucose được tạo ra từ quá trình quang hợp cần thiết cho tổng hợp nhiều hợp chất hữu cơ của tế bào?</p>c. Khi chất Y tăng đột ngột còn chất Z bị giảm mạnh, em hãy dự đoán nguyên nhân dẫn đến hiện tượng này, biết rằng các cấu trúc trong tế bào vẫn hoạt động bình thường.</p>",
                image: "/media/Grade10/xyzquanghop.png",
                "answer": "<p>a. Chu trình này là Chu trình Calvin; tên các hợp chất là: X: Ribulose – 1,5 di phosphate (RuBP); Y là 3 phosphoglycerate(3PG); Z là Glyceraldehyt 3 phosphate(G3P); T là glucose.</p><p>b. Glucose được tạo ra từ quá trình quang hợp cần thiết cho tổng hợp nhiều hợp chất hữu cơ của tế bào vì: Glucose được tạo ra từ quá trình quang hợp có công thức hóa học là C6H12O6 sẽ cung cấp mạch xương sống carbon trong tổng hợp nhiều chất hữu cơ khác cho tế bào như amino acid, acid béo, …</p><p>c.Chất Y tăng đột ngột còn chất Z giảm mạnh chứng tỏ giai đoạn chuyển hóa Y thành Z bị dừng lại. Nguyên nhân có thể do thiếu ATP và NADPH từ pha sáng chuyển sang → có thể do pha sáng bị dừng đột ngột vì thiếu ánh sáng.</p>",
            },
            {
                "question": "<p>TB_THVPGCC_L4_048.</p><p>a)	Giải thích tại sao thuyết ổ khóa chìa khóa không hoàn toàn đúng trong việc giải thích cơ chế tác động giữa enzyme và cơ chất?</p><p>b) Làm thể nào để enzyme giảm năng lượng hoạt hóa của các phản ứng hóa học?</p>",
               
                "answer": "<p>a) Thuyết ổ khóa, chìa khóa không hoàn toàn đúng vì không giải thích được khi hình thành liên kết giữa enzyme và cơ chất thì vùng tâm điều hòa lại thay đổi (cấu hình không gian). Thuyết ổ khóa – chìa khóa chỉ đúng khi nói về tính liên kết đặc hiệu giữa enzyme và cơ chất. Thực tế, thuyết ổ khóa chìa khóa này đã được thay thể bởi thuyết phù hợp cảm ứng.</p><p>b) - Khi liên kết với enzyme tại vùng trung tâm hoạt động thì cơ chất được vận chuyển đến gần nhau và định hướng sao cho dễ phản ứng xảy ra.</p><p>- Khi hình thành liên kết giữa enzyme với cơ chất tại vùng trung tâm hoạt tính thì xảy ra cơ chế voặn xoắn, kéo căng phá vỡ các liên kết trong phân tử ngay cả khi nhiệt độ, áp suất bình thường, tạo điều kiện để hình thành các liên kết mới.</p><p>- Enzyme khi liên kết sẽ chuyển các nhóm chức sang cơ chất làm cho cơ chất chuyển sang dạng trung gian không ổn định.</p><p>- Cấu trúc vùng trung tâm hoạt động có thể được hình thành vì môi trường có nồng độ pH thấp hơn so với tế bào chất, enzyme có thể truyền H⁺ cho cơ chất.Một bước tiến quan trọng trong xúc tác.</p>",
            },
            {
                "question": "<p>TB_THVPGCC_L4_049.</p><p>a)	Bằng cơ chế nào tế bào có thể ngừng việc tổng hợp một chất nhất định khi cần?</p><p>b) Thế nào là chất ức chế cạnh tranh và chất ức chế không cạnh tranh của một enzyme ? Nếu chỉ có các chất ức chế và cơ chất cùng dụng cụ xác định hoạt tính của enzyme thì làm thế nào để có thể phân biệt hai loại chất ức chế này?</p>",

                "answer": "<p>a) Tế bào có thể điều khiển tổng hợp các chất bằng cơ chế ức chế ngược âm tính. Sản phẩm khi được tổng hợp ra quá nhiều sẽ trở thành chất ức chế quay lại ức chế enzyme xúc tác cho phản ứng đầu tiên của chuỗi phản ứng tạo ra sản phẩm đó.</p><p>b) - Chất ức chế cạnh tranh là chất có cấu hình phân tử giống với cơ chất của enzyme, vì thế chúng cạnh tranh với cơ chất trong việc chiếm vùng trung tâm hoạt động.</p><p>- Chất ức chế không cạnh tranh liên kết với một vùng nhất định (không phải trung tâm hoạt động), làm biến đổi cấu hình của phân tử nên enzyme không liên kết được với cơ chất ở vùng trung tâm hoạt động.</p><p>- Ta có thể phân biệt được hai loại chất ức chế bằng cách cho một lượng enzyme nhất định cùng với cơ chất và chất ức chế vào một ống nghiệm, sau đó tăng dần lượng cơ chất thêm vào ống nghiệm, nếu tốc độ phản ứng gia tăng thì chất ức chế đó là chất ức chế cạnh tranh.</p>",
            },
            {
                "question": "<p>TB_THVPGCC_L4_050. Đồ thị sau cho thấy mối quan hệ giữa tốc độ phản ứng với nồng độ cơ chất. Đường nét đứt biểu thị tốc độ chuyển hóa cơ chất A thành sản phẩm tăng khi nồng độ cơ chất tăng. Đường nét liền biểu thị quan hệ giữa nồng độ cơ chất A với tốc độ phản ứng, khi nồng độ cơ chất tăng nhưng nồng độ chất B cố định.</p><p>a) Chất B ảnh hưởng như thế nào đến tốc độ phản ứng? Giải thích.</p><p>b) Nếu lượng cơ chất A được giữ không đổi còn nồng độ chất B tăng dần, hãy cho biết tốc độ phản ứng thay đổi như thế nào? Giải thích.</p>",
                image: "/media/Grade10/1617.png",
                "answer": "<p>a) a.	Ảnh hưởng của chất B đến tốc độ phản ứng: Sự có mặt của chất B làm đồ thị biểu hiện tốc độ phản ứng lệch về phía phải, chứng tỏ trong cùng một thời gian phải cần một lượng cơ chất A nhiều hơn so với khi không có mặt chất B. Chất B là chất ức chế cạnh tranh. </p><p>b) Nếu lượng cơ chất A được giữ không đổi còn nồng độ chất B tăng dần thì tốc độ phản ứng giảm dần vì khi đó chất B cạnh tranh với cơ chất A để liên kết vào trung tâm hoạt động của enzyme làm giảm tốc độ phản ứng.</p>",
            },
        ],
        level5: [
            {
                question: "TB_Enzyme_KTTT_001. Trình bày khái niệm về enzyme.",

                answer: "<p>Enzyme có bản chất là protein (một số ít là ribonucleic acid – ribozyme), có tác dụng xúc tác, làm tăng tốc độ phản ứng một cách đặc hiệu. Enzyme có mặt trong tất cả các hoạt động sống của tế bào, có đầy đủ đặc tính lí hóa của một chất xúc tác.</p><p>- Tính đặc hiệu cao: enzyme thường đặc trưng cho một phản ứng nhất định. Ví dụ enzyme urease chỉ xúc tác phản ứng phân giải urea. Một số enzyme cũng có tính đặc hiệu tương đối chẳng hạn enzyme lipase có khả năng thủy phân nhiều loại este khác nhau.</p><p>- Hiệu suất xúc tác lớn: tốc độ phản ứng có thể tăng lên 105 – 107 lần so với khi không có chất xúc tác. Ví dụ enzyme catalase xúc tác phản ứng H₂O₂ → H₂O + O₂ chỉ trong một giây trong khi với chất xúc tác Fe thì cần đến 300 năm.</p><p>- Tác dụng xúc tác ở điều kiện bình thường: pH môi trường gần trung tính, áp suất bình thường, nhiệt độ dưới 100°C.</p>"
            },
            {
                question: "TB_Enzyme_KTTT_002. Enzyme được phân loại như thế nào?",

                answer: "<p>Từ năm 1961, Hội Hóa sinh quốc tế thống nhất phân loại enzyme thành 6 lớp dựa vào kiểu xúc tác:</p><p>A. Oxidoreductase: xúc tác cho phản ứng oxy hóa – khử (vận chuyển điện tử, các ion hydride hoặc nguyên tử H).</p><p>B. Transferase: xúc tác cho các phản ứng chuyển vị các nhóm từ một phân tử này đến một phân tử khác.</p><p>C. Hydrolase: xúc tác các phản ứng thủy phân (cũng là phản ứng vận chuyển các nhóm chức năng).</p><p>D. Lyase: xúc tác cho các phản ứng thêm các nhóm vào nối đôi, hoặc tạo thành nối đôi bằng cách loại các nhóm.</p><p>E. Isomerase: xúc tác cho các phản ứng đồng phân hóa, hoặc chuyển vị các nhóm trong nội bộ phân tử tạo thành các dạng đồng phân.</p><p>F. Ligase: xúc tác cho các phản ứng tạo thành liên kết C - C; C - O; C - S và C -N bằng phản ứng ngưng tụ, kèm theo phản ứng cắt đứt liên kết giàu năng lượng của các nucleoside triphosphate, thường dấu hiệu nhận biết của kiểu enzyme này với lyase là có sự xuất hiện của ATP.</p>"
            },
            {
                question: "TB_Enzyme_KTTT_003. Trình bày cấu trúc của enzyme.",

                answer: "<p>- Enzyme là các protein có khối lượng phân tử từ 12.000 đến hàng triệu đơn vị Dalton (Da). Cũng như các protein, về thành phần cấu tạo, enzyme cũng được làm hai loại: enzyme một thành phần và hai thành phần.</p><p>- Enzyme một thành phần: chỉ có một thành phần duy nhất là protein. Ví dụ enzyme pepsin ở dạ dày.</p><p>- Enzyme hai thành phần hay haloenzyme gồm 2 phần: phần protein gọi là apoenzyme, phần không phải protein là cofactor (hoặc coenzyme). Phần ngoại protein có chức năng xúc tác apoenzyme.</p><p>- Coenzyme (CoE) là các dẫn xuất của vitamin hòa tan trong nước (ví dụ: NAD⁺). Vì vậy khi thiếu một vitamin nào đó sẽ ảnh hưởng đến hoạt độ của enzyme tương ứng trong tế bào, vi phạm quá trình trao đổi chất, gây nên những bệnh đặc trưng chẳng hạn như bệnh pellagra, Scorbut,….</p><p>- Cofactor là các ion kim loại, với một hàm lượng rất ít (nguyên tố vi lượng) nhưng có vai trò rất quan trọng trong nhiệm vụ hoạt hóa enzyme. Ví dụ Cu <sup>2+</sup> có trong cytochrome oxydase; carbonic anhydrase, alcol dehydrogenase chứa Zn<sup>2+</sup>; Hexokinase, glucose 6-phosphatase, pyruvate kinase chứa Mg<sup>2+</sup>; glutathion peroxidase chứa Se<sup>2+</sup>, …"
            },
            {
                question: "TB_Enzyme_KTTT_004. Mô tả trung tâm hoạt động của enzyme.",
                image: "/media/Grade10/1606.png",
                answer: "<p>- Trung tâm hoạt động hoặc vị trí hoạt động (activate site) của enzyme là một vùng đặc biệt của enzyme có tác dụng gắn với cơ chất để xúc tác cho phản ứng làm biến đổi cơ chất thành sản phẩm. Mỗi enzyme có thể có một, hai hoặc vài trung tâm hoạt động. Trung tâm hoạt động của enzyme gồm những nhóm hóa học và những liên kết tiếp xúc trực tiếp với cơ chất hoặc không tiếp xúc trực tiếp với cơ chất nhưng có chức năng trực tiếp trong quá trình xúc tác.</p><p>- Về thành phần cấu tạo, trung tâm hoạt động thường bao gồm các amino acid có các nhóm hóa học có hoạt tính cao như serine (có nhóm - OH), cystein (có nhóm - SH), glutamte (có nhóm y - COO), lysine (có nhóm S - NH₃⁺), histidine (có nhóm imidazol), tryptophan (có nhóm indol),… là những nhóm phân cực hoặc ion hóa, có khả năng tạo liên kết hydrogen hoặc ion vổi cơ chất.</p><p>- Fisher E (1890) đã đưa ra thuyết “ổ khóa và chìa khóa” về tác động của enzyme. Theo thuyết này, tương tác giữa enzyme (E) và cơ chất (S), nghĩa là sự gắn giữa enzyme và cơ chất để tạo thành phức hợp enzyme – cơ chất (ES) cũng giống như quan hệ giữa “ổ khóa” và “chìa khóa”, enzyme nào thì chỉ xúc tác cho đúng cơ chất đó. Thuyết này chỉ giải thích được tính đặc hiệu tuyệt đối của enzyme nhưng không giải thích được tính đặc hiệu tương đối của enzyme.</p><p>- Để giải thích tính đặc hiệu tương đối của enzyme, Koshland D (1958) đã đưa ra thuyết “mô hình cảm ứng không gian” (induced fit model). Theo thuyết này, trung tâm hoạt động của enzyme có tính mềm dẻo và linh hoạt, có thể biến đổi về cấu hình không gian trong quá trình tương tác vối cơ chất S sao cho phù hợp với cấu hình không gian của cơ chất, để có thể tạo thành phức hợp enzyme cơ chất (ES).</p>"
            },
            {
                question: "TB_Enzyme_KTTT_005. Thế nào là enzyme dị lập thể (allosteric)?",

                answer: "<p>- Enzym dị lập thể là loại enzyme ngoài trung tâm hoạt động còn một hoặc vài vị trí dị lập thể; trung tâm hoạt động tiếp nhận cơ chất để xúc tác cho phản ứng enzyme trong khi vị trí dị lập thể tiếp nhận yếu tố dị lập thể để điều chỉnh hoạt động xúc tác của enzyme. Phân tử enzyme dị lập thể có thể có vị trí dị lập thể dương, vị trí dị lập thể âm hoặc có cả hai.</p><p>- Khi vị trí dị lập thể dương tiếp nhận yếu tố dị lập thể dương A (chất hoạt hóa) thì cấu hình enzyme thay đổi theo hướng có lợi hơn, enzyme được hoạt hóa, ái lực enzyme với cơ chất tăng lên, enzyme gắn với cơ chất để tạo thành phức hợp enzyme – cơ chất tốt hơn, tốc độ phản ứng tăng lên.</p><p>- Khi vị trí dị lập thể âm tiếp nhận yếu tố dị lập thể âm (chất ức chế) thì cấu hình enzyme thay đổi theo hướng có hại, enzyme bị ức chế, ái lực enzyme với cơ chất giảm nên tốc độ phản ứng giảm đi.</p><p>- Thông thường, những chất hoạt hóa dị lập thể là những chất đứng trước cơ chất trong chuỗi phản ứng, trong khi những chất ức chế dị lập thể là những chất đứng sau chuỗi phản ứng hoặc là sản phẩm cuối cùng của chuỗi phản ứng.Chẳng hạn, trong con đường đường phân, enzyme phospho fructokinase là một enzyme dị lập thể, được hoạt hóa bởi yếu tố dị lập thể dương là ADP và AMP, nhưng bị ức chế bởi yếu tố dị lập thể âm là ATP và citrate.</p><p>- Ví dụ về E allosteric: Aspatate carbamoyl transpherase (ACT). Enzyme này xúc tác cho phản ứng đầu tiên của quá trình sinh tổng hợp pyrimidine:</p><p>Aspatate + Carbamoylphosphate → Carbamoyl Aspatate + Orthophosphate.</p><p>- Ở <em>E.coli</em>, hoạt độ của enzyme này được điều hòa để trả lời với nhu cầu pyrimidine của vi khuẩn. ACT của <em>E.coli</em> có chất điều hòa âm là CTP và chất điều hòa dương là ATP."
            },
            {
                question: "TB_Enzyme_KTTT_006. Trình bày cơ chế tác động của enzyme.",
                image: "/media/Grade10/1607.jpg",
                answer: "<p>Enzyme thực hiện chức năng xúc tác làm tăng tốc độ phản ứng bằng cách giảm năng lượng hoạt hóa gồm  2 giai đoạn chính:</p><p>- Tạo thành phức ES.</p><p>- Phân li phức ES giải phóng E ở trạng thái ban đầu, giải phóng sản phẩm.</p><p>Khi có mặt cơ chất, cơ chất cảm ứng sự định hướng không gian của các nhóm chức trong trung tâm hoạt động của E, tạo nên sự định hướng tương ứng thích hợp giữa các nhóm chức trong TTHĐ của E và các nhóm chức của cơ chất, dọn đường cho S kết hợp vào trung tâm hoạt động của E, tạo thành phức ES. Khi tạo thành phức ES, đồng thời loại các phân tử nước ra ngoài. Tương tác giữa các gốc amino acid của E với cơ chất, thay đổi đám mây electron, giảm năng lượng hoạt hóa cần thiết để đưa đến trạng thái chuyển tiếp. Phức ES sau khi tạo thành kém bền, chỉ tồn tại trong thời gian ngắn và nhanh chóng chuyển hóa thành sản phẩm và giải phóng E tự do, E lại quay vòng xúc tác như ban đầu.</p><p>Năng lượng hoạt hóa là sự sai khác giữa mức năng lượng tự do của trạng thái cơ bản (ground state) và trạng thái chuyển tiếp (transition state), được hình thành do sự tiếp xúc, va chạm giữa các phân tử làm tăng tốc độ phản ứng.</p>"
            },
            {
                question: "TB_Enzyme_KTTT_007. Phân tích ảnh hưởng của nhiệt độ tới hoạt tính của enzyme.",

                answer: "<p>Mỗi enzyme hoạt động trong một khoảng nhiệt độ nhất định, đa số các enzyme tối ưu ở nhiệt  độ 40 – 45°C. Khi cao hơn nhiệt độ tối ưu, tốc độ phản ứng giảm nhanh vì nhiệt độ cao  làm enzyme biến tính, trung tâm hoạt động mất đi cấu hình chuẩn và không còn phù hợp được với cơ chất, vai trò xúc tác bị ảnh hưởng. Cá biệt có những enzyme chịu được nhiệt độ cao như amylase trong công nghiệp dệt chịu được nhiệt độ hơn 100°C.  Loài cá băng ở Nam cực có enzyme hoạt động hiệu quả ở -2°C. Một số biện pháp làm tăng độ bền nhiệt của enzyme:</p><p>- Làm giảm gốc Gly, tăng số gốc Pro.</p><p>- Làm bền cấu trúc xoắn alpha.</p><p>- Thay thế lõi kị nước vì thực nghiệm đã chứng minh lõi kị nước trong cấu trúc enzyme làm cho enzyme rắn chắc hơn.</p>"
            },
            {
                question: "TB_Enzyme_KTTT_008. Phân tích ảnh hưởng của pH tới hoạt tính của enzyme.",
                image: "/media/Grade10/1608.png",
                answer: "Mỗi loại enzyme có một độ pH tối ưu, pH trên hay dưới ngưỡng tối ưu đều làm cho hoạt tính enzyme bị giảm hoặc mất hoạt tính. pH ảnh hưởng đến trạng thái ion hóa các gốc R của các gốc amino acid trong phân tử E, ion hóa các nhóm chức trong trung tâm hoạt động, ion hóa cơ chất, do đó ảnh hưởng đến hai tham số động học Km và V."
            },
            {
                question: "TB_Enzyme_KTTT_009. Phân tích ảnh hưởng của nồng độ cơ chất tới hoạt tính của enzyme.",
                image: "/media/Grade10/1609.png",
                answer: "Cơ chất là chất mà enzyme xúc tác. Sự thay đổi nồng độ cơ chất khác nhau sẽ ảnh hưởng rất lớn đến hoạt độ của enzyme. Khi nồng độ cơ chất thấp, nhiều phân tử enzyme có trung tâm hoạt động tự do và sự cung cấp hạn chế cơ chất sẽ xác định tốc độ phản ứng. Ngược lại nồng độ cơ chất cao, hầu hết các trung tâm hoạt động bị chiếm lĩnh do đó lúc này số lượng phân tử enzyme lại là yếu tố quyết định phản ứng. Trong hoạt động trao đổi chất của tế bào mối tương quan này có tầm quan trọng như những phương thức kiểm soát tốc độ phản ứng khác nhau. Dựa trên cơ sở mối quan hệ đó, Leonon Michaelis và Maud Menten đã đưa ra phương trình biểu diễn mối liên hệ giữa vận tốc phản ứng với nồng độ cơ chất (S)."
            },
            {
                question: "TB_Enzyme_KTTT_010. Phân tích ảnh hưởng của chất kìm hãm cạnh tranh tới hoạt tính của enzyme.",
                image: "/media/Grade10/1610.png",
                answer: "<p>- Chất kiềm hãm (Inhibitor = I) là những chất làm giảm tốc độ phản ứng do enzyme xúc tác. Các chất này có thể là ion kim loại, chất hữu cơ hay vô cơ. Các chất kìm hãm có thể chia theo nhiều cách khác nhau: kìm hãm thuận nghịch hay kìm hãm không thuận nghịch.</p><p>- Kìm hãm thuận nghịch là kìm hãm enzyme bằng cách kết hợp với enzyme và tác động đến sự kết hợp của E với S.</p><p>Kìm hãm cạnh tranh: Chất ức chết liên kết vào trung tâm hoạt động của enzyme (cạnh tranh với cơ chất). Nhận biết: Km tăng (ái lực giảm) và Vmax không đổi.</p>"
            },
            {
                question: "TB_Enzyme_KTTT_011. Phân tích ảnh hưởng của chất kìm hãm không cạnh tranh tới hoạt tính của enzyme.",
                image: "/media/Grade10/1611.png",
                answer: "Kìm hãm không cạnh tranh: Chất ức chế liên kết phức hợp enzyme cơ chất (không phải enzyme tự do) ở vị trí khác trung tâm hoạt động ảnh hưởng đến đến trung tâm hoạt động dẫn đến giảm hoạt tính xúc tác của enzyme. Nhận biết Km không thay đổi và Vmax giảm."
            },
            {
                question: "TB_Enzyme_KTTT_012. Phân tích ảnh hưởng của chất kìm hãm hỗn hợp tới hoạt tính của enzyme.",
                image: "/media/Grade10/1612.png",
                answer: "<p>-	Kìm hãm kiểu hỗn hợp: Chất ức chế đồng thời liên kết được vào cả trung tâm hoạt động và vị trí khác (enzyme tự do và phức hợp enzyme – cơ chất). Nhận biết: đồng thời Km tăng (hoặc ái lực giảm) và Vmax giảm.</p><p>-	Ví dụ: I cạnh tranh của succinate dehydrogenase xúc tác cho phản ứng chuyển hóa succinate thành fumarate là malonate (-OOC - CH₂ - COO -) có cấu trúc rất giống với acid succinic (-OOC - CH₂ - CH₂ - COO -), chỉ ít hơn một nhóm – CH₂ - nên không bị chuyển hóa bởi enzyme.</p><p>Sử dụng ethanol để điều trị ngộ độc methanol: tác dụng độc của methanol là do alcohol dehydrogenase của gan chuyển hóa methanol thành formaldehyde, một chất làm tổn thương nhiều mô. Ethanol cũng là một cơ chất khác của alcohol dehydrogenase, nó sẽ cạnh tranh với methanol theo cách như một chất kìm hãm cạnh tranh.Vì vậy, để điều trị ngộ độc methanol, có thể tiêm từ từ ethanol vào tĩnh mạch với tốc độ có thể kiểm soát được trong vài giờ, để làm chậm quá trình tạo thành fomaldehyde, giảm nguy cơ mù mắt hoặc tử vong. Một số người có biểu hiện “mặt đỏ bừng” sau khi uống ethanol đó là do sự tích tụ acetaldehyde.</p>"
            },
            {
                question: "TB_Enzyme_KTTT_013. Phân tích ảnh hưởng của chất kìm hãm không thuận nghịch tới hoạt tính của enzyme.",
               
                answer: "Các I không thuận nghịch kết hợp với E tạo thành phức EI không hoạt động, không phân li, hoặc rất khó phân li, hoặc phân li với vận tốc không đáng kể. Người ta ứng dụng các chất kìm hãm không thuận nghịch để nghiên cứu cơ chế phản ứng của enzyme."
            },
            {
                question: "TB_Enzyme_KTTT_014. Trình bày sơ lược về cơ chế điều hòa hoạt độ enzyme.",

                answer: "<p>- Hoạt độ của enzyme, cũng như hoạt độ của các protein có hoạt tính sinh học khác trong tế bào phải được điều hòa nghiêm ngoặt, sao cho hoạt độ của chúng phải tiến hành đúng chỗ, đúng lúc và với mức vừa đủ theo yêu cầu của cơ thể.</p><p>- Hoạt độ của enzyme được điều hòa cả về số lượng và hoạt độ phân tử.Gọi là điều hòa hoạt độ phân tử có nghĩa là số lượng phân tử protein enzyme được tổng hợp là không thay đổi. Hoạt độ của enzyme có thể bị thay đổi bằng cách kết hợp với chất điều hòa (điều hòa allosteric); hoặc cải biến cộng hóa trị thuận nghịch; hoặc thay đổi tỉ lệ giữa các dạng phân tử enzyme có mức độ hoạt động khác nhau.</p>"
            },
            {
                question: "TB_Enzyme_KTTT_015. Trình bày cơ chế điều hòa hoạt độ enzyme bằng cách kết hợp với chất điều hòa (Allosteric).",
                image: "/media/Grade10/1613.png",
                answer: "Kiểu điều hòa này hoạt động dựa trên nhu cầu của tế bào. Khi lượng sản phẩm cuối cùng của tế bào đạt yêu cầu của tế bào, nó sẽ quay ngược trở lại kìm hãm hoạt độ enzyme."
            },
            {
                question: "TB_Enzyme_KTTT_016. Trình bày cơ chế điều hòa hoạt độ enzyme bằng cách điều hòa tỉ lệ các dạng khác nhau của enzyme có hoạt độ khác nhau.",
                image: "/media/Grade10/1614.png",
                answer: "Isozyme (hay còn gọi là isoenzyme) là các enzyme khác nhau trong chuỗi amino acid nhưng xúc tác cho phản ứng hóa học tương tự. Các enzyme này thường hiển thị các thông số động khác nhau (ví dụ các giá trị Km và V khác nhau) hoặc các đặc tính điều chỉnh khác nhau. Sự tồn tại của isozyme cho phép tinh chỉnh sự trao đổi chất để đáp ứng nhu cầu cụ thể của một mô hoặc giai đoạn phát triển."
            },
            {
                question: "TB_Enzyme_KTTT_017. Trình bày cơ chế điều hòa hoạt độ enzyme bằng cách cải biến cộng hóa trị.",
                image: "/media/Grade10/1615.png",
                answer: "<p>Chủ yếu hoạt động cải biến hóa trị là kết hợp thuận nghịch với nhóm phosphate. Với các đặc điểm phổ biến:</p><p>- Phản ứng chuyển vị nhóm phosphoryl từ ATP đến enzyme do protein kinase xúc tác còn phản ứng tách phosphate khỏi enzyme do protein phosphatase xúc tác.</p><p>- Các gốc amino acid của enzyme kết hợp với nhóm phosphoryl là: Tyr, Ser, Thr, His.</p><p>- Việc kết hợp với nhóm phosphate có thể chuyển enzyme từ dạng có hoạt động thấp thành dạng có dạng động cao hay ngược lại.</p><p>Ví dụ: cơ chế điều hòa của glycogen phosphorylase:</p><p>(Glucose)n + Pv → (glucose)n - 1 + glucose - 1 - phosphate.</p><p>Protein kinase (PKA) có vai trò điều hòa hoạt độ enzyme bằng cách phosphoryl hóa. Với cách điều hòa này, tín hiệu điều hòa có thể khuếch đại nhiều lần vì protein kinase có thể tác dụng lên nhiều phân tử mục tiêu khác nhau.</p>"
            },
            {
                question: "<p>TB_THVPGCC_L5_018. Một liposome nhân tạo là điều kiện lí tưởng để nghiên cứu sự di chuyển electron trong chuỗi truyền electron thay vì sử dụng ti thể (hình a). Khi một chất cho và một chất nhận electron phù hợp được cho vào liposome, cùng với phức hệ IV (cytochrome c oxidase) gắn trên màng với mục đích nghiên cứu sự vận chuyển electron từ cytochrome c dạng khử đến oxygen phân tử (O₂). K⁺ gắn với valinomycin được đưa vào với mục đích cân bằng điện thế giữa màng trong và ngoài (K⁺ thường không thẩm thấu qua màng trong, nhưng valinomycin là một chất vận chuyển ion giúp mang K⁺ qua màng). </p><p>a. Khi thêm O₂ vào bên trong liposome chất nào được tạo ra? Nêu cơ chế của quá trình đó.</p><p>b.Dựa vào đồ thị (hình b) giải thích tại sao khi lượng O₂ được đưa vào thì có sự thay đổi pH như vậy?</p><p>c.Chất độc đã được dùng như vũ khí hóa học là hơi ga để giết người trong chiến tranh, bám vào hem α3 của cytochrome c oxidase. Giải thích tại sao chúng gây độc</p>",
                image: "/media/Grade10/liposome.png",
                answer: "<p>a. Khi thêm O₂, oxygen sẽ nhận được e từ quá trình khử cyt c²⁺ thành cyt c<sup>3+</sup> xúc tác hình thành H₂O </p><p>Phương trình: 2 H⁺ + ½ O₂ → H₂O </p><p>b. Dựa vào đồ thị ta thấy lượng O₂ được đưa vào làm pH giảm mạnh vì cyt c <sup>2+</sup> ở dạng khử được oxy hóa thành cyt c <sup>3+</sup>, electron được đưa đến O₂ để tạo H₂O. Electron được vận chuyển vào thì đồng thời H⁺ được đưa ra ngoài môi trường làm pH giảm </p><p>c. Cyanine có trong khí gas đưa vào hệ hô hấp, sẽ ngăn chặn sự vận chuyển e, quá trình phosphoryl hóa – oxy hóa bị ngăn cản lại ngừng tổng hợp ATP nên cơ thể chết.</p><p>- Khi cyt dạng khử được oxy hóa hoàn toàn, proton lại quay trở lại dung môi trong túi, pH lại quay lại giá trị ban đầu.</p>"
            },
            {
                question: "<p>TB_THVPGCC_L5_019. Một nhà khoa học tiến hành nuôi cấy nấm men rượu <em>(Saccharomyces cerevisiae)</em> trong một dung dịch dinh dưỡng đơn giản, dùng glucose đánh dấu ¹⁴C làm nguồn và năng lượng duy nhất. Cô ta thấy rằng cứ 1mol glucose bị oxy hóa hoàn toàn thì tế bào lại tiêu thụ 6 mol O₂ và tạo ra 32 ATP (1NADH = 2.5 ATP và 1FADH2 = 1.5 ATP).</p><p>a) Cô ta đã đo lượng ¹⁴C của hợp chất này để có thể nói rằng glucose đã bị oxy hóa hoàn toàn? Tên của quá trình cô ta nghiên cứu?</p><p>b) Khi chuyển dung dịch nuôi cấy trên sang môi trường yếm khí và tiếp tục nghiên cứu xem điều gì xảy ra với glucose đánh dấu phóng xạ, cô ta nhận thấy rằng các tế bào tiếp tục sinh trưởng nhưng không tiêu thụ O₂.Theo bạn, quá trình cô ta nghiên cứu đó là quá trình gì? Quá trình này tạo ra bao nhiêu ATP? Cô ấy sẽ đánh dấu ¹⁴C trong những hợp chất nào để nghiên cứu quá trình này?</p><p>c) So sánh năng lượng của hai quá trình kể trên và giải thích lí do tại sao có sự khác biệt đó?</p>",
                
                answer: "<p>a) Hô hấp hiếu khí ở tế bào. Quá trình này diễn ra trong điều kiện hiếu khí. Chất cho electron là glucose và chất nhận electron cuối cùng là O₂ để tạo H₂O. Tổng số lượng ATP tạo ra là 32 ATP với hiệu suất ~ 40%.</p><p>b) Khi đưa sang muôi trường yếm khí, các chủng nấm men này sẽ thực hiện quá trình lên men tạo các sản phẩm hữu cơ. Quá trình này tạo chỉ 2 ATP từ đường phân. Cô ấy nên đánh dấu vào ¹⁴C vào các phân tử hữu cơ như lactacte hoặc ethanol.</p><p>c) So sánh:</p><p>- Hô hấp hiếu khí tạo ra 32 ATP / 1 glucose.Giải thích: Trong điều kiện hiếu khí, nấm men sẽ thực hiện chu trình Krebs. Năng lượng được tích lũy dưới dạng cơ chất (10NADH, 2FADH2) và được vận chuyển đến chuỗi truyền electron. Sự giải phóng e- làm động lực vận chuyển H⁺ từ chất nền ra xoang sẽ tạo sự chênh lệch H⁺ giữa hai bên màng. Khi có sự chênh lệch, H⁺ được quay trở lại chất nền thông qua phức ATP synthase và tổng hợp năng lượng ATP.</p><p>- Hô hấp yếm khí tạo ra 2 ATP/1 glucose. Giải thích: Trong điều kiện kị khí, chất vận chuyển điện tử (NADH) sẽ được sử dụng để để tạo lactate từ pyruvate nhờ enzyme lactate dehydrogenase cũng có thể là ehanol nhờ alcohol dehydrogenase. Vì thế nên năng lượng chỉ tạo  2ATP hoặc 1 ATP/1 glucose.</p>"
            },
            {
                question: "<p>TB_THVPGCC_L5_020. Hình dưới đây là thí nghiệm mà các nhà khoa học dựa trên giả thuyết cho rằng giữa sự vận chuyển electron từ NADH tới O₂ có mối quan hệ với sự vận chuyển proton qua màng ti thể. Dựa vào biểu đồ với sự thay đổi độ pH trong khoảng thời gian (s) để chứng minh cho giả thuyết trên là đúng?</p>",
                image: "/media/Grade10/1705.png",
                answer: "<p>Nếu NADH được đưa từ dịch huyền phù chứa ti thể thiếu oxygen, NADH sẽ không bị oxy hóa. Khi một lượng nhỏ oxygen được thêm vào thí nghiệm, nồng độ proton trong môi trường quanh ti thể tăng đột ngột (pH giảm). Do đó sự oxy hóa NADH bằng oxygen được kết hợp với chuyển động của proton ra ngoài chất nền. Khi oxygen hết, lượng proton dư thừa bên ngoài từ từ quay lại ti thể (cung cấp năng lượng tổng hợp ATP) và pH của môi trường bên ngoài trở về giá trị ban đầu. Điều đó chứng tỏ sự vận chuyển electron từ NADH tới oxygen được cặp với vận chuyển proton qua màng ti thể.</p>"
            },
            {
                question: "<p>TB_THVPGCC_L5_021. Một số vi khuẩn sống trong điều kiện môi trường kiềm (pH = 10) và duy trì được môi trường nội bào trung tính (pH = 7).</p><p>a) Tại sao các vi khuẩn này không thể tận dụng sự chênh lệch về nồng độ ion H⁺ giữa hai bên màng tế bào cho ATP synthase tổng hợp ATP ? Giải thích.</p><p>b) Về lí thuyết, có thể thay đổi cơ chế hoạt động của rotor, trục bên trong và núm xúc tác trong ATP synthase (hình sau) như thế nào để tổng hợp ATP ? Giải thích.</p>",
                image: "/media/Grade10/1706.png",
                answer: "<p>a) Sự chênh lệch nồng độ ion H⁺ giữa hai bên màng tế bào dẫn đến ion H⁺ đi từ trong ra ngoài. ATP synthase chỉ tổng hợp ATP khi ion H⁺ đi từ ngoài vào trong. Do đó, ATP không được tổng hợp.</p><p>b) Khi H⁺ đi từ ngoài vào, rotor làm trục quay ngược chiều kim đồng hồ(nhìn từ phía tế bào chất) làm núm xúc tác tổng hợp ATP. Do đó, về lí thuyết, có thể thiết kế rotor làm trục vẫn quay ngược chiều kim đồng hồ khi ion H⁺ đi từ trong ra ngoài để núm xúc tác tổng hợp ATP. Khi ion H⁺ đi từ trong ra ngoài, trục quay theo chiều kim đồng hồ, ATP bị phân giải. Do đó, thiết kế cơ chế hoạt động của núm xúc tác khi trục quay theo chiều kim đồng hồ vẫn tổng hợp được ATP.</p>"
            },
            {
                question: "<p>TB_THVPGCC_L5_022. Các nhà khoa học đã phân lập được lục lạp nguyên vẹn từ dịch chiết tế bào lá ở thực vật ưa bóng. Họ chuẩn bị 6 ống nghiệm, mỗi ống đều chứa cùng một số lượng lục lạp và một chất oxy hóa màu xanh lam (dicloindophenol, DIP) mất màu khi nó ở trạng thái khử. Họ chiếu đèn vào những ống nghiệm ở cùng mức cường độ ánh sáng nhưng có các quang phổ (bước sóng ánh sáng) khác nhau. Hình bên biểu thị kết quả của thí nghiệm.</p><p>a) Hãy cho biết pha sáng xảy ra mạnh nhất ở bước sóng nào: 550 nm, 650 nm hay 700 nm? Tại sao?</p><p>b) Giải thích sự khác biệt về kết quả thí nghiệm khi chiếu ánh sáng kép có bước sóng (650 + 700) nm so với khi chiếu ánh sáng đơn có bước sóng 650 nm hoặc 700 nm ?</p>",
                image: "/media/Grade10/1707.png",
                answer: "<p>- 650 nm.</p><p>- Bởi vì chlorophyll khi nhận ánh sáng → khử chất oxy hóa (DPIP) làm mất màu → đường đồ thị có mức biểu hiện màu của DPIP càng thấp thì số lượng chlorophyll bị chuyển thành dạng khử càng nhiều → pha sáng càng mạnh.</p><p>- Chiếu ánh sáng kép (650 + 700) nm có mức biểu hiện màu của DPIP thấp hơn khi chiếu ánh sáng đơn 650 hay 700 nm.</p><p>- Bởi vì hệ thống quang hợp cấu tạo từ nhiều loại sắc tố khác nhau, mỗi loại chỉ hấp thụ bước sóng trong phổ hấp thụ của chúng → khi chiếu đồng thời hai bước sóng làm tăng khả năng thu nhận ánh sáng của quang hệ.</p>"
            },
            {
                question: "<p>TB_THVPGCC_L5_023. Nếu ti thể cô lập được ủ với nguồn điện tử như succinate nhưng không có oxygen, các điện tử sẽ đi vào chuỗi hô hấp, làm khử gần như hoàn toàn từng chất mang điện tử. Khi oxygen được đưa vào, các chất mang bị oxy hóa ở các tốc độ khác nhau (hình sau). Kết quả này cho phép bạn sắp xếp các chất mang điện tử trong chuỗi hô hấp dựa trên cơ sở nào? Thứ tự của chúng là gì?</p>",
                image: "/media/Grade10/1708.png",
                answer: "<p>-Tốc độ oxy hóa của các chất mang điện tử sẽ cho biết thứ tự của chúng trong chuỗi hô hấp. Chất mang gần oxygen nhất sẽ bị oxy hóa trước và chất mang xa oxygen nhất sẽ bị oxy hóa cuối cùng. Cơ sở lí luận này cho phép suy ra thứ tự dòng điện tử chạy qua các chất vận chuyển điện tử.</p><p>- Thứ tự: Cytochromes b  → cytochromes c1 → cytochromes c → cytochromes (a + a₃) → O₂.</p>"
            },
            {
                question: "<p>TB_THVPGCC_L5_024. Acid béo là nguồn năng lượng chính cho một vài loại mô, đặc biệt là cơ tim của người trưởng thành. Oxy hóa acid béo trong ti thể là nguồn tổng hợp ATP lớn, tuy nhiên cũng có một loại bào quan khác có khả năng phân giải acid béo. Đó là bào quan nào trong tế bào? Sự khác biệt cơ bản của quá trình oxy hóa trong bào quan này với oxy hóa trong ti thể là gì?</p>",
              
                answer: "<p>Bào quan đó là Peroxisome. </p><p>- Ở ti thể: ưu tiên oxi hóa acid béo có chuỗi C ngắn, trung bình và dài; Acetyl CoA chuyển tới chu trình Krebs; - Cả NADH và FADH₂ đều được chuyển tới chuỗi vận chuyển điện tử ở màng trong ti thể, tạo động lực proton để tổng hợp ATP; - Có chuỗi vận chuyển điện tử → thực hiện tổng hợp ATP.</p><p>- Ở peroxisome ưu tiên oxy hóa acid béo có chuỗi C rất dài ≥ 20 carbon mà ti thể không thể oxy hóa; Do không có các enzyme thực hiện Krebs nên acetyl CoA được chuyển ra ngoài bào tương để tổng hợp cholesterol và các chất chuyển hóa khác; FADH₂ được chuyển tới oxygen bằng các oxydase, tái tạo FAD và sinh ra H₂O₂.Nhờ catalase phân giải H₂O₂ khử độc cho tế bào; NADH được chuyển ra và được oxy hóa lại tại bào tương; Không có chuỗi vận chuyển điện tử nên không tổng hợp ATP, năng lượng giải phóng dưới dạng nhiệt.</p>"
            },
            {
                question: "<p>TB_THVPGCC_L5_025. Hình sau minh họa chuỗi vận chuyển điện tử ở màng trong ti thể ở tế bào thực vật.</p><p>a. Hãy xác định tên của mỗi phức hệ I- IV tương ứng với một chữ cái trong bảng.</p><p>b. Hãy sắp xếp các phức hệ II, III, IV theo chiều tăng dần của năng lượng tự do. Giải thích.</p><p>c. Điện tử từ những acid hữu cơ nào trong chu trình Krebs sẽ được vận chuyển theo con đường thứ nhất: I → UQ = III → Cyt c → IV ?</p><p>c. Điện tử từ những acid hữu cơ nào trong chu trình Krebs sẽ được vận chuyển theo con đường thứ hai: II → UQ → III → Cyt c → IV ?</p><p>d. Cyanide(C≡N−) là chất có khả năng làm dừng hoạt động của phức hệ IV. Nếu bổ sung cyanide vào tế bào thì ATP có được tạo ra theo cơ chế hóa thẩm không ? Giải thích.</p>",
                image: "/media/Grade10/1709.png",
                answer: "<p>a. I - A (NADH dehydrogenase); II - C (Succinate dehydrogenase); III - F (Cytochrome c reductase); IV - E (Cytochrome c oxidase).</p><p>b. IV < III < II. Vì: Phức hệ IV gần O₂ nhất → có mức năng lượng thấp nhất; mặt khác, các phức hệ trong chuỗi truyền điện tử được sắp xếp theo chiều giảm dần của năng lượng tự do tương ứng với độ sụt giảm năng lượng của các điện tử cao năng theo chiều di chuyển của chúng (điện tử đi từ II → III → IV).</p><p>c. Điện tử từ những acid hữu cơ isocitric, alpha – ketoglutaric và malic trong chu trình Krebs được chuyển cho NAD⁺ → vận chuyển theo con đường thứ nhất. Điện tử từ những acid hữu cơ succinate trong chu trình Krebs được chuyển cho FAD → được vận chuyển theo con đường thứ hai.</p><p>d. Không. Vì khi phức hệ IV dừng hoạt động sẽ làm cho cả chuỗi truyền điện tử ngừng hoạt động → H⁺ không được vận chuyển  vào xoang gian màng → không tạo được động lực proton để tổng hợp ATP.</p>"
            }, 
            {
                question: "<p>TB_THVPGCC_L5_025. Phân tích sơ đồ và đồ thị dưới đây:</p><p>a. Trình bày ảnh hưởng của tryptophan và tyrosine đến quá trình tổng hợp chlorismate?</p><p>b. Khi nồng độ tyrosine cao ảnh hưởng như thế nào đến quá trình tổng hợp tryptophan?</p>",
                image: "/media/Grade10/1710.png",
                answer: "<p>a. So sánh đường đồ thị (+Trp) và (--), ta thấy, ở cùng nồng độ chorismate thì việc thêm tryptophane làm tăng tốc độ xúc tác của CM → Tryptophan làm tăng hoạt tính chorismate mutase → làm tăng qúa trình biến đổi chorismate thành Prephenate → Theo cơ chế liên hệ ngược âm tính của hầu hết các enzyme thì quá trình tổng hợp chorismate sẽ được thúc đẩy hơn. Quan sát sơ đồ phản ứng ta thấy: chorismate là sản phẩm của chuỗi phản ứng tổng hợp từ nguyên liệu là erythrose - 4 - P (E4P). Cả tryptophan và tyrosine là sản phẩm của hai nhánh phản ứng chuyển hóa chorismate khác nhau. Việc tăng nồng độ cả hai chất đều làm tăng nồng độ chorismate vì vậy đều ức chế tổng hợp chorismate.</p><p>b. Quan sát sơ đồ chuyển hóa và đường đồ thị (+Tyr) ta thấy, khi nồng độ tyrosine tăng lên, CM sẽ trở nên chậm hơn nên chorismate sẽ được sử dụng bởi AS để sản xuất tryptophane.</p>"
            }, 
            {
                question: "<p>TB_THVPGCC_L5_026. Chất nào cho H⁺ và e⁻ trực tiếp vào chu trình Calvin? Tại sao nước không cho H⁺ và e⁻ trực tiếp vào chu trình Calvin mà phải qua chất đó. Mô tả con đường chuyền e⁻ từ nước vào chu trình Calvin.</p>",
              
                answer: "<p>- Chất cho H⁺ và e⁻ trực tiếp vào chu trình Calvin là NADPH.</p><p>- Nước không cho H⁺ và e⁻ trực tiếp vào chu trình Calvin mà phải qua NADPH vì NADPH có mức năng lượng cao hơn nước và electron của nó sẵn sàng hơn cho các phản ứng của chu trình Calvin so với phản ứng của nước.</p><p>- Con đường chuyền e⁻ từ nước vào chu trình Calvin:</p><p>+ Phân li nước tạo e-, e- qua chuỗi chuyền đến NADP⁺ tạo NADPH.</p><p>+ NADPH phân li tạo e⁻ để khử CO₂ thành đường trong Calvin.</p>"
            }, 
            {
                question: "<p>TB_THVPGCC_L5_027. Ti thể được tách ra từ tế bào có thể được kích thích để thực hiện quá trình hô hấp nếu được cung cấp một chất phụ thuộc và duy trì nhiệt độ thấp để ngăn chặn sự phân hủy enzyme. Thí nghiệm sau sử dụng các ti thể đã được tách ra như thế này để điều tra quá trình hô hấp.</p><p>Trong chu trình Krebs, succinate bị oxy hóa thành fumarate khi electron được chuyển đến FAD để khử thành FADH₂. Trong thí nghiệm này, DPIP được cung cấp như một chất tiếp nhận electron thay thế cho FAD. DPIP, màu xanh ở trạng thái oxy hóa của nó, tiếp nhận electron từ succinate. Sau khi tiếp nhận electron, DPIP chuyển sang trong suốt, trạng thái khử của nó. Một máy quang phổ được sử dụng để định lượng mức độ thay đổi màu bằng cách đo lượng ánh sáng được truyền qua một cuvette. Một cuvette với tỉ lệ truyền sáng cao hơn cho thấy một dung dịch có nồng độ DPIP khử cao hơn. Ba cuvette được chuẩn bị ở nhiệt độ thấp với một loại đệm phù hợp. Thành phần của cuvette thứ tư được chuẩn bị tương tự ngoại trừ việc dung dịch mitochondria trước đó được đun nóng lên 100°C và sau đó trở lại nhiệt độ thấp. Nước cất được thêm vào để đưa thể tích dung dịch trong tất cả các cuvette bằng nhau.</p><p>Các cuvette được bố trí như sau:</p><p>- Cuvette 1: 0, 2 ml succinate được thêm vào ti thể được tách ra.</p><p>- Cuvette 2: 0, 1 ml succinate được thêm vào ti thể được tách ra.</p><p>- Cuvette 3: 0 ml succinate được thêm vào ti thể được tách ra.</p><p>- Cuvette 4: 0, 1 ml succinate được thêm vào ti thể được tách ra đã được đun nóng lên 100°C.</p><p>Kết quả thí nghiệm được ghi nhận như đồ thị bên phải, tương ứng với các đường biểu diễn (A, B, C, D).</p><p>a) Dự đoán tỉ lệ phần trăm ánh sáng truyền qua ở 4 cuvette. Giải thích. Sau đó, kết quả ở cuvette nào (1, 2, 3, 4) tương ứng với kết quả ở đồ thị (đường biểu diễn A, B, C, D).</p><p>b) Kết quả thí nghiệm có thể cho thấy được kết luận gì về tốc độ hô hấp của ti thể?</p><p>c) Nếu tiến hành lặp lại thí nghiệm ở cuvette 2 nhưng bổ sung liên tục pyruvate và NAD⁺ thì kết quả thí nghiệm sẽ thay đổi như thế nào ? ATP có được tạo ra trong ti thể hay không ? Giải thích.</p>",
                image: "/media/Grade10/1711.png",
                answer: "<p>a. Cuvette 1 → A: Trong cuvette này, succinate được cung cấp với nồng độ cao. Ti thể hoạt động bình thường sẽ oxy hóa succinate và chuyển electron đến DPIP, khiến DPIP bị khử (chuyển từ màu xanh sang trong suốt). Do đó, tỉ lệ phần trăm ánh sáng truyền qua dự kiến sẽ cao.</p><p>Cuvette 2 → B: Tương tự như cuvette 1, nhưng với nồng độ succinate thấp hơn. Tuy nhiên, ti thể vẫn có thể oxy hóa succinate và chuyển electron đến DPIP, khiến DPIP bị khử (chuyển từ màu xanh sang trong suốt). Do đó, tỉ lệ phần trăm ánh sáng truyền qua dự kiến sẽ cao, nhưng thấp hơn so với cuvette 1.</p><p>Cuvette 3 → C: Trong cuvette này, không có succinate được cung cấp. Ti thể sẽ không có chất nền để oxy hóa và chuyển electron đến DPIP. Do đó, DPIP sẽ duy trì trạng thái oxy hóa(màu xanh). Tuy nhiên, một lượng nhỏ các chất nền có sẵn trong ti thể như FADH₂, NADH₂,… có thể truyền lượng nhỏ electron cho DPIP, khiến DPIP bị khử. Vì vậy, tỉ lệ phần trăm ánh sáng truyền qua dự kiến sẽ rất thấp.</p><p>Cuvette 4 → D: Trong cuvette này, mặc dù có succinate được cung cấp, nhưng ti thể đã bị đun nóng lên 100°C, khiến các enzyme và cấu trúc của chúng bị phá hủy. Do đó, mitochondria sẽ không thể oxy hóa succinate và chuyển electron đến DPIP. Vì vậy, DPIP sẽ duy trì trạng thái oxy hóa (màu xanh). Do đó, tỉ lệ phần trăm ánh sáng truyền qua dự kiến sẽ không đổi.</p><p>b. Biểu đồ cho thấy rằng cuvette có nồng độ cơ chất (succinate) cao hơn có tốc độ hô hấp cao hơn.</p><p>c. Tỉ lệ phần trăm ánh sáng truyền qua dự kiến sẽ tăng cao rất nhanh.</p><p>Giải thích: Pyruvate là chất nền ban đầu cho chu trình Krebs. Tất cả các bước của chu trình Krebs thường khử NAD⁺ thành NADH cũng có thể giảm PPIP nếu NAD⁺ và pyruvate được cung cấp liên tục. Trong trường hợp này, NADH được tạo ra từ NAD + sẽ chuyển electron cho PPIP.</p><p>ATP có thể được tạo ra vì trong trường hợp này, NAD⁺ và pyruvate được cung cấp liên tục → lượng electron cung cấp sẽ luôn dư do với khả năng nhận của PPIP → dẫn đến chuỗi chuyền electron có thể hoạt động.</p > "
            }, 
            {
                question: "<p>TB_THVPGCC_L5_027. </p>",

                answer: "<p></p>"
            }, 
            {
                question: "TB_Enzyme_KTTT_Em có biết? ",
              
                answer: "<p>Trong những năm 1950, các quan chức quốc gia lần đầu tiên nhận thấy vấn đề khi nỗ lực cứu trợ thực phẩm để giảm bớt nạn đói ở châu Á và châu Phi. Sữa được lựa chọn để viện trợ như một nguồn thực phẩm vô cùng quan trọng và có giá trị dinh dưỡng cao. Tuy nhiên, các báo cáo bắt đầu xuất hiện những người đầy hơi, buồn nôn và tiêu chảy sau khi tiêu thụ các sản phẩm sữa được viện trợ.</p><p>Những khi cuộc điều tra được tiến hành, kết quả khá thú vị rằng hầu hết những người gốc châu Âu, họ có khả năng thủy phân lactose thành một monosaccharides (glucose và galactose), trong khi những người thuộc quốc gia châu Á và châu Phi thì không.Phân tích sâu hơn, ruột non của người tạo ra một protein gọi là lactase (β - galactosidase) hoạt động với tốc độ phản ứng thủy phân tăng hàng triệu lần.Xúc tác như vậy được gọi là enzyme, và tên của chúng thường kết thúc với hậu tố “ase”.Hầu hết mọi người trên khắp thế giới đều sinh ra với khả năng tạo enzyme lactase, nhưng họ mất nó ngay sau khi giai đoạn sơ sinh trừ những người gốc châu Âu.</p><p>Khi nhiều người trưởng thành không phải người châu Âu tiêu thụ lactose, nó không bị thủy phân trong ruột non, bởi vì chúng không tạo ra lactase.Disaccharides như lactose không được hấp thụ vào dòng máu bởi các tế bào lót ruột non.Vì vậy, lactose vẫn còn nguyên vẹn và di chuyển trở về ruột kết(ruột già).Trong số hàng tỉ vi khuẩn trong ruột già, có những loài tạo ra lactase.Nhưng như một sản phẩm phụ, những vi khuẩn này tạo ra khí gây ra tất cả sự khó chịu.Tình trạng khó chịu sau khi ăn chứa nhiều lactose được gọi là không dung nạp lactose.</p><p>Tại sao ở phần lớn mọi người việc sản xuất bị giảm sau giai đoạn sơ sinh? Lời giải thích nằm ở chế độ ăn uống: trước tiên là trẻ sơ sinh tiêu thụ sữa mẹ, chứa nhiều lactose, kích thích các tế bào đường ruột tạo ra lactase.Nhưng nhiều người và các động vật có vú khác - tiêu thụ rất ít hoặc không có sữa sau khi cai sữa, và khả năng sản xuất lactase ruột non là không cần thiết. Vì vậy, thường động vật có vú sản xuất lactase chỉ trong giai đoạn phôi thai.Không dung nạp lactose không phải là một vấn đề quan trọng bởi đơn giản không phải ai cũng có sữa để uống! Họ lấy carbohydrate từ các nguồn khác.</p><p>Thế thì tại sao nhiều người gốc châu Âu vẫn còn có thể sản xuất lactase? Nó chỉ ra rằng họ mang theo một đột biến (một sự thay đổi trong trình tự DNA) giúp ngăn chặn sự ngừng hoạt động trong quá trình sản xuất lactase sau khi cai sữa. Đột biến này chiếm ưu thế ở châu Âu(và một số dân Đông Phi) sau khi những người đó bắt đầu giữ và chăn thả gia súc, sử dụng sữa của chúng.Hoạt tính lactase là một ví dụ vô cùng tuyệt vời cho vai trò của enzyme trong sự sống.</p>"
            },
        ],
    },
    // Chu kì tế bào và nguyên phân
    saCKTBVNP: {
        level1: [
            {
                question: "TB_CKTBVNP_L1_001. Số điểm kiểm soát rong chu kì tế bào của sinh vật nhân thực là bao nhiêu?",
                answer: "3"
            },
            {
                question: "TB_CKTBVNP_L1_002. Trong nguyên phân, sự phân chia nhân tế bào diễn ra qua mấy kì?",
                answer: "4"
            },
            {
                question: "<p>TB_CKTBVNP_L1_003. Cho các biện pháp sau: </p><p>(1) Không hút thuốc lá;</p><p>(2) Tập thể dục thường xuyên;</p><p>(3) Hạn chế ăn thức ăn nhanh;</p><p>(4) Hạn chế tiếp xúc với ánh nắng mặt trời;</p><p>(5) Khám sàng lọc định kì.</p><p>Có bao nhiêu biện pháp phòng tránh bệnh ung thư?</p>",
                answer: "5"
            },
            {
                "question": "TB_CKTBVNP_L1_004. Quá trình nguyên phân có mấy kì?",
                "answer": "4 (kì đầu, kì giữa, kì sau, kì cuối)."
            },

        ],
        level2: [
            {
                question: "TB_CKTBVNP_L2_001. Một tế bào có bộ NST 2n = 46 tiến hành nguyên phân. Tại kì đầu, tế bào chứa bao nhiêu NST kép?",
                answer: "46"
            },
            {
                question: "TB_CKTBVNP_L2_002. Một tế bào có bộ NST 2n = 46 tiến hành nguyên phân. Tại kì sau, tế bào chứa bao nhiêu NST đơn?",
                answer: "92"
            },
            {
                question: "TB_CKTBVNP_L2_003. Ở lúa nước 2n = 24, số NST có trong một tế bào ở cuối kì sau của nguyên phân là bao nhiêu?",
                answer: "48"
            },

            // Thêm các câu hỏi SA Chu kì tế bào và nguyên phân level 2...
        ],
        level3: [
            {
                question: "TB_CKTBVNP_L3_001. Lấy 50 tế bào soma từ một cây mầm cho nguyên phân liên tiếp nhiều lần thì nhận thấy nhiễm sắc thể cung cấp 16800 nhiễm sắc thể, trong đó có 14400 nhiễm sắc thể tạo thành từ nguyên liệu mới hoàn toàn. Bộ nhiễm sắc thể 2n của loài là bao nhiêu?",

                answer: "48"
            },
            {
                question: "TB_CKTBVNP_L3_002. Hợp tử của một loài nguyên phân cho 2 tế bào A và B. Tế bào A nguyên phân một số đợt cho các tế bào con, số tế bào con này bằng số nhiễm sắc thể đơn trong bộ nhiễm sắc thể đơn bội của loài. Tế bào B nguyên phân một số đợt cho số tế bào con với tổng số nhiễm sắc thể đơn gấp 8 lần số nhiễm sắc thể của một tế bào lưỡng bội của loài. Tổng số nhiễm sắc thể ở trạng thái chưa nhân đôi của tất cả các tế bào được hình thành là 768. Bộ nhiễm sắc thể lưỡng bội của loài là bao nhiêu?",

                answer: "32"
            },

        ],
        level4: [
            {
                question: "TB_CKTBVNP_L4_001 [HSGTPHN2526 - 1 điểm]. Hình sau thể hiện sự thay đổi hàm lượng tương đối của DNA trong nhân tế bào ở miền sinh trưởng rễ hành qua các thời kì của chu kì tế bào. Giai đoạn nào (A, B, C và D) ở trong hình tương ứng với thời gian diễn ra các sự kiện sau: (1) NST dãn xoắn và nhân đôi; (2) tăng kích thước tế bào? Giải thích.",
                image: "/media/Grade10/dnathaydoi.png",
                answer: "<p>Sự kiện (1): NST dãn xoắn và nhân đôi ở giai đoạn B vì giai đoạn này hàm lượng DNA tăng lên rất nhanh (từ 3 lên 6), tương ứng với pha S của kì trung gian.</p><p>Sự kiện(2): tăng kích thước tế bào ở giai đoạn A vì tương tứng với pha G1 của kì trung gian, tế bào tích lũy vật chất, năng lượng và lớn lên.Giai đoạn này có hàm lượng DNA ổn định và bằng một nửa so với giai đoạn C.</p>"
            },
            {
                question: "<p>TB_CKTBVNP_L4_002 [HSGTPHN2526 - 2 điểm]. Nuôi cấy một lượng tế bào phù hợp của dòng tế bào soma A và dòng tế bào soma B của động vật trên 2 đĩa nuôi cấy riêng rẽ. Số lượng tế bào khi bắt đầu nuôi cấy và sau 48 giờ nuôi cấy được thể hiện trong bảng. </p><p>a. Thời gian chu kì tế bào của tế bào soma A và tế bào soma B là bao nhiêu? Nêu cách tính.</p><p>b.Dòng tế bào soma B có thể là tế bào thần kinh của động vật trưởng thành không? Giải thích.</p>",
                image: "/media/Grade10/tebaonhanlen.png",
                answer: "<p>a. - Số lượng tế bào soma A đã tăng lên: 77,6 : 9,7 = 8 (lần). Vậy số lần phân chia của dòng tế bào soma A là: 2<sup>k</sup> = 8 nên k = 3 (lần).</p><p>Thời gian chu kì tế bào của dòng tế bào soma A là: 48 : 3 = 16 (giờ).</p><p>- Số lượng tế bào soma B đã tăng lên: 123,2 : 7,7 = 16 (lần). Vậy số lần phân chia của dòng tế bào soma A là: 2<sup>k’</sup> = 16 nên k’ = 4 (lần).</p><p>Thời gian chu kì tế bào của dòng tế bào soma B là: 48 : 4 = 12 (giờ).</p><p>b. Không, vì tế bào thần kinh của động vật trưởng thành không phân chia. Chúng hoàn toàn nằm ở pha G0.</p>"
            },
            {
                "question": "TB_CKTBVNP_L4_003. Chu kì tế bào là gì?",
                "answer": "Là khoảng thời gian từ khi tế bào được sinh ra, lớn lên và phân chia."
            },
            {
                "question": "TB_CKTBVNP_L4_004. Chu kì tế bào gồm mấy giai đoạn chính?",
                "answer": "Gồm kì trung gian và quá trình nguyên phân."
            },
            {
                "question": "TB_CKTBVNP_L4_005. Kì trung gian gồm các pha nào?",
                "answer": "G1, S và G2."
            },
            {
                "question": "TB_CKTBVNP_L4_006. Quá trình nguyên phân gồm mấy giai đoạn?",
                "answer": "Phân chia nhân và phân chia tế bào chất."
            },
            {
                "question": "TB_CKTBVNP_L4_007. Điểm kiểm soát G1/S có vai trò gì?",
                "answer": "Quyết định việc nhân đôi DNA để tiếp tục phân bào."
            },
            {
                "question": "TB_CKTBVNP_L4_008. Điểm kiểm soát G2/M có vai trò gì?",
                "answer": "Kiểm tra quá trình nhân đôi DNA đã hoàn tất chưa."
            },
            {
                "question": "TB_CKTBVNP_L4_009. Nguyên nhân nào khiến chu kì tế bào bị dừng lại tại các điểm kiểm soát?",
                "answer": "Nếu các bước trước chưa hoàn tất hoặc có sai sót."
            },
            {
                "question": "TB_CKTBVNP_L4_010. Nguyên phân xảy ra ở đâu?",
                "answer": "Ở các tế bào sinh dưỡng và tế bào sinh dục sơ khai của sinh vật nhân thực."
            },
            {
                "question": "TB_CKTBVNP_L4_011. Phân chia nhân trong nguyên phân diễn ra như thế nào?",
                "answer": "Phân chia đồng đều DNA và NST thành 2 nhóm."
            },
            {
                "question": "TB_CKTBVNP_L4_012. Quá trình phân chia tế bào chất ở tế bào thực vật diễn ra như thế nào?",
                "answer": "Hình thành vách ngăn chia tế bào thành 2 tế bào con."
            },
            {
                "question": "TB_CKTBVNP_L4_013. Quá trình phân chia tế bào chất ở tế bào động vật diễn ra như thế nào?",
                "answer": "Vùng giữa tế bào co thắt và chia tế bào thành hai."
            },
            {
                "question": "TB_CKTBVNP_L4_014. Nguyên phân có ý nghĩa gì đối với sinh vật nhân thực đơn bào?",
                "answer": "Là phương thức sinh sản tạo cơ thể mới."
            },
            {
                "question": "TB_CKTBVNP_L4_015. Nguyên phân có ý nghĩa gì đối với sinh vật nhân thực đa bào?",
                "answer": "Tăng số lượng tế bào, thay thế tế bào già và tái sinh cơ thể."
            },
            {
                "question": "TB_CKTBVNP_L4_016. Ung thư là gì?",
                "answer": "Là sự tăng trưởng bất thường của các tế bào do đột biến gene."
            },
            {
                "question": "TB_CKTBVNP_L4_017. Khối u ác tính có đặc điểm gì?",
                "answer": "Tế bào có đột biến và có khả năng di chuyển đến nơi khác trong cơ thể."
            },
            {
                "question": "TB_CKTBVNP_L4_018. Khối u lành tính có đặc điểm gì?",
                "answer": "Tế bào không di chuyển, nằm cố định tại một vị trí."
            },
            {
                "question": "TB_CKTBVNP_L4_019. Tác nhân môi trường nào gây đột biến dẫn đến ung thư?",
                "answer": "Khói thuốc lá, tia tử ngoại, hóa chất độc hại."
            },
            {
                "question": "TB_CKTBVNP_L4_020. Tác nhân bên trong cơ thể nào có thể gây ung thư?",
                "answer": "Virus viêm gan, vi khuẩn gây viêm dạ dày, gốc tự do."
            },
            {
                "question": "TB_CKTBVNP_L4_021. Ung thư do đột biến gene trong cơ thể có di truyền không?",
                "answer": "Khoảng 10% ung thư có thể di truyền."
            },
            {
                "question": "TB_CKTBVNP_L4_022. Những yếu tố nào khiến tỷ lệ ung thư tăng cao ở Việt Nam?",
                "answer": "Ô nhiễm, thói quen ăn uống không khoa học, lão hóa."
            },
            {
                "question": "TB_CKTBVNP_L4_023. Kì đầu của nguyên phân có đặc điểm gì?",
                "answer": "Màng nhân biến mất, các NST bắt đầu co ngắn."
            },
            {
                "question": "TB_CKTBVNP_L4_024. Nêu khái niệm về chu kì tế bào và những diễn biến cơ bản ở các pha của kì trung gian.",
                "answer": "Khái niệm về chu kì TB: Trình tự nhất định các sự kiện mà TB trải qua và lặp đi lặp lại giữa các lần NP liên tiếp mang tính chất chu kì. Pha G1: gia tăng tế bào chất, hình thành nên các bào quan tổng hợp các RNA và các protein chuẩn bị các tiền chất cho sự tổng hợp DNA (Thời gian pha G1 rất khác nhau ở các loại tế bào.Cuối pha G1 có điểm kiểm soát R, tế bào nào vượt qua R thì đi vào pha S, tế bào nào không vượt qua R thì đi vào quá trình biệt hóa hoặc bị chết theo chương trình); Pha S: có sự nhân đôi của DNA và sự nhân đôi NST, nhân đôi trung tử, tổng hợp nhiều hợp chât cao phân tử; Pha G2: Tiếp tục tổng hợp protein, hình thành thoi phân bào."
            },
            {
                "question": "TB_CKTBVNP_L4_025. Vì sao chu kì tế bào sinh vật nhân thực dài hơn sinh vật nhân sơ?",
                "answer": "Vì tế bào nhân thực có kích thước và số lượng NST lớn hơn."
            },
            {
                "question": "TB_CKTBVNP_L4_026. Tại sao bệnh ung thư lại không di truyền được?",
                "answer": "Hầu hết do đột biến gene phát sinh trong tế bào cơ thể, không di truyền."
            },
            {
                "question": "TB_CKTBVNP_L4_027. Kì trung gian của các loại tế bào sau có gì khác nhau: tế bào vi khuẩn, tế bào hồng cầu, tế bào thần kinh trưởng thành, tế bào ung thư?",
                "answer": "Tế bào vi khuẩn (nhân sơ): phân chia kiểu trực phân nên không có kì trung gian; Tế bào hồng cầu: không có nhân, không có khả năng phân chia nên không có kì trung gian; Tế bào thần kinh trưởng thành: Kì trung gian kéo dài suốt đời sống cơ thể (tế bào); Tế bào ung thư: tốc độ phân chia nhanh → kì trung gian rất ngắn."
            },
            {
                "question": "TB_CKTBVNP_L4_028. Cách phòng ngừa ung thư là gì?",
                "answer": "Hạn chế tiếp xúc với tác nhân gây ung thư, tập thể dục, kiểm tra sức khỏe."
            },
            {
                "question": "TB_CKTBVNP_L4_029. Thực chất của nguyên phân là gì? Vì sao nói nguyên phân là phương thức phân bào quan trọng đối với cơ thể? Nêu ý nghĩa thực tiễn của nguyên phân.",
                "answer": "Thực chất là quá trình truyền đạt ổn định bộ NST đặc trưng của loài qua các thế hệ tế bào trong cơ thể đa bào và qua các thế hệ cơ thể ở loài sinh sản vô tính. Là hình thức phân bào quan trọng vì: nó giúp cơ thể lớn lên, hình thành cơ quan bộ phận mới, di truyền ổn định bộ NST của loài, là cơ chế sinh sản. Nguyên phân có ý nghĩa thực tiễn là là cơ sở khoa học của các phương pháp nuôi cấy mô và tế bào thực vật để nhân giống sạch bệnh, với số lượng lớn, duy trì ổn định tính trạng tốt. Là cơ sở của giâm cành, chiết cành, ghép cây và nuôi cấy mô tế bào để ứng dụng trong nông nghiệp và y học."
            },
            {
                "question": "TB_CKTBVNP_L4_030. Lúa nước có 2n = 24. Một hợp tử của lúa phân bào liên tiếp 5 đợt. Hãy xác định tổng số nhiễm sắc thể đơn có trong các tế bào ở thế hệ cuối cùng. Trong đó có bao nhiêu nhiễm sắc thể đơn được cấu tạo hoàn toàn từ nguyên liệu của môi trường nội bào?",
                "answer": "Ở thế hệ TB cuối cùng, đang ở đầu kì trung gian, NST chưa nhân đôi thì tổng số NST đơn trong các tế bào là: 24 x 32 = 768 (NST). Trong đó số NST cấu tạo hoàn toàn mới là 768 – 48 = 720 (NST). Nếu thế hệ tế bào cuối cùng đang ở kì sau, đầu kì cuối, khi NST đã nhân đôi thì số NST đơn trong các tế bào là: 24 x 64= 1536. Trong đó số NST cấu tạo mới hoàn toàn là 1536 – 48 = 1488 (NST)."
            },
            {
                "question": "TB_CKTBVNP_L4_031. Lúa nước có 2n = 24. Một tế bào sinh dục chín của lúa giảm phân, thực tế cho ra mấy loại tế bào có sự khác nhau về nhiễm sắc thể? Biết rằng mỗi cặp nhiễm sắc thể tương đồng đều có hai nhiễm sắc thể khác nhau về cấu trúc.",
                "answer": "Một tế bào giảm phân cho 2 loại tế bào (nếu không có HVG) hoặc cho 4 loại tế bào (nếu có HVG)."
            },
            {
                "question": "<p>TB_CKTBVNP_L4_032 [30-4-00]. Một loài có bộ nhiễm sắc thể (NST) lưỡng bội 2n = 6. Xét 3 tế bào A, B, C của loài đều trải qua nguyên phân trong thời gian 1 giờ 30 phút. Tế bào B có chu kì nguyên phân bằng 1/2 so với chu kì nguyên phân của tế bào C và có tốc độ nguyên phân bằng 2/3 so với tế bào A. Quá trình trên cần được môi trường tế bào cung cấp 486 NST đơn.</p><p>Xác định số lần nguyên phân và thời gian một chu kì phân bào của mỗi tế bào A, B, C nói trên.</p>",
                "answer": "<p>Số lần nguyên phân và thời gian chu kì:</p><p>Gọi x là số lần nguyên phân của tế bào C ⇒ Tế bào B là 2x, Tế bào A là 3x (x nguyên dương).</p><p>Theo đề bài: (2<sup>3x</sup> + 2<sup>2x</sup> + 2<sup>x</sup> −3)<sup>6</sup> = 486 và 2<sup>3x</sup> + 2<sup>2x</sup> + 2<sup>x</sup> = 84. </p><p>Giải phương trình ta tính được x = 2.</p><p>Kết quả nguyên phân: Tế bào A nguyên phân 6 lần, tế bào B nguyên phân 4 lần, tế bào C nguyên phân 2 lần.</p><p>Chu kì nguyên phân: Tế bào A: 90 : 6 = 15 phút; Tế bào B: 90 : 4 = 22,5 phút; Tế bào C: 90 : 2 = 45 phút.</p>"
            },
            {
                "question": "TB_CKTBVNP_L4_033 [30-4-02]. Theo dõi 3 nhóm tế bào sinh dục sơ khai đang nguyên phân, sau cùng một khoảng thời gian người ta nhận thấy: nhóm A gồm 1/4 số tế bào đã nguyên phân 3 lần, nhóm B gồm 1/3 số tế bào đã nguyên phân 4 lần, nhóm C gồm các tế bào còn lại đã nguyên phân 5 lần, tất cả tạo thành 2480 tế bào con. Hãy xác định số tế bào tham gia nguyên phân.",
                "answer": "<p>Xác định số tế bào tham gia nguyên phân:</p><p>Gọi x là số tế bào tham gia nguyên phân.</p><p>Phương trình: x/4.3<sup>3</sup> + x/3.2<sup>4</sup> + [x - (x/4 + x/3)].2<sup>5</sup> = 2480. Giải ra được x = 120.</p>"
            },
        ],
        level5: [
            {
                question: "<p>TB_CKTBVNP_HSG_001. Một quần thể các tế bào đang phân chia được nhuộm với một loại thuốc nhuộm phát huỳnh quang liên kết đặc hiệu DNA. Hàm lượng DNA của mỗi tế bào riêng rẽ sau đó được xác định và biểu diễn với đơn vị tương quan với mức đơn bội của tế bào (kĩ thuật FACS); và tỉ lệ của các tế bào có hàm lượng DNA khác nhau được tìm thấy trong quần thể được biểu diễn như hình dưới đây.</p><p>a. Từ đồ thị này, hãy cho biết nhóm tế bào nào (A/B/C) đang ở pha S của chu trình tế bào?</p><p>b. Nhóm tế bào nào (A/ B / C) đang ở pha diễn ra với thời gian lâu nhất trong số các pha của chu trình tế bào? Với cả hai ý thuộc câu hỏi này, điền dấu tích vào ô đúng, và dấu gạch chéo vào các ô còn lại.",
                image: "/media/Grade10/2008.png",
                answer: "Tích vào ô aB; bA"
            },


        ],
    },
    // Giảm phân
    saQTGP: {
        level1: [
            {
                "question": "TB_GP_L1_001. Giảm phân là gì?",
                "answer": "Là quá trình phân chia tế bào mầm sinh dục để tạo giao tử."
            },
            {
                "question": "TB_GP_L1_002. Giảm phân gồm mấy lần phân bào?",
                "answer": "Gồm hai lần phân bào liên tiếp: giảm phân I và giảm phân II."
            },
            {
                "question": "TB_GP_L1_003. Trong giảm phân, nhiễm sắc thể nhân đôi bao nhiêu lần?",
                "answer": "Chỉ nhân đôi một lần trước khi bắt đầu giảm phân I."
            },
            {
                "question": "TB_GP_L1_004. Kết quả của giảm phân I là gì?",
                "answer": "Tạo ra 2 tế bào con đơn bội kép (n kép) từ một tế bào 2n."
            },
            {
                "question": "TB_GP_L1_005. Kết quả của giảm phân II là gì?",
                "answer": "Tạo ra 4 tế bào con đơn bội (n) từ 2 tế bào con n kép."
            },

            {
                "question": "TB_GP_L1_006. Trao đổi chéo xảy ra trong giai đoạn nào của giảm phân?",
                "answer": "Xảy ra trong kì đầu của giảm phân I."
            },
            {
                "question": "TB_GP_L1_007. Ở động vật, một tế bào trứng qua giảm phân sẽ tạo ra bao nhiêu tế bào trứng?",
                "answer": "Tạo ra 1 trứng và 3 thể cực bị tiêu biến."
            },
            {
                "question": "TB_GP_L1_008. Các hormone sinh dục có vai trò gì trong giảm phân?",
                "answer": "Điều chỉnh và kích thích quá trình giảm phân."
            },
            {
                "question": "TB_GP_L1_009. Tuổi tác có ảnh hưởng gì đến giảm phân ở người?",
                "answer": "Phụ nữ tuổi càng cao thì giảm phân càng dễ bị rối loạn."
            },
            {
                "question": "TB_GP_L1_010. Quá trình giảm phân giúp duy trì điều gì trong sinh sản hữu tính?",
                "answer": "Giúp duy trì bộ NST 2n đặc trưng của loài."
            },
            {
                "question": "TB_GP_L1_011. Khi hai giao tử kết hợp trong thụ tinh, bộ NST của hợp tử là gì?",
                "answer": "Hợp tử có bộ NST 2n."
            },


            {
                "question": "TB_GP_L1_012. Tại sao giảm phân góp phần tạo ra sự đa dạng ở đời con?",
                "answer": "Vì giảm phân tạo ra biến dị tổ hợp cho đời con."
            },
            {
                "question": "TB_GP_L1_013. Biến dị tổ hợp ở con có nguồn gốc từ đâu?",
                "answer": "Từ sự phân li và trao đổi chéo của các NST trong giảm phân."
            },
            {
                "question": "TB_GP_L1_014. Giảm phân xảy ra ở đâu trong cơ thể động vật?",
                "answer": "Xảy ra trong các cơ quan sinh sản."
            },
            {
                "question": "TB_GP_L1_015. Quá trình giảm phân ở động vật có gì khác so với ở thực vật?",
                "answer": "Ở động vật, giảm phân tạo ra các giao tử, ở thực vật tạo ra các tế bào mầm."
            },

            {
                "question": "TB_GP_L1_016. Tế bào nào không tham gia vào quá trình giảm phân?",
                "answer": "Tế bào sinh dưỡng không tham gia giảm phân."
            },
            {
                "question": "TB_GP_L1_017. Người ta có thể kích thích quá trình giảm phân cho vật nuôi bằng cách nào?",
                "answer": "Tiêm hormone sinh dục để kích thích sinh sản."
            },
            {
                "question": "TB_GP_L1_018. Sự phân li ngẫu nhiên của NST trong giảm phân có tác dụng gì?",
                "answer": "Tạo ra sự đa dạng về di truyền trong thế hệ con cái."
            },

            {
                "question": "TB_GP_L1_019. Giảm phân xảy ra ở tế bào nào trong cơ thể động vật?",
                "answer": "Ở tế bào mầm sinh dục trong cơ quan sinh sản."
            },
            // Thêm các câu hỏi SA Giảm phân level 1 khác...
        ],
        level2: [
            {
                "question": "TB_GP_L2_001. Sự khác nhau về di truyền của các tế bào con trong giảm phân do đâu?",
                "answer": "Do sự phân li ngẫu nhiên của các cặp NST và sự trao đổi chéo."
            },
            {
                "question": "TB_GP_L2_002. Tại sao quá trình giảm phân quan trọng đối với sinh sản hữu tính?",
                "answer": "Vì tạo ra các giao tử với bộ NST giảm một nửa, đảm bảo sự kết hợp trong thụ tinh."
            },
            {
                "question": "TB_GP_L2_003. Lí do tế bào trứng chỉ tạo ra một tế bào trứng lớn là gì?",
                "answer": "Vì tế bào trứng phải chứa đủ nguyên liệu dinh dưỡng cho phôi sau khi thụ tinh."
            },
            {
                "question": "TB_GP_L2_004. Sự trao đổi chéo giúp tạo ra gì trong giảm phân?",
                "answer": "Tạo ra sự kết hợp mới của NST và gene."
            },
            // Thêm các câu hỏi SA Giảm phân level 2...
        ],
        level3: [
            {
                "question": "TB_GP_L3_001. Quá trình giảm phân và thụ tinh đảm bảo điều gì cho loài?",
                "answer": "Đảm bảo duy trì bộ NST ổn định của loài qua các thế hệ."
            },
            {
                "question": "TB_GP_L3_002. Giảm phân có vai trò gì trong tiến hóa và chọn giống?",
                "answer": "Cung cấp nguyên liệu di truyền cho sự tiến hóa và chọn giống."
            },
            {
                "question": "TB_GP_L3_003. Ở ngô có bộ nhiễm sắc thể lưỡng bội 2n = 20, một nhóm tế bào sinh dục của ngô đang thực hiện quá trình giảm phân có tổng số nhiễm sắc thể đơn và kép là 2000. Trong đó, số nhiễm sắc thể kép nhiều hơn số nhiễm sắc thể đơn là 400. Số nhiễm sắc thể ở kì giữa 1, kì sau 1, kì đầu 2 tương ứng tỉ lệ 1 : 3 : 2, các nhiễm sắc thể còn lại ở kì sau 2. Xác định số tế bào ở mỗi kì; Tính tổng số tế bào đơn bội tạo thành qua giảm phân của nhóm tế bào trên và tổng số nhiễm sắc thể của chúng.",
                "answer": "10; 30; 40; 40; 320; 3200."
            },
            {
                "question": "TB_GP_L3_004*. <p>Ở cơ thể đực của một loài gia súc, theo dõi sự phân chia của hai nhóm tế bào: một nhóm tế bào sinh dưỡng và một nhóm tế bào sinh dục ở vùng chín. Tổng số tế bào ban đầu của hai nhóm là 16. Cùng với sự giảm phân tạo tinh trùng của các tế bào sinh dục, các tế bào sinh dưỡng cũng nguyên phân một số đợt bằng nhau. Khi kết thúc quá trình giảm phân của các tế bào sinh dục thì tổng số tế bào của hai nhóm sinh ra là 104 tế bào và tổng số nhiễm sắc thể (NST) đơn mà môi trường nội bào phải cung cấp cho hai quá trình là 4560 NST.</p><p>a) Xác định số lần nguyên phân của các tế bào sinh dưỡng?</p><p>b) Xác định số tế bào ban đầu của mỗi nhóm?</p><p>c) Xác định bộ NST lưỡng bội của loài?</p>",
                "answer": "<p>Đặt: x là số tế bào sinh dưỡng; y là số tế bào sinh dục chín. Ta có:</p><p>x + y = 16x + y = 16x + y = 16.</p><p>Gọi a là số lần nguyên phân (cũng là số lần giảm phân y → 4y).Ta có:</p><p>x.2<sup>a</sup> + 4y = 104</p><p>⇒ x.2<sup>a</sup> - 4x = 40</p><p>⇒ (x.2<sup>a</sup>) : 4 - x = 10 ⇒ (x.2<sup>a</sup> - 2) - x = 10</p><p>⇒ x.(2<sup>a - 2</sup> - 1) = 10 (= 1 x 10 hoặc 2 x 5)</p><p>Vì (2<sup>a - 2</sup> - 1) là số lẻ nên:</p><p>- Nếu 2<sup>a - 2</sup> - 1 = 1 ⇒ a = 3; x = 10.</p><p>- Nếu 2<sup>a - 2</sup> - 1 = 5 ⇒ 2a - 2 = 6 (loại, vì a là số nguyên).</p><p>a) Số lần nguyên phân: a = 3.</p><p>b) Số tế bào ban đầu: x = 10; y = 6.</p><p>c) Số NST lưỡng bội của loài: 2n = 60.</p>"
            },
            // Thêm các câu hỏi SA Giảm phân level 3...
        ],
        level4: [

            {
                "question": "TB_GP_L4_001 [30-4-08]. Ở ruồi giấm có 2n = 8.<br/>a) Một nhóm tế bào sinh dục đang thực hiện quá trình giảm phân có tất cả 128 nhiễm sắc thể (NST) kép.<br/>– Hãy xác định nhóm tế bào này đang ở kì nào?<br/>– Tính số lượng tế bào ở thời điểm tương ứng?<br/>b) Một nhóm tế bào sinh dục khác có tất cả 512 NST đơn, đang phân li về 2 cực tế bào.<br/>– Xác định số lượng tế bào của nhóm.<br/>– Tính số tế bào con khi nhóm trên kết thúc phân bào.<br/>–  Tính số NST trong các tế bào con.<br/>– Nếu đây là các tế bào sinh tinh với hiệu suất thụ tinh là 25 %.Tính số hợp tử được tạo thành.",
                "answer": "a) Nhóm tế bào đang thực hiện quá trình giảm phân ở kì:<br/>- Kì trung gian, kì đầu, kì giữa của giảm phân I.<br/>- Số lượng tế bào: 16 tế bào.<br/>- Kì đầu, kì giữa của giảm phân II.<br/>- Số lượng tế bào: 32 tế bào.<br/>b) Kì sau lần giảm phân II, với số lượng tế bào:<br/>- 64 tế bào.<br/>- Số tế bào con tạo ra: 64 × 2 = 128 tế bào.<br/>- Số NST của:<br/>o	Mỗi tế bào: 4 NST.<br/>o	Các tế bào: 128 × 4 = 512 NST.<br/>- Số tinh trùng tham gia thụ tinh: (128 × 25) : 100 = 32. Số hợp tử tạo thành = số tinh trùng tham gia thụ tinh = 32 hợp tử."
            },
            {
                "question": "TB_GP_L4_002 [30-4-09]. Ở cơ thể đực của một loài gia súc, theo dõi sự phân chia của hai nhóm tế bào: một nhóm tế bào sinh dưỡng và một nhóm tế bào sinh dục ở vùng chín. Tổng số tế bào ban đầu của hai nhóm là 16. Cùng với sự giảm phân tạo tinh trùng của các tế bào sinh dục, các tế bào sinh dưỡng cũng nguyên phân một số đợt bằng nhau. Khi kết thúc quá trình giảm phân của các tế bào sinh dục thì tổng số tế bào của hai nhóm sinh ra là 104 tế bào và tổng số nhiễm sắc thể (NST) đơn mà môi trường nội bào phải cung cấp cho hai quá trình là 4560 NST.<br/>a) Xác định số lần nguyên phân của các tế bào sinh dưỡng?<br/>b) Xác định số tế bào ban đầu của mỗi nhóm?<br/>c) Xác định bộ NST lưỡng bội của loài?",
                "answer": "Đặt: x là số tế bào sinh dưỡng; y là số tế bào sinh dục chín. Ta có:<br/>x + y = 16x + y = 16x + y = 16<br/>Gọi a là số lần nguyên phân (cũng là số lần giảm phân y → 4y). Ta có: <br/>x.2<sup>a</sup> + 4y = 104<br/>⇒ x.2<sup>a</sup> - 4x = 40<br/>⇒ (x.2<sup>a</sup>) : 4 - x = 10<br/>⇒ (x.2<sup>a</sup> - 2) - x = 10<br/>⇒ x.(2<sup>a-2</sup> - 1) = 10 (= 1 x 10 hoặc 2 x 5)<br/>Vì (2<sup>a-2</sup> - 1) là số lẻ nên:<br/>- Nếu 2<sup>a-2</sup> - 1 = 1 ⇒ a = 3; x = 10.<br/>- Nếu 2<sup>a-2</sup> - 1 = 5 ⇒ 2<sup>a-2</sup> = 6 (loại, vì a là số nguyên).<br/>a) Số lần nguyên phân: a = 3.<br/>b) Số tế bào ban đầu: x = 10; y = 6.<br/>c) Số NST lưỡng bội của loài: 2n = 60."
            },
            {
                "question": "TB_GP_L4_003 [30-4-00]. Một nhóm tế bào sinh dục sơ khai có số lần nguyên phân như nhau, qua các giai đoạn phát triển từ vùng sinh sản sang vùng chín đã nhờ môi trường nội bào cung cấp số nguyên liệu để hình thành 1920 nhiễm sắc thể (NST) đơn. Số NST đơn trong 1 giao tử bằng một nửa số NST đơn trong tế bào sinh dục sơ khai ban đầu và bằng 1/4 tổng số tế bào tham gia đợt nguyên phân cuối cùng tại vùng sinh sản. Tổng số giao tử được tạo ra bằng 1/156 tổng số kiểu tổ hợp giao tử có thể có.<br/>a) Xác định bộ NST lưỡng bội (2n) của loài.<br/>b) Số NST đơn mà môi trường nội bào phải cung cấp cho mỗi giai đoạn phát triển của các tế bào sinh dục đã cho là bao nhiêu?<br/>c) Cá thể trên thuộc giới tính nào? (Biết rằng quá trình giảm phân tạo giao tử diễn ra bình thường).",
                "answer": "a) Xác định bộ nhiễm sắc thể (NST) lưỡng bội (2n):<br/>Đặt: x = 2n (bộ NST lưỡng bội); a = x : 2 là số tế bào sinh dục sơ khai ban đầu; k là số lần nguyên phân.<br/>Ta có: x/2 . x . (2<sup>k</sup> - 1) + x/2 . x . 2<sup>k</sup> = 1920.<br/>x/2 = 1/4 . x/2 . (2<sup>k-1</sup>)<br/>Ta tính được: k=3; x = 16; a = 8; 2n = 16.<br/>b) Số NST đơn cần cung cấp cho mỗi giai đoạn:<br/>- Giai đoạn sinh sản (ở vùng sinh sản): 896 NST<br/>- Giai đoạn sinh trưởng (ở vùng sinh trưởng): Tế bào sinh dục tăng kích thước, tích trữ chất dinh dưỡng nên cần số NST = 0.<br/>- Giai đoạn chín (ở vùng chín): Tế bào sinh dục qua giảm phân: 1024 NST<br/>c) Giới tính:<br/>- Số kiểu hợp tử của loài: 2<sup>2n</sup> = 216 = 65536 (kiểu)<br/>- Tổng số giao tử được tạo ra: 65536 : 256 = 256.<br/>- Số tế bào sinh dục (2n) bước vào giảm phân: a. 2<sup>k</sup> = 64.<br/>- Mỗi tế bào sinh dục (2n) qua giảm phân tạo ra số giao tử (n): 256 : 64 = 4 <br/>⇒ 1 tế bào sinh dục (2n) giảm phân → 4 giao tử (n). Vậy cá thể khảo sát là cá thể đực (♂)."
            },
            {
                question: "<p>TB_TTTB_L4_004 [HSGLC2526-1 điểm]. Hình dưới đây mô tả quá trình phân bào bình thường của tế bào loài A và B.</p><p>a) Nêu tên các giai đoạn (từ 1 đến 8) của các tế bào loài A và loài B. Bộ NST lưỡng bội của loài A và B là bao nhiêu?</p><p>b) Một tế bào của loài A nguyên phân liên tiếp 5 lần. Ở kì sau của lần nguyên phân cuối cùng có tổng số bao nhiêu nhiễm sắc thể trong các tế bào? Giải thích.</p>",
                image: "/media/Grade10/cgdgiamphan.png",
                answer: "<p>a) Loài A: (1) Kì giữa GP1; (2) Kì sau GP1; (3) Kì giữa NP; (4) Kì sau NP; 2n = 4.</p><p>. Loài B: (1) Kì giữa GP2; (2) Kì sau GP1; (3) Kì giữa NP; (4)	Kì sau GP2; 2n = 6. </p><p>b) Lần NP cuối cùng là lần thứ 5. Sau 4 lần NP, số TB con là 24 = 16 tế bào. Các TB này tiến hành NP lần thứ 5. Ở kỳ sau, số NST đơn là 4n x 16 tế bào = 8 x 16 = 128 NST đơn.</p>"
            },
            {
                question: "<p>TB_TTTB_L4_005 [Cum2324]. Sơ đồ hình sau mô tả sự biến động hàm lượng DNA trong tế bào qua các lần phân chia và qua các kì phân bào.</p><p>a. Sơ đồ trên mô tả quá trình phân bào ở tế bào sinh dưỡng hay tế bào sinh dục? Giải thích.</p><p>b. Biết rằng trong mỗi tế bào ở giai đoạn i có chứa 4 nhiễm sắc thể đơn. Em hãy cho biết số lượng nhiễm sắc thể trong các giai đoạn từ a đến h. Giải thích.</p>",
                image: "/media/Grade10/hldna.png",
                answer: "<p>a. Sơ đồ mô tả quá trình phân bào ở tế bào sinh dục. Ở lần phân chia cuối cùng, tạo ra tế bào có hàm lượng DNA giảm còn một nửa so với tế bào ban đầu, tương ứng với quá trình giảm phân.</p><p>b. Nếu ở giai đoạn i có 4 NST trong mỗi tế bào thì:</p><p>+) Các giai đoạn a, c, e có 8 NST đơn; </p><p>+) Các giai đoạn b, d có 8 NST kép hoặc 16 NST đơn;</p><p>+) Từ e, g, h, i thuộc giảm phân nên giai đoạn g có 8 NST kép, h có 4 NST kép hoặc 8 NST đơn.</p>"
            },
        ],
        level5: [
            {
                question: "TB_TTTB_KTTT_001. ...",

                answer: "..."
            },


        ],
    },
    // Công nghệ tế bào
    saCNTB: {
        level1: [
            {
                "question": "TB_CNTB_L1_001. Công nghệ tế bào động vật là gì?",
                "answer": "Nuôi cấy tế bào động vật trong môi trường nhân tạo để nghiên cứu và ứng dụng."
            },
            {
                "question": "TB_CNTB_L1_002. Nguyên lí của công nghệ tế bào động vật là gì?",
                "answer": "Nuôi cấy tế bào gốc trong môi trường thích hợp, giúp chúng phân chia và biệt hóa thành các tế bào khác."
            },
            {
                "question": "TB_CNTB_L1_003. Tế bào gốc là gì?",
                "answer": "Là tế bào có khả năng phân chia và biệt hóa thành các tế bào khác."
            },
            {
                "question": "TB_CNTB_L1_004. Tế bào gốc phôi có đặc điểm gì?",
                "answer": "Là tế bào gốc vạn năng, có thể biệt hóa thành mọi loại tế bào của cơ thể."
            },
            {
                "question": "TB_CNTB_L1_005. Tế bào gốc trưởng thành có khả năng gì?",
                "answer": "Là tế bào gốc đa tiềm năng, chỉ biệt hóa thành một số loại tế bào nhất định."
            },
            {
                "question": "TB_CNTB_L1_006. Tế bào biệt hóa có đặc điểm gì?",
                "answer": "Là tế bào không còn khả năng phân chia và tạo thành các tế bào khác."
            },
            {
                "question": "TB_CNTB_L1_007. Nhân bản vô tính là gì?",
                "answer": "Tạo ra các con vật giống hệt nhau về kiểu gene mà không cần sinh sản hữu tính."
            },

            {
                "question": "TB_CNTB_L1_008. Thành công nổi bật nhất trong công nghệ nhân bản vô tính là gì?",
                "answer": "Nhân bản thành công con cừu Dolly năm 1996."
            },
            {
                "question": "TB_CNTB_L1_009. Liệu pháp tế bào gốc là gì?",
                "answer": "Chữa bệnh bằng cách truyền tế bào gốc vào cơ thể để thay thế tế bào bị hỏng."
            },
            {
                "question": "TB_CNTB_L1_010. Ưu điểm của liệu pháp tế bào gốc là gì?",
                "answer": "Cơ thể không loại thải tế bào ghép, và tế bào gốc có thể lấy từ mô người trưởng thành."
            },
            {
                "question": "TB_CNTB_L1_011. Liệu pháp gene là gì?",
                "answer": "Là phương pháp chữa bệnh di truyền bằng cách thay thế gene bệnh bằng gene lành."
            },
            {
                "question": "TB_CNTB_L1_012. Quy trình liệu pháp gene bao gồm các bước nào?",
                "answer": "Nhân nuôi tế bào, chỉnh sửa gene, sàng lọc và truyền tế bào vào cơ thể bệnh nhân."
            },

            {
                "question": "TB_CNTB_L1_013. Công nghệ tế bào thực vật là gì?",
                "answer": "Nuôi cấy tế bào và mô trong điều kiện vô trùng để tạo ra cây giống nhau về kiểu gene."
            },
            {
                "question": "TB_CNTB_L1_014. Cơ sở khoa học của công nghệ tế bào thực vật là gì?",
                "answer": "Dùng môi trường dinh dưỡng và hormone thích hợp để nuôi cấy tế bào thực vật."
            },

            {
                "question": "TB_CNTB_L1_015. Lai tế bào sinh dưỡng là gì?",
                "answer": "Là phương pháp kết hợp tế bào trần để tạo tế bào lai giữa các loài khác nhau."
            },
            {
                "question": "TB_CNTB_L1_016. Quy trình lai tế bào sinh dưỡng bao gồm các bước nào?",
                "answer": "Tạo tế bào trần, kết hợp chúng để tạo tế bào lai, rồi nuôi cấy để tạo giống cây lai."
            },

            {
                "question": "TB_CNTB_L1_017. Mục đích của công nghệ tế bào động vật là gì?",
                "answer": "Tạo ra lượng lớn tế bào để nghiên cứu và ứng dụng thực tiễn."
            },


            {
                "question": "TB_CNTB_L1_018. Lai tế bào sinh dưỡng có thể tạo ra giống cây có đặc điểm gì?",
                "answer": "Giống cây lai mang đặc điểm của hai loài khác nhau."
            },

            // Thêm các câu hỏi SA Công nghệ tế bào level 1 khác...
        ],
        level2: [
            {
                "question": "TB_CNTB_L2_001. Tại sao tế bào gốc được gọi là tế bào vạn năng?",
                "answer": "Vì tế bào gốc có thể phát triển thành mọi loại tế bào của cơ thể."
            },
            {
                "question": "TB_CNTB_L2_002. Tại sao công nghệ tế bào thực vật lại quan trọng?",
                "answer": "Nó giúp tạo ra giống cây trồng mới và nâng cao chất lượng cây trồng."
            },
            // Thêm các câu hỏi SA Công nghệ tế bào level 2...
        ],
        level3: [
            {
                "question": "TB_CNTB_L3_001. Ứng dụng của nhân bản vô tính là gì?",
                "answer": "Tạo ra các cá thể có kiểu gene ưu việt và tăng số lượng loài nguy cơ tuyệt chủng."
            },
            {
                "question": "TB_CNTB_L3_002. Công nghệ nhân bản vô tính có thể giúp gì trong bảo tồn loài?",
                "answer": "Giúp nhân giống các loài động vật có nguy cơ tuyệt chủng."
            },
            {
                "question": "TB_CNTB_L3_003. Ứng dụng của nuôi cấy hạt phấn hoặc noãn chưa thụ tinh là gì?",
                "answer": "Tạo cây có kiểu gene đồng hợp tử, phục vụ cho công tác tạo giống cây trồng."
            },
            {
                "question": "TB_CNTB_L3_004. Ứng dụng của nuôi cấy mô tế bào là gì?",
                "answer": "Nhân nhanh cây quý hiếm, cây kháng bệnh, và tạo cây chuyển gene."
            },
            {
                "question": "TB_CNTB_L3_005. Liệu pháp gene chỉ áp dụng cho bệnh gì?",
                "answer": "Chỉ áp dụng cho bệnh di truyền do lỗi ở một gene cụ thể."
            },
            // Thêm các câu hỏi SA Công nghệ tế bào level 3...
        ],
        level4: [
            {
                "question": "...",
                "answer": "..."
            },
        ],
        level5: [
            {
                question: "TB_CNTB_KTTT_001. ...",

                answer: "..."
            },


        ],
    },
    // Đa dạng và phương pháp nghiên cứu VSV

    saDDPPNCVSV: {
        level1: [
            {
                question: "TB_ĐDVCPPNCVSV_L1_001. Có bao nhiêu phát biểu sau đây là <em>đúng</em> về đặc điểm của vi sinh vật? <br/>(1) Vi sinh vật là những sinh vật có kích thước nhỏ. <br/>(2) Tất cả vi sinh vật đều có cấu trúc đơn bào. <br/>(3) Vi sinh vật chỉ tồn tại được trong cơ thể sinh vật. <br/>(4) Vi sinh vật có khả năng sinh trưởng rất nhanh nhưng sinh sản chậm.",
                answer: "1"
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L1_002. Vi sinh vật được phân loại thành bao nhiêu nhóm?",
                "answer": "2 (vi sinh vật nhân sơ và vi sinh vật nhân thực)."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L1_003. Trong các nhóm vi sinh vật sau: Vi khuẩn Nitrate hóa; vi khuẩn lam; trùng roi; vi khuẩn oxy hóa hydrogen.có bao nhiêu nhóm có hình thức dinh dưỡng hóa tự dưỡng?",
                "answer": "3."
            },

        ],
        level2: [
            {
                "question": "TB_ĐDVCPPNCVSV_L2_001. ..",
                "answer": "..."
            },


            // Thêm các câu hỏi SA Đa dạng và phương pháp nghiên cứu VSV level 2...
        ],
        level3: [
            {
                "question": "TB_ĐDVCPPNCVSV_L3_001. ...",
                "answer": "..."
            },
            // Thêm các câu hỏi SA Đa dạng và phương pháp nghiên cứu VSV level 3...
        ],
        level4: [
            {
                "question": "<p>TB_ĐDVCPPNCVSV_L4_001. Một học sinh khi làm thí nghiệm lên men lactic dựa trên ứng dụng về hoạt động của vi khuẩn <em>Lactobacillus</em>. Khi tra cứu về vi khuẩn trên, học sinh nhận thấy chúng có các đặc điểm sau:</p><p>- Thuộc nhóm vi khuẩn Gram dương.</p><p>- Sinh enzyme catalase.</p><p>- Đa khuyết dưỡng đối với nhiều amino acid: folic, riboflavin, pirodoxine.</p><p>Với mẫu vi khuẩn <em>Lactobacillus</em> sẵn có, em hãy trình bày phương án thực hiện các thí nghiệm để chứng minh vi khuẩn <em>Lactobacillus</em> có các đặc điểm trên.</p>",
                "answer": "<p>Vi khuẩn Gram (+): Dùng phương pháp nhuộm Gram là phương pháp nhuộm kép với thuốc nhuộm tím (gentian) và thuốc nhuộm màu đỏ (fushin). Vi khuẩn Gram (+) bắt màu thuốc nhuộm màu tím.</p><p>Sinh catalase: Nhỏ nước oxygen già (H₂O₂) lên bề mặt nuôi cấy vi khuẩn → thấy có bọt khí xuất hiện → vi khuẩn sinh enzyme catalase.</p><p>Đa khuyết dưỡng với nhiều acid amin: cấy vi khuẩn <em>Lactobacillus</em> vào 3 môi trường sau:</p><p>(I) Môi trường cơ sở + folic (hoặc riboflavin hoặc pirodoxine).</p><p>(II) Môi trường cơ sở + folic + riboflavin (hoặc folic + pirodoxine hoặc riboflavin + pirodoxine).</p><p>(III) Môi trường cơ sở + folic + riboflavin + pirodoxine.</p><p>→ Vi khuẩn chỉ hình thành khuẩn lạc trên môi trường III → chúng khuyết dưỡng về cả 3 loại amino acid trên.</p>"
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_002. Vi sinh vật là gì?",
                "answer": "Những sinh vật có kích thước nhỏ bé, thường chỉ quan sát được dưới kính hiển vi."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_003. Đặc điểm chung của vi sinh vật là gì?",
                "answer": "Kích thước nhỏ, đơn bào, tốc độ chuyển hóa vật chất nhanh, số lượng lớn, phân bố rộng."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_004. Vi sinh vật có thể sử dụng những nguồn nào để cung cấp năng lượng và carbon?",
                "answer": "Quang dị dưỡng, hóa dị dưỡng, quang tự dưỡng và hóa tự dưỡng."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_005. Quang dị dưỡng là kiểu dinh dưỡng như thế nào?",
                "answer": "Sử dụng ánh sáng làm nguồn năng lượng và các hợp chất hữu cơ làm nguồn carbon."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_006. Hóa dị dưỡng là kiểu dinh dưỡng như thế nào?",
                "answer": "Sử dụng các hợp chất hóa học làm nguồn năng lượng và các hợp chất hữu cơ làm nguồn carbon."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_007. Phương pháp quan sát vi sinh vật dùng để nghiên cứu vấn đề nào?",
                "answer": "Để nghiên cứu hình thái, kích thước và cấu tạo tế bào của vi sinh vật."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_008. Để quan sát vi sinh vật, cần sử dụng dụng cụ gì?",
                "answer": "Cần sử dụng kính hiển vi quang học hoặc kính hiển vi điện tử."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_009. Phương pháp phân lập vi sinh vật có mục đích gì?",
                "answer": "Để thu nhận vi sinh vật ở dạng thuần khiết, không lẫn với vi sinh vật khác."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_010. Quy trình phân lập vi sinh vật như thế nào?",
                "answer": "Mẫu vật pha loãng trong nước tiệt trùng, rồi phết lên bề mặt thạch và nuôi cấy."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_011. Khuẩn lạc là gì?",
                "answer": "Tập hợp các tế bào vi sinh vật sinh ra từ một tế bào ban đầu."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_012. Khuẩn lạc vi khuẩn có đặc điểm gì?",
                "answer": "Thường nhầy ướt, bề mặt dẹt và có nhiều màu sắc."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_013. So sánh nấm men và vi khuẩn.",
                "answer": "<p>Giống nhau:</p><p> Hầu hết ở dạng đơn bào; Tế bào đa dạng, có thành tế bào; Sinh sản vô tính bằng phân cắt tế bào; Sinh sản hữu tính bằng tiếp hợp.</p><p>Khác nhau: </p><p>+ Nấm men có dạng đơn bào hoặc đa bào, nhân thực, có nhiều bào quan, không có vỏ nhầy, sống dị dưỡng, sinh sản vô tính bằng nảy chồi.</p><p>+ Vi khuẩn có dạng đơn bào, nhân sơ, có ít bào quan, có vỏ nhầy, sống tự dưỡng hoặc dị dưỡng, không sinh sản vô tính bằng nảy chồi.</p>"
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_014. Khi quan sát khuẩn lạc, có thể sử dụng đặc điểm nào để phân biệt vi sinh vật?",
                "answer": "Có thể dựa vào hình dạng, màu sắc và độ nhầy của khuẩn lạc."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_015. Làm thế nào để tạo môi trường nuôi cấy vi sinh vật?",
                "answer": "Môi trường cần tiệt trùng và chứa đầy đủ chất dinh dưỡng cho vi sinh vật phát triển."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_016. Môi trường thạch dùng trong phân lập vi sinh vật có đặc điểm gì?",
                "answer": "Dạng đặc, cho phép vi sinh vật phát triển thành khuẩn lạc riêng biệt."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_017. Phương pháp nuôi cấy vi sinh vật giúp gì trong nghiên cứu?",
                "answer": "Giúp quan sát và nghiên cứu sự phát triển của vi sinh vật trong điều kiện kiểm soát."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_018. Phương pháp phân lập có thể giúp tách biệt những vi sinh vật nào?",
                "answer": "Giúp tách biệt các vi sinh vật khác nhau dựa trên đặc điểm khuẩn lạc."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_019. Vi sinh vật có thể tạo ra những hợp chất gì?",
                "answer": "Các hợp chất hữu cơ, chất kháng sinh và nhiều sản phẩm sinh học khác."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_020. Nấm men tạo khuẩn lạc có hình dạng như thế nào?",
                "answer": "Khuẩn lạc thường tròn, khô và lồi ở trung tâm."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_021. Khuẩn lạc nấm mốc có đặc điểm gì?",
                "answer": "Khuẩn lạc lan rộng, có màu sắc đa dạng như trắng, vàng, đen, xanh."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_022. Quang tự dưỡng là kiểu dinh dưỡng như thế nào?",
                "answer": "Sử dụng ánh sáng làm nguồn năng lượng và CO₂ làm nguồn carbon."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_023. Hóa tự dưỡng là kiểu dinh dưỡng như thế nào?",
                "answer": "Sử dụng các hợp chất hóa học làm nguồn năng lượng và CO₂ làm nguồn carbon."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_024. Tại sao phương pháp phân lập vi sinh vật rất quan trọng?",
                "answer": "Giúp thu nhận vi sinh vật thuần khiết, giúp nghiên cứu đặc tính của từng loại."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_025. Trong hệ thống phân loại 5 giới, vi sinh vật được xếp vào giới nào? Cơ sở của sự sắp xếp đó?",
                "answer": "VSV được xếp vào 3 giới: khởi sinh, nguyên sinh, nấm. Còn virus không được xếp vào giới nào.	Cơ sở xắp xếp: Dựa vào cấu trúc tế bào, phương thức trao đổi chất, ...  Giới khởi sinh: VK, VK cổ. Có tế bào nhân sơ, thành tế bào peptidoglucan, đơn bào, tự dưỡng, dị dưỡng. Giới nguyên sinh: ĐV đơn bào, tảo, nấm nhầy. Có tế bào nhân thực, đơn bào hoặc đa bào, thành cellulose hoặc không có thành, tự dưỡng, dị dưỡng. Giới nấm: Nấm, TB nhân thực, thành có chitin, đơn bào hoặc đa bào, dị dưỡng hoại sinh. Virus: chưa có cấu trúc tế bào."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_026. Tại sao vi sinh vật có thể sống ở nhiều nơi trên Trái Đất?",
                "answer": "Vì chúng có khả năng thích nghi với nhiều môi trường sống khác nhau."
            },
            {
                "question": "TB_ĐDVCPPNCVSV_L4_027 [30-4-00]. Căn cứ vào đặc điểm trao đổi chất, vi sinh vật được chia thành những nhóm nào? Nêu ví dụ minh họa ở mỗi nhóm. Điểm khác biệt cơ bản giữa các nhóm.",
                "answer": "<p>Phân nhóm vi sinh vật:</p><p>- Nhóm vi sinh vật tự dưỡng: Quang tổng hợp và hóa tổng hợp.</p><p>Nguồn carbon vô cơ; nguồn năng lượng từ ánh sáng hoặc các phản ứng hóa học.</p><p>- Nhóm vi sinh vật dị dưỡng lấy nguồn carbon hữu cơ. </p><p>Căn cứ nguồn O₂ chia ra vi sinh vật hiếu khí và vi sinh vật kị khí.</p><p>Căn cứ phương thức dinh dưỡng chia ra: hoại sinh, kí sinh, cộng sinh.</p>"
            },

        ],
        level5: [
            {
                question: "TB_ĐDVCPPNCVSV_KTTT_001. ...",

                answer: "..."
            },


        ],
    },
    // Sinh trưởng và sinh sản ở VSV

    saSTSSVSV: {
        level1: [
            {
                question: "TB_STVSSOVSV_L1_001. Đồ thị mô tả tốc độ sinh trưởng của ba loài vi sinh vật, loài số mấy là loài ưa acid?",
                image: "/media/Grade10/vsvuaacid.png",
                answer: "1"
            },

        ],
        level2: [
            {
                question: "TB_STVSSOVSV_L2_001. Quan sát hình ảnh và cho biết hình số mấy mô tả đúng đường cong sinh trưởng của quần thể vi khuẩn trong nuôi cấy liên tục?",
                image: "/media/Grade10/dothicgdst.png",
                answer: "3"
            },


        ],
        level3: [
            {
                "question": "TB_STVSSOVSV_L3_001. Ở một loài vi khuẩn, nếu bắt đầu nuôi 1300 tế bào thì sau 3 giờ, lượng tế bào đạt được là 10400 tế bào. Thời gian thế hệ của loài vi khuẩn này là bao nhiêu phút?",
                "answer": "60."
            },
            {
                "question": "TB_STVSSOVSV_L3_002. Vi khuẩn <em>Eschirichia coli<em/> nuôi cấy trong điều kiện thích hợp thì cứ 20 phút sẽ phân chia một lần. Sau khi được nuôi cấy trong 3 giờ, từ một nhóm vi khuẩn ban đầu đã tạo ra 3584 vi khuẩn ở thế hệ cuối cùng. Hỏi số lượng vi khuẩn ban đầu là bao nhiêu?",
                "answer": "7."
            },
            // Thêm các câu hỏi SA Sinh trưởng và sinh sản ở VSV level 3...
        ],
        level4: [
            {
                "question": "TB_STVSSOVSV_L4_001. Nuôi cấy vi khuẩn E.coli trong môi trường với nguồn cung cấp carbon là glucose và sorbitol, theo dõi sự sinh trưởng và vẽ lại được đồ thị như sau. Giải thích quá trình sinh trưởng của quần thể vi khuẩn.",
                image: "/media/Grade10/sinhtruongkep.png",
                "answer": "<p>Đây là hiện tượng sinh trưởng kép xảy ra trong môi trường nuôi cấy có 2 loại cơ chất (2 loại chất cho carbon).</p><p>Đồ thị có 2 pha tiềm phát, 2 pha lũy thừa, kết thúc pha lũy thừa thứ nhất, tế bào lại mở đầu pha tiềm phát thứ 2 rồi tiếp đến pha lũy thừa thứ hai.</p><p>Khi sinh trưởng vi khuẩn dùng hóa nguồn carbon dễ phân giải trước (glucose).</p><p>Sau khi nguồn carbon thứ nhất đã cạn thì nguồn carbon thứ 2 (sorbitol) mới được cảm ứng để tổng hợp enzyme cần cho việc chuyển hóa nó.</p>"
            },
            {
                "question": "<p>TB_STVSSOVSV_L4_002. Trong môi trường tiêu chuẩn ở pH = 7.0, nhiệt độ 35°C và kị khí hoàn toàn, có hai mê nuôi cấy vi khuẩn trong đó một mẻ nuôi cấy có chứa hai hợp chất hữu cơ giàu năng lượng (môi trường A) và mẻ còn lại chứa một loại hợp chất hữu cơ đồng nhất (môi trường B), người ta nuôi cấy riêng hai loài vi khuẩn <em>Lactobacillus bulgaricus</em> và <em>Streptococcus votrovorus</em> (mật độ ban đầu là 3,2.10⁵ tế bào/mL) thành hai mẻ ở hai môi trường khác nhau. Đồ thị biểu diễn sự sinh trưởng và sự biến đổi nồng độ các chất trong môi trường nuôi cấy của hai loài vi khuẩn trên được biểu diễn ở hình 1 và hình 2.</p><p>a. Giải thích đường cong sinh trưởng của hai loài vi khuẩn và xác định mỗi loài vi khuẩn được nuôi cấy ở môi trường nào.</p><p>b. Dựa vào sản phẩm chuyển hoá, hãy xác định <em>Lactobacillus bulgaricus</em> và <em>Streptocuccus votrovorus</em> là vi khuẩn gì?</p>",
                image: "/media/Grade10/lacticdhdh.png",
                "answer": "<p>a. - <em>Lactobacillus bulgaricus</em>: Đường cong sinh trưởng kép gồm 2 pha lag và 2 pha log, xảy ra trong điều kiện môi trường có hơn hợp 2 loại hợp chất carbon khác nhau → môi trường A (chứa hai loại hợp chất hữu cơ giàu năng lượng) tương ứng với môi trường nuôi cấy <em>Lactobacillus bulgaricus</em>.</p><p>- <em>Streptocuccus votrovorus</em>: Đường cong sinh trưởng thêm, có thêm một đoạn cong nhỏ sau pha suy vong do ở giai đoạn này một số vi khuẩn sống sót và tiếp tục sinh trưởng nhờ các chất dinh dưỡng được giải phóng ra từ quá trình tự phân → tương ứng với môi trường B.</p><p>b. Dựa vào đồ thị:</p><p>- <em>Lactobacillus bulgaricus</em> trong suốt quá trình sinh trưởng chỉ tạo ra lactic acid (hàm lượng ethanol không thay đổi còn lượng lactic acid tăng mạnh) → vi khuẩn lên men lactic đồng hình.</p><p>- <em>Streptocuccus votrovorus</em> trong quá trình sinh trưởng ngoài tạo ra lactic acid còn tạo ra cả ethanol (hàm lượng lactic acid nhỏ hơn 50% so với lượng lactic acid mà <em>Lactobacillus bulgaricus</em> tạo ra) → vi khuẩn lên men lactic dị hình.</p>"
            },
            {
                "question": "TB_STVSSOVSV_L4_003. Quá trình tổng hợp ở vi sinh vật là gì?",
                "answer": "Quá trình vi sinh vật sử dụng năng lượng để tổng hợp các phân tử hữu cơ phức tạp từ các phân tử đơn giản."
            },
            {
                "question": "TB_STVSSOVSV_L4_004. Vi sinh vật tổng hợp những chất nào trong quá trình sinh tổng hợp?",
                "answer": "Vi sinh vật tổng hợp carbohydrate, protein, lipid và nucleic acid."
            },
            {
                "question": "TB_STVSSOVSV_L4_005. Tổng hợp carbohydrate ở vi sinh vật diễn ra như thế nào?",
                "answer": "Vi sinh vật tổng hợp từ các đường đơn, chủ yếu qua quang hợp hoặc hóa tổng hợp."
            },
            {
                "question": "TB_STVSSOVSV_L4_006. Quá trình tổng hợp protein ở vi sinh vật như thế nào?",
                "answer": "Vi sinh vật tổng hợp protein từ amino acid thông qua quá trình tổng hợp protein."
            },
            {
                "question": "TB_STVSSOVSV_L4_007. Lipid được tổng hợp như thế nào ở vi sinh vật?",
                "answer": "Vi sinh vật tổng hợp lipid từ glycerol và acid béo."
            },
            {
                "question": "TB_STVSSOVSV_L4_008. Tổng hợp nucleic acid ở vi sinh vật diễn ra như thế nào?",
                "answer": "Nucleic acid được tổng hợp từ nucleotide, gồm đường 5 carbon và các acid amin."
            },
            {
                "question": "TB_STVSSOVSV_L4_009. Phân giải ở vi sinh vật là gì?",
                "answer": "Là quá trình chuyển đổi chất hữu cơ phức tạp thành các chất đơn giản."
            },
            {
                "question": "TB_STVSSOVSV_L4_010. Vai trò của quá trình phân giải trong vi sinh vật là gì?",
                "answer": "Quá trình phân giải giúp cung cấp nguyên liệu và năng lượng cho vi sinh vật."
            },
            {
                "question": "TB_STVSSOVSV_L4_011. Các vi sinh vật sử dụng chất nào để phân giải chất hữu cơ phức tạp?",
                "answer": "Vi sinh vật tiết enzyme ngoại bào để phân giải các chất hữu cơ phức tạp."
            },
            {
                "question": "TB_STVSSOVSV_L4_012. Sinh trưởng của quần thể vi sinh vật là gì?",
                "answer": "Là sự tăng trưởng về số lượng tế bào trong quần thể."
            },
            {
                "question": "TB_STVSSOVSV_L4_013. Thời gian thế hệ là gì?",
                "answer": "Là thời gian để một tế bào phân chia và số lượng tế bào tăng gấp đôi."
            },
            {
                "question": "TB_STVSSOVSV_L4_014. Quá trình sinh trưởng của quần thể vi sinh vật trong môi trường nuôi cấy không liên tục diễn ra như thế nào?",
                "answer": "Có 4 pha: tiềm phát, lũy thừa, cân bằng và suy vong."
            },
            {
                "question": "TB_STVSSOVSV_L4_015. Điều kiện trong môi trường nuôi cấy liên tục là gì?",
                "answer": "Phải bổ sung chất dinh dưỡng và loại bỏ sản phẩm trao đổi chất."
            },
            {
                "question": "TB_STVSSOVSV_L4_016. Vi sinh vật sinh trưởng trong môi trường nuôi cấy liên tục có đặc điểm gì?",
                "answer": "Duy trì sự cân bằng và không có pha suy vong."
            },
            {
                "question": "TB_STVSSOVSV_L4_017. Vi sinh vật sinh sản như thế nào?",
                "answer": "Vi sinh vật sinh sản bằng các phương thức phân đôi, bào tử và nảy chồi."
            },
            {
                "question": "TB_STVSSOVSV_L4_018. Phân đôi là gì?",
                "answer": "Tế bào mẹ phân chia thành hai tế bào con giống hệt nhau."
            },
            {
                "question": "TB_STVSSOVSV_L4_019. Nấm sinh sản bằng bào tử như thế nào?",
                "answer": "Nấm sinh sản bằng bào tử đính, bào tử tiếp hợp hoặc ngoại bào tử."
            },
            {
                "question": "TB_STVSSOVSV_L4_020. Sinh sản vô tính có ưu điểm gì?",
                "answer": "Giúp vi sinh vật sinh trưởng nhanh và duy trì đặc tính di truyền ổn định."
            },
            {
                "question": "TB_STVSSOVSV_L4_021. Vi sinh vật nào sinh sản bằng ngoại bào tử?",
                "answer": "Xạ khuẩn."
            },
            {
                "question": "TB_STVSSOVSV_L4_022. Quá trình tiếp hợp ở vi sinh vật có mục đích gì?",
                "answer": "Giúp trao đổi vật chất di truyền giữa các vi sinh vật, tạo ra sự đa dạng di truyền."
            },
            {
                "question": "TB_STVSSOVSV_L4_023. Sinh sản bằng bào tử có tác dụng gì đối với vi sinh vật?",
                "answer": "Giúp vi sinh vật duy trì sự sống trong môi trường khắc nghiệt."
            },
            {
                "question": "TB_STVSSOVSV_L4_024. Bào tử nội ở vi khuẩn có chức năng gì?",
                "answer": "Giúp vi khuẩn sống tiềm sinh khi gặp điều kiện môi trường bất lợi."
            },
            {
                "question": "TB_STVSSOVSV_L4_025. Nảy chồi là gì?",
                "answer": "Một cá thể con hình thành từ cá thể mẹ."
            },
            {
                question: "TB_STVSSOVSV_L4_026. Phân biệt bào tử sinh sản vô tính với bào tử sinh sản hữu tính của sinh vật nhân thực.",

                answer: "Bào tử vô tính: phân cắt phần đỉnh khí sinh theo cơ chế nguyên phân tạo  thành một chuỗi bào tử 2n, bào tử phát tán đến cơ chất thuận lợi ,nảy mầm và phát triển thành cơ thể mới. Đại diện: xạ khuẩn, nấm mốc. Bào tử hữu tính: cơ thể mẹ giảm phân hình thành các bào tử đơn bội, có sự khác nhau về giới tính.Các bào tử khác giới kết hợp với nhau tạo thành tế bào lưỡng bội, phát triển thành cơ thể mới.Đại diện: tảo lục, tảo mắt, trùng giầy."
            },
            {
                "question": "TB_STVSSOVSV_L4_027. Quá trình phân giải protein có ứng dụng gì?",
                "answer": "Ứng dụng trong sản xuất nước mắm, nước tương, và acid hữu cơ."
            },
            {
                "question": "TB_STVSSOVSV_L4_028. Nuôi cấy liên tục có ứng dụng gì trong sản xuất?",
                "answer": "Sản xuất sinh khối, vitamin, enzyme và chất kháng sinh."
            },

        ],
        level5: [
            {
                question: "TB_STVSSOVSV_KTTT_001. ...",

                answer: "..."
            },


        ],
    },
    // Vai trò và ứng dụng của VSV

    saVTUDVSV: {
        level1: [

            {
                "question": "TB_VTƯDVSV_L1_001. ...",
                "answer": "..."
            },



            // Thêm các câu hỏi SA Vai trò và ứng dụng của VSV level 1 khác...
        ],
        level2: [
            {
                "question": "TB_VTƯDVSV_L1_001. ...",
                "answer": "..."
            },




            // Thêm các câu hỏi SA Vai trò và ứng dụng của VSV level 2...
        ],
        level3: [
            {
                "question": "TB_VTƯDVSV_L1_001. ...",
                "answer": "..."
            },

            // Thêm các câu hỏi SA Vai trò và ứng dụng của VSV level 3...
        ],
        level4: [
            {
                "question": "TB_VTƯDVSV_L4_001. Trình bày các cơ chế tác động của penicillin lên vi khuẩn. Tại sao vi khuẩn có thể biến đổi chống được penicillin?",
                "answer": "Các cơ chế tác động của penicillin lên vi khuẩn:<br/>Ức chế tổng hợp thành tế bào (peptidoglycan).<br/>Phá hủy màng sinh chất.<br/>Ức chế nhân đôi DNA, phiên mã, dịch mã.<br/>Vi khuẩn (VK) có thể biến đổi chống được penicillin vì:<br/>Nhiều VK mang gene kháng kháng sinh mã hóa enzyme penicillinase cắt vòng beta-lactam của penicillin và bất hoạt chất kháng sinh này."
            },
            {
                "question": "TB_VTƯDVSV_L4_002. Vi sinh vật có ảnh hưởng thế nào đến sự phát triển của cây trồng?",
                "answer": "Phân giải mùn, chất hữu cơ và cung cấp chất dinh dưỡng cho cây trồng."
            },


            {
                "question": "TB_VTƯDVSV_L4_003. Phổ sinh thái của vi sinh vật có nghĩa là gì?",
                "answer": "Vi sinh vật có khả năng sống trong nhiều môi trường khác nhau, với nhu cầu dinh dưỡng đa dạng."
            },


            {
                "question": "TB_VTƯDVSV_L4_004. Triển vọng của công nghệ vi sinh vật trong tương lai là gì?",
                "answer": "Kết hợp với công nghệ nano, trí tuệ nhân tạo, công nghệ vi sinh vật."
            },
            {
                question: "<p>TB_VTƯDVSV_L4_005. Trong các hiện tượng sau, có bao nhiêu hiện tượng thể hiện lợi ích của vi sinh vật đối với đời sống con người? </p><p>(1) muối chua rau cải để bảo quản rau cải trong thời gian lâu hơn.</p><p>(2) quần áo bị mốc đen.</p><p>(3) thực phẩm bị mốc, thối.</p><p>(4) biofilm bám trên các bề mặt thiết bị công nghiệp, đồ dùng sản xuất, ống nước,… làm tắc nghẽn đường ống, cản trở hoạt động sản xuất.</p><p>(5) nước thải bị mất mùi khi qua các bể xử lí vi sinh.</p><p>(6) vi khuẩn Helicobacter pylori gây viêm loét dạ dày.</p><p>(7) sử dụng vi khuẩn phân hủy dầu để xử lí sự cố tràn dầu trên biển.</p>",
                answer: "3"
            },
            {
                "question": "TB_VTƯDVSV_L4_006. Tại sao vi sinh vật có sự đa dạng di truyền lớn?",
                "answer": "Vi sinh vật có khả năng đột biến nhanh và tái tổ hợp di truyền, dẫn đến sự đa dạng lớn."
            },
            {
                "question": "TB_VTƯDVSV_L4_007. Vì sao vi sinh vật có khả năng tổng hợp và phân giải các chất nhanh?",
                "answer": "Vi sinh vật có tốc độ trao đổi chất và sinh trưởng cao, giúp tạo ra sản phẩm nhanh chóng."
            },
            {
                "question": "TB_VTƯDVSV_L4_008. Vi sinh vật có vai trò gì trong vòng tuần hoàn vật chất?",
                "answer": "Phân giải chất thải và xác vi sinh vật thành chất khoáng, giúp làm giàu dinh dưỡng cho đất."
            },
            {
                "question": "TB_VTƯDVSV_L4_009. Vi sinh vật tự dưỡng có vai trò gì trong tự nhiên?",
                "answer": "Tạo ra O₂ và chất dinh dưỡng cho sinh vật dị dưỡng."
            },
            {
                "question": "TB_VTƯDVSV_L4_010. Vi sinh vật có tác dụng gì đối với sự chuyển hóa chất trong đất?",
                "answer": "Phân giải chất hữu cơ thành khoáng chất, duy trì vòng tuần hoàn các chất trong đất."
            },
            {
                "question": "TB_VTƯDVSV_L4_011. Vi sinh vật có thể làm gì để giảm ô nhiễm môi trường?",
                "answer": "Phân giải chất thải độc hại như nhựa, hóa chất, chất phóng xạ."
            },
            {
                "question": "TB_VTƯDVSV_L4_012. Vi sinh vật có tác dụng gì đối với hệ tiêu hóa của con người?",
                "answer": "Vi sinh vật cộng sinh trong cơ thể giúp tiêu hóa và tổng hợp vitamin, amino acid."
            },
            {
                "question": "TB_VTƯDVSV_L4_013. Vi sinh vật có thể giúp sản xuất gì trong công nghiệp?",
                "answer": "Dùng trong sản xuất thực phẩm, thuốc kháng sinh, vitamin, amino acid."
            },
            {
                "question": "TB_VTƯDVSV_L4_014. Vi sinh vật có thể ảnh hưởng thế nào đến các thiết bị công nghiệp?",
                "answer": "Tạo màng sinh học bám trên thiết bị, gây tắc nghẽn và cản trở sản xuất."
            },
            {
                "question": "TB_VTƯDVSV_L4_015. Vi sinh vật có đặc điểm sinh học gì giúp ứng dụng trong thực tiễn?",
                "answer": "Kích thước nhỏ, sinh trưởng nhanh, và khả năng phân giải nhanh các chất."
            },
            {
                "question": "TB_VTƯDVSV_L4_016. Kích thước nhỏ của vi sinh vật có lợi ích gì trong ứng dụng công nghiệp?",
                "answer": "Dễ dàng nuôi cấy, lưu trữ và nghiên cứu với số lượng lớn."
            },
            {
                "question": "TB_VTƯDVSV_L4_017. Vi sinh vật có khả năng sinh trưởng nhanh mang lại lợi ích gì?",
                "answer": "Tạo ra sản phẩm với số lượng lớn trong thời gian ngắn."
            },
            {
                "question": "TB_VTƯDVSV_L4_018. Vi sinh vật có thể dùng để xử lí vết nứt bê tông như thế nào?",
                "answer": "Tạo ra hợp chất canxi carbonate, giúp làm đầy và khép lại các vết nứt."
            },
            {
                "question": "TB_VTƯDVSV_L4_019. Lợi ích của vi sinh vật trong việc sản xuất sản phẩm sinh học là gì?",
                "answer": "Có thể tổng hợp các sản phẩm như enzyme, vitamin, và hormone với chi phí thấp."
            },
            {
                "question": "TB_VTƯDVSV_L4_020. Vi sinh vật có ứng dụng gì trong nông nghiệp?",
                "answer": "Cải tạo đất, sản xuất phân bón vi sinh, và ức chế bệnh hại cho cây trồng."
            },
            {
                "question": "TB_VTƯDVSV_L4_021. Làm thế nào vi sinh vật có thể giúp cây trồng phát triển?",
                "answer": "Cố định nitrogen, biến lân khó tiêu thành lân dễ tiêu, sản sinh chất kích thích tăng trưởng."
            },
            {
                "question": "TB_VTƯDVSV_L4_022. Vi sinh vật giúp sản xuất thuốc trừ sâu như thế nào?",
                "answer": "Ức chế sự phát triển của sâu bệnh, thay thế thuốc trừ sâu hóa học."
            },
            {
                "question": "TB_VTƯDVSV_L4_023. Vi sinh vật được sử dụng để sản xuất gì trong y dược?",
                "answer": "Sản xuất thuốc kháng sinh, vaccine và các chế phẩm sinh học khác."
            },
            {
                "question": "TB_VTƯDVSV_L4_024. Vi sinh vật có thể sản xuất khí biogas như thế nào?",
                "answer": "Sinh methane giúp xử lý chất thải vật nuôi và tạo ra khí biogas."
            },
            {
                "question": "TB_VTƯDVSV_L4_025. Một trong những thành tựu lớn nhất của công nghệ vi sinh vật là gì?",
                "answer": "Công nghệ lên men và thu hồi sản phẩm như thuốc kháng sinh và vaccine."
            },
            {
                "question": "TB_VTƯDVSV_L4_026. Công nghệ thu hồi sản phẩm trong công nghệ vi sinh vật có thể thu được gì?",
                "answer": "Các sản phẩm như thuốc bảo vệ thực vật sinh học, kháng sinh, chế phẩm sinh học."
            },
            {
                "question": "TB_VTƯDVSV_L4_027. Các nghiên cứu về hệ vi sinh vật Trái Đất có ý nghĩa gì?",
                "answer": "Giúp tìm ra các ứng dụng mới như xử lý ô nhiễm và cải thiện sức khỏe."
            },
            {
                "question": "TB_VTƯDVSV_L4_028. Trong lên men rượu truyền thống, có những vi sinh vật nào tham gia? Vai trò và điều kiện hoạt động của các vi sinh vật đó.",
                "answer": "Nấm mốc: Phân giải tinh bột thành đường trong môi trường hiếu khí, có tinh bột chín.	Nấm men: Phân giải đường thành rượu, trong môi trường yếm khí, có đường glucose."
            },
            {
                "question": "TB_VTƯDVSV_L4_029. Vì sao bèo hoa dâu được dùng để cải tạo đất?",
                "answer": "Trong bèo có vi khuẩn lam cộng sinh,có khả năng cố định đạm từ nitrogen không khí, từ đó nó bổ sung đạm cho đất. Khi chết cung cấp mùn cho đất, làm cho đất tơi xốp."
            },
            {
                "question": "TB_VTƯDVSV_L4_030 [30-4-99]. Thế nào là đạm sinh học? Tại sao người ta thường trồng xen kẽ cây họ Đậu với cây ngũ cốc.",
                "answer": "<p>Đạm sinh học là dạng đạm do các vi sinh vật tổng hợp từ N₂ tự do bằng phản ứng sinh học dưới tác dụng của enzyme.</p><p>Nhờ enzyme nitrogenase xúc tác quá trình phân cắt 3 liên kết trong phân tử N₂ rồi liên kết với hydrogen (H₂) trong không khí tạo thành NH₃, từ đó chuyển hóa tiếp thành các dạng nitrogen khác.</p><p> Phương trình: N₂ + 8 H → 2 NH₃ + H₂. </p><p>Trồng xen cây họ Đậu với cây ngũ cốc giúp tăng cường nguồn đạm sinh học cho đất nhờ vi khuẩn cố định đạm trong cây họ đậu, qua đó cung cấp đạm cho cây ngũ cốc.</p>"
            },
            {
                "question": "TB_VTƯDVSV_L4_031 [30-4-00]. Trình bày quá trình làm giấm và làm sữa chua. Điểm khác nhau giữa hai quá trình này?",
                "answer": "<p>Làm giấm: nguyên liệu là rượu, sản phẩm là giấm và nước, điều kiện vi hiếu khí, tác nhân là vi khuẩn acetic, phương trình: C₂H₅OH + O₂ → CH₃COOH + H₂O.</p><p>Làm sữa chua: nguyên liệu là glucose, sản phẩm là lactic acid (sữa chua), điều kiện kị khí, tác nhân là vi khuẩn lactic, phương trình: C₆H₁₂O₆ → 2 CH₃-CHOH-COOH</p>"
            },
            {
                "question": "TB_VTƯDVSV_L4_032 [30-4-01]. Hãy cho biết vai trò và tác hại của vi tảo trong đời sống.",
                "answer": "<p>Vai trò:</p><p>- Là nguồn thức ăn cho động vật thủy sinh.</p><p>- Làm sạch nguồn nước thải.</p><p>- Là vật chỉ thị để đánh giá độ ô nhiễm của nguồn nước trong thủy vực.</p><p>- Xác vi tảo trên mặt đất tạo mùn cho đất.</p><p>- Làm nguồn thức ăn bổ sung giàu dinh dưỡng cho người và động vật.</p><p>- Cộng sinh với nấm thành địa y, tạo điều kiện cho sự phát triển các loài sinh vật khác.</p><p>Tác hại:</p><p>- Một số loài tảo khi chết hàng loạt gây hiện tượng thủy triều đỏ làm ô nhiễm môi trường.</p><p>- Cạnh tranh chất khoáng với cây trồng.</p>"
            },
            {
                "question": "TB_VTƯDVSV_L4_033 [30-4-02]. Thuốc trừ sâu sinh học là gì? Phân tích ưu điểm và nhược điểm của thuốc trừ sâu sinh học.",
                "answer": "<p>Thuốc trừ sâu sinh học là các chế phẩm sản xuất từ các loại vi sinh vật như vi khuẩn, xạ khuẩn, nấm sợi, virus, ... nhằm mục đích diệt sâu bọ có hại cho nông nghiệp.</p><p>- Ưu điểm: + Vô hại đối với con người, gia súc, gia cầm, cây trồng; không gây ô nhiễm môi trường.</p><p>+ Không dễ phát sinh hiện tượng kháng thuốc.</p><p>+ Bào tử vi sinh vật tồn tại lâu dài và cạnh tranh bền bỉ với sâu hại.</p><p>+ Vi sinh vật sinh sản nhanh, nguyên liệu dễ kiếm, rẻ tiền.</p><p>+ Quy mô sản xuất từ thủ công đến hiện đại đều thích hợp.</p><p>- Nhược điểm:</p><p>+ Tác động chậm, thường từ 3 đến 5 ngày mới gây chết hàng loạt.</p><p>+ Hiệu quả thay đổi do điều kiện ngoại cảnh.</p><p>+ Không thể cùng lúc tiêu diệt nhiều loại sâu bệnh khác nhau.</p>"
            },
        ],
        level5: [
            {
                question: "TB-VTƯDVSV-L5-001 (https://nhantri.top/Biologyexp/ThuKS.html). <b>Thử kháng sinh</b>Nghiên cứu thí nghiệm mô phỏng về việc thử kháng sinh. Mô tả thí nghiệm và giải thích vi sao khi có mặt của thuốc kháng sinh thì vi khuẩn lại bị tiêu diệt?",
                answer: "Kháng sinh phá hủy thành tế bào vi khuẩn."
            },
        ],
    },
    // Thực hành VSV

    saTHVSV: {
        level1: [

            {
                "question": "TB_THVSV_L1_001. Vi sinh vật có ảnh hưởng thế nào đến sự phát triển của cây trồng?",
                "answer": "Phân giải mùn, chất hữu cơ và cung cấp chất dinh dưỡng cho cây trồng."
            },


            // Thêm các câu hỏi SA Vai trò và ứng dụng của VSV level 1 khác...
        ],
        level2: [
            {
                question: "TB_THVSV_L2_001. ...",
                answer: "3"
            },


            // Thêm các câu hỏi SA Vai trò và ứng dụng của VSV level 2...
        ],
        level3: [
            {
                "question": "TB_THVSV_L3_001. ...",
                "answer": "..."
            },

            // Thêm các câu hỏi SA Thực hành VSV level 3...
        ],
        level4: [
            {
                "question": "TB_THVSV_L4_001. Có hai bình tam giác nuôi cấy vi sinh vật chứa dung dịch có đầy đủ các nguyên tố khoáng và CO₂. Một bình chứa vi khuẩn lam (vi khuẩn quang tự dưỡng), một bình chứa vi khuẩn không lưu huỳnh màu lục (vi khuẩn quang dị dưỡng), cả hai bình được đậy nút bông. Tiến hành nuôi lắc trong tối 24 giờ (giai đoạn 1), sau đó chuyển ra nuôi lắc ngoài sáng 24 giờ (giai đoạn 2), chuyển sang nuôi tĩnh trong tối 24 giờ (giai đoạn 3). Kết quả mỗi giai đoạn như trong bảng. Hãy xác định loại vi khuẩn có trong bình A và bình B. Giải thích.",
                image: "/media/Grade10/giaidoandinhduong.png",
                "answer": "- Bình A: Vi khuẩn không chứa lưu huỳnh màu lục (quang dị dưỡng). Vì trong bình nuôi cấy không có chất hữu cơ → không sinh trưởng không tăng sinh khối → bình nuôi cấy trong.<br/>- Bình B: Vi khuẩn lam (quang tự dưỡng). Vì giai đoạn 1 nuôi trong tối không có ánh sáng nên không quang hợp → sinh khối không tăng → bình trong. Giai đoạn 2 nuôi ngoài sáng quang hợp được → sinh khối tăng → hơi đục. Giai đoạn 3 nuôi trong tối → không quang hợp → sinh khối không tăng thêm → hơi đục."
            },
            {
                "question": "TB_THVSV_L4_002. Một số loài vi khuẩn có thể sử dụng etanol (CH₃-CH₂-OH) hoặc acetat (CH₃-COO⁻) làm nguồn carbon duy nhất trong quá trình sinh trưởng. Tốc độ hấp thu ban đầu hai loại chất này của tế bào vi khuẩn được trình bày trong bảng.<br/>a. Vẽ đồ thị biểu diễn mối quan hệ giữa tốc độ hấp thu ban đầu và nồng độ của hai chất trên.<br/>b. Dựa vào đồ thị đã vẽ, hãy cho biết:<br/>- Hai chất A và B vận chuyển qua màng tế bào vi khuẩn theo cách nào? Giải thích.<br/>- Hai chất A và B, chất nào là etanol và chất nào là acetat? Giải thích.",
                image: "/media/Grade10/tocdohapthuvk.png",
                "answer": "Sự hấp thu chất B qua đồ thị cho thấy tốc độ vận chuyển các chất vào trong tế bào lúc đầu tăng cùng với việc tăng nồng độ các chất. Nhưng đến một giai đoạn nhất định thì tốc độ phản ứng gần như không tăng ngay cả khi nồng độ chất tan tiếp tục tăng lên. Chất B đưọc vận chuyển qua kênh protein và việc tốc độ vận chuyển của chất B không tăng ở giai đoạn sau là hiện tượng bão hòa kênh.<br/>Sự hấp thu chất A qua đồ thị cho thấy tốc độ vận chuyển chất tan phụ thuộc tuyến tính vào nồng độ chất tan.Điều này chỉ ra rằng chất A được vận khuếch tán trực tiếp qua lớp lipid kép của màng tế bào  mà không cần phải qua kênh protein xuyên màng.<br/>Từ đồ thị cho thấy:<br/>Chất A là ethanol vì ethanol là chất phân tử nhỏ, không tích điện nên có thể khuyếch tán trực tiếp qua lớp lipid kép của màng tế bào dễ dàng hơn khuyếch tán vào lớp lipid.<br/>Chất B là acetat vì là chất tích điện nên sẽ khó khuyếch tán trực tiếp qua lớp lipid kép của màng tế bào vì lớp phospholipid kép có chứa các đuôi hydrocarbon kị nước (không phân cực)."
            },
            {
                "question": "<p>TB_THVSV_L4_003. Rau củ lên men lactic là thức ăn truyền thống ở nhiều nước châu Á. Vi sinh vật thường thấy trong dịch lên men gồm vi khuẩn lên men lactic, nấm men và nấm sợi.</p><p>Hình sau thể hiện số lượng tế bào sống (LogN/ ml) của ba nhóm vi sinh vật khác nhau và giá trị pH trong quá trình lên men lactic dưa cải. Oxygen hòa tan trong dịch lên men giảm theo thời gian và được sử dụng hết sau ngày thứ 22.</p><p>a. Hãy cho biết trong các loài 1, 2, 3, loài nào là vi khuẩn lactic, loài nào là nấm men và loài nào là nấm sợi ? Giải thích.</p><p>b. Giải thích nguyên nhân tăng số lượng của loài 2 ở giai đoạn từ ngày 10 đến ngày 22.</p><p>c. Bằng cách nào các nhà khoa học có thể xác định được số lượng các tế bào sống của mỗi loài trong dịch lên men mà không bị lẫn các tế bào chết?</p>",
                image: "/media/Grade10/rauculenmen.png",
                "answer": "<p>a. Loài 1 là vi khuẩn lactic, vì trong điều kiện kị khí (sau ngày 22) số lượng tế bào của vi khuẩn này vẫn rất cao; Loài 2 là nấm men, vì trong điều kiện kị khí (sau ngày 22) loài này vẫn sinh trưởng được, mặc dù không bằng loài 1; Loài 3 là nấm sợi, vì loài này là loài hiếu khí, trong điều kiện kị khí, số lượng cả thể giảm nhanh.</p><p>b. Từ ngày 10 đến ngày 22, số lượng loài 2 tăng nhanh do:</p><p>- Vi khuẩn lactic hoạt động làm giảm pH, tạo thuận lợi cho sự phát triển của loài.</p><p>- Nấm sợi bị trở chế sinh trưởng, làm giảm mức cạnh tranh với loài.</p><p>c. Để xác định số lượng tế bào sống, ta có thể sử dụng phương pháp đếm khuẩn lạc (CFU)</p><p>Các tiến hành:</p><p>- Pha loãng dịch nuôi cấy đến mức cần thiết</p><p>- Cấy trải lên đĩa thạch và đếm số khuẩn lạc của mỗi loài.</p>"
            },
            {
                "question": "TB_THVSV_L4_004. Ba ống nghiệm X, Y và Z lần lượt chứa vi khuẩn Escherichia coli (Gram âm), Bacillus subtilis (Gram dương) và Mycoplasma mycoides (không có thành tế bào) với cùng mật độ (10⁶ tế bào/mL) trong dung dịch đẳng trương. Bổ sung lisozyme vào cả ba ống nghiệm, ủ ở 37°C trong 1 giờ. Tiếp tục bổ sung thực khuẩn thể gây độc đặc hiệu cho từng loại vi khuẩn vào ống X, Y, Z và ủ ở 37°C trong 1 giờ. Sau đó, tế bào vi khuẩn được li tâm và rửa lại nhiều lần rồi được cấy trải trên đĩa petri chứa môi trường thạch phù hợp cho sinh trưởng, phát triển và phục hồi thành tế bào của cả ba loài vi khuẩn (đĩa X, Y và Z), ủ ở 37°C trong 24 giờ. Hãy cho biết khả năng mọc của vi khuẩn và sự hình thành vết tan trên mỗi đĩa petri.",

                "answer": "<p>Đĩa X:</p><p>- Vi khuẩn Escherichia coli (G-) → không bị tác động của lisozyme → khuẩn lạc hình thành.</p><p>- Bổ sung thực khuẩn thể đặc hiệu → xâm nhập và nhân lên trong tế bào vi khuẩn → xuất hiện vết tan.</p><p>Đĩa Y:</p><p>- Vi khuẩn Bacillus subtilis (G⁺) → bị tác động của lisozyme → phá thành → đặt trong đĩa petri phù hợp → phục hồi thành → hình thành khuẩn lạc.</p><p>- Bổ sung thực khuẩn thể đặc hiệu trước khi phục hồi thành → thực khuẩn thể không xâm nhập vào tế bào vi khuẩn → không xuất hiện vết tan.</p>"
            },

        ],
        level5: [
            {
                question: "Nêu các mục tiêu bài học",

                answer: "<p>Nêu các mục tiêu bài học</p><p>- Làm được sản phẩm lên men sữa chua theo quy trình.</p><p>- Phân tích được cơ sở khoa học của việc ứng dụng vi sinh vật trong quy trình lên men sữa chua.</p><p>- Nhận diện được vi khuẩn Lactobacillus qua ảnh chụp hiển vi.</p><p>- Làm được báo cáo thực hành (bài tập về nhà).</p><p>- Hợp tác nhóm, tự giác, chăm chỉ.</p>"
            },
            {
                question: "<p>Đánh số 1 đến 6 cho thứ tự các bước trong quy trình làm sữa chua:</p><p>Pha nửa hộp sữa đặc với 500 ml nước ấm 50 - 55<sup>o</sup>C. </p><p>Đổ hỗn hợp vào (các) lọ, đậy kín.</p><p>Đổ một hộp sữa chua vào hỗn hợp nước và sữa đặc, khuấy đều.</p><p> Sau 8 - 10 giờ, cho các lọ vào ngăn mát tủ lạnh.</p><p> Ủ các lọ ở nhiệt độ ổn định khoảng 40<sup>o</sup>C.</p><p> Chuẩn bị nước ấm 50 - 55 <sup>o</sup>C.</p>",

                answer: "6-1-3-2-5-4."
            },

            {
                question: "<p>Ghép nối ý nghĩa của mỗi bước trong quy trình:</p><p>1. Pha sữa đặc với 500ml nước ấm 50-55oC.</p><p>2. Đổ 1 hộp sữa chua vào hỗn hợp sữa đặc, khuấy đều.</p><p>3. Đổ hỗn hợp vào (các) lọ, đậy kín.</p><p>4. Ủ các lọ ở nhiệt độ ổn định khoảng 40oC.</p><p>5. Sau 8-10 giờ, cho các lọ vào ngăn mát tủ lạnh.</p><p>a. Kìm hãm hoạt động lên men của vi khuẩn.</p><p>b. Nhiệt độ lí tưởng cho vi khuẩn hoạt động lên men.</p><p>c. Cung cấp dinh dưỡng cho vi khuẩn.</p><p>d. Cấy giống vi khuẩn vào môi trường.</p><p>e. Tạo môi trường yếm khí để vi khuẩn phát triển.</p>",

                answer: "1c-2d-3e-4b-a."
            },
            {
                question: "Quan sát, nhận xét về sự thay đổi trạng thái, mùi, vị của sữa chua trước và sau khi lên men. Giải thích.",

                answer: "<p>- Trước khi lên men: Dung dịch ở trạng thái lỏng, có mùi của sữa và có vị ngọt.</p><p>- Sau khi lên men: Dung dịch chuyển trạng thái đặc, có mùi thơm đặc trưng và có vị chua nhẹ.</p><p>- Giải thích: Do vi khuẩn lactic lên men tạo lactic acid, làm kết tủa protein casein trong sữa. Vi khuẩn biến đổi các chất trong sữa thành lactic acid, amino acid, ... tạo hương vị đặc trưng.</p>"
            },
            {
                question: "Thu sản phẩm sữa chua ở giai đoạn nào để được vị thơm ngon và nhiều dinh dưỡng nhất? Giải thích",

                answer: "Thực hiện hoạt động ở website: https://nhantri.top/Biologyexp/Taosuachua.html"
            },
            {
                question: "Tick ✓ vào hình ảnh vi khuẩn Lactobacillus và điền vào chỗ trống: Lactobacillus có dạng hình _______, thuộc nhóm vi khuẩn Gram ______, có khả năng bắt màu _______ khi nhuộm Gram.",
                image: "/media/Grade10/lamsc.png",
                answer: "Đánh dấu ✓ vào hình 1, 2. Điền: que, dương, tím."
            },
            {
                question: "<p>HƯƠNG VỊ CỦA SỮA CHUA</p><p>Phần lớn các hợp chất hương vị được tạo ra trong sữa chua là kết quả của hoạt động của các vi sinh vật trong môi trường nuôi cấy.Các sinh vật chiếm ưu thế trong các môi trường nuôi cấy này là vi khuẩn lactic, phổ biến là Lactobacillus bulgaricus, Streptococcus thermophilus, Lactococcus lactis.Trong quá trình lên men, những vi khuẩn này thực hiện ba quá trình phân giải chính với các thành phần sữa:</p><p>(i) carbohydrate phân giải thành lactic acid hoặc các chất chuyển hóa khác(glycolysis).</p><p>(ii) protein casein phân giải thành peptide và acid amin tự do (proteolysis).</p><p>(iii) chất béo sữa phân giải thành acid béo tự do (lipolysis).</p><p>Những phản ứng này được xúc tác bởi các enzym do vi sinh vật tiết ra, dẫn đến việc tạo ra các hợp chất có hương vị và mùi vị khác nhau cho sữa chua.Ví dụ, sự phân giải protein casein trong sữa cũng là một con đường sinh hóa quan trọng để hình thành hương vị trong sữa chua. Quá trình chuyển đổi bao gồm hai bước: phân giải protein và phân hủy acid amin. Đầu tiên, vi khuẩn tiết ra enzyme proteinase làm phân giải casein thành oligopeptide (chuỗi peptide ngắn). Tiếp theo, các oligopeptide được vận chuyển vào trong tế bào. Sau khi được các tế bào vi khuẩn lactic tiếp nhận, các peptide có nguồn gốc từ casein sẽ tiếp tục được thủy phân thành các acid amin nhờ hoạt động của các peptidase.Các acid amin tự do được tạo ra bởi quá trình phân giải protein có thể được chuyển đổi thành các hợp chất hương vị khác nhau bao gồm amoniac, amin, aldehyde, phenol, indole và rượu, tất cả đều có thể góp phần tạo hương vị sữa chua. Đặc biệt, các amino acid chuỗi nhánh (ví dụ: Val, Leu, Ile), amino acid thơm (ví dụ: Phe, Tyr, Trp) và acid amin sulfuric (ví dụ: Cys, Met) là nguồn chính của các hợp chất hương vị có nguồn gốc từ đạm sữa.</p><p>Nguồn: Chen et al, Role of lactic acid bacteria on the yogurt flavour: A review, International Journal of Food Properties.</p><p>Đọc tài liệu mở rộng và trả lời các câu hỏi sau:</p><p>a) Ba quá trình phân giải chính trong lên men sữa chua là gì?</p><p>b) Vi khuẩn tiết enzyme gì để phân giải protein casein?</p><p>c) Quá trình phân giải protein tạo ra các chất nào làm nên hương vị sữa chua?</p>",

                answer: "<p>a) Ba quá trình phân giải chính trong lên men sữa chua là:</p><p>- Carbohydrate phân giải thành lactic acid hoặc các chất chuyển hóa khác (glycolysis).</p><p>- Protein casein phân giải thành peptide và acid amin tự do (proteolysis).</p><p>- Chất béo sữa phân giải thành acid béo tự do (lipolysis).</p><p>b) Vi khuẩn tiết enzyme proteinase để phân giải protein casein.</p><p>c) Quá trình phân giải protein tạo ra các chất làm nên hương vị sữa chua: acid amin chuỗi nhánh (ví dụ: Val, Leu, Ile); amino acid thơm(ví dụ: Phe, Tyr, Trp); amino acid sulfuric (ví dụ: Cys, Met)</p>"
            },
            {
                question: "Vì sao khi làm dưa chua nên phơi héo rau, cần cho thêm đường, đổ nước ngập mặt rau và phải dùng vật nặng nén chặt?",

                answer: "Phơi héo rau làm giảm hàm lượng nước, tăng hàm lượng đường trong rau, bổ sung đường làm tăng lượng đường trong môi trường, cung cấp nguyên liệu, tạo điều kiện thuận lợi cho vi khuẩn lactic sinh trưởng và lên men làm dưa nhanh chua. Đổ ngập nước và dùng vật nặng nén chặt rau nhằm tạo môi trường yếm khí giúp vi khuẩn lactic sinh trưởng, đồng thời ức chế các loại nấm mốc và vi khuẩn khác làm hỏng dưa."
            },
        ],
    },
    // Khái quát về virus

    saKQVR: {
        level1: [
            {
                question: "TB_KQVVR_L1_001. Virus là gì?",
                answer: "Virus là thực thể chưa có cấu tạo tế bào, chỉ nhân lên trong tế bào sống."
            },
            {
                question: "TB_KQVVR_L1_002. Kích thước của virus dao động trong khoảng bao nhiêu?",
                answer: "Kích thước virus dao động từ 20 nm đến 300 nm."
            },
            {
                question: "TB_KQVVR_L1_003. Hình dạng của virus có đặc điểm gì?",
                answer: "Virus có hình dạng đa dạng như xoắn, đa diện, cầu, hoặc phức tạp."
            },
            {
                question: "TB_KQVVR_L1_004. Virus có mấy thành phần chính trong cấu trúc?",
                answer: "2."
            },
            {
                question: "TB_KQVVR_L1_005. Có mấy loại lõi nucleic acid của virus?",
                answer: "2."
            },
            {
                question: "TB_KQVVR_L1_006. Vỏ capsid của virus có vai trò gì?",
                answer: "Vỏ capsid bao bọc và bảo vệ virus."
            },
            {
                question: "TB_KQVVR_L1_007. Một số loại virus có thêm cấu trúc nào ngoài vỏ capsid?",
                answer: "Một số virus có lớp vỏ ngoài bằng phospholipid và các gai glycoprotein."
            },
            {
                question: "TB_KQVVR_L1_008. Vai trò của các gai glycoprotein trên lớp vỏ ngoài của virus là gì?",
                answer: "Giúp virus tiếp cận và xâm nhập vào tế bào chủ."
            },
            {
                question: "TB_KQVVR_L1_009. Nơi virus tồn tại ngoài tự nhiên gọi là gì?",
                answer: "Ổ chứa."
            },
            {
                question: "TB_KQVVR_L1_010. Nơi virus tồn tại ngoài tự nhiên gọi là gì?",
                answer: "Ổ chứa."
            },
            {
                question: "TB_KQVVR_L1_011. Quá trình nhân lên của virus bao gồm bao nhiêu giai đoạn?",
                answer: "5."
            },
            {
                question: "TB_KQVVR_L1_012. Giai đoạn hấp phụ là gì?",
                answer: "Khi virus bám vào tế bào chủ nhờ các gai glycoprotein hoặc protein bề mặt."
            },
            {
                question: "TB_KQVVR_L1_013. Virus bám vào tế bào chủ như thế nào?",
                answer: "Nhờ sự tương tác giữa các thụ thể trên tế bào và protein bề mặt của virus."
            },
            {
                question: "TB_KQVVR_L1_014. Giai đoạn xâm nhập có điều gì đặc biệt?",
                answer: "Chỉ vật chất di truyền của virus được đưa vào tế bào chủ."
            },
            {
                question: "TB_KQVVR_L1_015. Giai đoạn tổng hợp diễn ra như thế nào?",
                answer: "Khi tế bào chủ tạo ra các bộ phận của virus, bao gồm protein và nucleic acid."
            },
            {
                question: "TB_KQVVR_L1_016. Virus DNA tổng hợp như thế nào trong tế bào chủ?",
                answer: "Virus DNA sử dụng enzyme tế bào chủ để phiên mã, dịch mã và nhân bản vật chất di truyền."
            },
            {
                question: "TB_KQVVR_L1_017. Giai đoạn lắp ráp diễn ra như thế nào?",
                answer: "Khi lõi nucleic acid được kết hợp với vỏ protein để tạo thành hạt virus hoàn chỉnh."
            },
            {
                question: "TB_KQVVR_L1_018. Giai đoạn phóng thích diễn ra như thế nào?",
                answer: "Khi virus mới được tạo ra rời khỏi tế bào chủ."
            },
            {
                question: "TB_KQVVR_L1_019. Virus có thể ra khỏi tế bào chủ bằng cách nào?",
                answer: "Phá vỡ tế bào hoặc ra theo cách khác mà tế bào không bị phá hủy."
            },
            {
                question: "TB_KQVVR_L1_020. Virus có thể nhân lên theo hình thức nào?",
                answer: "Bằng cách xâm nhập vào tế bào chủ, sử dụng các cơ chế của tế bào để tạo ra các bản sao của mình."
            },
            {
                question: "TB_KQVVR_L1_021. Enzyme sao chép ngược của virus RNA có chức năng gì?",
                answer: "Sao chép RNA thành DNA, sau đó phiên mã thành RNA virus mới."
            },

            // Thêm các câu hỏi SA Khái quát về virus level 1 khác...
        ],
        level2: [
            {
                question: "TB_KQVVR_L1_001. Tại sao việc phát hiện ổ chứa của virus quan trọng?",
                answer: "Việc phát hiện ổ chứa giúp kiểm soát dịch bệnh do virus."
            },
            {
                question: "TB_KQVVR_L1_002. Virus động vật có vỏ ngoài xâm nhập tế bào chủ như thế nào?",
                answer: "Virus động vật có vỏ ngoài đưa cả vỏ capsid và vật chất di truyền vào tế bào chủ."
            },
            {
                question: "TB_KQVVR_L1_003. Tại sao quá trình nhân lên của virus chỉ diễn ra trong tế bào sống?",
                answer: "Vì virus cần các cơ chế sinh học của tế bào sống để nhân bản và tạo ra các sản phẩm virus mới."
            },

        ],
        level3: [
            {
                question: "TB_KQVVR_L3_001. Đối với virus phage, vật chất di truyền vào tế bào chủ như thế nào?",

                answer: "Virus phage tiêm vật chất di truyền vào tế bào vi khuẩn, vỏ protein để lại bên ngoài."
            },


        ],
        level4: [
            {
                question: "TB_KQVVR_L4_001 [30-4-98]. Virus thuộc nhóm phân loại nào của vi sinh vật? Có cấu tạo cơ bản như thế nào?",

                answer: "<p>Virus thuộc nhóm vi sinh vật chưa có cấu tạo tế bào.</p><p>Cấu tạo:</p><p>Phần vỏ protein (vỏ capsid). </p><p>Lõi nucleic acid (chứa DNA hoặc RNA). Một số virus ngoài vỏ capsid còn có màng bao do lipid hay lipoprotein tạo nên.</p>"
            },
            {
                question: "TB_KQVVR_L4_002 [30-4-98]. Virus có đời sống kí sinh bắt buộc. Vậy hãy nêu những mối quan hệ giữa virus và tế bào kí chủ? Cho một vài ví dụ.",

                answer: "<p>Có 3 mối quan hệ giữa virus và tế bào kí chủ:</p><p>Làm tan tế bào kí chủ. Ví dụ: virus đậu mùa, virus viêm tủy sống;</p><p>Không làm tan tế bào kí chủ. Ví dụ: virus sởi.</p><p>Kết hợp 2 loại trên: DNA của virus kết hợp với DNA của tế bào kí chủ, làm tế bào sinh nở nhanh nhưng không giải phóng ra ngoài tế bào. Ví dụ: một số virus ung thư.</p>"
            },
            {
                question: "TB_KQVVR_L4_002 [30-4-99]. Hãy nêu phương thức sinh sản của virus.",

                answer: "Phương thức sinh sản của virus thực chất là quá trình nhân lên nhờ hệ gene và năng lượng vật chất của tế bào chủ. Quá trình này gồm 5 bước: Sự hấp phụ; Sự xâm nhập; Sự sao chép; Sự thành thục; Sự phóng thích."
            },
            {
                question: "TB_KQVVR_L4_002 [30-4-99]. Ảnh hưởng của virus đối với đời sống con người.",

                answer: "<p>Tác hại: Là tác nhân gây nhiều bệnh hiểm nghèo ở người (dại, cúm, viêm não Nhật Bản, AIDS,...), động vật (dại ở chó, toi gà...) và thực vật (xoắn lá cà chua, khảm thuốc lá, ...), gây thiệt hại lớn về kinh tế.</p><p>Lợi ích: Nhờ cấu tạo đơn giản, virus được ứng dụng trong kĩ thuật di truyền (cấy ghép gene), nghiên cứu bệnh mới, chế tạo vaccin và sản xuất thuốc trừ sâu sinh học.</p>"
            },
            {
                question: "TB_KQVVR_L4_002 [30-4-99]. So sánh sự tải nạp và tiếp hợp ở vi sinh vật.",

                answer: "<p>Giống nhau: Đều là quá trình chuyển gene từ tế bào cho sang tế bào nhận.</p><p>Khác nhau:</p><p>- Tải nạp: Chuyển DNA nhờ vật trung gian là phage.</p><p>- Tiếp hợp: Chuyển ADNA qua tiếp xúc trực tiếp giữa hai tế bào vi khuẩn.</p>"
            },
        ],
        level5: [
            {
                question: "TB_KQVVR_KTTT_001. ...",

                answer: "..."
            },


        ],
    },
    // Một số bệnh Virus và các thành tựu

    saVR: {
        level1: [
            {
                question: "TB_VR_L1_001. Trong các hoạt động sau đây, có bao nhiêu hoạt động không gây lây nhiễm HIV? <br/>(1) Sử dụng chung kim tiêm với người mắc HIV. <br/>(2) Bắt tay, ôm người mắc HIV. <br/>(3) Truyền máu nhiễm HIV. <br/>(4) Tiếp xúc gần, nói chuyện với người mắc HIV. <br/>(5) Ở cùng phòng với người mắc HIV. <br/>(6) Ăn cơm cùng bàn với người mắc HIV.",
                answer: "4"
            },
            {
                question: "TB_VR_L1_002. Virus gây bệnh bằng cơ chế gì?",
                answer: "Virus gây bệnh thông qua cơ chế sinh tan và tiềm tan."
            },
            {
                question: "TB_VR_L1_003. Lấy ví dụ về virus gây bệnh qua cơ chế sinh tan.",
                answer: "Poliovirus gây bại liệt, virus gây cảm lạnh, viêm đường hô hấp."
            },
            {
                question: "TB_VR_L1_003. Lấy ví dụ về virus gây bệnh qua cơ chế tiềm tan.",
                answer: "Virus viêm gan B và virus HPV gây ung thư gan và ung thư tử cung."
            },
            {
                question: "TB_VR_L1_004. Kể tên một loại virus có thể tái tổ hợp khi cùng xâm nhập vào một tế bào?",
                answer: "Virus cúm."
            },
            {
                question: "TB_VR_L1_005. Virus nào gây hội chứng suy giảm miễn dịch mắc phải?",
                answer: "Virus HIV."
            },
            {
                question: "TB_VR_L1_006. HIV có vật chất di truyền gì?",
                answer: "HIV có vật chất di truyền là RNA."
            },
            {
                question: "TB_VR_L1_007. Cấu trúc bên ngoài của HIV gồm những gì?",
                answer: "Vỏ ngoài của HIV là lớp phospholipid chứa gai glycoprotein."
            },
            {
                question: "TB_VR_L1_008. HIV lây truyền qua những con đường nào?",
                answer: "Qua máu, đường tình dục và mẹ truyền sang con."
            },
            {
                question: "TB_VR_L1_009. Virus HIV tấn công tế bào nào trong hệ miễn dịch?",
                answer: "HIV tấn công tế bào bạch cầu T4."
            },
            {
                question: "TB_VR_L1_010. Cấu trúc của virus cúm bao gồm những gì?",
                answer: "Virus cúm có vỏ ngoài và vật chất di truyền là RNA."
            },
            {
                question: "TB_VR_L1_011. Virus cúm có hai loại glycoprotein nào?",
                answer: "H (hemagglutinin) và N (neuraminidase)."
            },
            {
                question: "TB_VR_L1_012. Virus cúm có bao nhiêu nhóm H và N?",
                answer: "16 nhóm H và 9 nhóm N."
            },
            {
                question: "TB_VR_L1_013. Virus cúm lây truyền như thế nào?",
                answer: "Lây qua giọt bắn, tiếp xúc trực tiếp, qua bề mặt nhiễm virus."
            },
            {
                question: "TB_VR_L1_014. Biểu hiện bệnh ở thực vật do virus là gì?",
                answer: "Lá xoăn, có vết nâu, vàng, hoặc trắng, cây sinh trưởng chậm."
            },
            {
                question: "TB_VR_L1_015. Virus lây truyền trong thực vật bằng cách nào?",
                answer: "Lây qua con đường truyền ngang và truyền dọc."
            },
            {
                question: "TB_VR_L1_016. Virus lây truyền theo hàng ngang như thế nào?",
                answer: "Virus lây qua sự tổn thương thành tế bào do côn trùng chích hoặc chăm sóc cây."
            },
            {
                question: "TB_VR_L1_017. Virus có thể được sử dụng trong nghiên cứu cái gì?",
                answer: "Virus có thể được sử dụng làm vector trong công nghệ di truyền."
            },
            {
                question: "TB_VR_L1_018. Virus có thể được sử dụng trong liệu pháp gene như thế nào?",
                answer: "Virus chuyển gene lành vào cơ thể người để thay thế gene bệnh."
            },
            // Thêm các câu hỏi SA Virus level 1 khác...
        ],
        level2: [
            {
                question: "TB_VR_L2_001. Virus gây bệnh sinh tan như thế nào?",
                answer: "Phá hủy tế bào và mô, gây bệnh nặng hay nhẹ tùy vào số tế bào bị hủy hoại."
            },
            {
                question: "TB_VR_L2_002. Virus gây bệnh tiềm tan như thế nào?",
                answer: "Gây đột biến gene dẫn đến ung thư."
            },
            {
                question: "TB_VR_L2_003. Virus gây bệnh tiềm tan như thế nào?",
                answer: "Để ngăn chặn sự nhân lên và phát tán của virus."
            },
            {
                question: "TB_VR_L2_004. Virus gây bệnh tiềm tan như thế nào?",
                answer: "Virus dễ đột biến (đặc biệt là virus có RNA), tạo ra các chủng mới."
            },
            {
                question: "TB_VR_L2_005. Vì sao có một số loại virus gây bệnh ở người rất khó tiêu diệt?",
                answer: "Một số virus gây bệnh ở người khó tiêu diệt vì chúng có hệ gene kết hợp vào hệ gene của tế bào chủ, kí sinh bắt buộc trong tế bào chủ."
            },
            {
                question: "TB_VR_L2_006. Nói virus không có lợi cho con người, đúng hay sai? Giải thích.",
                answer: "Nói virus không có lợi là sai vì virus được ứng dụng vào nhiều lĩnh vực đời sống: sản xuất các chế phẩm sinh học, sản xuất vaccine, sản xuất thuốc trừ sâu, trong nghiên cứu di truyền."
            },
            // Thêm các câu hỏi SA Virus level 2...
        ],
        level3: [
            {
                question: "TB_VR_L3_001. Quan sát hình ảnh và cho biết virus lai nhiễm vào cây mang đặc điểm của virus chủng số mấy?",
                image: "/media/Grade10/voloi.png",
                answer: "1"
            },
            {
                question: "TB_VR_L3_002. Biểu hiện chung của các bệnh do virus là gì?",
                answer: "Sốt cao và đau nhức cơ thể."
            },
            {
                question: "TB_VR_L3_003. Tại sao virus RNA dễ phát sinh chủng mới?",
                answer: "Enzyme sao chép RNA không chính xác và ít khả năng sửa chữa lỗi."
            },
            {
                question: "TB_VR_L3_004. Thuốc trừ sâu từ virus có ưu điểm gì so với thuốc trừ sâu hóa học?",
                answer: "Đặc hiệu, không gây ô nhiễm môi trường và không để lại hóa chất trong nông sản."
            },

        ],
        level4: [
            {
                question: "TB_VR_L4_001. Virus Corona chủng mới (Covid-19) bùng phát dịch bệnh vào tháng 12 năm 2019. Để giảm bớt tác hại của Covid-19, các nhà khoa học trên các quốc gia khác nhau đã tìm ra nhiều loại vaccine khác nhau như: AstraZeneca, Pfizer, Vero cell,... Tuy nhiên, mỗi loại vaccine lại được sản xuất theo một công nghệ khác nhau.<br/>Em hiểu thế nào là vaccine được sản xuất theo công nghệ virus bất hoạt và vaccine sản xuất theo công nghệ mRNA?<br/>Lấy ví dụ về vaccine cho từng loại công nghệ.",

                answer: "- Công nghệ mRNA: Đây là loại vaccine sử dụng một loại vật chất di truyền đã được biến đổi gene. Sau khi tiêm vào cơ thể sẽ tạo ra protein có cấu trúc giống như virus gây bệnh để tạo ra phản ứng miễn dịch (kháng thể). Ví dụ: Vaccine Pfizer. <br/>- Công nghệ virus bất hoạt: Loại vaccine này sẽ tạo kháng thể phòng chống mầm bệnh bằng cách sử dụng virus đã chết hoặc làm yếu đi những vẫn đủ khả năng tạo phản ứng miễn dịch. Ví dụ: Vắcxin Vero cell."
            },
            {
                question: "TB_VR_L4_002. Hình dưới đây mô tả cấu trúc của virus SAR-CoV-2 thuộc nhóm Coronavirus với vật chất di truyền là ssRNA (+) nhưng lại được tái bản nhờ enzyme Replicase (RdRP) là một enzyme RNA polymerase dùng RNA làm mạch khuôn. Virus này có màng ngoài chứa gai protein (S), màng lipid (M) và vỏ E.<br/>a) Nguồn gốc và vai trò của gai S đối với chu trình sống của virus SAR-CoV-2?<br/>b) Bằng cách nào virus SAR-CoV-2 có thể tổng hợp mRNA của bản thân nó trong tế bào chủ ?<br/>Quá trình này có trùng với quá trình tự sao không?<br/>c) Dựa trên các thông tin đã mô tả ở trên giải thích tại sao tốc độ tạo ra chủng mới của virus SAR-CoV-2 lại rất nhanh ?<br/>d) Một nhóm nghiên cứu của Đức – Cure Vac sử dụng một cách tiếp cận khác để nghiên cứu và sản xuất vaccine COVID–19. Họ tiến hành tổng hợp nhân tạo mRNA mã hóa protein bề mặt của virus này rồi đóng gói trong một túi nano lipid gọi là micelle và sản xuất với số lượng lớn làm vaccine mà không cần nuôi cấy virus.Sản phẩm này có hoạt tính vaccine hay không? Giải thích.",
                image: "/media/Grade10/vrcorona.png",
                answer: "a. Gai S là một loại protein do gene của virus sử dụng các nguyên liệu của tế bào chủ tổng hợp mà thành. Chức năng sinh học của gai S là liên kết đặc hiệu với thụ thể trên màng tế bào chủ để tiến hành giai đoạn hấp phụ của virus.<br/>Virus tổng hợp mRNA của nó trong tế bào chủ bằng cách:<br/>- Vì genome của virus là ssRNA sợi dương nên có thể dùng luôn như một mRNA để tổng hợp protein enzyme replicase ngay sau khi chúng xâm nhập vào trong tế bào chủ.<br/>- RdRP dùng ssRNA (+) làm khuôn để tổng hợp ssRNA (-), sợi ssRNA (-) được dùng làm khuôn để tiến hành quá trình sao chép hàng loạt ssRNA(+) là vật chất di truyền của các hạt virus tiếp theo.<br/>- Ở ssRNA(+) thì quá trình phiên mã cũng chính là quá trình tự sao của vật chất di truyền.<br/>c.Tốc độ biến chủng của SAR-CoV-2 rất nhanh vì replicase có bản chất là RNA polymerase không có hoạt động sửa sai và do đó các sai sót xuất hiện trong tự sao nhiều, không được sửa chữa hình thành các đột biến.<br/>d.Sản phẩm này có hoạt tính vaccine vì khi micelle xâm nhập vào tế bào chủ, mRNA mang theo được dịch mã tạo ra protein gai virus.Tế bào nhận diện protein gai virus là protein lạ và kích thích đáp ứng miễn dịch."
            },

        ],
        level5: [
            {
                question: "TB_VR_KTTT_001. ...",

                answer: "..."
            },


        ],
    }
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

    // Generate MC Mở đầu
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcMD-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcMD[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                                                    <div class="question">
                                                        <div>
                                                            <span>Câu ${questionNumber}:</span> ${q.question}
                                                        </div>
                                                        ${q.image ? `<img src="${q.image}" alt="Question Image" style="max_width: 100%; height: auto;">` : ""}
                                                        <div class="mcMD-options">
                                                            ${q.options.map((opt, idx) => `
                                                                <div class="mcMD-option" data_index="${idx}">

                                                                    <div class="mcMD-option_text">${opt}</div>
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
    // Generate MC Phương pháp nghiên cứu và học tập môn Sinh học
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcPPNCHT-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcPPNCHT[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                                                    <div class="question">
                                                        <div>
                                                            <span>Câu ${questionNumber}:</span> ${q.question}
                                                        </div>
                                                        ${q.image ? `<img src="${q.image}" alt="Question Image" style="max_width: 100%; height: auto;">` : ""}
                                                        <div class="mcPPNCHT-options">
                                                            ${q.options.map((opt, idx) => `
                                                                <div class="mcPPNCHT-option" data_index="${idx}">

                                                                    <div class="mcPPNCHT-option_text">${opt}</div>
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
    // Generate MC Các cấp độ tổ chức sống
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcCCDTCS-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcCCDTCS[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                                                    <div class="question">
                                                        <div>
                                                            <span>Câu ${questionNumber}:</span> ${q.question}
                                                        </div>
                                                        ${q.image ? `<img src="${q.image}" alt="Question Image" style="max_width: 100%; height: auto;">` : ""}
                                                        <div class="mcCCDTCS-options">
                                                            ${q.options.map((opt, idx) => `
                                                                <div class="mcCCDTCS-option" data-index="${idx}">

                                                                    <div class="mcCCDTCS-option-text">${opt}</div>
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
    // Generate Nguyên tố hóa học và nước
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcCNTHHVN-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcCNTHHVN[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                                          <div class="question">
                                              <div>
                                                  <span>Câu ${questionNumber}:</span> ${q.question}
                                              </div>
                                              ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                              <div class="mcCNTHHVN-options">
                                                  ${q.options.map((opt, idx) => `
                                                      <div class="mcCNTHHVN-option" data-index="${idx}">

                                                          <div class="mcCNTHHVN-option-text">${opt}</div>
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
    // Generate MC Các đại phân tử hữu cơ
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcCDPTHC-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcCDPTHC[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcCDPTHC-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcCDPTHC-option" data-index="${idx}">

                                              <div class="mcCDPTHC-option-text">${opt}</div>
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
    // Generate MC Tế bào nhân sơ
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcTBNS-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcTBNS[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcTBNS-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcTBNS-option" data-index="${idx}">

                                              <div class="mcTBNS-option-text">${opt}</div>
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
    // Generate MC Tế bào nhân thực
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcTBNT-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcTBNT[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcTBNT-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcTBNT-option" data-index="${idx}">

                                              <div class="mcTBNT-option-text">${opt}</div>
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
    // Generate MC Trao đổi chất trong tế bào
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcTDC-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcTDC[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcTDC-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcTDC-option" data-index="${idx}">

                                              <div class="mcTDC-option-text">${opt}</div>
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
    // Generate MC Truyền tin tế bào
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcTTTB-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcTTTB[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcTTTB-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcTTTB-option" data-index="${idx}">

                                              <div class="mcTTTB-option-text">${opt}</div>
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
    // Generate MC Khái quát về Chuyển hóa năng lượng
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcKQCHVCVNL-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcKQCHVCVNL[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcKQCHVCVNL-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcKQCHVCVNL-option" data-index="${idx}">

                                              <div class="mcKQCHVCVNL-option-text">${opt}</div>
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
    // Generate MC Chuyển hóa năng lượng trong tế bào
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcQTCHVCVNL-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcQTCHVCVNL[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcQTCHVCVNL-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcQTCHVCVNL-option" data-index="${idx}">

                                              <div class="mcQTCHVCVNL-option-text">${opt}</div>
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
    // Generate MC Chu kì tế bào và nguyên phân
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcCKTBVNP-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcCKTBVNP[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcCKTBVNP-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcCKTBVNP-option" data-index="${idx}">

                                              <div class="mcCKTBVNP-option-text">${opt}</div>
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
    // Generate MC Giảm phân
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcQTGP-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcQTGP[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcQTGP-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcQTGP-option" data-index="${idx}">

                                              <div class="mcQTGP-option-text">${opt}</div>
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
    // Generate MC Công nghệ tế bào
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcCNTB-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcCNTB[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcCNTB-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcCNTB-option" data-index="${idx}">

                                              <div class="mcCNTB-option-text">${opt}</div>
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
    // Generate MC Đa dạng và phương pháp nghiên cứu VSV
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcDDPPNCVSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcDDPPNCVSV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcDDPPNCVSV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcDDPPNCVSV-option" data-index="${idx}">

                                              <div class="mcDDPPNCVSV-option-text">${opt}</div>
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
    // Generate MC Sinh trưởng và sinh sản ở VSV
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcSTSSVSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcSTSSVSV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcSTSSVSV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcSTSSVSV-option" data-index="${idx}">

                                              <div class="mcSTSSVSV-option-text">${opt}</div>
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
    // Generate MC Vai trò và ứng dụng của VSV
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcVTUDVSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcVTUDVSV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcVTUDVSV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcVTUDVSV-option" data-index="${idx}">

                                              <div class="mcVTUDVSV-option-text">${opt}</div>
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
    // Generate MC Thực hành VSV
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcTHVSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcTHVSV[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcTHVSV-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcTHVSV-option" data-index="${idx}">

                                              <div class="mcTHVSV-option-text">${opt}</div>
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
    // Generate MC Khái quát về virus
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcKQVR-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcKQVR[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcKQVR-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcKQVR-option" data-index="${idx}">

                                              <div class="mcKQVR-option-text">${opt}</div>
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
    // Generate MC Virus
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`mcVR-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.mcVR[`level${level}`], count);

        questions.forEach(q => {
            examHtml += `
                              <div class="question">
                                  <div>
                                      <span>Câu ${questionNumber}:</span> ${q.question}
                                  </div>
                                  ${q.image ? `<img src="${q.image}" alt="Question Image" style="max-width: 100%; height: auto;">` : ""}
                                  <div class="mcVR-options">
                                      ${q.options.map((opt, idx) => `
                                          <div class="mcVR-option" data-index="${idx}">

                                              <div class="mcVR-option-text">${opt}</div>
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
    // Generate TF Mở đầu
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfMD-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfMD[`level${level}`], count);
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
    // Generate TF Phương pháp nghiên cứu và học tập môn Sinh học
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfPPNCHT-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfPPNCHT[`level${level}`], count);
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
    // Generate TF Mở đầu
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfCCDTCS-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfCCDTCS[`level${level}`], count);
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
    // Generate TF Nguyên tố hóa học và nước
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfCNTHHVN-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfCNTHHVN[`level${level}`], count);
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
    // Generate TF Các đại phân tử hữu cơ
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfCDPTHC-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfCDPTHC[`level${level}`], count);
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
    // Generate TF Cấu trúc tế bào nhân sơ
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfTBNS-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfTBNS[`level${level}`], count);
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
    // Generate TF Cấu trúc tế bào nhân thực
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfTBNT-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfTBNT[`level${level}`], count);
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
    // Generate TF Trao đổi chất
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfTDC-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfTDC[`level${level}`], count);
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
    // Generate TF Truyền tin tế bào
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfTTTB-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfTTTB[`level${level}`], count);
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
    // Generate TF Khái quát về Chuyến hóa năng lượng 
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfKQCHVCVNL-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfKQCHVCVNL[`level${level}`], count);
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
    // Generate TF Chuyến hóa năng lượng trong tế bào
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfQTCHVCVNL-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfQTCHVCVNL[`level${level}`], count);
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
    // Generate TF Chu kì tế bào và nguyên phân
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfCKTBVNP-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfCKTBVNP[`level${level}`], count);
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
    // Generate TF Giảm phân
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfQTGP-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfQTGP[`level${level}`], count);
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
    // Generate TF Công nghệ tế bào
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfCNTB-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfCNTB[`level${level}`], count);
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
    // Generate TF Đa dạng và PPNC VSV
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfDDPPNCVSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfDDPPNCVSV[`level${level}`], count);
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
    // Generate TF Sinh trưởng và sinh sản VSV
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfSTSSVSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfSTSSVSV[`level${level}`], count);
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
    // Generate TF Vai trò và ứng dụng của VSV
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfVTUDVSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfVTUDVSV[`level${level}`], count);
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
    // Generate TF Thực hành VSV
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfTHVSV-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfTHVSV[`level${level}`], count);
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
    // Generate TF Khái quát về virus
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfKQVR-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfKQVR[`level${level}`], count);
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

    // Generate TF Virus
    ['1', '2', '3'].forEach(level => {
        const count = parseInt(document.getElementById(`tfVR-l${level}`).value) || 0;
        const questions = getRandomQuestions(questionBank.tfVR[`level${level}`], count);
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
    // Generate SA Mở đầu
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saMD-l${level}`).value) || 0;
        const pool = questionBank.saMD[`level${level}`];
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
    // Generate SA Phương pháp nghiên cứu và học tập môn sinh học
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saPPNCHT-l${level}`).value) || 0;
        const pool = questionBank.saPPNCHT[`level${level}`];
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
    // Generate SA Các cấp độ tổ chức sống
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saCCDTCS-l${level}`).value) || 0;
        const pool = questionBank.saCCDTCS[`level${level}`];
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
    // Generate SA Nguyên tố hóa học và nước
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saCNTHHVN-l${level}`).value) || 0;
        const pool = questionBank.saCNTHHVN[`level${level}`];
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
    // Generate SA Các đại phân tử hữu cơ
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saCDPTHC-l${level}`).value) || 0;
        const pool = questionBank.saCDPTHC[`level${level}`];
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
    // Generate SA Tế bào nhân sơ
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saTBNS-l${level}`).value) || 0;
        const pool = questionBank.saTBNS[`level${level}`];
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
    // Generate SA Tế bào nhân thực
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saTBNT-l${level}`).value) || 0;
        const pool = questionBank.saTBNT[`level${level}`];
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
    // Generate SA Trao đổi chất trong tế bào
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saTDC-l${level}`).value) || 0;
        const pool = questionBank.saTDC[`level${level}`];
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
    // Generate SA Truyền tin tế bào
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saTTTB-l${level}`).value) || 0;
        const pool = questionBank.saTTTB[`level${level}`];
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
    // Generate SA Khái quát Chuyển hóa năng lượng
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saKQCHVCVNL-l${level}`).value) || 0;
        const pool = questionBank.saKQCHVCVNL[`level${level}`];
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
    // Generate SA Chuyển hóa năng lượng trong tế bào
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saQTCHVCVNL-l${level}`).value) || 0;
        const pool = questionBank.saQTCHVCVNL[`level${level}`];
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
    // Generate SA Chu kì tế bào và nguyên phân
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saCKTBVNP-l${level}`).value) || 0;
        const pool = questionBank.saCKTBVNP[`level${level}`];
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
    // Generate SA Giảm phân
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saQTGP-l${level}`).value) || 0;
        const pool = questionBank.saQTGP[`level${level}`];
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
    // Generate SA Công nghệ tế bào
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saCNTB-l${level}`).value) || 0;
        const pool = questionBank.saCNTB[`level${level}`];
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

    // Generate SA Đa dạng và các phương pháp nghiên cứu VSV
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saDDPPNCVSV-l${level}`).value) || 0;
        const pool = questionBank.saDDPPNCVSV[`level${level}`];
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
    // Generate SA Sinh trưởng và sinh sản ở VSV
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saSTSSVSV-l${level}`).value) || 0;
        const pool = questionBank.saSTSSVSV[`level${level}`];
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
    // Vai trò và ứng dụng VSV
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saVTUDVSV-l${level}`).value) || 0;
        const pool = questionBank.saVTUDVSV[`level${level}`];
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
    // Thực hành VSV
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saTHVSV-l${level}`).value) || 0;
        const pool = questionBank.saTHVSV[`level${level}`];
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
    // Generate SA Khái quát về virus
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saKQVR-l${level}`).value) || 0;
        const pool = questionBank.saKQVR[`level${level}`];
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
    // Generate SA Virus
    ['1', '2', '3', '4', '5'].forEach(level => {
        const count = parseInt(document.getElementById(`saVR-l${level}`).value) || 0;
        const pool = questionBank.saVR[`level${level}`];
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
                                text-align:justify;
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
    link.download = 'de-kiem-tra.doc';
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
