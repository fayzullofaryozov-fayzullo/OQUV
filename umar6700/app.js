/* ==========================================================================
   umar6700 — Interactive Academy Logic
   Courses, Native Teachers, Study Groups, Registration Gate & Enrollment
   ========================================================================== */

const STORAGE_USER_KEY = "umar6700_user_v1";
const STORAGE_GROUPS_KEY = "umar6700_groups_v1";

const TEACHERS = [
  {
    id: "oliver",
    courseId: "english",
    name: "Oliver Bennett",
    country: "🇬🇧 Buyuk Britaniya (London)",
    shortOrigin: "London, UK",
    role: "Ingliz tili • IELTS & Speaking",
    bio: "Cambridge CELTA sertifikatiga ega britaniyalik ustoz. Talaffuz, akademik yozuv va jonli suhbat klublari bo'yicha mutaxassis.",
    experience: "8 yillik tajriba • IELTS 9.0",
    photo: "assets/teacher-uk.svg"
  },
  {
    id: "elena",
    courseId: "russian",
    name: "Elena Volkova",
    country: "🇷🇺 Rossiya (Sankt-Peterburg)",
    shortOrigin: "Sankt-Peterburg, RU",
    role: "Rus tili • So'zlashuv va Biznes",
    bio: "Filologiya magistri. Rus tilida erkin fikr bildirish, grammatikani oson tushunish va ishbilarmonlik nutqini shakllantiradi.",
    experience: "7 yillik tajriba • Filolog",
    photo: "assets/teacher-ru.svg"
  },
  {
    id: "lukas",
    courseId: "german",
    name: "Lukas Weber",
    country: "🇩🇪 Germaniya (Berlin)",
    shortOrigin: "Berlin, DE",
    role: "Nemis tili • A1–C1 & TestDaF",
    bio: "Goethe-Institut standartlari asosida dars beruvchi berlinlik ustoz. Germaniyada o'qish va Ausbildung dasturlariga tayyorlaydi.",
    experience: "9 yillik tajriba • Berlin",
    photo: "assets/teacher-de.svg"
  },
  {
    id: "elif",
    courseId: "turkish",
    name: "Elif Yılmaz",
    country: "🇹🇷 Turkiya (Istanbul)",
    shortOrigin: "Istanbul, TR",
    role: "Turk tili • TÖMER & Muloqot",
    bio: "Istanbul universiteti bitiruvchisi. Turk tilini tez va tabiiy o'rganish, TÖMER imtihonlaridan yuqori ball olishda ko'maklashadi.",
    experience: "6 yillik tajriba • TÖMER",
    photo: "assets/teacher-tr.svg"
  },
  {
    id: "sardor",
    courseId: "ai",
    name: "Sardor Karimov",
    country: "💻 Tech & AI Lab",
    shortOrigin: "Senior Engineer",
    role: "Dasturlash & Sun'iy Intellekt",
    bio: "Xalqaro IT kompaniyalarda 7+ yil ishlagan Senior muhandis. Full-Stack arxitektura va zamonaviy LLM/AI agentlar bo'yicha mentor.",
    experience: "7+ yil IT • 25+ real loyiha",
    photo: "assets/teacher-tech.svg"
  }
];

