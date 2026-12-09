import type { INavListItem } from "@/types";
import type { Locale } from "./config";

export interface SiteMessages {
  navigation: {
    homeLinkLabel: string;
    mainLabel: string;
    mobileLabel: string;
    mobileMenuLabel: string;
    items: INavListItem[];
  };
  actions: {
    login: string;
    bookTrial: string;
  };
  languageSelector: {
    selectLanguage: string;
    groupLabel: string;
    optionsHeading: string;
    availableLanguages: string;
    preview: string;
  };
  theme: {
    switchToLight: string;
    switchToDark: string;
  };
  mobileNavigation: {
    open: string;
    close: string;
    closeOverlay: string;
  };
  opensInNewTab: string;
  socialProofLabel: string;
  heroAvatarLabel: string;
  testimonialAvatarLabel: string;
  readArticle: string;
  overlays: {
    dialogTitle: string;
    closeDialog: string;
    planLabels: Record<"starter" | "standard" | "premium", string>;
    bookingTitle: string;
    bookingDescription: string;
    trialPlan: string;
    noPlan: string;
    name: string;
    namePlaceholder: string;
    nameRequired: string;
    email: string;
    emailPlaceholder: string;
    emailRequired: string;
    practiceLanguage: string;
    englishConversation: string;
    vietnameseConversation: string;
    bothLanguages: string;
    bookingHelper: string;
    requestTrial: string;
    sampleBookingNotice: string;
    bookingSuccessTitle: string;
    trialPreview: string;
    bookingSuccessDescription: string;
    nothingSent: string;
    backToExploring: string;
    contactTitle: string;
    contactDescription: string;
    emailOrMessage: string;
    sendMessage: string;
    messageReceived: string;
    sampleContactNotice: string;
    bookTrial: string;
    journalTitle: string;
    journalDescription: string;
    sampleEditorial: string;
    articlePreview: string;
    meetTeachersTitle: string;
    teachersDescription: string;
    welcomeBack: string;
    loginDescription: string;
    password: string;
    passwordPlaceholder: string;
    login: string;
    loginStatus: string;
    signInNotice: string;
    findYourPeople: string;
    communityDescription: string;
    joinCommunity: string;
    communityJoined: string;
    communityNotice: string;
  };
}

