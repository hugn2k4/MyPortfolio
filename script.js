/**
 * Portfolio — Le Cong Hung
 * Motion: GSAP ScrollTrigger
 * Projects: featured grid + modal; dedicated case studies for Siupo products
 */

const translations = {
  en: {
    "nav.recruiter": "Overview",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "hero.eyebrow": "Full-stack Developer · Fresh graduate",
    "hero.title": "I'm Le Cong Hung — a fresh graduate looking for a Fresher role.",
    "hero.desc":
      "I build end-to-end web apps through school projects you can open: a solo marketplace at siupo.pro.vn and a team ordering & booking app at siupo.id.vn.",
    "hero.availability": "Open to Front-end / Full-stack Intern or Fresher roles",
    "hero.ctaProjects": "View Featured Projects",
    "hero.ctaContact": "Contact Me",
    "hero.ctaCv": "View CV",
    "hero.ctaCvDownload": "Download PDF",
    "cv.modalTitle": "CV — Le Cong Hung",
    "cv.fallback": "If the preview does not load, use Download PDF inside this popup.",
    "snapshot.title": "Recruiter Snapshot",
    "snapshot.subtitle": "Quick highlights to evaluate my fit in under 30 seconds.",
    "snapshot.roleTitle": "Target Role",
    "snapshot.roleText": "Front-end Intern / Full-stack Intern / Fresher Developer",
    "snapshot.coreTitle": "Core Stack",
    "snapshot.impactTitle": "Experience",
    "snapshot.impactText": "Graduation thesis marketplace (siupo.pro.vn) + team capstone restaurant app (siupo.id.vn)",
    "snapshot.softTitle": "Value I Bring",
    "snapshot.softText": "Ownership, system thinking, fast iteration, and clear teamwork communication",
    "projects.title": "Featured Projects",
    "projects.subtitle": "Siupo projects open full case studies. Other work opens a quick modal.",
    "experience.title": "Experience Timeline",
    "experience.subtitle": "How I have grown through real projects and collaboration.",
    "experience.eduTitle": "Information Technology Student",
    "experience.eduText": "HCMC University of Technology and Education",
    "experience.internTitle": "Software Engineer Intern",
    "experience.internText": "2-month internship at CHIPS Joint Stock Company (Angular, Python, REST API).",
    "experience.teamTitle": "Siupo Products & Team Projects",
    "experience.teamText":
      "Built Siupo Platform thesis (siupo.pro.vn) solo and led the Siupo Restaurant capstone (siupo.id.vn) with Spring Boot + React/Next.js.",
    "experience.goalTitle": "Career Focus",
    "experience.goalText": "Looking for internship/junior opportunities to contribute and level up quickly.",
    "skills.title": "Technical Strengths",
    "skills.subtitle": "What I can contribute from day one.",
    "skills.feUi": "Build UI quickly with libraries like Material UI, Ant Design, and shadcn/ui",
    "skills.fe2": "Responsive layouts and reusable components",
    "skills.fe3": "Performance and accessibility basics",
    "skills.beAuth": "Authentication and authorization with JWT and Spring Security",
    "skills.beOrm": "Database modeling and ORM with JPA/Hibernate",
    "skills.be3": "Debugging and data handling in real use-cases",
    "skills.teamSystem": "Can analyze requirements and design practical system architecture for product features",
    "skills.team3": "Clear communication and continuous learning mindset",
    "contact.title": "Let us build something useful together",
    "contact.subtitle":
      "If you are hiring for Front-end Intern, Full-stack Intern, or Fresher Developer, I would love to discuss how I can contribute.",
    "contact.name": "Your Name",
    "contact.email": "Your Email",
    "contact.subject": "Subject",
    "contact.message": "Message",
    "contact.namePlaceholder": "Your Name",
    "contact.emailPlaceholder": "you@example.com",
    "contact.subjectPlaceholder": "Hiring Opportunity",
    "contact.messagePlaceholder": "Hello Hung, we have an opening...",
    "contact.send": "Send Message",
    "contact.formSent": "Thanks — your message was sent. I will reply soon.",
    "contact.formSending": "Sending…",
    "contact.formError": "Could not send via form. Opening your email client instead.",
    "footer.backToTop": "Back to top",
    "project.labels.role": "Role",
    "project.labels.problem": "Problem",
    "project.labels.action": "Action",
    "project.labels.impact": "Impact",
    "project.labels.github": "GitHub",
    "project.labels.demo": "View site",
    "project.labels.click": "View case study",
    "project.labels.details": "View details",
    "project.labels.fullCase": "Open full case study",
    "project.labels.caseBadge": "Case study",
  },
  vi: {
    "nav.recruiter": "Tổng Quan",
    "nav.projects": "Dự Án",
    "nav.experience": "Hành Trình",
    "nav.skills": "Kỹ Năng",
    "nav.contact": "Liên Hệ",
    "hero.eyebrow": "Full-stack Developer · Mới tốt nghiệp",
    "hero.title": "Tôi là Lê Công Hùng — mới tốt nghiệp, đang tìm việc Fresher.",
    "hero.desc":
      "Tôi xây web app end-to-end qua đồ án môn học / tốt nghiệp, có thể mở xem: marketplace solo tại siupo.pro.vn và app đặt món & đặt bàn theo nhóm tại siupo.id.vn.",
    "hero.availability": "Sẵn sàng cho vị trí Front-end / Full-stack Intern hoặc Fresher",
    "hero.ctaProjects": "Xem Dự Án Nổi Bật",
    "hero.ctaContact": "Liên Hệ Ngay",
    "hero.ctaCv": "Xem CV",
    "hero.ctaCvDownload": "Tải PDF",
    "cv.modalTitle": "CV — Lê Công Hùng",
    "cv.fallback": "Nếu không xem được bản xem trước, hãy dùng Tải PDF trong popup.",
    "snapshot.title": "Tổng Quan Cho Nhà Tuyển Dụng",
    "snapshot.subtitle": "Các điểm chính để đánh giá độ phù hợp của mình trong chưa tới 30 giây.",
    "snapshot.roleTitle": "Vị Trí Mục Tiêu",
    "snapshot.roleText": "Front-end Intern / Full-stack Intern / Fresher Developer",
    "snapshot.coreTitle": "Công Nghệ Chính",
    "snapshot.impactTitle": "Kinh Nghiệm",
    "snapshot.impactText": "Đồ án tốt nghiệp marketplace (siupo.pro.vn) + đồ án nhóm nhà hàng (siupo.id.vn)",
    "snapshot.softTitle": "Giá Trị Mang Lại",
    "snapshot.softText": "Tinh thần ownership, tư duy hệ thống, cải tiến nhanh và phối hợp nhóm rõ ràng",
    "projects.title": "Dự Án Nổi Bật",
    "projects.subtitle": "Hai dự án Siupo mở case study đầy đủ. Các dự án khác mở modal nhanh.",
    "experience.title": "Hành Trình Phát Triển",
    "experience.subtitle": "Cách mình trưởng thành qua dự án thực tế và làm việc nhóm.",
    "experience.eduTitle": "Sinh Viên Công Nghệ Thông Tin",
    "experience.eduText": "Đại học Sư phạm Kỹ thuật TP.HCM",
    "experience.internTitle": "Thực Tập Sinh Software Engineer",
    "experience.internText": "Thực tập 2 tháng tại CHIPS Joint Stock Company (Angular, Python, REST API).",
    "experience.teamTitle": "Sản Phẩm Siupo & Dự Án Nhóm",
    "experience.teamText":
      "Tự làm đồ án Siupo Platform (siupo.pro.vn) và dẫn dắt đồ án Siupo Restaurant (siupo.id.vn) với Spring Boot + React/Next.js.",
    "experience.goalTitle": "Mục Tiêu Nghề Nghiệp",
    "experience.goalText": "Tìm cơ hội thực tập/junior để đóng góp và tăng trưởng nhanh.",
    "skills.title": "Thế Mạnh Kỹ Thuật",
    "skills.subtitle": "Những gì mình có thể đóng góp ngay từ ngày đầu.",
    "skills.feUi": "Xây UI nhanh với các thư viện như Material UI, Ant Design và shadcn/ui",
    "skills.fe2": "Thiết kế responsive và component tái sử dụng",
    "skills.fe3": "Nền tảng hiệu năng và accessibility",
    "skills.beAuth": "Xây dựng xác thực và phân quyền với JWT và Spring Security",
    "skills.beOrm": "Thiết kế dữ liệu và ORM với JPA/Hibernate",
    "skills.be3": "Debug và xử lý dữ liệu trong tình huống thực tế",
    "skills.teamSystem": "Có thể phân tích yêu cầu và thiết kế kiến trúc hệ thống thực tế cho tính năng sản phẩm",
    "skills.team3": "Giao tiếp rõ ràng và tinh thần học hỏi liên tục",
    "contact.title": "Cùng nhau tạo ra sản phẩm hữu ích",
    "contact.subtitle":
      "Nếu anh/chị đang tuyển Front-end Intern, Full-stack Intern hoặc Fresher Developer, mình rất mong có cơ hội trao đổi.",
    "contact.name": "Tên của bạn",
    "contact.email": "Email của bạn",
    "contact.subject": "Chủ đề",
    "contact.message": "Nội dung",
    "contact.namePlaceholder": "Tên của bạn",
    "contact.emailPlaceholder": "ban@example.com",
    "contact.subjectPlaceholder": "Cơ hội tuyển dụng",
    "contact.messagePlaceholder": "Chào Hùng, bên mình có vị trí...",
    "contact.send": "Gửi Tin Nhắn",
    "contact.formSent": "Cảm ơn — tin nhắn đã gửi. Mình sẽ phản hồi sớm.",
    "contact.formSending": "Đang gửi…",
    "contact.formError": "Không gửi được qua form. Đang mở ứng dụng email thay thế.",
    "footer.backToTop": "Lên đầu trang",
    "project.labels.role": "Vai trò",
    "project.labels.problem": "Bài toán",
    "project.labels.action": "Cách xử lý",
    "project.labels.impact": "Tác động",
    "project.labels.github": "GitHub",
    "project.labels.demo": "Xem site",
    "project.labels.click": "Xem case study",
    "project.labels.details": "Xem chi tiết",
    "project.labels.fullCase": "Mở case study đầy đủ",
    "project.labels.caseBadge": "Case study",
  },
};

