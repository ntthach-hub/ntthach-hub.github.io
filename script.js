// Portfolio projects
const PROJECTS = [
  {
    featured: true,
    year: "2026",
    statusStyle: "accent",
    tags: [
      "Python",
      "PostgreSQL",
      "Apache Airflow",
      "Docker Compose",
      "Pandas",
      "GitHub Actions",
    ],
    url: "https://github.com/ntthach-hub/vn_market_data_pipeline",
    en: {
      status: "FEATURED · BATCH ETL",
      title: "VN Market Data Pipeline",
      description:
        "Production-ready batch ETL pipeline ingesting Vietnamese stocks (VNM, VCB, FPT), crypto (BTC, ETH), and FX rates (USD to VND, EUR, JPY) into 7 PostgreSQL tables across raw, staging, and analytics schemas — complete with incremental loading, validation checks, an Airflow DAG, and GitHub Actions CI.",
      linkLabel: "View on GitHub",
    },
    vi: {
      status: "NỔI BẬT · BATCH ETL",
      title: "VN Market Data Pipeline",
      description:
        "Pipeline Batch ETL hoàn chỉnh thu thập giá cổ phiếu Việt Nam (VNM, VCB, FPT), crypto (BTC, ETH) và tỷ giá (USD → VND, EUR, JPY) vào 7 bảng PostgreSQL thuộc 3 tầng schema raw, staging và analytics — hỗ trợ nạp incremental, kiểm tra chất lượng dữ liệu, Airflow DAG và GitHub Actions CI.",
      linkLabel: "Xem trên GitHub",
    },
  },
  {
    featured: false,
    year: "2026",
    statusStyle: "accent",
    tags: ["Python", "CatBoost", "Scikit-learn", "SHAP", "Streamlit"],
    url: "https://github.com/ntthach-hub/student-health-risk-prediction",
    demoUrl:
      "https://student-health-risk-prediction-knu6hpfwuzuxdkjzrcmpbp.streamlit.app",
    en: {
      status: "ML & EXPLAINABILITY · LIVE DEMO",
      title: "Student Health Risk Prediction",
      description:
        "Multi-class classification pipeline trained on 690K+ student records (Kaggle Playground Series S6E7). Combined leakage audits, MNAR missingness feature engineering, and tuned CatBoost to raise Balanced Accuracy from 0.859 to 0.94984, paired with an interactive TreeSHAP Streamlit app.",
      linkLabel: "GitHub",
      demoLabel: "Live Demo",
    },
    vi: {
      status: "ML & GIẢI THÍCH MÔ HÌNH · DEMO",
      title: "Dự Đoán Nguy Cơ Sức Khỏe Sinh Viên",
      description:
        "Pipeline phân loại đa lớp trên hơn 690 nghìn bản ghi (Kaggle Playground Series S6E7). Kết hợp rà soát rò rỉ dữ liệu, feature engineering cho dữ liệu khuyết MNAR và CatBoost tinh chỉnh để nâng Balanced Accuracy từ 0.859 lên 0.94984, kèm web demo TreeSHAP trên Streamlit.",
      linkLabel: "GitHub",
      demoLabel: "Xem Demo",
    },
  },
  {
    featured: false,
    year: "2026",
    statusStyle: "neutral",
    tags: ["Python", "PostgreSQL", "SQLAlchemy", "Pandas", "SQL"],
    url: "https://github.com/ntthach-hub/ibm-hr-attrition-pipeline",
    en: {
      status: "DATA PIPELINE · SQL LAYERS",
      title: "IBM HR Attrition Pipeline",
      description:
        "End-to-end ETL workflow ingesting raw HR attrition CSV records into PostgreSQL and transforming them across raw, staging, and analytics schemas with automated SQL transformations, schema validation, and summary tables for downstream analysis.",
      linkLabel: "View on GitHub",
    },
    vi: {
      status: "DATA PIPELINE · SQL PHÂN TẦNG",
      title: "IBM HR Attrition Pipeline",
      description:
        "Quy trình ETL end-to-end đưa dữ liệu nhân sự từ CSV thô vào PostgreSQL, biến đổi qua 3 tầng raw, staging và analytics bằng SQL tự động, kiểm tra tính toàn vẹn dữ liệu và xuất bảng tổng hợp phục vụ phân tích.",
      linkLabel: "Xem trên GitHub",
    },
  },
];