const COURSES = [
  {
    id: "english",
    groupId: "EN-104",
    category: "language",
    icon: "🇬🇧",
    badge: "Native Teacher • UK",
    badgeClass: "",
    title: "Ingliz tili (General & IELTS)",
    description: "Britaniyalik ustoz Oliver Bennett bilan jonli muloqot, mukammal talaffuz va IELTS 7.5+ natija uchun tizimli dastur.",
    duration: "4–6 oy",
    schedule: "Haftada 3 kun • 90 daqiqa",
    price: "690 000 so'm",
    teacherId: "oliver",
    modules: [
      "1-modul: London talaffuzi, kunlik muloqot va til to'sig'ini yengish",
      "2-modul: Zamonaviy grammatika va tez eslab qolish texnikalari",
      "3-modul: Listening, Reading va akademik Writing ko'nikmalari",
      "4-modul: Haftalik Native Speaking Club va Mock IELTS imtihonlari"
    ]
  },
  {
    id: "russian",
    groupId: "RU-201",
    category: "language",
    icon: "🇷🇺",
    badge: "Native Teacher • Rossiya",
    badgeClass: "",
    title: "Rus tili (Intensiv muloqot)",
    description: "Sankt-Peterburglik filolog Elena Volkova bilan xatosiz gapirish, biznes muloqot va kundalik erkin nutq kursi.",
    duration: "4 oy",
    schedule: "Haftada 3 kun • 90 daqiqa",
    price: "590 000 so'm",
    teacherId: "elena",
    modules: [
      "1-modul: To'g'ri urg'u, fonetika va kundalik dialoglar",
      "2-modul: Rus tili padejlari va fe'l zamonlarini amaliy qo'llash",
      "3-modul: Ish va o'qish uchun rasmiy hamda biznes muloqot",
      "4-modul: Kino, podkast va jonli bahs-munozara klublari"
    ]
  },
  {
    id: "german",
    groupId: "DE-108",
    category: "language",
    icon: "🇩🇪",
    badge: "Native Teacher • Germaniya",
    badgeClass: "",
    title: "Nemis tili (Goethe & TestDaF)",
    description: "Berlinlik ustoz Lukas Weber rahbarligida A1 dan C1 gacha tayyorgarlik — Germaniyada o'qish va ishlash uchun ishonchli poydevor.",
    duration: "5–6 oy",
    schedule: "Haftada 3 kun • 90 daqiqa",
    price: "720 000 so'm",
    teacherId: "lukas",
    modules: [
      "1-modul: A1–A2 asosiy nutq konstruksiyalari va Berlin aksenti",
      "2-modul: B1–B2 darajadagi murakkab matnlar va grammatika",
      "3-modul: Goethe-Zertifikat, TestDaF va suhbat (Ausbildung) tayyorlov",
      "4-modul: Germaniya madaniyati va real intervyu simulyatsiyalari"
    ]
  },
  {
    id: "turkish",
    groupId: "TR-112",
    category: "language",
    icon: "🇹🇷",
    badge: "Native Teacher • Turkiya",
    badgeClass: "",
    title: "Turk tili (TÖMER & Biznes)",
    description: "Istanbullik ustoz Elif Yılmaz bilan tez sur'atda erkin so'zlashish, savdo-hamkorlik va Turkiya OTMlariga tayyorlov.",
    duration: "3–4 oy",
    schedule: "Haftada 3 kun • 90 daqiqa",
    price: "570 000 so'm",
    teacherId: "elif",
    modules: [
      "1-modul: Turk alifbosi, ohangdorlik va tezkor so'zlashuv asoslari",
      "2-modul: Qo'shimchalar tizimi va kundalik hayotiy vaziyatlar",
      "3-modul: Akademik o'qish, yozish va TÖMER B2/C1 tayyorgarligi",
      "4-modul: Istanbul madaniyati va tijoriy muzokaralar amaliyoti"
    ]
  },
  {
    id: "programming",
    groupId: "DEV-305",
    category: "programming",
    icon: "💻",
    badge: "IT & Engineering",
    badgeClass: "course-badge-tech",
    title: "Full-Stack Dasturlash",
    description: "HTML/CSS, JavaScript, TypeScript, React, Node.js/Python va PostgreSQL yordamida noldan tayyor veb-mahsulotlar yaratish.",
    duration: "6 oy",
    schedule: "Haftada 3 kun • 120 daqiqa",
    price: "950 000 so'm",
    teacherId: "sardor",
    modules: [
      "1-modul: Veb asoslari (HTML5, CSS3, Responsive UI, Git & GitHub)",
      "2-modul: JavaScript, TypeScript va React bilan interaktiv ilovalar",
      "3-modul: Backend API (Node.js / Python FastAPI) va PostgreSQL",
      "4-modul: Jamoaviy yakuniy loyiha, Deploy va texnik intervyu"
    ]
  },
  {
    id: "ai",
    groupId: "AI-401",
    category: "ai",
    icon: "🤖",
    badge: "AI & Machine Learning",
    badgeClass: "course-badge-tech",
    title: "Sun'iy Intellekt (AI & LLM)",
    description: "Python, Data Science, Machine Learning va zamonaviy Generative AI / LLM agentlar yaratish bo'yicha chuqurlashtirilgan kurs.",
    duration: "5 oy",
    schedule: "Haftada 3 kun • 120 daqiqa",
    price: "1 050 000 so'm",
    teacherId: "sardor",
    modules: [
      "1-modul: Python dasturlash, NumPy, Pandas va ma'lumotlar tahlili",
      "2-modul: Machine Learning algoritmlari (Scikit-learn) va bashoratlash",
      "3-modul: Deep Learning, Neyron tarmoqlar va Computer Vision",
      "4-modul: Prompt Engineering, RAG, LLM API va shaxsiy AI agent yaratish"
    ]
  }
];