/** Project case studies — metrics power the count-up animation */
const projects = [
  {
    title: {
      en: "Siupo Platform — Restaurant Marketplace",
      vi: "Siupo Platform — Marketplace Nhà Hàng",
    },
    role: {
      en: "Solo Full-stack Developer (Graduation Thesis)",
      vi: "Solo Full-stack Developer (Đồ án tốt nghiệp)",
    },
    description: {
      en: "Graduation thesis: multi-tenant restaurant marketplace with Customer, Merchant, and Admin portals — search, booking, rewards, and AI assistant.",
      vi: "Đồ án tốt nghiệp: marketplace nhà hàng đa tenant với 3 portal Khách / Merchant / Admin — tìm kiếm, đặt bàn, rewards và trợ lý AI.",
    },
    problem: {
      en: "Diners struggle to discover and book restaurants while merchants lack an all-in-one ops + discovery channel under one platform.",
      vi: "Thực khách khó tìm và đặt bàn; merchant thiếu kênh vận hành + khám phá thống nhất trên một nền tảng.",
    },
    action: {
      en: "Built Next.js 16 triple-portal frontend + Spring Boot modular API with hybrid search, booking, SSE notifications, membership/rewards, and Gemini + Qdrant AI assistant; deployed with Docker, Nginx, SSL.",
      vi: "Xây frontend Next.js 16 (3 portal) + API Spring Boot modular với hybrid search, đặt bàn, SSE, membership/rewards và AI Gemini + Qdrant; deploy Docker, Nginx, SSL.",
    },
    impact: {
      en: [
        "Thesis project hosted at siupo.pro.vn — customer, merchant, and admin portals",
        "Admin dashboard sample data: 119 restaurants, 683 bookings, 692 users (not real traffic)",
        "Merchant floor-plan editor + Admin health dashboard with analytics",
      ],
      vi: [
        "Đồ án tốt nghiệp host tại siupo.pro.vn — đủ portal khách, merchant và admin",
        "Số liệu mẫu trên admin: 119 nhà hàng, 683 đặt bàn, 692 user (không phải traffic thật)",
        "Editor sơ đồ bàn merchant + dashboard sức khỏe hệ thống cho admin",
      ],
    },
    metrics: [
      { value: 3, suffix: "", label: { en: "Portals", vi: "Portal" } },
      { value: 119, suffix: "", label: { en: "Sample restaurants", vi: "NH (mẫu)" } },
      { value: 1, suffix: "", label: { en: "Hosted site", vi: "Site đã host" } },
    ],
    image: "./images/projects/project-siupo-platform.webp",
    tech: ["Next.js", "TypeScript", "Spring Boot", "MySQL", "Redis", "Qdrant", "Docker"],
    githubLinks: [
      {
        label: { en: "GitHub Frontend", vi: "GitHub Frontend" },
        url: "https://github.com/hugn2k4/siupo-restaurant-platform-frontend",
      },
      {
        label: { en: "GitHub Backend", vi: "GitHub Backend" },
        url: "https://github.com/hugn2k4/siupo-restaurant-platform-backend",
      },
    ],
    demo: "https://siupo.pro.vn",
    caseStudyUrl: "./projects/siupo-platform.html",
  },
  {
    title: {
      en: "Siupo Restaurant — Ordering & Booking",
      vi: "Siupo Restaurant — Đặt Món & Đặt Bàn",
    },
    role: {
      en: "Team Leader / Full-stack Developer (Capstone)",
      vi: "Team Leader / Full-stack Developer (Đồ án môn học)",
    },
    description: {
      en: "Course capstone: team-built restaurant system for online ordering, table reservation, vouchers, and MoMo payment — hosted at siupo.id.vn.",
      vi: "Đồ án môn học: hệ thống nhà hàng theo nhóm — đặt món online, đặt bàn, voucher và thanh toán MoMo — host tại siupo.id.vn.",
    },
    problem: {
      en: "Restaurants still rely on phone/walk-in for orders and bookings, with weak online payment and fragmented guest flows.",
      vi: "Nhà hàng vẫn phụ thuộc gọi điện/đến quán để đặt món và đặt bàn, thiếu thanh toán online và luồng khách phân mảnh.",
    },
    action: {
      en: "Led a 3-member team to build React + Spring Boot: menu/cart/orders, reservations + QR order-at-table, JWT/OAuth2, MoMo IPN, Redis OTP, Docker on DigitalOcean.",
      vi: "Dẫn dắt nhóm 3 người xây React + Spring Boot: menu/giỏ/đơn, đặt bàn + QR order-at-table, JWT/OAuth2, MoMo IPN, Redis OTP, Docker trên DigitalOcean.",
    },
    impact: {
      en: [
        "Led architecture from UML to a hosted deploy for a 3-person team",
        "Delivered EN/VI customer UI with end-to-end order, booking, and payment",
        "Hosted at siupo.id.vn with Docker + Nginx + SSL",
      ],
      vi: [
        "Dẫn dắt kiến trúc từ UML đến bản host deploy được cho nhóm 3 người",
        "Giao diện khách EN/VI với luồng đặt món, đặt bàn và thanh toán end-to-end",
        "Host tại siupo.id.vn với Docker + Nginx + SSL",
      ],
    },
    metrics: [
      { value: 3, suffix: "", label: { en: "Team led", vi: "Thành viên nhóm" } },
      { value: 23, suffix: "", label: { en: "API controllers", vi: "Controller API" } },
      { value: 1, suffix: "", label: { en: "Hosted site", vi: "Site đã host" } },
    ],
    image: "./images/projects/project-siupo-restaurant.webp",
    tech: ["React", "TypeScript", "Spring Boot", "MySQL", "Redis", "MoMo", "Docker"],
    githubLinks: [
      {
        label: { en: "GitHub Frontend", vi: "GitHub Frontend" },
        url: "https://github.com/hugn2k4/siupo-frontend",
      },
      {
        label: { en: "GitHub Backend", vi: "GitHub Backend" },
        url: "https://github.com/hugn2k4/siupo-backend",
      },
      {
        label: { en: "GitHub Admin", vi: "GitHub Admin" },
        url: "https://github.com/hugn2k4/siupo-frontend-admin",
      },
    ],
    demo: "https://www.siupo.id.vn/",
    caseStudyUrl: "./projects/siupo-restaurant.html",
  },
  {
    title: {
      en: "Jewelry E-commerce Website",
      vi: "Website Thương Mại Điện Tử Trang Sức",
    },
    role: {
      en: "Front-end Developer (team project)",
      vi: "Front-end Developer (dự án nhóm)",
    },
    description: {
      en: "Developed a responsive jewelry e-commerce experience with elegant UI and clear product discovery flow.",
      vi: "Phát triển trải nghiệm thương mại điện tử trang sức responsive với giao diện đẹp và luồng khám phá sản phẩm rõ ràng.",
    },
    problem: {
      en: "The storefront needed a polished mobile-first UI to improve trust and product browsing.",
      vi: "Cửa hàng cần giao diện mobile-first chỉn chu hơn để tăng độ tin cậy và trải nghiệm duyệt sản phẩm.",
    },
    action: {
      en: "Implemented responsive product pages and integrated frontend flows with backend APIs for product/order scenarios.",
      vi: "Xây trang sản phẩm responsive và tích hợp luồng frontend với API backend cho các kịch bản sản phẩm/đơn hàng.",
    },
    impact: {
      en: [
        "Implemented responsive product pages optimized for mobile browsing",
        "Connected UI with backend APIs for product and order flows",
        "Improved visual trust with polished product detail presentation",
      ],
      vi: [
        "Xây trang sản phẩm responsive tối ưu cho mobile",
        "Kết nối giao diện với API backend cho luồng sản phẩm và đơn hàng",
        "Tăng độ tin cậy thị giác bằng trang chi tiết sản phẩm chỉn chu",
      ],
    },
    metrics: [
      { value: 3, suffix: "", label: { en: "Repos shipped", vi: "Repo đã ship" } },
      { value: 100, suffix: "%", label: { en: "Responsive", vi: "Responsive" } },
      { value: 4, suffix: "", label: { en: "Core stack", vi: "Stack chính" } },
    ],
    image: "./images/projects/project-jewelry.jpg",
    tech: ["React", "Spring Boot", "MySQL", "Figma"],
    githubLinks: [
      {
        label: { en: "GitHub FE Customer", vi: "GitHub FE Customer" },
        url: "https://github.com/hugn2k4/jewelry-store-fe-cus",
      },
      {
        label: { en: "GitHub FE Manage", vi: "GitHub FE Manage" },
        url: "https://github.com/hugn2k4/jewelry-store-fe-manage",
      },
      {
        label: { en: "GitHub Backend", vi: "GitHub Backend" },
        url: "https://github.com/hugn2k4/jewelry-store-be",
      },
    ],
    demo: null,
  },
  {
    title: {
      en: "Clothes Store App",
      vi: "Ứng Dụng Cửa Hàng Quần Áo",
    },
    role: {
      en: "Android Developer",
      vi: "Android Developer",
    },
    description: {
      en: "Developed an Android shopping app with product browsing, ordering flow, and purchase tracking.",
      vi: "Phát triển ứng dụng mua sắm Android với duyệt sản phẩm, đặt hàng và theo dõi lịch sử mua sắm.",
    },
    problem: {
      en: "Users needed a simple mobile shopping experience with reliable real-time data updates.",
      vi: "Người dùng cần trải nghiệm mua sắm trên mobile đơn giản với dữ liệu realtime ổn định.",
    },
    action: {
      en: "Built app flows with Firebase authentication and real-time data handling for cart/order lifecycle.",
      vi: "Xây luồng ứng dụng với Firebase authentication và xử lý dữ liệu realtime cho vòng đời giỏ hàng/đơn hàng.",
    },
    impact: {
      en: [
        "Built auth and real-time data flow with Firebase",
        "Designed product listing and cart interactions for better conversion",
        "Handled order lifecycle and purchase history UX",
      ],
      vi: [
        "Xây dựng xác thực và luồng dữ liệu realtime với Firebase",
        "Thiết kế listing sản phẩm và trải nghiệm giỏ hàng tốt hơn",
        "Xử lý vòng đời đơn hàng và UX lịch sử mua sắm",
      ],
    },
    metrics: [
      { value: 1, suffix: "", label: { en: "Native app", vi: "App native" } },
      { value: 3, suffix: "", label: { en: "Core flows", vi: "Luồng chính" } },
      { value: 100, suffix: "%", label: { en: "Realtime", vi: "Realtime" } },
    ],
    image: "./images/projects/project-clothes-store.jpg",
    tech: ["Android Native", "Firebase", "Figma"],
    github: "https://github.com/hugn2k4/StoreClothes.git",
    demo: null,
  },
  {
    title: {
      en: "Wordzy App",
      vi: "Ứng Dụng Wordzy",
    },
    role: {
      en: "Android Developer (team project)",
      vi: "Android Developer (dự án nhóm)",
    },
    description: {
      en: "Created an English learning app with lessons, practice activities, daily streaks, and progress tracking.",
      vi: "Xây dựng ứng dụng học tiếng Anh với bài học, hoạt động luyện tập, streak hằng ngày và theo dõi tiến độ.",
    },
    problem: {
      en: "Learners needed a motivating app that supports daily practice and clear progress visibility.",
      vi: "Người học cần một ứng dụng tạo động lực học mỗi ngày và hiển thị tiến độ rõ ràng.",
    },
    action: {
      en: "Implemented learning modules and engagement features (streak/progress) with a clear mobile-first UX.",
      vi: "Triển khai module học tập và tính năng tăng tương tác (streak/progress) với UX mobile-first rõ ràng.",
    },
    impact: {
      en: [
        "Integrated multi-skill lessons: vocab, grammar, listening, speaking",
        "Improved engagement with streak and progress tracking features",
        "Focused on clear mobile UX for daily learning usage",
      ],
      vi: [
        "Tích hợp bài học đa kỹ năng: từ vựng, ngữ pháp, nghe, nói",
        "Tăng tương tác người dùng bằng streak và theo dõi tiến bộ",
        "Tập trung UX mobile rõ ràng cho thói quen học hằng ngày",
      ],
    },
    metrics: [
      { value: 4, suffix: "", label: { en: "Skill tracks", vi: "Kỹ năng" } },
      { value: 1, suffix: "", label: { en: "Daily streak", vi: "Streak ngày" } },
      { value: 4, suffix: "", label: { en: "Core tech", vi: "Công nghệ" } },
    ],
    image: "./images/projects/project-wordzy.jpg",
    tech: ["Android Native", "Firebase", "WebSocket", "Figma"],
    github: "https://github.com/vanphatit/wordzy.git",
    demo: null,
  },
];