// UI translations (EN / VI)
const TRANSLATIONS = {
  en: {
    pageTitle: "Thach Ngoc Thao — Data Engineering & Analytics Portfolio",
    "nav.about": "About",
    "nav.skills": "Toolkit",
    "nav.projects": "Projects",
    "nav.contact": "Connect",

    "hero.status": "Ho Chi Minh City, Vietnam · Data Engineering & Analytics",
    "hero.greeting": "Hi, I'm",
    "hero.subtitle":
      "Final-year Data Science student at Saigon University (SGU). Focused on Data Engineering & Analytics — building clean, reliable ETL pipelines, layered SQL models, and reproducible workflows.",
    "hero.ctaProjects": "View Projects",

    "dag.s1Title": "Extract & Ingest",
    "dag.s2Title": "Clean & Model Layers",
    "dag.s3Title": "Orchestrate & Test",
    "dag.s4Title": "Analytics & ML Ready",

    "about.kicker": "01 / ABOUT",
    "about.title": "Turning raw datasets into reliable, well-structured data systems.",
    "about.p1":
      "I'm a final-year Data Science student at <strong>Saigon University (SGU)</strong> in Ho Chi Minh City, with a strong focus on Data Engineering and Analytics.",
    "about.p2":
      "I enjoy building practical end-to-end ETL workflows — ingesting financial and operational datasets, structuring layered PostgreSQL schemas (<code>raw</code> → <code>staging</code> → <code>analytics</code>), validating outputs with automated tests, and preparing clean tables for BI and machine learning.",
    "about.m1Label": "Education",
    "about.m1Value": "Data Science · SGU",
    "about.m2Label": "Focus",
    "about.m2Value": "Data Engineering & Analytics",
    "about.m3Label": "Location",
    "about.m3Value": "Ho Chi Minh City, VN",
    "about.m4Label": "Core Pattern",

    "skills.kicker": "02 / TOOLKIT",
    "skills.title": "Technologies & tools I work with",
    "skills.g1Title": "Languages",
    "skills.g1Desc":
      "Core programming and query languages for ingestion pipelines, transformations, and problem solving.",
    "skills.g2Title": "Databases & Data Engineering",
    "skills.g2Desc":
      "Relational storage, layered SQL modeling, batch orchestration, and containerized workflows.",
    "skills.g3Title": "Analytics & Machine Learning",
    "skills.g3Desc":
      "Exploratory analysis, feature engineering, gradient boosting models, and interactive explainability.",
    "skills.g4Title": "Testing & Automation",
    "skills.g4Desc":
      "Automated testing, continuous integration, version control, and reproducible local environments.",

    "projects.kicker": "03 / PROJECTS",
    "projects.title": "Selected Projects",
    "projects.allGithub": "All repositories on GitHub",

    "contact.kicker": "04 / CONNECT",
    "contact.title": "Let's connect.",
    "contact.desc":
      "Open to Data Engineering & Analytics opportunities, project collaborations, and connecting with engineers in the data community.",

    "footer.hosted": "Hosted on GitHub Pages",
    "footer.top": "Back to top ↑",
  },
  vi: {
    pageTitle: "Thach Ngoc Thao — Data Engineering & Analytics Portfolio",
    "nav.about": "Giới thiệu",
    "nav.skills": "Kỹ năng",
    "nav.projects": "Dự án",
    "nav.contact": "Liên hệ",

    "hero.status": "TP. Hồ Chí Minh · Data Engineering & Analytics",
    "hero.greeting": "Xin chào, mình là",
    "hero.subtitle":
      "Sinh viên năm cuối ngành Khoa học Dữ liệu tại Đại học Sài Gòn (SGU). Tập trung vào Data Engineering & Analytics — xây dựng các pipeline ETL tin cậy, mô hình SQL phân tầng và quy trình dữ liệu có tính tái lập.",
    "hero.ctaProjects": "Xem dự án",

    "dag.s1Title": "Thu thập & Nạp dữ liệu",
    "dag.s2Title": "Làm sạch & Phân tầng SQL",
    "dag.s3Title": "Điều phối & Kiểm thử",
    "dag.s4Title": "Sẵn sàng Phân tích & ML",

    "about.kicker": "01 / GIỚI THIỆU",
    "about.title": "Biến dữ liệu thô thành hệ thống dữ liệu sạch, rõ ràng và đáng tin cậy.",
    "about.p1":
      "Mình là sinh viên năm cuối ngành Khoa học Dữ liệu tại <strong>Đại học Sài Gòn (SGU)</strong>, TP. Hồ Chí Minh, tập trung phát triển theo hướng Data Engineering và Analytics.",
    "about.p2":
      "Mình thích xây dựng các luồng ETL thực tế từ đầu đến cuối — thu thập dữ liệu tài chính và vận hành, thiết kế các tầng schema trên PostgreSQL (<code>raw</code> → <code>staging</code> → <code>analytics</code>), kiểm thử chất lượng tự động và chuẩn bị dữ liệu sạch cho phân tích lẫn học máy.",
    "about.m1Label": "Học vấn",
    "about.m1Value": "Khoa học Dữ liệu · SGU",
    "about.m2Label": "Định hướng",
    "about.m2Value": "Data Engineering & Analytics",
    "about.m3Label": "Khu vực",
    "about.m3Value": "TP. Hồ Chí Minh, VN",
    "about.m4Label": "Kiến trúc cốt lõi",

    "skills.kicker": "02 / KỸ NĂNG & CÔNG CỤ",
    "skills.title": "Công nghệ & công cụ mình sử dụng",
    "skills.g1Title": "Ngôn ngữ lập trình",
    "skills.g1Desc":
      "Ngôn ngữ cốt lõi để viết pipeline thu thập dữ liệu, biến đổi SQL và giải quyết bài toán kỹ thuật.",
    "skills.g2Title": "Cơ sở dữ liệu & Data Engineering",
    "skills.g2Desc":
      "Lưu trữ quan hệ, thiết kế tầng dữ liệu SQL, điều phối luồng chạy định kỳ và đóng gói bằng container.",
    "skills.g3Title": "Phân tích & Machine Learning",
    "skills.g3Desc":
      "Phân tích khám phá dữ liệu, tạo đặc trưng, huấn luyện mô hình boosting và trực quan hóa giải thích mô hình.",
    "skills.g4Title": "Kiểm thử & Tự động hóa",
    "skills.g4Desc":
      "Kiểm thử tự động, tích hợp liên tục CI, quản lý mã nguồn và môi trường phát triển đồng nhất.",

    "projects.kicker": "03 / DỰ ÁN",
    "projects.title": "Dự án tiêu biểu",
    "projects.allGithub": "Xem tất cả repo trên GitHub",

    "contact.kicker": "04 / LIÊN HỆ",
    "contact.title": "Kết nối với mình.",
    "contact.desc":
      "Sẵn sàng trao đổi về cơ hội trong mảng Data Engineering & Analytics, hợp tác dự án và kết nối với cộng đồng kỹ sư dữ liệu.",

    "footer.hosted": "Chạy trên GitHub Pages",
    "footer.top": "Lên đầu trang ↑",
  },
};

