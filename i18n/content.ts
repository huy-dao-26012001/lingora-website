import {
  ABOUT_US_CONTENT,
  BLOG_CONTENT,
  COMMUNITY_CONTENT,
  FAQ_CONTENT,
  FEATURES_CONTENT,
  FINAL_CTA_CONTENT,
  FOOTER_CONTENT,
  HERO_CONTENT,
  HOW_IT_WORKS_CONTENT,
  LEARNING_EXPERIENCE_CONTENT,
  LEARNING_JOURNEY_CONTENT,
  PRICING_CONTENT,
  SOCIAL_PROOF_CONTENT,
  TEACHERS_CONTENT,
  TESTIMONIAL_CONTENT,
} from "@/constants/landing";
import type { Locale } from "./config";

const EN_CONTENT = {
  hero: HERO_CONTENT,
  socialProof: SOCIAL_PROOF_CONTENT,
  learningJourney: LEARNING_JOURNEY_CONTENT,
  features: FEATURES_CONTENT,
  howItWorks: HOW_IT_WORKS_CONTENT,
  aboutUs: ABOUT_US_CONTENT,
  teachers: TEACHERS_CONTENT,
  learningExperience: LEARNING_EXPERIENCE_CONTENT,
  testimonials: TESTIMONIAL_CONTENT,
  blog: BLOG_CONTENT,
  community: COMMUNITY_CONTENT,
  pricing: PRICING_CONTENT,
  faq: FAQ_CONTENT,
  finalCta: FINAL_CTA_CONTENT,
  footer: FOOTER_CONTENT,
};

export type LandingContent = typeof EN_CONTENT;