const yearEl = document.getElementById("year");
const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const projectsTrack = document.getElementById("projectsTrack");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const projectModal = document.getElementById("projectModal");
const projectModalClose = document.getElementById("projectModalClose");
const projectModalImage = document.getElementById("projectModalImage");
const projectModalTitle = document.getElementById("projectModalTitle");
const projectModalRole = document.getElementById("projectModalRole");
const projectModalDescription = document.getElementById("projectModalDescription");
const projectModalProblem = document.getElementById("projectModalProblem");
const projectModalAction = document.getElementById("projectModalAction");
const projectModalTech = document.getElementById("projectModalTech");
const projectModalImpact = document.getElementById("projectModalImpact");
const projectModalLinks = document.getElementById("projectModalLinks");
const projectModalLinksTop = document.getElementById("projectModalLinksTop");
const projectModalMetrics = document.getElementById("projectModalMetrics");
const siteHeader = document.querySelector(".site-header");

let currentLang = localStorage.getItem("portfolio-lang") || "en";
let currentTheme = localStorage.getItem("portfolio-theme") || "system";
let activeProjectIndex = null;
let lastFocusedBeforeModal = null;
let prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function t(key) {
  return translations[currentLang][key] || translations.en[key] || key;
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  if (langToggle) {
    langToggle.textContent = currentLang === "en" ? "VI" : "EN";
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key));
  });

  renderProjects();

  if (activeProjectIndex !== null) {
    fillProjectModal(projects[activeProjectIndex]);
  }
}