const EN_MESSAGES: SiteMessages = {
  navigation: {
    homeLinkLabel: "LINGORA home",
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
    mobileMenuLabel: "Mobile navigation menu",
    items: [
      { id: "home", href: "#home", label: "Home" },
      { id: "courses", href: "#courses", label: "Courses" },
      { id: "features", href: "#features", label: "Features" },
      { id: "about-us", href: "#about-us", label: "About Us" },
      { id: "blog", href: "#blog", label: "Blog" },
      { id: "community", href: "#community", label: "Community" },
      { id: "pricing", href: "#pricing", label: "Pricing" },
    ],
  },
  actions: {
    login: "Login",
    bookTrial: "Book a Free Trial",
  },
  languageSelector: {
    selectLanguage: "Select language",
    groupLabel: "Language options",
    optionsHeading: "Language options",
    availableLanguages: "Available languages",
    preview: "Choose your language. Page content updates to match.",
  },
  theme: {
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
  },
  mobileNavigation: {
    open: "Open navigation",
    close: "Close navigation",
    closeOverlay: "Close navigation overlay",
  },
  opensInNewTab: "(opens in a new tab)",
  socialProofLabel: "Community highlights",
  heroAvatarLabel: "LINGORA learner community",
  testimonialAvatarLabel: "Student avatar",
  readArticle: "Read article",
  overlays: {
    dialogTitle: "LINGORA dialog",
    closeDialog: "Close dialog",
    planLabels: {
      starter: "Starter Plan",
      standard: "Standard Plan",
      premium: "Premium Plan",
    },
    bookingTitle: "Let’s start with hello.",
    bookingDescription: "Book a free trial in English or Vietnamese.",
    trialPlan: "Free trial",
    noPlan: "Free trial · No plan selected",
    name: "Your name",
    namePlaceholder: "e.g. Minh Nguyen",
    nameRequired: "Name is required",
    email: "Email address",
    emailPlaceholder: "you@example.com",
    emailRequired: "Email is required",
    practiceLanguage: "Language you’d like to practice",
    englishConversation: "English conversation",
    vietnameseConversation: "Vietnamese conversation",
    bothLanguages: "Both English & Vietnamese",
    bookingHelper: "We’ll help you find a suitable level, teacher, and schedule.",
    requestTrial: "Request My Free Trial",
    sampleBookingNotice:
      "Interactive preview · sample inputs only, no booking data is transmitted.",
    bookingSuccessTitle: "Your next chapter awaits.",
    trialPreview: "Trial request preview",
    bookingSuccessDescription:
      "In the live experience, the LINGORA team will reach out to confirm your preferred time and match you with a friendly teacher.",
    nothingSent: "This is a prototype confirmation. Nothing was sent.",
    backToExploring: "Back to exploring",
    contactTitle: "A question? Say hello.",
    contactDescription: "We’d love to help you find your next step.",
    emailOrMessage: "Your email or message",
    sendMessage: "Send Message",
    messageReceived: "✓ Message preview received. Thank you for reaching out!",
    sampleContactNotice: "Sample contact details · prototype only.",
    bookTrial: "Book a Free Trial",
    journalTitle: "The LINGORA Journal",
    journalDescription: "Explore stories and practical language notes from our team.",
    sampleEditorial: "SAMPLE EDITORIAL",
    articlePreview: "Illustrative article preview",
    meetTeachersTitle: "Meet your guides.",
    teachersDescription: "Supportive teachers for English & Vietnamese conversation.",
    welcomeBack: "Welcome back.",
    loginDescription: "Your learning journey continues here.",
    password: "Password",
    passwordPlaceholder: "••••••••",
    login: "Login",
    loginStatus: "Sign-in preview submitted. Authentication is disabled in concept preview.",
    signInNotice: "Sign-in preview only. Authentication is disabled in this concept preview.",
    findYourPeople: "Find your people.",
    communityDescription:
      "Get updates about language exchange, conversation clubs, and cultural meetups.",
    joinCommunity: "Join the Community",
    communityJoined: "✓ Welcome! Community updates preview confirmed.",
    communityNotice: "Community signup preview · no data is sent.",
  },
};