const VI_TEXT: Record<string, string> = {
  LINGORA: "LINGORA",
  "ENGLISH & VIETNAMESE · REAL CONNECTIONS": "TIẾNG ANH & TIẾNG VIỆT · KẾT NỐI THẬT",
  "Learn a Language. Connect to a New World": "Học một ngôn ngữ. Mở ra một thế giới mới",
  "Master English or Vietnamese through real conversations, supportive teachers, and cultural moments designed around everyday life.":
    "Học tiếng Anh hoặc tiếng Việt qua những cuộc trò chuyện chân thực, cùng giáo viên tận tâm và trải nghiệm văn hóa gần gũi với đời sống.",
  "Book a Free Trial": "Đặt lịch học thử miễn phí",
  "Explore Courses": "Khám phá khóa học",
  "Different backgrounds. One shared language journey.":
    "Khác biệt xuất phát điểm, chung một hành trình ngôn ngữ.",
  "A conversation worth starting at LINGORA": "Một cuộc trò chuyện đáng bắt đầu tại LINGORA",
  "Hello, world.": "Xin chào thế giới.",
  "Xin chào, thế giới.": "Hello, world.",
  "Students welcomed": "Học viên đã tham gia",
  "Expert teachers": "Giáo viên giàu chuyên môn",
  "Student satisfaction": "Mức độ hài lòng của học viên",
  "Countries connected": "Quốc gia kết nối",
  "Our growing community, by the numbers. Figures are illustrative placeholders until live launch.":
    "Cộng đồng ngày càng lớn mạnh qua những con số. Các số liệu hiện là nội dung minh họa trước khi ra mắt.",
  "TWO LANGUAGES. LIMITLESS POSSIBILITIES.": "HAI NGÔN NGỮ. MUÔN VÀN CƠ HỘI.",
  "Choose Your Learning Journey": "Chọn hành trình học tập của bạn",
  "A new language opens doors. Let’s find your pathway into natural conversation.":
    "Ngôn ngữ mới mở ra nhiều cánh cửa. Cùng tìm lộ trình giúp bạn giao tiếp tự nhiên.",
  "GLOBAL COMMUNICATION": "GIAO TIẾP TOÀN CẦU",
  "Learn English": "Học tiếng Anh",
  "Build everyday fluency, workplace confidence, and natural pronunciation with guided conversation.":
    "Cải thiện giao tiếp hằng ngày, tự tin nơi công sở và phát âm tự nhiên qua các buổi luyện nói có hướng dẫn.",
  "1-on-1 & small-group speaking sessions": "Buổi luyện nói 1-1 và nhóm nhỏ",
  "Practical business, travel & daily topics": "Chủ đề thực tế về công việc, du lịch và đời sống",
  "All CEFR levels welcome": "Chào đón mọi trình độ theo CEFR",
  "Explore English": "Khám phá khóa học tiếng Anh",
  "English learning pathway at LINGORA": "Lộ trình học tiếng Anh tại LINGORA",
  "A language for your world.": "Ngôn ngữ mở ra thế giới của bạn.",
  English: "Tiếng Anh",
  "Learn for work, study, travel, or everyday life with patient guidance.":
    "Học để làm việc, học tập, du lịch hoặc giao tiếp hằng ngày với sự hướng dẫn tận tình.",
  "All levels welcome — from first conversations to polished fluency.":
    "Chào đón mọi trình độ — từ những câu nói đầu tiên đến giao tiếp lưu loát.",
  "Online & in-center options tailored to your weekly rhythm.":
    "Lựa chọn học trực tuyến hoặc tại trung tâm phù hợp với lịch trình mỗi tuần.",
  "CULTURE & CONNECTION": "VĂN HÓA & KẾT NỐI",
  "Learn Vietnamese": "Học tiếng Việt",
  "Feel at home in Vietnam—order coffee, chat with neighbors, and explore local culture naturally.":
    "Tự tin hòa nhập tại Việt Nam — gọi cà phê, trò chuyện với hàng xóm và khám phá văn hóa địa phương.",
  "Southern & Northern accent guidance": "Hướng dẫn giọng miền Nam và miền Bắc",
  "Tone confidence through real-life dialogues": "Tự tin với thanh điệu qua hội thoại thực tế",
  "Cultural context for living & working in Vietnam":
    "Hiểu văn hóa khi sống và làm việc tại Việt Nam",
  "Explore Vietnamese": "Khám phá khóa học tiếng Việt",
  "Vietnamese learning pathway at LINGORA": "Lộ trình học tiếng Việt tại LINGORA",
  Vietnamese: "Tiếng Việt",
  "Navigate cafés, neighborhoods, and meaningful local friendships with ease.":
    "Tự tin giao tiếp tại quán cà phê, khu phố và xây dựng những tình bạn địa phương ý nghĩa.",
  "All levels welcome — tones, everyday phrases, and cultural nuance.":
    "Chào đón mọi trình độ — cùng học thanh điệu, mẫu câu hằng ngày và sắc thái văn hóa.",
  "Online & in-center options led by warm native teachers.":
    "Học trực tuyến hoặc tại trung tâm cùng giáo viên bản ngữ thân thiện.",
  "LEARNING, BUILT AROUND YOU": "LỘ TRÌNH HỌC DÀNH RIÊNG CHO BẠN",
  "Everything You Need to Speak with Confidence": "Mọi điều bạn cần để giao tiếp tự tin",
  "Less memorizing. More moments that make a new language feel natural.":
    "Bớt học thuộc lòng, thêm trải nghiệm giúp ngôn ngữ mới trở nên tự nhiên.",
  "Personalized Learning Paths": "Lộ trình học cá nhân hóa",
  "Lessons shaped around your goals, current pace, and the real situations you care about most.":
    "Bài học được thiết kế theo mục tiêu, nhịp độ và những tình huống thực tế bạn quan tâm.",
  "Expert Native and Professional Teachers": "Giáo viên bản ngữ và chuyên môn cao",
  "Warm, qualified guides who listen closely and give encouraging, actionable feedback.":
    "Giáo viên tận tâm, giàu chuyên môn, luôn lắng nghe và đưa ra góp ý thiết thực, khích lệ.",
  "Real-Life Conversation Practice": "Thực hành hội thoại đời thường",
  "Speak from day one with natural dialogues, role-plays, and topics drawn from daily life.":
    "Bắt đầu nói ngay từ buổi đầu với hội thoại tự nhiên, nhập vai và chủ đề gần gũi.",
  "Flexible Online and Offline Learning": "Học trực tuyến và trực tiếp linh hoạt",
  "Join from anywhere online or step into our welcoming studio spaces when it suits your schedule.":
    "Học trực tuyến ở bất cứ đâu hoặc ghé không gian thân thiện của chúng tôi khi phù hợp lịch trình.",
  "Progress Tracking": "Theo dõi tiến độ",
  "Clear milestones and gentle check-ins so you can notice every step forward in your confidence.":
    "Các cột mốc rõ ràng và buổi trao đổi nhẹ nhàng giúp bạn nhận ra từng bước tiến bộ.",
  "Cultural Immersion": "Trải nghiệm văn hóa",
  "Connect vocabulary with idioms, customs, food, and stories from English and Vietnamese communities.":
    "Kết nối từ vựng với thành ngữ, phong tục, ẩm thực và câu chuyện của cộng đồng Anh ngữ, Việt ngữ.",
  "A SIMPLE START": "KHỞI ĐẦU ĐƠN GIẢN",
  "Three steps. A whole new world.": "Ba bước. Mở ra thế giới mới.",
  "Choose Your Language": "Chọn ngôn ngữ",
  "Tell us what you want to say, and where you are starting from.":
    "Chia sẻ mục tiêu giao tiếp và trình độ hiện tại của bạn.",
  "Meet Your Teacher": "Gặp gỡ giáo viên",
  "Find the right guide for your goals and schedule.":
    "Tìm giáo viên phù hợp với mục tiêu và lịch trình của bạn.",
  "Start Speaking with Confidence": "Bắt đầu giao tiếp tự tin",
  "Bring your learning to life, one real conversation at a time.":
    "Ứng dụng điều đã học qua từng cuộc trò chuyện thực tế.",
  "THE LINGORA WAY": "PHONG CÁCH LINGORA",
  "Language Is More Than Words": "Ngôn ngữ không chỉ là lời nói",
  "It’s belonging. It’s possibility. It’s the bridge between two worlds.":
    "Đó là sự gắn kết, những cơ hội và nhịp cầu nối hai thế giới.",
  "LINGORA is a language-learning concept built around human connection—combining thoughtful teaching with genuine everyday conversation.":
    "LINGORA là ý tưởng học ngôn ngữ lấy kết nối con người làm trọng tâm, kết hợp phương pháp giảng dạy chu đáo với hội thoại đời thường chân thực.",
  "Our vision is a world where language brings people closer, whether you are building a career in English or finding home in Vietnamese.":
    "Chúng tôi mong muốn ngôn ngữ đưa mọi người đến gần nhau hơn — dù bạn đang phát triển sự nghiệp bằng tiếng Anh hay tìm thấy cảm giác thân thuộc qua tiếng Việt.",
  "A place for open minds and new beginnings.":
    "Nơi dành cho những tâm hồn cởi mở và khởi đầu mới.",
  "GOOD PEOPLE. GREAT CONVERSATIONS.": "CON NGƯỜI THÂN THIỆN. TRÒ CHUYỆN TUYỆT VỜI.",
  "Meet your guides to a new language.": "Gặp gỡ những người đồng hành cùng bạn học ngôn ngữ.",
  "Supportive teachers who make room for your voice from the very first session.":
    "Giáo viên tận tâm khuyến khích bạn cất tiếng nói ngay từ buổi học đầu tiên.",
  "Concept portraits and teacher profiles are illustrative placeholders.":
    "Ảnh chân dung và hồ sơ giáo viên hiện là nội dung minh họa.",
  "Meet All Teachers": "Gặp gỡ tất cả giáo viên",
  "Meet Our Team": "Gặp gỡ đội ngũ của chúng tôi",
  "LINGORA studio and community space": "Không gian học tập và sinh hoạt cộng đồng LINGORA",
  "Teacher name · 01": "Giáo viên · 01",
  "English Conversation Guide": "Giáo viên hội thoại tiếng Anh",
  "English · Vietnamese": "Tiếng Anh · Tiếng Việt",
  "Specializes in helping learners speak naturally at work and in daily life without overthinking grammar.":
    "Hỗ trợ học viên giao tiếp tự nhiên trong công việc và đời sống mà không quá lo lắng về ngữ pháp.",
  "English teacher portrait": "Chân dung giáo viên tiếng Anh",
  "Teacher name · 02": "Giáo viên · 02",
  "Vietnamese Language & Culture": "Ngôn ngữ và văn hóa Việt Nam",
  "Vietnamese · English": "Tiếng Việt · Tiếng Anh",
  "Guides expats and travelers through Vietnamese tones, café banter, and cultural nuance.":
    "Đồng hành cùng người nước ngoài và du khách học thanh điệu, hội thoại ở quán cà phê và sắc thái văn hóa Việt.",
  "Vietnamese teacher portrait": "Chân dung giáo viên tiếng Việt",
  "Teacher name · 03": "Giáo viên · 03",
  "Bilingual Fluency Mentor": "Người hướng dẫn giao tiếp song ngữ",
  "Focuses on confidence-building dialogues, pronunciation clarity, and personalized feedback.":
    "Tập trung xây dựng sự tự tin qua hội thoại, phát âm rõ ràng và góp ý cá nhân hóa.",
  "Conversation mentor portrait": "Chân dung người hướng dẫn hội thoại",
  "LESS TEXTBOOK. MORE REAL LIFE.": "BỚT GIÁO TRÌNH. THÊM TRẢI NGHIỆM THẬT.",
  "Don’t just learn it. Live it.": "Đừng chỉ học. Hãy sống cùng ngôn ngữ.",
  "Practice a café order. Navigate a new neighborhood. Express yourself in moments that matter.":
    "Tập gọi món ở quán cà phê, khám phá khu phố mới và thể hiện bản thân trong những khoảnh khắc ý nghĩa.",
  "Conversation practice with real people": "Luyện hội thoại cùng người thật",
  "Interactive lessons & everyday scenarios": "Bài học tương tác và tình huống hằng ngày",
  "Cultural activities that bring words to life":
    "Hoạt động văn hóa giúp ngôn từ trở nên sống động",
  "Personalized feedback, every step of the way": "Góp ý cá nhân hóa trên suốt hành trình",
  "Neighborhood café culture in Vietnam": "Văn hóa quán cà phê địa phương tại Việt Nam",
  "A LITTLE VIETNAMESE, A BIG CONNECTION": "MỘT CHÚT TIẾNG VIỆT, THÊM NHIỀU KẾT NỐI",
  "At your neighborhood café": "Tại quán cà phê gần nhà",
  "“Cho mình một cà phê sữa đá.”": "“Cho mình một cà phê sữa đá.”",
  "One iced coffee with milk, please.": "Cho mình một cà phê sữa đá nhé.",
  "✓  Real-world practice": "✓  Thực hành trong đời sống",
  "A little braver today.": "Hôm nay tự tin hơn một chút.",
  "SMALL MOMENTS. MEANINGFUL CHANGE.": "KHOẢNH KHẮC NHỎ. THAY ĐỔI Ý NGHĨA.",
  "“The best part isn’t getting every word perfect—it’s realizing you just had a real conversation, shared a laugh, and felt understood.”":
    "“Điều tuyệt vời nhất không phải là nói đúng mọi từ — mà là nhận ra mình vừa có một cuộc trò chuyện thật, cùng chia sẻ tiếng cười và cảm thấy được thấu hiểu.”",
  "Illustrative testimonial — sample copy for concept preview.":
    "Lời chia sẻ minh họa — nội dung mẫu cho bản xem trước ý tưởng.",
  "Student name": "Tên học viên",
  "[Country / background]\nVietnamese conversation learner":
    "[Quốc gia / thông tin]\nHọc viên hội thoại tiếng Việt",
  "A little confidence changes everything.": "Thêm một chút tự tin, mọi điều đều đổi khác.",
  "THE LINGORA JOURNAL": "TẠP CHÍ LINGORA",
  "Learn Something New Every Day": "Mỗi ngày học thêm điều mới",
  "Fresh perspectives for curious people. Tips, stories, and cultural notes.":
    "Góc nhìn mới dành cho những tâm hồn ham học hỏi: mẹo hay, câu chuyện và ghi chú văn hóa.",
  "Also in the journal: Travel & living in Vietnam · Everyday English habits":
    "Còn trên tạp chí: Du lịch và đời sống tại Việt Nam · Thói quen tiếng Anh mỗi ngày",
  "Explore All Articles": "Khám phá tất cả bài viết",
  "LEARNING HABITS": "THÓI QUEN HỌC TẬP",
  "5 small habits for bigger conversations": "5 thói quen nhỏ giúp cuộc trò chuyện thêm phong phú",
  "Start small. Say hello, ask one question, and let consistency build confidence faster than cramming.":
    "Bắt đầu từ điều nhỏ: chào hỏi, đặt một câu hỏi và duy trì đều đặn để tự tin hơn thay vì học dồn.",
  "4 min read": "Đọc trong 4 phút",
  "Two people chatting over coffee": "Hai người trò chuyện bên ly cà phê",
  "1. Make room for five minutes of speaking aloud every day.":
    "1. Dành năm phút mỗi ngày để luyện nói thành tiếng.",
  "2. Keep three go-to follow-up questions ready.":
    "2. Chuẩn bị sẵn ba câu hỏi nối tiếp quen thuộc.",
  "3. Celebrate being understood, not perfection.":
    "3. Hãy vui vì được thấu hiểu, không cần phải hoàn hảo.",
  "VIETNAM CULTURE": "VĂN HÓA VIỆT NAM",
  "Beyond “xin chào”: finding connection in Vietnam":
    "Không chỉ là “xin chào”: tìm kiếm sự gắn kết tại Việt Nam",
  "From morning iced coffee to warm neighborhood greetings, discover the phrases that open doors.":
    "Từ ly cà phê sáng đến lời chào thân tình trong khu phố, hãy khám phá những câu nói mở ra kết nối.",
  "5 min read": "Đọc trong 5 phút",
  "Vietnamese street and café culture": "Văn hóa đường phố và quán cà phê Việt Nam",
  "1. Learn how pronouns show warmth and respect.":
    "1. Tìm hiểu cách đại từ thể hiện sự thân tình và tôn trọng.",
  "2. Practice ordering your favorite street food naturally.":
    "2. Luyện gọi món ăn đường phố yêu thích thật tự nhiên.",
  "3. Listen for rhythm and melody in everyday speech.":
    "3. Lắng nghe nhịp điệu và ngữ điệu trong lời ăn tiếng nói hằng ngày.",
  CONFIDENCE: "SỰ TỰ TIN",
  "Find the words. Find your confidence.": "Tìm thấy lời muốn nói, tìm thấy sự tự tin.",
  "Why supportive conversation partners help turn passive vocabulary into natural expression.":
    "Vì sao bạn đồng hành tận tâm giúp biến vốn từ thụ động thành cách diễn đạt tự nhiên.",
  "3 min read": "Đọc trong 3 phút",
  "English learning community session": "Buổi sinh hoạt cộng đồng học tiếng Anh",
  "1. Pair new words with real stories from your week.":
    "1. Gắn từ mới với những câu chuyện thật trong tuần của bạn.",
  "2. Ask for gentle corrections after you finish a thought.":
    "2. Nhờ góp ý nhẹ nhàng sau khi bạn nói xong ý của mình.",
  "3. Track moments you felt proud speaking.":
    "3. Ghi lại những khoảnh khắc bạn tự hào vì đã lên tiếng.",
  "FIND YOUR PEOPLE": "TÌM THẤY CỘNG ĐỒNG CỦA BẠN",
  "Learn Together. Grow Together.": "Cùng học hỏi. Cùng trưởng thành.",
  "Language is a team sport. Find a welcoming community where mistakes are part of the story.":
    "Học ngôn ngữ là hành trình đồng đội. Hãy tìm một cộng đồng cởi mở, nơi sai sót cũng là một phần câu chuyện.",
  "Language exchange  ·  Cultural events\nStudent meetups  ·  Conversation clubs":
    "Trao đổi ngôn ngữ  ·  Sự kiện văn hóa\nGặp gỡ học viên  ·  Câu lạc bộ hội thoại",
  "Join Our Community": "Tham gia cộng đồng",
  "Our international community gathering": "Buổi gặp gỡ cộng đồng quốc tế của chúng tôi",
  "Come for the language. Stay for the connection.": "Đến để học ngôn ngữ. Ở lại vì những kết nối.",
  "ROOM FOR EVERY KIND OF LEARNER": "LỘ TRÌNH CHO MỌI NGƯỜI HỌC",
  "Find the Right Learning Plan": "Tìm gói học phù hợp",
  "A clear next step, whatever your starting point or weekly rhythm.":
    "Bước tiếp theo rõ ràng, dù bạn bắt đầu từ đâu hay có lịch trình thế nào.",
  "All prices, lesson quantities, and inclusions shown above are sample placeholders for prototype preview.":
    "Giá, số lượng buổi học và quyền lợi ở trên chỉ là nội dung minh họa cho bản xem trước.",
  "LEARN YOUR WAY": "HỌC THEO CÁCH CỦA BẠN",
  Starter: "Cơ bản",
  "Build a strong foundation.": "Xây dựng nền tảng vững chắc.",
  "[Price]": "[Giá]",
  "/ [lesson package]": "/ [gói bài học]",
  "✓  [Lessons per package]": "✓  [Số buổi trong gói]",
  "✓  [Lesson duration & format]": "✓  [Thời lượng và hình thức học]",
  "✓  Personalized study notes": "✓  Ghi chú học tập cá nhân hóa",
  "✓  Community meetup access": "✓  Tham gia các buổi gặp gỡ cộng đồng",
  "Choose Starter": "Chọn gói Cơ bản",
  "RECOMMENDED FOR STEADY PROGRESS": "ĐỀ XUẤT ĐỂ TIẾN BỘ ĐỀU ĐẶN",
  Standard: "Tiêu chuẩn",
  "Make learning a regular part of life.": "Đưa việc học thành một phần thường nhật.",
  "✓  Dedicated teacher matching": "✓  Kết nối với giáo viên phù hợp",
  "✓  Weekly conversation club access": "✓  Tham gia câu lạc bộ hội thoại hằng tuần",
  "Choose Standard": "Chọn gói Tiêu chuẩn",
  Premium: "Nâng cao",
  "More focus. More personal support.": "Tập trung hơn. Hỗ trợ cá nhân sát sao hơn.",
  "✓  1-on-1 custom curriculum": "✓  Giáo trình riêng 1-1",
  "✓  Priority scheduling & cultural coaching": "✓  Ưu tiên xếp lịch và hướng dẫn văn hóa",
  "Choose Premium": "Chọn gói Nâng cao",
  "A LITTLE CLARITY GOES A LONG WAY": "HIỂU RÕ HƠN, TỰ TIN HƠN",
  "Good Questions. Clear Answers.": "Câu hỏi hay. Câu trả lời rõ ràng.",
  "Still curious? We’re always happy to help you choose the right starting point.":
    "Bạn vẫn còn thắc mắc? Chúng tôi luôn sẵn lòng giúp bạn chọn điểm khởi đầu phù hợp.",
  "Contact Us": "Liên hệ",
  "Which languages can I learn?": "Tôi có thể học những ngôn ngữ nào?",
  "LINGORA focuses on English and Vietnamese, with pathways tailored for everyday conversation, work, study, and cultural immersion.":
    "LINGORA tập trung vào tiếng Anh và tiếng Việt, với lộ trình phù hợp cho giao tiếp hằng ngày, công việc, học tập và trải nghiệm văn hóa.",
  "Are classes online or offline?": "Lớp học diễn ra trực tuyến hay trực tiếp?",
  "Both options are available. You can learn live online from anywhere or join in-center sessions and community meetups.":
    "Bạn có thể chọn cả hai hình thức: học trực tuyến ở bất cứ đâu hoặc tham gia lớp tại trung tâm và các buổi gặp gỡ cộng đồng.",
  "Can beginners join?": "Người mới bắt đầu có thể tham gia không?",
  "Yes! Whether you are starting from your very first hello or building toward confident fluency, we match lessons to your level.":
    "Có! Dù bạn mới bắt đầu từ lời chào đầu tiên hay đang hướng đến giao tiếp lưu loát, bài học sẽ phù hợp với trình độ của bạn.",
  "How do I choose a teacher?": "Làm thế nào để chọn giáo viên?",
  "During your free trial, we learn about your goals and preferred style and pair you with a guide who fits your pace.":
    "Trong buổi học thử miễn phí, chúng tôi tìm hiểu mục tiêu, phong cách học của bạn và kết nối bạn với giáo viên phù hợp.",
  "Can I book a trial lesson?": "Tôi có thể đặt buổi học thử không?",
  "Yes—every new learner can book a free trial conversation to experience our approach before choosing a plan.":
    "Có — mọi học viên mới đều có thể đặt buổi hội thoại thử miễn phí để trải nghiệm phương pháp trước khi chọn gói học.",
  "What is the cancellation policy?": "Chính sách hủy buổi học như thế nào?",
  "Flexible rescheduling is built into every plan so life’s surprises never derail your momentum.":
    "Mọi gói học đều hỗ trợ đổi lịch linh hoạt để những việc bất ngờ không làm gián đoạn hành trình của bạn.",
  "How do I join the community?": "Làm thế nào để tham gia cộng đồng?",
  "Click “Join Our Community” or attend any of our weekly language exchanges and cultural workshops.":
    "Nhấn “Tham gia cộng đồng” hoặc đến các buổi trao đổi ngôn ngữ và hội thảo văn hóa hằng tuần.",
  "A NEW CHAPTER STARTS WITH HELLO.": "CHƯƠNG MỚI BẮT ĐẦU TỪ LỜI CHÀO.",
  "Your Next Conversation Starts Here.": "Cuộc trò chuyện tiếp theo bắt đầu tại đây.",
  "Take the first step toward a new language with a friendly trial session—no pressure, just real conversation.":
    "Bắt đầu hành trình ngôn ngữ mới với buổi học thử thân thiện — không áp lực, chỉ có những cuộc trò chuyện chân thực.",
  "Book Your Free Trial": "Đặt buổi học thử miễn phí",
  "A world of conversation.\nA community to belong to.":
    "Thế giới của những cuộc trò chuyện.\nCộng đồng để bạn thuộc về.",
  "[Contact email]": "[Email liên hệ]",
  "[Phone number]": "[Số điện thoại]",
  "[Center address]": "[Địa chỉ trung tâm]",
  Learn: "Học tập",
  "English courses": "Khóa học tiếng Anh",
  "Vietnamese courses": "Khóa học tiếng Việt",
  "Our teachers": "Giáo viên của chúng tôi",
  "Plans & pricing": "Gói học và học phí",
  "About us": "Về chúng tôi",
  "Our community": "Cộng đồng của chúng tôi",
  "Contact us": "Liên hệ",
  "Book a free trial": "Đặt buổi học thử miễn phí",
  Explore: "Khám phá",
  "Learning resources": "Tài liệu học tập",
  "Vietnamese culture": "Văn hóa Việt Nam",
  "Student stories": "Câu chuyện học viên",
  "Events & meetups": "Sự kiện và gặp gỡ",
  "Instagram ↗": "Instagram ↗",
  "Facebook ↗": "Facebook ↗",
  "LinkedIn ↗": "LinkedIn ↗",
  "© [Year] LINGORA. All rights reserved.": "© [Năm] LINGORA. Đã đăng ký bản quyền.",
  "Concept design. Photography is illustrative and copy/metrics are prototype placeholders.":
    "Thiết kế ý tưởng. Hình ảnh, nội dung và số liệu chỉ mang tính minh họa.",
};

const NON_TRANSLATABLE_KEYS = new Set(["id", "image", "href", "icon", "value", "number"]);

function translateVietnamese(value: unknown, key = "content", path = "content"): unknown {
  if (typeof value === "string") {
    if (NON_TRANSLATABLE_KEYS.has(key)) return value;

    const translated = VI_TEXT[value];
    if (!translated) {
      throw new Error(`Missing Vietnamese translation for ${path}: "${value}"`);
    }

    return translated;
  }

  if (Array.isArray(value)) {
    return value.map((item, index) => translateVietnamese(item, key, `${path}[${index}]`));
  }

  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([childKey, childValue]) => [
        childKey,
        translateVietnamese(childValue, childKey, `${path}.${childKey}`),
      ])
    );
  }

  return value;
}

const VI_CONTENT = translateVietnamese(EN_CONTENT) as LandingContent;

export function getLandingContent(locale: Locale): LandingContent {
  return locale === "vi" ? VI_CONTENT : EN_CONTENT;
}