const STORAGE_KEYS = {
  theme: "ntthach-theme",
  lang: "ntthach-lang",
};

const HTML_KEYS = new Set(["about.p1", "about.p2"]);

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === "en" || saved === "vi") return saved;
  } catch (e) {}
  return "en";
}

function renderProjects(lang) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((project) => {
    const copy = project[lang] || project.en;
    const featuredClass = project.featured ? " is-featured" : "";
    const statusClass = project.statusStyle === "neutral" ? " is-neutral" : "";
    const tagsHtml = project.tags.map((tag) => `<li>${tag}</li>`).join("");

    const demoLinkHtml = project.demoUrl
      ? `<a
           href="${project.demoUrl}"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link project-link-demo"
         >
           <span>${copy.demoLabel || "Live Demo"}</span>
           <span aria-hidden="true">↗</span>
         </a>`
      : "";

    return `
      <article class="project-card${featuredClass}">
        <div class="project-top">
          <span class="project-status${statusClass}">${copy.status}</span>
          <span class="project-year">${project.year}</span>
        </div>
        <h3 class="project-title">${copy.title}</h3>
        <p class="project-desc">${copy.description}</p>
        <div class="project-footer">
          <ul class="tag-list">${tagsHtml}</ul>
          <div class="project-actions">
            ${demoLinkHtml}
            <a
              href="${project.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="project-link"
            >
              <span>${copy.linkLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key || !(key in dict)) return;
    if (HTML_KEYS.has(key)) {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  renderProjects(lang);

  try {
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  } catch (e) {}
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const current =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch (e) {}
  });
}

function initLangSwitch() {
  const initialLang = getInitialLang();
  applyLanguage(initialLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-lang");
      if (target === "en" || target === "vi") {
        applyLanguage(target);
      }
    });
  });
}

function initMobileNav() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const nav = document.getElementById("mobile-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isHidden = nav.hasAttribute("hidden");
    if (isHidden) {
      nav.removeAttribute("hidden");
      toggle.setAttribute("aria-expanded", "true");
    } else {
      nav.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

function initYear() {
  const el = document.getElementById("year");
  if (el) {
    el.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initLangSwitch();
  initMobileNav();
  initScrollReveal();
  initYear();
});