function applyTheme() {
  const root = document.documentElement;
  const isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolvedTheme = currentTheme === "system" ? (isSystemDark ? "dark" : "light") : currentTheme;

  root.setAttribute("data-theme", resolvedTheme);

  if (themeToggle) {
    themeToggle.innerHTML = resolvedTheme === "dark" ? '<i class="bx bx-sun"></i>' : '<i class="bx bx-moon"></i>';
  }
}

function formatMetric(metric) {
  return `${metric.value}${metric.suffix || ""}`;
}

function toWebp(src) {
  return String(src || "").replace(/\.(png|jpe?g)$/i, ".webp");
}

function createProjectCard(project, index) {
  const article = document.createElement("article");
  const hasCaseStudy = Boolean(project.caseStudyUrl);
  article.className = index === 0 ? "project-card project-card--featured" : "project-card";
  article.setAttribute("role", "button");
  article.setAttribute("tabindex", "0");
  article.setAttribute("data-project-index", String(index));
  const actionLabel = hasCaseStudy ? t("project.labels.click") : t("project.labels.details");
  article.setAttribute("aria-label", `${project.title[currentLang]} - ${actionLabel}`);

  const badges = [];
  if (hasCaseStudy) {
    badges.push(
      `<span class="project-case-badge"><i class="bx bx-book-open"></i> ${t("project.labels.caseBadge")}</span>`,
    );
  }
  if (project.demo) {
    badges.push(
      `<span class="project-demo-badge"><i class="bx bx-link-external"></i> ${t("project.labels.demo")}</span>`,
    );
  }
  const badgeRow = badges.length ? `<div class="project-badges">${badges.join("")}</div>` : "";
  const webp = toWebp(project.image);

  article.innerHTML = `
    <div class="project-media">
      <picture>
        <source srcset="${webp}" type="image/webp" />
        <img src="${project.image}" alt="${project.title[currentLang]}" loading="lazy" width="800" height="500" decoding="async" />
      </picture>
      <div class="project-view" aria-hidden="true">
        <span><i class="bx bx-show"></i> ${actionLabel}</span>
      </div>
    </div>
    <div class="project-body">
      ${badgeRow}
      <h3>${project.title[currentLang]}</h3>
      <p class="project-role">${project.role[currentLang]}</p>
      <p class="project-summary">${project.description[currentLang]}</p>
      <div class="pills">${project.tech
        .slice(0, 4)
        .map((tech) => `<span>${tech}</span>`)
        .join("")}</div>
    </div>
  `;

  return article;
}