const VI_MESSAGES: SiteMessages = {
  navigation: {
    homeLinkLabel: "Trang chủ LINGORA",
    mainLabel: "Điều hướng chính",
    mobileLabel: "Điều hướng di động",
    mobileMenuLabel: "Menu điều hướng di động",
    items: [
      { id: "home", href: "#home", label: "Trang chủ" },
      { id: "courses", href: "#courses", label: "Khóa học" },
      { id: "features", href: "#features", label: "Tính năng" },
      { id: "about-us", href: "#about-us", label: "Về chúng tôi" },
      { id: "blog", href: "#blog", label: "Bài viết" },
      { id: "community", href: "#community", label: "Cộng đồng" },
      { id: "pricing", href: "#pricing", label: "Học phí" },
    ],
  },
  actions: {
    login: "Đăng nhập",
    bookTrial: "Đặt lịch học thử miễn phí",
  },
  languageSelector: {
    selectLanguage: "Chọn ngôn ngữ",
    groupLabel: "Tùy chọn ngôn ngữ",
    optionsHeading: "Tùy chọn ngôn ngữ",
    availableLanguages: "Ngôn ngữ hiện có",
    preview: "Chọn ngôn ngữ để cập nhật nội dung trang.",
  },
  theme: {
    switchToLight: "Chuyển sang giao diện sáng",
    switchToDark: "Chuyển sang giao diện tối",
  },
  mobileNavigation: {
    open: "Mở điều hướng",
    close: "Đóng điều hướng",
    closeOverlay: "Đóng lớp phủ điều hướng",
  },
  opensInNewTab: "(mở trong tab mới)",
  socialProofLabel: "Điểm nổi bật của cộng đồng",
  heroAvatarLabel: "Cộng đồng học viên LINGORA",
  testimonialAvatarLabel: "Ảnh đại diện học viên",
  readArticle: "Đọc bài viết",
  overlays: {
    dialogTitle: "Hộp thoại LINGORA",
    closeDialog: "Đóng hộp thoại",
    planLabels: {
      starter: "Gói Cơ bản",
      standard: "Gói Tiêu chuẩn",
      premium: "Gói Nâng cao",
    },
    bookingTitle: "Hãy bắt đầu bằng lời chào.",
    bookingDescription: "Đặt buổi học thử tiếng Anh hoặc tiếng Việt miễn phí.",
    trialPlan: "Học thử miễn phí",
    noPlan: "Học thử miễn phí · Chưa chọn gói",
    name: "Họ và tên",
    namePlaceholder: "Ví dụ: Nguyễn Minh",
    nameRequired: "Vui lòng nhập họ tên",
    email: "Địa chỉ email",
    emailPlaceholder: "ban@example.com",
    emailRequired: "Vui lòng nhập email",
    practiceLanguage: "Bạn muốn luyện tập ngôn ngữ nào?",
    englishConversation: "Hội thoại tiếng Anh",
    vietnameseConversation: "Hội thoại tiếng Việt",
    bothLanguages: "Cả tiếng Anh và tiếng Việt",
    bookingHelper: "Chúng tôi sẽ giúp bạn chọn trình độ, giáo viên và lịch học phù hợp.",
    requestTrial: "Đăng ký buổi học thử",
    sampleBookingNotice: "Bản xem trước tương tác · dữ liệu mẫu, không gửi thông tin đặt lịch.",
    bookingSuccessTitle: "Hành trình mới đang chờ bạn.",
    trialPreview: "Bản xem trước yêu cầu học thử",
    bookingSuccessDescription:
      "Khi hoạt động chính thức, đội ngũ LINGORA sẽ liên hệ xác nhận thời gian phù hợp và kết nối bạn với giáo viên thân thiện.",
    nothingSent: "Đây là xác nhận mẫu. Không có thông tin nào được gửi đi.",
    backToExploring: "Tiếp tục khám phá",
    contactTitle: "Bạn có câu hỏi? Hãy chào chúng tôi.",
    contactDescription: "Chúng tôi sẵn lòng giúp bạn chọn bước tiếp theo.",
    emailOrMessage: "Email hoặc lời nhắn của bạn",
    sendMessage: "Gửi lời nhắn",
    messageReceived: "✓ Đã nhận bản xem trước lời nhắn. Cảm ơn bạn đã liên hệ!",
    sampleContactNotice: "Thông tin liên hệ mẫu · chỉ dùng thử nghiệm.",
    bookTrial: "Đặt lịch học thử miễn phí",
    journalTitle: "Tạp chí LINGORA",
    journalDescription:
      "Khám phá những câu chuyện và ghi chú ngôn ngữ thực tế từ đội ngũ của chúng tôi.",
    sampleEditorial: "BÀI VIẾT MINH HỌA",
    articlePreview: "Bản xem trước bài viết minh họa",
    meetTeachersTitle: "Gặp gỡ người đồng hành.",
    teachersDescription:
      "Giáo viên tận tâm đồng hành cùng bạn luyện hội thoại tiếng Anh và tiếng Việt.",
    welcomeBack: "Chào mừng bạn quay lại.",
    loginDescription: "Hành trình học tập của bạn tiếp tục từ đây.",
    password: "Mật khẩu",
    passwordPlaceholder: "••••••••",
    login: "Đăng nhập",
    loginStatus: "Đã gửi bản xem trước đăng nhập. Tính năng xác thực chưa được bật.",
    signInNotice: "Chỉ là bản xem trước đăng nhập. Xác thực chưa được bật trong bản thử nghiệm.",
    findYourPeople: "Tìm thấy cộng đồng của bạn.",
    communityDescription:
      "Nhận cập nhật về trao đổi ngôn ngữ, câu lạc bộ hội thoại và các buổi gặp gỡ văn hóa.",
    joinCommunity: "Tham gia cộng đồng",
    communityJoined: "✓ Chào mừng bạn! Đã xác nhận bản xem trước cập nhật cộng đồng.",
    communityNotice: "Bản xem trước đăng ký cộng đồng · không gửi dữ liệu.",
  },
};

export function getMessages(locale: Locale): SiteMessages {
  return locale === "vi" ? VI_MESSAGES : EN_MESSAGES;
}
