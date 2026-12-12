const projects = [
  {
    title: "Serena Riverside",
    category: "concept",
    phase: "Project Manager • Concept • Đã ra mắt",
    date: "12/2025 – 03/2026",
    company: "ONG&ONG (LS005) • CĐT: Đạt Phước (HKK)",
    image: "assets/projects/serena/serena-aerial.jpg",
    gallery: [
      { src: "assets/projects/serena/serena-aerial.jpg", label: "Phối cảnh tổng thể ban ngày" },
      { src: "assets/projects/serena/serena-night.jpg", label: "Phối cảnh tổng thể ban đêm" },
      { src: "assets/projects/serena/serena-pool.jpg", label: "Hồ bơi vô cực / gia nhiệt tầng 5" },
      { src: "assets/projects/serena/serena-garden.jpg", label: "Vườn dạo & cảnh quan tầng 5" },
      { src: "assets/projects/serena/serena-waterfall.jpg", label: "Thác nước cảnh quan tầng trệt" },
      { src: "assets/projects/serena/serena-kidarea.jpg", label: "Khu vui chơi trẻ em tầng 5" }
    ],
    summary: "Role: Project Manager — Giai đoạn Thiết kế ý tưởng (Concept Design). Dự án căn hộ cao cấp ven sông Sài Gòn (đường Vĩnh Phú 29, Lái Thiêu; quy mô ~5.692 m², 2 block 25–30 tầng, ~622 sản phẩm) theo định hướng 'Home Resort 5 sao ven sông'. Dự án đã chính thức ra mắt thị trường.",
    tools: ["AutoCAD", "SketchUp", "D5 Render", "Photoshop"],
    deliverables: ["Quản lý thiết kế ý tưởng cảnh quan", "Landscape Base (1F, 5F)", "Mô hình 3D SketchUp", "Bộ ảnh Render & Video D5"]
  },
  {
    title: "HPO City Masterplan",
    category: "masterplan",
    phase: "Concept Design • Masterplan",
    date: "10/2026",
    company: "ONG&ONG (LS005)",
    image: "assets/projects/hpo-masterplan.jpg",
    summary: "Phối hợp dựng mô hình 3D quy hoạch tổng thể cảnh quan, thiết lập ánh sáng và xuất ảnh diễn họa bằng D5 Render.",
    tools: ["SketchUp", "D5 Render", "Photoshop"],
    deliverables: ["Mô hình 3D Masterplan", "Ảnh phối cảnh tổng thể", "Hồ sơ PDF trình bày"]
  },
  {
    title: "KOG ZenSignature (Bình Dương Ruby)",
    category: "concept",
    phase: "Concept Design",
    date: "11/2026",
    company: "ONG&ONG (LS005)",
    image: "assets/projects/kog-ruby.jpg",
    summary: "Phối hợp thiết kế ý tưởng cảnh quan các tầng tiện ích (3F, 29F), dựng 3D SketchUp, render và hoàn thiện ảnh diễn họa.",
    tools: ["AutoCAD", "SketchUp", "D5 Render", "Photoshop"],
    deliverables: ["Landscape Base 2D", "Mô hình 3D SketchUp", "Bộ ảnh Render & Diagram"]
  },
  {
    title: "Vạn Xuân Elite Center (Sentury Hải Dương)",
    category: "concept",
    phase: "Concept Design",
    date: "05/2026",
    company: "ONG&ONG (LS005)",
    image: "assets/projects/sentury-hai-duong.jpg",
    summary: "Phối hợp thiết kế ý tưởng cảnh quan, dựng 3D SketchUp và diễn họa phối cảnh D5 Render.",
    tools: ["SketchUp", "D5 Render"],
    deliverables: ["Mô hình 3D", "Bộ ảnh diễn họa D5"]
  },
  {
    title: "Opal CityView",
    category: "concept",
    phase: "Concept Design",
    date: "08/2026",
    company: "ONG&ONG (LS005)",
    image: "assets/projects/opal-cityview.jpg",
    summary: "Dựng mô hình 3D cảnh quan bằng SketchUp, thiết lập vật liệu/ánh sáng và xuất ảnh diễn họa D5 Render.",
    tools: ["SketchUp", "D5 Render"],
    deliverables: ["Mô hình 3D", "Ảnh diễn họa D5"]
  },
  {
    title: "La Vida Landscape",
    category: "concept",
    phase: "Concept Design",
    date: "11/2025",
    company: "ONG&ONG (LS005)",
    image: "assets/projects/lavida.jpg",
    summary: "Phối hợp thiết kế ý tưởng cảnh quan, dựng mô hình 3D SketchUp và xuất ảnh diễn họa bằng D5 Render.",
    tools: ["SketchUp", "D5 Render"],
    deliverables: ["Mô hình 3D SketchUp", "Bộ ảnh phối cảnh"]
  },
  {
    title: "Senturia Nam Sài Gòn",
    category: "construction",
    phase: "Concept & Construction Design",
    date: "04/2026 – 08/2026",
    company: "ONG&ONG (LS005)",
    image: null,
    summary: "Tham gia cả 2 giai đoạn: thiết kế ý tưởng/3D/D5 Render khu Clubhouse và phối hợp khai triển bộ hồ sơ thi công hoàn chỉnh (Clubhouse, NOXH, TTTM).",
    tools: ["AutoCAD", "SketchUp", "D5 Render"],
    deliverables: ["Concept Clubhouse", "Full Construction Document"]
  },
  {
    title: "ROX Living – 411 Tam Trinh",
    category: "concept",
    phase: "Concept Design",
    date: "06/2026",
    company: "ONG&ONG (LS005)",
    image: null,
    summary: "Phối hợp thiết kế ý tưởng, thực hiện mặt bằng Landscape Base 2D, dựng mô hình 3D SketchUp và xuất hồ sơ PDF.",
    tools: ["AutoCAD", "SketchUp", "Photoshop"],
    deliverables: ["Landscape Base", "Mô hình 3D", "Hồ sơ PDF"]
  },
  {
    title: "Ocean Link – Hải Phòng (Frasers)",
    category: "concept",
    phase: "Concept Design",
    date: "03/2026",
    company: "ONG&ONG (LS005)",
    image: null,
    summary: "Phối hợp thiết kế ý tưởng, dựng 3D SketchUp và render các phân khu Compound, Streetscape, Showunit, Linear Park, Sale Gallery.",
    tools: ["SketchUp", "D5 Render"],
    deliverables: ["Mô hình 3D", "Bộ ảnh phân khu"]
  },
  {
    title: "CIT – Happy Home – Cà Mau",
    category: "concept",
    phase: "Concept Design",
    date: "11/2025",
    company: "ONG&ONG (LS005)",
    image: null,
    summary: "Phối hợp thiết kế ý tưởng cảnh quan khu dân cư, dựng 3D SketchUp và xuất ảnh diễn họa D5 Render.",
    tools: ["SketchUp", "D5 Render"],
    deliverables: ["Mô hình 3D", "Ảnh diễn họa"]
  },
  {
    title: "AR1 – 48 Phan Chu Trinh",
    category: "concept",
    phase: "Concept & Record",
    date: "08/2026 – 10/2026",
    company: "ONG&ONG (LS005)",
    image: null,
    summary: "Triển khai bản vẽ CAD, dựng 3D SketchUp, render D5 các khu vực sảnh đón/foyer, xuất PDF và lập bảng record dự án.",
    tools: ["AutoCAD", "SketchUp", "D5 Render", "Excel"],
    deliverables: ["Bản vẽ CAD & PDF", "Ảnh Render D5", "Bảng Record"]
  },
  {
    title: "Park View",
    category: "construction",
    phase: "Construction Design",
    date: "10/2026",
    company: "ONG&ONG (LS005)",
    image: null,
    summary: "Phối hợp khai triển hồ sơ bản vẽ kỹ thuật thi công cảnh quan (Construction Design).",
    tools: ["AutoCAD"],
    deliverables: ["Hồ sơ bản vẽ thi công"]
  },
  {
    title: "Kim Sơn 2",
    category: "construction",
    phase: "Construction Design",
    date: "2026",
    company: "ONG&ONG (LS005)",
    image: null,
    summary: "Triển khai bản vẽ kỹ thuật 2D AutoCAD và xuất bộ hồ sơ PDF.",
    tools: ["AutoCAD"],
    deliverables: ["Bản vẽ CAD", "Hồ sơ PDF"]
  },
  {
    title: "KDL Sinh thái Nghỉ dưỡng Cồn Quạ",
    category: "masterplan",
    phase: "Đồ án Tốt nghiệp • 8.3/10",
    date: "03/2025",
    company: "ĐH Kiến trúc TP. HCM",
    image: null,
    summary: "Quy hoạch kiến trúc cảnh quan khu du lịch sinh thái nghỉ dưỡng Cồn Quạ tại xã Định Yên, huyện Lấp Vò, tỉnh Đồng Tháp.",
    tools: ["AutoCAD", "SketchUp", "Lumion", "Photoshop"],
    deliverables: ["Đồ án quy hoạch cảnh quan", "Điểm đánh giá: 8.3/10"]
  }
];