function fillProjectModal(project) {
  if (
    !projectModalImage ||
    !projectModalTitle ||
    !projectModalRole ||
    !projectModalDescription ||
    !projectModalProblem ||
    !projectModalAction ||
    !projectModalTech ||
    !projectModalImpact ||
    !projectModalLinks
  ) {
    return;
  }

  projectModalImage.src = project.image;
  projectModalImage.alt = project.title[currentLang];
  projectModalTitle.textContent = project.title[currentLang];
  projectModalRole.textContent = `${t("project.labels.role")}: ${project.role[currentLang]}`;
  projectModalDescription.textContent = project.description[currentLang];
  projectModalProblem.textContent = project.problem[currentLang];
  projectModalAction.textContent = project.action[currentLang];

  if (projectModalMetrics) {
    projectModalMetrics.innerHTML = (project.metrics || [])
      .map(
        (m) => `
        <div class="metric">
          <div class="metric-value" data-count="${m.value}" data-suffix="${m.suffix || ""}">0${m.suffix || ""}</div>
          <div class="metric-label">${m.label[currentLang]}</div>
        </div>`,
      )
      .join("");
  }

  projectModalTech.innerHTML = project.tech.map((tech) => `<span>${tech}</span>`).join("");
  projectModalImpact.innerHTML = project.impact[currentLang].map((item) => `<li>${item}</li>`).join("");

  const githubLinks = Array.isArray(project.githubLinks)
    ? project.githubLinks
        .map(
          (repo) =>
            `<a href="${repo.url}" target="_blank" rel="noopener noreferrer">${repo.label[currentLang] || repo.label.en}</a>`,
        )
        .join("")
    : `<a href="${project.github}" target="_blank" rel="noopener noreferrer">${t("project.labels.github")}</a>`;
  const demoLink = project.demo
    ? `<a class="demo-cta" href="${project.demo}" target="_blank" rel="noopener noreferrer"><i class="bx bx-link-external"></i> ${t("project.labels.demo")}</a>`
    : "";
  const caseLink = project.caseStudyUrl
    ? `<a class="demo-cta case-study-cta" href="${project.caseStudyUrl}"><i class="bx bx-book-open"></i> ${t("project.labels.fullCase")}</a>`
    : "";

  // Demo near title for quick action; repo links stay at bottom
  if (projectModalLinksTop) {
    projectModalLinksTop.innerHTML = `${demoLink}${caseLink}`;
  }
  projectModalLinks.innerHTML = githubLinks;
}