const STUDY_GROUPS = [
  {
    id: "EN-104",
    courseId: "english",
    teacherId: "oliver",
    title: "Ingliz tili • Speaking & IELTS",
    schedule: "Du / Chor / Ju • 09:30",
    format: "Oflayn (Markazda)",
    seatsLeft: 4
  },
  {
    id: "RU-201",
    courseId: "russian",
    teacherId: "elena",
    title: "Rus tili • Intensiv Muloqot",
    schedule: "Se / Pay / Sha • 18:30",
    format: "Oflayn & Onlayn",
    seatsLeft: 5
  },
  {
    id: "DE-108",
    courseId: "german",
    teacherId: "lukas",
    title: "Nemis tili • A1–B2 Berlin",
    schedule: "Du / Chor / Ju • 16:00",
    format: "Oflayn (Markazda)",
    seatsLeft: 3
  },
  {
    id: "TR-112",
    courseId: "turkish",
    teacherId: "elif",
    title: "Turk tili • TÖMER & Nutq",
    schedule: "Se / Pay / Sha • 14:00",
    format: "Jonli Onlayn",
    seatsLeft: 6
  },
  {
    id: "DEV-305",
    courseId: "programming",
    teacherId: "sardor",
    title: "Full-Stack Dasturlash",
    schedule: "Du / Chor / Ju • 19:00",
    format: "Oflayn & Onlayn",
    seatsLeft: 4
  },
  {
    id: "AI-401",
    courseId: "ai",
    teacherId: "sardor",
    title: "Sun'iy Intellekt & LLM Lab",
    schedule: "Se / Pay / Sha • 19:00",
    format: "Oflayn & Onlayn",
    seatsLeft: 2
  }
];

function safeReadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable in restricted contexts
  }
}

const state = {
  filter: "all",
  finder: {
    interest: "english",
    level: "beginner",
    format: "offline"
  },
  user: safeReadStorage(STORAGE_USER_KEY, null),
  joinedGroups: safeReadStorage(STORAGE_GROUPS_KEY, []),
  pendingGroupId: null
};

let toastTimer = null;

function showToast(message, variant = "default") {
  const toast = document.getElementById("toastBanner");
  if (!toast) return;

  toast.textContent = message;
  toast.className = `toast-banner visible ${variant}`;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 4200);
}

function getTeacherById(id) {
  return TEACHERS.find((t) => t.id === id) || TEACHERS[0];
}

function getCourseById(id) {
  return COURSES.find((c) => c.id === id) || COURSES[0];
}

function getGroupById(id) {
  return STUDY_GROUPS.find((g) => g.id === id) || STUDY_GROUPS[0];
}