const grid = document.getElementById("projectsGrid");
const filterBar = document.getElementById("filterBar");
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function renderProjects(filter = "all") {
  const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  grid.innerHTML = list
    .map((p, idx) => {
      const realIndex = projects.indexOf(p);
      const thumb = p.image
        ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />`
        : `<div class="project-placeholder">
             <span class="placeholder-code">${p.company}</span>
             <div class="placeholder-title">${p.title}</div>
           </div>`;
      return `
        <article class="project-card" data-index="${realIndex}">
          <div class="project-thumb">
            ${thumb}
            <span class="project-phase">${p.phase}</span>
          </div>
          <div class="project-body">
            <span class="project-date">${p.date}</span>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <div class="project-tools">
              ${p.tools.map((t) => `<span class="tool-pill">${t}</span>`).join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.filter);
});

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (!card) return;
  const p = projects[Number(card.dataset.index)];
  const galleryHtml = p.gallery
    ? `<div class="modal-gallery" id="modalGallery">
        ${p.gallery
          .map(
            (g, i) => `
          <button class="modal-gallery-item ${i === 0 ? "active" : ""}" data-src="${g.src}" title="${g.label}">
            <img src="${g.src}" alt="${g.label}" />
          </button>`
          )
          .join("")}
       </div>`
    : "";
  modalBody.innerHTML = `
    ${p.image ? `<img id="modalMainImg" class="modal-img" src="${p.image}" alt="${p.title}" />` : ""}
    ${galleryHtml}
    <span class="section-tag">${p.phase} • ${p.date}</span>
    <h2 style="margin-bottom:6px">${p.title}</h2>
    <p style="font-size:14px;color:var(--accent);font-weight:600;margin-bottom:12px">${p.company}</p>
    <p style="margin-bottom:16px;color:var(--text)">${p.summary}</p>
    <p style="font-size:13.5px;font-weight:700;margin-bottom:6px">Sản phẩm bàn giao:</p>
    <ul style="padding-left:18px;margin-bottom:16px;color:var(--muted);font-size:14px">
      ${p.deliverables.map((d) => `<li>${d}</li>`).join("")}
    </ul>
    <div class="project-tools">
      ${p.tools.map((t) => `<span class="tool-pill">${t}</span>`).join("")}
    </div>
  `;
  const modalGallery = document.getElementById("modalGallery");
  if (modalGallery) {
    modalGallery.addEventListener("click", (ev) => {
      const item = ev.target.closest(".modal-gallery-item");
      if (!item) return;
      document.getElementById("modalMainImg").src = item.dataset.src;
      modalGallery.querySelectorAll(".modal-gallery-item").forEach((el) => el.classList.remove("active"));
      item.classList.add("active");
    });
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
});

// Hero featured project thumbnail switcher
const heroMainImg = document.getElementById("heroMainImg");
const heroThumbs = document.getElementById("heroThumbs");
if (heroThumbs && heroMainImg) {
  heroThumbs.addEventListener("click", (e) => {
    const btn = e.target.closest(".hero-thumb-btn");
    if (!btn) return;
    heroMainImg.src = btn.dataset.src;
    heroMainImg.alt = btn.dataset.alt || "Serena Riverside";
    heroThumbs.querySelectorAll(".hero-thumb-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Copy buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const old = btn.textContent;
      btn.textContent = "Đã chép";
      setTimeout(() => (btn.textContent = old), 1500);
    } catch (_) {}
  });
});

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

renderProjects("all");