function getFocusableInModal() {
  if (!projectModal) return [];
  return [
    ...projectModal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
}

function openProjectModal(index) {
  if (!projectModal) return;

  lastFocusedBeforeModal = document.activeElement;
  activeProjectIndex = index;
  fillProjectModal(projects[index]);
  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // Animate modal metrics with count-up
  requestAnimationFrame(() => {
    animateCountUps(projectModalMetrics);
    const panel = projectModal.querySelector(".project-modal-panel");
    if (panel) panel.focus();
  });
}

function closeProjectModal() {
  if (!projectModal) return;

  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeProjectIndex = null;

  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
    lastFocusedBeforeModal.focus();
  }
}

/** Count-up: animates [data-count] elements when they enter view / modal opens */
function animateCountUps(root = document) {
  if (!root) return;
  const nodes = root.querySelectorAll("[data-count]");

  nodes.forEach((el) => {
    if (el.dataset.counted === "1") return;
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || "";

    if (prefersReducedMotion || typeof gsap === "undefined") {
      el.textContent = `${target}${suffix}`;
      el.dataset.counted = "1";
      return;
    }

    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.15,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = `${Math.round(obj.val)}${suffix}`;
      },
      onComplete: () => {
        el.textContent = `${target}${suffix}`;
        el.dataset.counted = "1";
      },
    });
  });
}