function syncUserUI() {
  const headerActions = document.getElementById("headerActions");
  const mobileRegBtn = document.getElementById("mobileRegisterBtn");
  const banner = document.getElementById("userStatusBanner");

  if (headerActions) {
    const existingBtn = document.getElementById("openRegisterBtn");
    const existingPill = document.getElementById("headerUserPill");

    if (state.user) {
      if (existingBtn) existingBtn.style.display = "none";
      if (!existingPill) {
        const pill = document.createElement("div");
        pill.id = "headerUserPill";
        pill.className = "user-pill";
        headerActions.prepend(pill);
      }
      const pillEl = document.getElementById("headerUserPill");
      pillEl.innerHTML = `
        <span class="user-pill-dot"></span>
        <span>${state.user.name}</span>
        <button type="button" class="btn btn-ghost btn-sm" id="logoutBtn" style="padding:0.2rem 0.5rem; font-size:0.78rem;">Chiqish</button>
      `;
    } else {
      if (existingPill) existingPill.remove();
      if (existingBtn) existingBtn.style.display = "";
    }
  }

  if (mobileRegBtn) {
    mobileRegBtn.textContent = state.user
      ? `✓ ${state.user.name} (Chiqish)`
      : "Saytda ro'yxatdan o'tish";
  }

  if (banner) {
    if (state.user) {
      banner.innerHTML = `
        <div class="user-pill">
          <span class="user-pill-dot"></span>
          <span>${state.user.name} • Qo'shilgan guruhlar: ${state.joinedGroups.length} ta</span>
        </div>
      `;
    } else {
      banner.innerHTML = `
        <button type="button" class="btn btn-accent btn-sm" id="bannerRegisterBtn">
          Saytda ro'yxatdan o'tish
        </button>
      `;
    }
  }

  // Keep bottom form convenient if registered
  const nameInput = document.getElementById("studentName");
  const phoneInput = document.getElementById("studentPhone");
  if (state.user && nameInput && !nameInput.value) {
    nameInput.value = state.user.name;
  }
  if (state.user && phoneInput && !phoneInput.value) {
    phoneInput.value = state.user.phone;
  }
}

function openAuthModal({ gateMessage = "", pendingGroupId = null } = {}) {
  const modal = document.getElementById("authModal");
  const alertBox = document.getElementById("authGateAlert");
  const alertText = document.getElementById("authGateAlertText");
  const regName = document.getElementById("regName");

  state.pendingGroupId = pendingGroupId;

  if (alertBox && alertText) {
    if (gateMessage) {
      alertText.textContent = gateMessage;
      alertBox.hidden = false;
    } else {
      alertBox.hidden = true;
    }
  }

  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      if (regName) regName.focus();
    }, 100);
  }
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

function attemptJoinGroup(groupId) {
  const group = getGroupById(groupId);

  if (!state.user) {
    showToast(
      `Avval ro'yxatdan o'ting! "${group.title}" (${group.id}) guruhiga qo'shilish uchun saytda ro'yxatdan o'tishingiz kerak.`,
      "warning"
    );
    openAuthModal({
      gateMessage: `Siz "${group.title}" (${group.id}) guruhiga qo'shilmoqchisiz. Davom etishdan oldin iltimos ro'yxatdan o'ting!`,
      pendingGroupId: group.id
    });
    return;
  }

  if (state.joinedGroups.includes(group.id)) {
    showToast(`Siz allaqachon "${group.title}" (${group.id}) guruhidasiz.`, "success");
    return;
  }

  state.joinedGroups.push(group.id);
  safeWriteStorage(STORAGE_GROUPS_KEY, state.joinedGroups);
  renderGroups();
  renderCourses();
  syncUserUI();

  showToast(
    `Tabriklaymiz, ${state.user.name}! Siz "${group.title}" (${group.id}) guruhiga muvaffaqiyatli qo'shildingiz.`,
    "success"
  );
}