function renderProjects() {
  if (!projectsTrack) return;

  projectsTrack.innerHTML = "";
  projects.forEach((project, index) => {
    const card = createProjectCard(project, index);

    const open = () => {
      if (project.caseStudyUrl) {
        window.location.href = project.caseStudyUrl;
        return;
      }
      openProjectModal(index);
    };

    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });

    projectsTrack.appendChild(card);
  });

  // Stagger cards after language re-render
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !prefersReducedMotion) {
    gsap.from(".project-card", {
      scrollTrigger: { trigger: ".projects-grid", start: "top 80%" },
      y: 28,
      opacity: 0,
      duration: 0.55,
      stagger: 0.1,
      ease: "power3.out",
      overwrite: "auto",
    });
  }
}

function setupProjectModal() {
  if (!projectModal || !projectModalClose) return;

  projectModalClose.addEventListener("click", closeProjectModal);

  projectModal.addEventListener("click", (event) => {
    if (event.target === projectModal) closeProjectModal();
  });

  document.addEventListener("keydown", (event) => {
    if (!projectModal.classList.contains("open")) return;

    if (event.key === "Escape") {
      closeProjectModal();
      return;
    }

    // Focus trap inside modal
    if (event.key === "Tab") {
      const focusable = getFocusableInModal();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

const CV_PDF_URL = "./assets/CV_SoftwareEngineer_LeCongHung.pdf";
const cvModal = document.getElementById("cvModal");
const cvModalClose = document.getElementById("cvModalClose");
const cvFrame = document.getElementById("cvFrame");
let lastFocusedBeforeCv = null;

function openCvModal() {
  if (!cvModal) return;
  lastFocusedBeforeCv = document.activeElement;
  if (cvFrame && !cvFrame.getAttribute("src")) {
    cvFrame.src = `${CV_PDF_URL}#view=FitH`;
  }
  cvModal.classList.add("open");
  cvModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const panel = cvModal.querySelector(".cv-modal-panel");
  if (panel) panel.focus();
}

function closeCvModal() {
  if (!cvModal) return;
  cvModal.classList.remove("open");
  cvModal.setAttribute("aria-hidden", "true");
  if (!projectModal?.classList.contains("open")) {
    document.body.style.overflow = "";
  }
  if (lastFocusedBeforeCv && typeof lastFocusedBeforeCv.focus === "function") {
    lastFocusedBeforeCv.focus();
  }
}

function setupCvModal() {
  if (!cvModal) return;

  document.querySelectorAll("[data-cv-open]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      openCvModal();
    });
  });

  if (cvModalClose) cvModalClose.addEventListener("click", closeCvModal);

  cvModal.addEventListener("click", (event) => {
    if (event.target === cvModal) closeCvModal();
  });

  document.addEventListener("keydown", (event) => {
    if (!cvModal.classList.contains("open")) return;
    if (event.key === "Escape") closeCvModal();
  });
}

function setupMenuToggle() {
  if (!menuToggle || !mainNav) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupLanguageToggle() {
  if (!langToggle) return;

  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "vi" : "en";
    localStorage.setItem("portfolio-lang", currentLang);
    applyLanguage();
  });
}

function setupThemeToggle() {
  if (!themeToggle) return;

  themeToggle.addEventListener("click", () => {
    const rootTheme = document.documentElement.getAttribute("data-theme");
    currentTheme = rootTheme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", currentTheme);
    applyTheme();
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (currentTheme === "system") applyTheme();
  });
}

function setupContactForm() {
  if (!contactForm) return;

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);

    // Honeypot — bots fill this; humans leave it empty
    if (String(formData.get("_honey") || "").trim()) {
      if (formNote) formNote.textContent = t("contact.formSent");
      contactForm.reset();
      return;
    }

    const name = String(formData.get("name") || "").trim().slice(0, 120);
    const email = String(formData.get("email") || "").trim().slice(0, 160);
    const subject = String(formData.get("subject") || "").trim().slice(0, 160);
    const message = String(formData.get("message") || "").trim().slice(0, 4000);
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    const openMailtoFallback = () => {
      const mailto = `mailto:hungcl.dev@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      )}`;
      window.location.href = mailto;
    };

    if (formNote) {
      formNote.textContent = t("contact.formSending");
      formNote.className = "form-note is-pending";
    }
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
    }

    try {
      const res = await fetch("https://formsubmit.co/ajax/hungcl.dev@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          _subject: subject || "Portfolio contact",
          message,
          _template: "table",
          _captcha: "false",
          _honey: "",
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      if (formNote) {
        formNote.textContent = t("contact.formSent");
        formNote.className = "form-note is-success";
      }
      contactForm.reset();
    } catch {
      if (formNote) {
        formNote.textContent = t("contact.formError");
        formNote.className = "form-note is-error";
      }
      openMailtoFallback();
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
      }
    }
  });
}

function setupScrollSpy() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".main-nav a")];

  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { threshold: 0.35 },
  );

  sections.forEach((section) => observer.observe(section));
}

/** Native smooth anchors — more predictable than transform-based smooth scroll */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    });
  });
}

/**
 * Section reveals + staggered children.
 * Uses gsap-reveal class so CSS keeps them hidden until GSAP takes over.
 */
function initGsapReveals() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  if (prefersReducedMotion) {
    document.querySelectorAll(".gsap-reveal").forEach((el) => {
      el.style.visibility = "visible";
    });
    return;
  }

  // Hero: animate columns as units (avoids child-transform stacking bugs)
  if (!prefersReducedMotion) {
    gsap.from(".hero-copy", {
      y: 20,
      opacity: 0,
      duration: 0.65,
      ease: "power3.out",
      clearProps: "all",
    });
    gsap.from(".hero-media", {
      y: 20,
      opacity: 0,
      duration: 0.7,
      delay: 0.08,
      ease: "power3.out",
      clearProps: "all",
    });
  }

  // Generic section heads
  gsap.utils.toArray(".section-head").forEach((head) => {
    gsap.from(head.children, {
      scrollTrigger: { trigger: head, start: "top 85%" },
      y: 28,
      opacity: 0,
      duration: 0.65,
      stagger: 0.12,
      ease: "power3.out",
    });
  });

  // Snapshot bento cards
  gsap.from(".snapshot-card", {
    scrollTrigger: { trigger: ".snapshot-grid", start: "top 80%" },
    y: 36,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power3.out",
  });

  // Timeline items
  gsap.from(".timeline-item", {
    scrollTrigger: { trigger: ".timeline", start: "top 80%" },
    y: 28,
    opacity: 0,
    duration: 0.55,
    stagger: 0.12,
    ease: "power3.out",
    clearProps: "transform",
  });

  // Skill cards
  gsap.from(".skill-card", {
    scrollTrigger: { trigger: ".skills-grid", start: "top 80%" },
    y: 32,
    opacity: 0,
    duration: 0.55,
    stagger: 0.12,
    ease: "power3.out",
  });

  // Contact
  gsap.from(".contact-copy", {
    scrollTrigger: { trigger: ".contact", start: "top 80%" },
    x: -24,
    opacity: 0,
    duration: 0.65,
    ease: "power3.out",
  });
  gsap.from(".contact-form", {
    scrollTrigger: { trigger: ".contact", start: "top 80%" },
    x: 24,
    opacity: 0,
    duration: 0.65,
    ease: "power3.out",
  });
}

function initYear() {
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function setupHeaderScroll() {
  if (!siteHeader) return;

  const onScroll = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function setupBackToTop() {
  const backToTopLink = document.querySelector('footer a[href="#top"]');
  if (!backToTopLink) return;

  backToTopLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

function setupResizeHandlers() {
  const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

  motionMq.addEventListener("change", () => {
    prefersReducedMotion = motionMq.matches;
  });

  window.addEventListener("resize", () => {
    if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  applyTheme();
  setupMenuToggle();
  setupLanguageToggle();
  setupThemeToggle();
  setupContactForm();
  setupProjectModal();
  setupCvModal();
  setupBackToTop();
  setupScrollSpy();
  initSmoothAnchors();
  setupHeaderScroll();

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  applyLanguage();

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    initGsapReveals();
    setupResizeHandlers();
    window.addEventListener("load", () => ScrollTrigger.refresh());
  }
});