function leaveGroup(groupId) {
  const group = getGroupById(groupId);
  state.joinedGroups = state.joinedGroups.filter((id) => id !== groupId);
  safeWriteStorage(STORAGE_GROUPS_KEY, state.joinedGroups);
  renderGroups();
  renderCourses();
  syncUserUI();
  showToast(`"${group.title}" (${group.id}) guruhidan chiqdingiz.`);
}

function renderCourses() {
  const grid = document.getElementById("coursesGrid");
  if (!grid) return;

  grid.innerHTML = COURSES.map((course) => {
    const teacher = getTeacherById(course.teacherId);
    const isHidden = state.filter !== "all" && course.category !== state.filter;
    const isJoined = state.joinedGroups.includes(course.groupId);

    return `
      <article class="course-card ${isHidden ? "hidden" : ""}" data-category="${course.category}">
        <div class="course-card-top">
          <div class="course-icon" aria-hidden="true">${course.icon}</div>
          <span class="course-badge ${course.badgeClass}">${course.badge}</span>
        </div>

        <div>
          <h3>${course.title}</h3>
          <p>${course.description}</p>
        </div>

        <div class="course-meta">
          <span class="meta-chip">⏱ ${course.duration}</span>
          <span class="meta-chip">📅 ${course.schedule}</span>
        </div>

        <div class="course-teacher-mini">
          <img src="${teacher.photo}" alt="${teacher.name}" />
          <div>
            <strong>${teacher.name}</strong>
            <span>${teacher.shortOrigin}</span>
          </div>
        </div>

        <div class="course-card-footer">
          <div class="course-price">
            <strong>${course.price}</strong>
            <span>/ oyiga</span>
          </div>
          <div style="display:flex; gap:0.45rem;">
            <button type="button" class="btn btn-ghost btn-sm" data-open-course="${course.id}">
              Dastur
            </button>
            <button
              type="button"
              class="btn ${isJoined ? "btn-secondary" : "btn-primary"} btn-sm"
              data-join-group="${course.groupId}"
            >
              ${isJoined ? "✓ Guruhdasiz" : "Guruhga qo'shilish"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderTeachers() {
  const grid = document.getElementById("teachersGrid");
  if (!grid) return;

  grid.innerHTML = TEACHERS.map((teacher) => {
    const course = getCourseById(teacher.courseId);
    return `
      <article class="teacher-card">
        <div class="teacher-photo">
          <img src="${teacher.photo}" alt="${teacher.name} — ${teacher.role}" />
          <span class="country-tag">${teacher.country}</span>
        </div>
        <div class="teacher-body">
          <h3>${teacher.name}</h3>
          <div class="teacher-role">${teacher.role}</div>
          <p class="teacher-bio">${teacher.bio}</p>
          <div class="teacher-exp">${teacher.experience}</div>
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            style="margin-top: 0.65rem; width: 100%;"
            data-join-group="${course.groupId}"
          >
            Ustoz guruhiga qo'shilish
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function renderGroups() {
  const grid = document.getElementById("groupsGrid");
  if (!grid) return;

  grid.innerHTML = STUDY_GROUPS.map((group) => {
    const teacher = getTeacherById(group.teacherId);
    const course = getCourseById(group.courseId);
    const isJoined = state.joinedGroups.includes(group.id);
    const seats = isJoined ? Math.max(0, group.seatsLeft - 1) : group.seatsLeft;

    return `
      <article class="group-card ${isJoined ? "joined" : ""}">
        <div class="group-card-head">
          <span class="group-code">${course.icon} ${group.id}</span>
          <span class="group-seats">${seats} ta joy qoldi</span>
        </div>
        <h3>${group.title}</h3>
        <div class="group-details">
          <div><strong>Ustoz:</strong> ${teacher.name} (${teacher.shortOrigin})</div>
          <div><strong>Jadval:</strong> ${group.schedule}</div>
          <div><strong>Format:</strong> ${group.format}</div>
          <div><strong>Narx:</strong> ${course.price} / oy</div>
        </div>
        <div style="margin-top: auto; padding-top: 0.5rem; display:flex; gap:0.5rem;">
          ${
            isJoined
              ? `<button type="button" class="btn btn-secondary btn-sm" style="flex:1;" disabled>✓ Guruhga qo'shildingiz</button>
                 <button type="button" class="btn btn-ghost btn-sm" data-leave-group="${group.id}">Chiqish</button>`
              : `<button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-join-group="${group.id}">Guruhga qo'shilish</button>`
          }
        </div>
      </article>
    `;
  }).join("");
}

function renderFinderResult() {
  const container = document.getElementById("finderResult");
  if (!container) return;

  const course = getCourseById(state.finder.interest);
  const teacher = getTeacherById(course.teacherId);
  const isJoined = state.joinedGroups.includes(course.groupId);

  const levelLabels = {
    beginner: "Noldan boshlovchilar guruhi",
    intermediate: "O'rta bosqich (Amaliy kuchaytirish)",
    advanced: "Yuqori bosqich & Sertifikat / Loyiha"
  };

  const formatLabel =
    state.finder.format === "offline"
      ? "Oflayn — umar6700 markazida"
      : "Jonli Onlayn — Zoom / Studio";

  container.innerHTML = `
    <span class="eyebrow">Siz uchun ideal tavsiya</span>
    <h3>${course.icon} ${course.title}</h3>
    <p>${course.description}</p>
    <div style="display: grid; gap: 0.45rem; font-size: 0.9rem; margin-bottom: 1.25rem;">
      <div><strong>Ustoz:</strong> ${teacher.name} (${teacher.country})</div>
      <div><strong>Mos guruh:</strong> ${course.groupId} • ${levelLabels[state.finder.level]}</div>
      <div><strong>Format:</strong> ${formatLabel}</div>
      <div><strong>Davomiyligi:</strong> ${course.duration} • ${course.price}/oy</div>
    </div>
    <div style="display: flex; flex-wrap: wrap; gap: 0.6rem;">
      <button type="button" class="btn btn-primary btn-sm" data-join-group="${course.groupId}">
        ${isJoined ? "✓ Guruhdasiz" : "Shu guruhga qo'shilish"}
      </button>
      <button type="button" class="btn btn-secondary btn-sm" data-open-course="${course.id}">
        Dasturni ko'rish
      </button>
    </div>
  `;
}

function openSyllabusModal(courseId) {
  const modal = document.getElementById("syllabusModal");
  const body = document.getElementById("modalBody");
  if (!modal || !body) return;

  const course = getCourseById(courseId);
  const teacher = getTeacherById(course.teacherId);

  body.innerHTML = `
    <span class="eyebrow ${course.badgeClass ? "" : "eyebrow-warm"}">${course.badge}</span>
    <h2 id="modalTitle" class="section-title" style="font-size: 1.75rem; margin-top: 0.7rem;">
      ${course.icon} ${course.title}
    </h2>
    <p style="color: var(--text-secondary); margin-top: 0;">${course.description}</p>

    <div class="course-teacher-mini" style="margin: 1rem 0;">
      <img src="${teacher.photo}" alt="${teacher.name}" />
      <div>
        <strong>${teacher.name} — ${teacher.country}</strong>
        <span>${teacher.experience}</span>
      </div>
    </div>

    <h3 style="margin: 1.25rem 0 0.5rem; font-size: 1.05rem;">O'quv dasturi bosqichlari:</h3>
    <ul class="syllabus-list">
      ${course.modules.map((m) => `<li>${m}</li>`).join("")}
    </ul>

    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border-subtle);">
      <div>
        <strong style="font-size: 1.2rem;">${course.price}</strong>
        <span style="color: var(--text-muted); font-size: 0.85rem;"> / oyiga • ${course.schedule}</span>
      </div>
      <button type="button" class="btn btn-primary" data-modal-join="${course.groupId}">
        Guruhga qo'shilish (${course.groupId})
      </button>
    </div>
  `;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeSyllabusModal() {
  const modal = document.getElementById("syllabusModal");
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

function setupEventListeners() {
  // Filter tabs
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.filter = tab.dataset.filter || "all";
      renderCourses();
    });
  });

  // Finder chip groups
  document.querySelectorAll(".chip-select").forEach((group) => {
    const key = group.dataset.finder;
    group.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        group.querySelectorAll(".chip-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.finder[key] = btn.dataset.value;
        renderFinderResult();
      });
    });
  });

  // Delegated click handlers
  document.addEventListener("click", (event) => {
    const openCourseBtn = event.target.closest("[data-open-course]");
    if (openCourseBtn) {
      openSyllabusModal(openCourseBtn.dataset.openCourse);
      return;
    }

    const joinGroupBtn = event.target.closest("[data-join-group]");
    if (joinGroupBtn) {
      attemptJoinGroup(joinGroupBtn.dataset.joinGroup);
      return;
    }

    const leaveGroupBtn = event.target.closest("[data-leave-group]");
    if (leaveGroupBtn) {
      leaveGroup(leaveGroupBtn.dataset.leaveGroup);
      return;
    }

    const modalJoinBtn = event.target.closest("[data-modal-join]");
    if (modalJoinBtn) {
      closeSyllabusModal();
      attemptJoinGroup(modalJoinBtn.dataset.modalJoin);
      return;
    }

    if (event.target.id === "openRegisterBtn" || event.target.id === "bannerRegisterBtn") {
      openAuthModal();
      return;
    }

    if (event.target.id === "logoutBtn") {
      state.user = null;
      state.joinedGroups = [];
      safeWriteStorage(STORAGE_USER_KEY, null);
      safeWriteStorage(STORAGE_GROUPS_KEY, []);
      syncUserUI();
      renderGroups();
      renderCourses();
      renderFinderResult();
      showToast("Akkauntdan chiqdingiz.");
    }
  });

  // Modal close handlers
  const modal = document.getElementById("syllabusModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  if (closeBtn) closeBtn.addEventListener("click", closeSyllabusModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeSyllabusModal();
    });
  }

  const authModal = document.getElementById("authModal");
  const authCloseBtn = document.getElementById("authCloseBtn");
  if (authCloseBtn) authCloseBtn.addEventListener("click", closeAuthModal);
  if (authModal) {
    authModal.addEventListener("click", (e) => {
      if (e.target === authModal) closeAuthModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSyllabusModal();
      closeAuthModal();
    }
  });

  // Mobile navigation drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileRegBtn = document.getElementById("mobileRegisterBtn");

  if (mobileRegBtn) {
    mobileRegBtn.addEventListener("click", () => {
      if (mobileDrawer) mobileDrawer.classList.remove("open");
      if (state.user) {
        state.user = null;
        state.joinedGroups = [];
        safeWriteStorage(STORAGE_USER_KEY, null);
        safeWriteStorage(STORAGE_GROUPS_KEY, []);
        syncUserUI();
        renderGroups();
        renderCourses();
        renderFinderResult();
        showToast("Akkauntdan chiqdingiz.");
      } else {
        openAuthModal();
      }
    });
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a.mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  // Site Registration Modal Form
  const registerModalForm = document.getElementById("registerModalForm");
  if (registerModalForm) {
    registerModalForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("regName").value.trim();
      const phone = document.getElementById("regPhone").value.trim();
      const contact = document.getElementById("regContact").value.trim();
      const password = document.getElementById("regPassword").value;

      if (name.length < 2) {
        showToast("Iltimos, ism va familiyangizni kiriting.", "warning");
        document.getElementById("regName").focus();
        return;
      }
      if (phone.replace(/\D/g, "").length < 7) {
        showToast("Iltimos, to'g'ri telefon raqamini kiriting.", "warning");
        document.getElementById("regPhone").focus();
        return;
      }
      if (contact.length < 3) {
        showToast("Telegram username yoki Email manzilingizni kiriting.", "warning");
        document.getElementById("regContact").focus();
        return;
      }
      if (password.length < 4) {
        showToast("Parol kamida 4 ta belgidan iborat bo'lishi kerak.", "warning");
        document.getElementById("regPassword").focus();
        return;
      }

      state.user = {
        name,
        phone,
        contact,
        registeredAt: new Date().toISOString()
      };
      safeWriteStorage(STORAGE_USER_KEY, state.user);

      const pendingGroupId = state.pendingGroupId;
      state.pendingGroupId = null;
      registerModalForm.reset();
      closeAuthModal();
      syncUserUI();

      if (pendingGroupId) {
        attemptJoinGroup(pendingGroupId);
      } else {
        renderGroups();
        renderCourses();
        renderFinderResult();
        showToast(`Xush kelibsiz, ${name}! Saytda muvaffaqiyatli ro'yxatdan o'tdingiz.`, "success");
      }
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });

  // Bottom Enrollment Form (also registers user if not registered yet)
  const enrollForm = document.getElementById("enrollForm");
  const formSuccess = document.getElementById("formSuccess");
  const formSuccessText = document.getElementById("formSuccessText");
  const resetFormBtn = document.getElementById("resetFormBtn");

  if (enrollForm && formSuccess && formSuccessText) {
    enrollForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("studentName").value.trim();
      const phone = document.getElementById("studentPhone").value.trim();
      const courseId = document.getElementById("courseSelect").value;
      const format = document.getElementById("formatSelect").value;

      if (name.length < 2) {
        showToast("Iltimos, ism va familiyangizni to'liq kiriting.", "warning");
        document.getElementById("studentName").focus();
        return;
      }
      if (phone.replace(/\D/g, "").length < 7) {
        showToast("Iltimos, to'g'ri telefon raqamini kiriting.", "warning");
        document.getElementById("studentPhone").focus();
        return;
      }

      if (!state.user) {
        state.user = {
          name,
          phone,
          contact: phone,
          registeredAt: new Date().toISOString()
        };
        safeWriteStorage(STORAGE_USER_KEY, state.user);
      }

      const course = getCourseById(courseId);
      const teacher = getTeacherById(course.teacherId);

      if (!state.joinedGroups.includes(course.groupId)) {
        state.joinedGroups.push(course.groupId);
        safeWriteStorage(STORAGE_GROUPS_KEY, state.joinedGroups);
      }

      syncUserUI();
      renderGroups();
      renderCourses();
      renderFinderResult();

      const ticketCode = `U6700-${Math.floor(1000 + Math.random() * 9000)}`;
      formSuccessText.innerHTML = `
        Rahmat, <strong>${name}</strong>! Siz saytda ro'yxatdan o'tdingiz va
        <strong>${course.title}</strong> (${course.groupId} • ${format}) guruhiga —
        <strong>${teacher.name}</strong> darsiga qo'shildingiz.<br/><br/>
        Ariza raqamingiz: <strong>${ticketCode}</strong>. Tez orada <strong>${phone}</strong> raqamiga operatorlarimiz bog'lanishadi.
      `;

      enrollForm.style.display = "none";
      formSuccess.classList.add("visible");
    });
  }

  if (resetFormBtn && enrollForm && formSuccess) {
    resetFormBtn.addEventListener("click", () => {
      enrollForm.reset();
      enrollForm.style.display = "block";
      formSuccess.classList.remove("visible");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  syncUserUI();
  renderCourses();
  renderTeachers();
  renderGroups();
  renderFinderResult();
  setupEventListeners();
});
