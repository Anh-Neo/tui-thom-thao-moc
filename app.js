(function () {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const products = Array.isArray(CFG.products) ? CFG.products : [];
  const steps = Array.isArray(CFG.processSteps) ? CFG.processSteps : [];
  const videos = Array.isArray(CFG.videos) ? CFG.videos : [];
  const gallery = Array.isArray(CFG.gallery) ? CFG.gallery : [];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const formatVnd = (n) => {
    const val = Number(n || 0);
    if (!val) return "Liên hệ báo giá";
    return val.toLocaleString("vi-VN") + "đ";
  };

  const escapeHtml = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  /* -------- 1. Bind global config text & links -------- */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
  }

  $$("[data-bind]").forEach((el) => {
    const val = getByPath(CFG, el.getAttribute("data-bind"));
    if (val !== undefined && val !== "") el.textContent = val;
  });

  if (CFG.contact) {
    $$('[data-bind-href="tel"]').forEach((a) => {
      a.setAttribute("href", "tel:" + CFG.contact.phoneRaw);
    });
    $$('[data-bind-href="zalo"]').forEach((a) => {
      a.setAttribute("href", CFG.contact.zaloUrl);
    });
  }

  /* -------- 2. Theme toggle, Mobile menu & Quick Contact FAB -------- */
  const themeToggle = $("#themeToggle");
  const themeApi = window.__tthTheme;
  function syncThemeBtn(mode) {
    if (!themeToggle) return;
    const isDark = mode === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"
    );
  }
  function applyScheduledTheme() {
    const mode = themeApi ? themeApi.resolve() : (new Date().getHours() >= 6 && new Date().getHours() < 18 ? "light" : "dark");
    if (document.documentElement.getAttribute("data-theme") !== mode) {
      document.documentElement.setAttribute("data-theme", mode);
    }
    syncThemeBtn(mode);
  }
  applyScheduledTheme();

  themeToggle?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (themeApi) {
      themeApi.save(next);
    }
    syncThemeBtn(next);
  });

  setInterval(applyScheduledTheme, 60000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) applyScheduledTheme();
  });

  const burgerBtn = $("#burgerBtn");
  const navLinks = $("#navLinks");
  if (burgerBtn && navLinks) {
    burgerBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      burgerBtn.setAttribute("aria-expanded", String(open));
    });
    $$("a", navLinks).forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        burgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const quickToggle = $("#quickToggle");
  const quickMenu = $("#quickMenu");
  if (quickToggle && quickMenu) {
    quickToggle.addEventListener("click", () => {
      const willOpen = quickMenu.hidden;
      quickMenu.hidden = !willOpen;
      quickToggle.setAttribute("aria-expanded", String(willOpen));
    });
  }

  /* -------- 3. Dialogs / Lightbox -------- */
  const lightboxDlg = $("#lightboxDlg");
  const stepDlg = $("#stepDlg");

  function openLightbox(src, title, desc) {
    if (!lightboxDlg) return;
    $("#lightboxImg").src = src;
    $("#lightboxImg").alt = title || "Ảnh phóng to";
    $("#lightboxTitle").textContent = title || "Xem ảnh";
    $("#lightboxDesc").textContent = desc || "";
    lightboxDlg.showModal();
  }

  $$("[data-close-dlg]").forEach((btn) => {
    btn.addEventListener("click", () => btn.closest("dialog")?.close());
  });
  [lightboxDlg, stepDlg].forEach((dlg) => {
    if (!dlg) return;
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  $$("[data-lightbox-img]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(
        btn.getAttribute("data-lightbox-img"),
        btn.getAttribute("data-lightbox-title"),
        btn.getAttribute("data-lightbox-desc")
      );
    });
  });

  /* -------- 4. Product Showcase & Multi-item Cart -------- */
  let activeSkuIndex = 0;
  // Cart state: Map of productId -> qty
  const cart = new Map();

  function renderSkuTabsAndThumbs() {
    const tabsEl = $("#skuTabs");
    const thumbsEl = $("#skuThumbs");
    const quickSelect = $("#quickAddSelect");
    if (!tabsEl || !thumbsEl) return;

    tabsEl.innerHTML = products
      .map(
        (p, i) =>
          `<button type="button" class="sku-tab" role="tab" aria-selected="${i === activeSkuIndex}" data-sku-idx="${i}">${escapeHtml(p.name)}</button>`
      )
      .join("");

    thumbsEl.innerHTML = products
      .map(
        (p, i) =>
          `<button type="button" class="thumb-btn" aria-current="${i === activeSkuIndex}" data-sku-idx="${i}" aria-label="Xem ảnh ${escapeHtml(p.name)}"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}"></button>`
      )
      .join("");

    if (quickSelect) {
      quickSelect.innerHTML = products
        .map((p) => {
          const priceLabel = p.price > 0 ? `${formatVnd(p.price)}/${p.unit || "túi"}` : "Báo giá qua Zalo";
          return `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} — ${escapeHtml(priceLabel)}</option>`;
        })
        .join("");
    }

    $$("[data-sku-idx]", tabsEl).concat($$("[data-sku-idx]", thumbsEl)).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSkuIndex = Number(btn.getAttribute("data-sku-idx"));
        updateSkuView();
      });
    });
  }

  function updateSkuView() {
    const p = products[activeSkuIndex];
    if (!p) return;

    $$("[data-sku-idx]", $("#skuTabs")).forEach((b) => {
      b.setAttribute("aria-selected", String(Number(b.getAttribute("data-sku-idx")) === activeSkuIndex));
    });
    $$("[data-sku-idx]", $("#skuThumbs")).forEach((b) => {
      b.setAttribute("aria-current", String(Number(b.getAttribute("data-sku-idx")) === activeSkuIndex));
    });

    const imgEl = $("#skuMainImg");
    imgEl.src = p.image;
    imgEl.alt = p.imageAlt || p.name;
    $("#skuName").textContent = p.name;
    $("#skuBadge").textContent = p.badge || "Thủ công";
    $("#skuDesc").textContent = p.shortDesc || "";

    const priceEl = $("#skuPrice");
    if (p.price > 0) {
      priceEl.innerHTML = `<span class="num">${formatVnd(p.price)}</span> / ${escapeHtml(p.unit || "túi")}${p.isEstimatedPrice ? " <small>(Giá dự kiến)</small>" : ""}`;
    } else {
      const note = p.priceNote ? escapeHtml(p.priceNote) : "Báo giá qua Zalo";
      priceEl.innerHTML = `Liên hệ báo giá <small>(${note})</small>`;
    }

    const specsEl = $("#skuSpecs");
    const entries = Object.entries(p.specs || {});
    specsEl.innerHTML = entries
      .map(
        ([k, v]) => `<div class="spec-row"><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`
      )
      .join("");
    updateBuyLineTotal();
  }

  function updateBuyLineTotal() {
    const el = $("#buyLineTotal");
    const p = products[activeSkuIndex];
    if (!el || !p) return;
    const qty = Math.max(1, Math.min(99, parseInt($("#qtyInput")?.value || "1", 10) || 1));
    if (p.price > 0) {
      el.innerHTML = `Tạm tính (<span class="num">${qty}</span> ${escapeHtml(p.unit || "túi")}): <strong class="num">${formatVnd(p.price * qty)}</strong>`;
    } else {
      el.innerHTML = `Tạm tính (<span class="num">${qty}</span> ${escapeHtml(p.unit || "hộp")}): <strong>Báo giá qua Zalo</strong>`;
    }
  }

  function summarizeCart(items) {
    const totalQty = items.reduce((s, it) => s + it.qty, 0);
    const totalAmount = items.reduce((s, it) => s + it.qty * it.price, 0);
    const hasUnpriced = items.some((it) => it.price <= 0);
    let label = "Chưa chọn món";
    if (totalQty > 0) {
      if (!hasUnpriced) {
        label = formatVnd(totalAmount);
      } else if (totalAmount > 0) {
        label = `${formatVnd(totalAmount)} + báo giá mục riêng`;
      } else {
        label = "Báo giá qua Zalo";
      }
    }
    return { totalQty, totalAmount, hasUnpriced, label };
  }

  function getCartItems() {
    const list = [];
    cart.forEach((qty, id) => {
      const p = products.find((x) => x.id === id);
      if (p && qty > 0) {
        list.push({ id: p.id, name: p.name, qty, price: Number(p.price || 0), unit: p.unit || "túi" });
      }
    });
    return list;
  }

  function buildZaloOrderMessage(code = "") {
    const items = getCartItems();
    const { totalQty, totalAmount, hasUnpriced, label } = summarizeCart(items);
    const name = ($("#custName")?.value || "").trim();
    const phone = ($("#custPhone")?.value || "").trim();
    const address = ($("#custAddress")?.value || "").trim();
    const lines = ["Xin chào Túi Thơm Thảo Mộc, mình muốn đặt hàng:"];
    if (code) lines.push(`Mã đơn: ${code}`);
    if (items.length) {
      items.forEach((it) => {
        lines.push(`- ${it.name}: ${it.qty} ${it.unit}${it.price > 0 ? ` × ${formatVnd(it.price)} = ${formatVnd(it.price * it.qty)}` : " (Báo giá theo số túi trong hộp)"}`);
      });
      if (totalQty > 0) {
        lines.push(`Tạm tính (${totalQty} món): ${totalAmount > 0 && !hasUnpriced ? formatVnd(totalAmount) : label}`);
      }
    } else {
      lines.push("- Cần tư vấn phân loại và báo giá.");
    }
    if (name) lines.push(`Người nhận: ${name}`);
    if (phone) lines.push(`SĐT: ${phone}`);
    if (address) lines.push(`Địa chỉ: ${address}`);
    return lines.join("\n");
  }

  function renderCart() {
    const items = getCartItems();
    const { totalQty, totalAmount, hasUnpriced, label: totalLabel } = summarizeCart(items);

    const badge = $("#cartBadge");
    if (badge) {
      badge.textContent = String(totalQty);
      badge.hidden = totalQty === 0;
    }

    const miniBar = $("#miniCartBar");
    const miniText = $("#miniCartText");
    if (miniBar && miniText) {
      if (totalQty > 0) {
        miniBar.hidden = false;
        miniText.innerHTML = `Đã chọn <strong class="num">${totalQty}</strong> món · Tạm tính: <strong class="num">${escapeHtml(totalLabel)}</strong>`;
      } else {
        miniBar.hidden = true;
      }
    }

    const linesEl = $("#cartLines");
    if (linesEl) {
      if (!items.length) {
        linesEl.innerHTML = `<div class="survey-empty"><p>Chưa có sản phẩm nào trong đơn. Bạn hãy chọn phân loại ở bên trên hoặc dùng ô thêm nhanh bên dưới.</p></div>`;
      } else {
        linesEl.innerHTML = items
          .map((it) => {
            const subHtml =
              it.price > 0
                ? `${formatVnd(it.price)} / ${escapeHtml(it.unit)} · <strong class="cart-sub num">${formatVnd(it.price * it.qty)}</strong>`
                : `Báo giá qua Zalo / ${escapeHtml(it.unit)}`;
            return `
            <div class="cart-line">
              <div>
                <strong>${escapeHtml(it.name)}</strong>
                <small>${subHtml}</small>
              </div>
              <div class="stepper" style="min-height:38px">
                <button type="button" data-cart-dec="${escapeHtml(it.id)}" aria-label="Giảm ${escapeHtml(it.name)}" style="height:36px;width:32px">−</button>
                <input type="number" readonly value="${it.qty}" aria-label="Số lượng ${escapeHtml(it.name)}" style="width:36px">
                <button type="button" data-cart-inc="${escapeHtml(it.id)}" aria-label="Tăng ${escapeHtml(it.name)}" style="height:36px;width:32px">+</button>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-cart-del="${escapeHtml(it.id)}" aria-label="Xoá ${escapeHtml(it.name)}" style="min-height:38px;padding:.35rem .65rem">Xoá</button>
            </div>`;
          })
          .join("");

        $$("[data-cart-dec]", linesEl).forEach((b) => {
          b.addEventListener("click", () => {
            const id = b.getAttribute("data-cart-dec");
            const next = (cart.get(id) || 1) - 1;
            if (next <= 0) cart.delete(id);
            else cart.set(id, next);
            renderCart();
          });
        });
        $$("[data-cart-inc]", linesEl).forEach((b) => {
          b.addEventListener("click", () => {
            const id = b.getAttribute("data-cart-inc");
            cart.set(id, Math.min(999, (cart.get(id) || 0) + 1));
            renderCart();
          });
        });
        $$("[data-cart-del]", linesEl).forEach((b) => {
          b.addEventListener("click", () => {
            cart.delete(b.getAttribute("data-cart-del"));
            renderCart();
          });
        });
      }
    }

    const sq = $("#summaryQty");
    const st = $("#summaryTotal");
    const fq = $("#orderFormQty");
    const ft = $("#orderFormTotal");
    if (sq) sq.textContent = String(totalQty);
    if (st) st.textContent = totalLabel;
    if (fq) fq.textContent = String(totalQty);
    if (ft) ft.textContent = totalLabel;
    // Keep Zalo link tooltip helpful when subtotal changes
    const zaloBtn = $("#orderZaloDirect");
    if (zaloBtn) {
      zaloBtn.setAttribute(
        "title",
        totalQty > 0 ? `Gửi đơn ${totalQty} món (${totalLabel})` : "Nhắn Zalo đặt hàng"
      );
    }
  }

  function addCurrentSkuToCart(jumpToOrder) {
    const p = products[activeSkuIndex];
    if (!p) return;
    const qty = Math.max(1, Math.min(99, parseInt($("#qtyInput")?.value || "1", 10) || 1));
    cart.set(p.id, (cart.get(p.id) || 0) + qty);
    renderCart();
    if (jumpToOrder) {
      document.getElementById("dat-hang")?.scrollIntoView({ behavior: "smooth" });
    } else {
      showToast(`Đã thêm ${qty} × ${p.name} vào đơn`);
    }
  }

  const qtyInput = $("#qtyInput");
  $("#qtyMinus")?.addEventListener("click", () => {
    qtyInput.value = String(Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1));
    updateBuyLineTotal();
  });
  $("#qtyPlus")?.addEventListener("click", () => {
    qtyInput.value = String(Math.min(99, (parseInt(qtyInput.value, 10) || 1) + 1));
    updateBuyLineTotal();
  });
  qtyInput?.addEventListener("input", updateBuyLineTotal);
  qtyInput?.addEventListener("change", () => {
    qtyInput.value = String(Math.max(1, Math.min(99, parseInt(qtyInput.value, 10) || 1)));
    updateBuyLineTotal();
  });
  $("#addToCartBtn")?.addEventListener("click", () => addCurrentSkuToCart(false));
  $("#buyNowBtn")?.addEventListener("click", () => addCurrentSkuToCart(true));
  $("#quickAddBtn")?.addEventListener("click", () => {
    const id = $("#quickAddSelect")?.value;
    if (!id) return;
    cart.set(id, (cart.get(id) || 0) + 1);
    renderCart();
    const p = products.find((x) => x.id === id);
    if (p) showToast(`Đã thêm 1 × ${p.name}`);
  });

  if (products.length) {
    // Khởi tạo sẵn 1 túi lẻ trong đơn để form trông sống động & dễ bấm ngay
    cart.set(products[0].id, 1);
    renderSkuTabsAndThumbs();
    updateSkuView();
    renderCart();
  }

  /* -------- 5. 8-Step Process Rail & Step Dialog -------- */
  let currentStepIdx = 0;

  function openStepDialog(idx) {
    const s = steps[idx];
    if (!s || !stepDlg) return;
    currentStepIdx = idx;
    $("#stepDlgTitle").textContent = `Bước ${s.num}: ${s.title}`;
    $("#stepDlgImg").src = s.image;
    $("#stepDlgImg").alt = s.title;
    $("#stepDlgDetail").textContent = s.detail;
    $("#stepDlgTip").textContent = `Mẹo nhỏ: ${s.tip}`;
    $("#stepPrevBtn").disabled = idx === 0;
    $("#stepNextBtn").disabled = idx === steps.length - 1;
    stepDlg.showModal();
  }

  const rail = $("#processRail");
  if (rail && steps.length) {
    rail.innerHTML = steps
      .map(
        (s, i) => `
        <button type="button" class="step-card" data-step-idx="${i}">
          <div class="step-top-motif" aria-hidden="true"></div>
          <div class="step-thumb">
            <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.title)}" loading="lazy">
            <span class="step-num">Bước ${escapeHtml(s.num)}</span>
          </div>
          <div class="step-body">
            <h3>${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.short)}</p>
          </div>
        </button>`
      )
      .join("");

    $$("[data-step-idx]", rail).forEach((btn) => {
      btn.addEventListener("click", () => openStepDialog(Number(btn.getAttribute("data-step-idx"))));
    });

    $("#railPrev")?.addEventListener("click", () => rail.scrollBy({ left: -320, behavior: "smooth" }));
    $("#railNext")?.addEventListener("click", () => rail.scrollBy({ left: 320, behavior: "smooth" }));
  }

  $("#stepPrevBtn")?.addEventListener("click", () => {
    if (currentStepIdx > 0) openStepDialog(currentStepIdx - 1);
  });
  $("#stepNextBtn")?.addEventListener("click", () => {
    if (currentStepIdx < steps.length - 1) openStepDialog(currentStepIdx + 1);
  });

  /* -------- 6. Video Tabs (Local MP4 or YouTube facade) -------- */
  let activeVideoIdx = 0;

  function renderVideoTabs() {
    const tabs = $("#videoTabs");
    if (!tabs || !videos.length) return;
    tabs.innerHTML = videos
      .map(
        (v, i) =>
          `<button type="button" class="sku-tab" role="tab" aria-selected="${i === activeVideoIdx}" data-vid-idx="${i}">${escapeHtml(v.label)}</button>`
      )
      .join("");

    $$("[data-vid-idx]", tabs).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeVideoIdx = Number(btn.getAttribute("data-vid-idx"));
        renderVideoStage();
      });
    });
  }

  function renderVideoStage() {
    const v = videos[activeVideoIdx];
    const frame = $("#videoFrame");
    if (!v || !frame) return;

    $$("[data-vid-idx]", $("#videoTabs")).forEach((b) => {
      b.setAttribute("aria-selected", String(Number(b.getAttribute("data-vid-idx")) === activeVideoIdx));
    });

    $("#videoTitle").textContent = v.title;
    $("#videoDesc").textContent = v.description;
    $("#videoDuration").textContent = v.duration || "";

    frame.innerHTML = `
      <button type="button" class="video-facade" id="playVideoBtn" aria-label="Phát video ${escapeHtml(v.title)}">
        <img src="${escapeHtml(v.poster)}" alt="${escapeHtml(v.title)}" loading="lazy">
        <span class="play-disc" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7Z"/></svg>
        </span>
      </button>`;

    $("#playVideoBtn")?.addEventListener("click", () => {
      if (v.youtubeId && v.youtubeId.trim()) {
        frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId.trim())}?autoplay=1&rel=0" title="${escapeHtml(v.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        frame.innerHTML = `<video src="${escapeHtml(v.src)}" poster="${escapeHtml(v.poster)}" controls autoplay playsinline preload="metadata"></video>`;
      }
    });
  }

  if (videos.length) {
    renderVideoTabs();
    renderVideoStage();
  }

  /* -------- 7. Survey Box -------- */
  const surveyBox = $("#surveyBox");
  if (surveyBox && CFG.survey) {
    const sv = CFG.survey;
    const kpisHtml =
      Array.isArray(sv.kpis) && sv.kpis.length
        ? `<div class="survey-kpis">
            ${sv.kpis
              .map(
                (k) => `
              <div class="survey-kpi">
                <strong class="num">${escapeHtml(k.value)}</strong>
                <span>${escapeHtml(k.label)}</span>
              </div>`
              )
              .join("")}
          </div>`
        : "";

    const rows = Array.isArray(sv.rows) ? sv.rows : [];
    const hasNumbers = Boolean(sv.hasData && rows.some((r) => typeof r.percent === "number"));
    const sampleText = sv.sampleSize
      ? `N = ${escapeHtml(sv.sampleSize)}${sv.isIllustrative ? " · Minh họa" : sv.audience ? ` · ${escapeHtml(sv.audience)}` : ""}`
      : "Đang cập nhật";

    const rowsHtml = rows
      .map((r) => {
        const hasVal = sv.hasData && typeof r.percent === "number" && r.percent >= 0;
        const pct = hasVal ? Math.max(0, Math.min(100, Number(r.percent))) : 0;
        const statText = hasVal
          ? `<strong>${pct}%</strong>${r.count != null && sv.sampleSize ? ` <span>(${escapeHtml(r.count)}/${escapeHtml(sv.sampleSize)})</span>` : ""}`
          : `<span class="survey-pending">Đang tổng hợp</span>`;
        const meterHtml = hasVal
          ? `<div class="meter" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>`
          : `<div class="meter is-pending" aria-label="Đang tổng hợp số liệu"><span></span></div>`;
        return `
          <tr>
            <td>${escapeHtml(r.label)}</td>
            <td class="num survey-stat">${statText}</td>
            <td>${meterHtml}</td>
          </tr>`;
      })
      .join("");

    const insightHtml = sv.insight
      ? `<div class="survey-insight">
          <strong>${escapeHtml(sv.insightTitle || "Nhận định trọng tâm")}</strong>
          <p>${escapeHtml(sv.insight)}</p>
        </div>`
      : "";

    surveyBox.innerHTML = `
      <div class="survey-head">
        <div>
          <h3>${escapeHtml(sv.title || "Khảo sát nhu cầu và đánh giá sản phẩm")}</h3>
          ${sv.tableLabel ? `<p class="survey-sub">${escapeHtml(sv.tableLabel)}</p>` : ""}
        </div>
        <span class="badge-soft num">${sampleText}</span>
      </div>
      ${kpisHtml}
      ${
        rows.length
          ? `<div class="survey-table-wrap">
              <table class="survey-table">
                <thead>
                  <tr>
                    <th>Nội dung đánh giá</th>
                    <th>${hasNumbers ? "Tỉ lệ" : "Trạng thái"}</th>
                    <th style="width:32%">Biểu đồ</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>`
          : `<div class="survey-empty"><p>${escapeHtml(sv.note || "Đang cập nhật số liệu khảo sát chính thức.")}</p></div>`
      }
      ${insightHtml}
      ${sv.note && rows.length && (!hasNumbers || sv.isIllustrative) ? `<p class="survey-footnote">${escapeHtml(sv.note)}</p>` : ""}`;
  }

  /* -------- 8. Proofs & Timeline -------- */
  const proofSec = $("#minh-chung");
  if (proofSec && CFG.showProofSection === false) {
    proofSec.hidden = true;
  } else {
    const proofGrid = $("#proofGrid");
    if (proofGrid && Array.isArray(CFG.proofs)) {
      proofGrid.innerHTML = CFG.proofs
        .map((p, i) => {
          const hasImg = Boolean(p.image && p.image.trim());
          return `
          <div class="proof-card ${hasImg ? "is-image" : ""}" ${hasImg ? `role="button" tabindex="0" data-proof-idx="${i}"` : ""}>
            <div class="proof-preview">
              ${
                hasImg
                  ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy">`
                  : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg><span>${escapeHtml(p.status || "Đang cập nhật ảnh scan")}</span>`
              }
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            <p style="margin:0;font-size:.9rem;color:var(--muted)">${escapeHtml(p.subtitle)}</p>
          </div>`;
        })
        .join("");

      $$("[data-proof-idx]", proofGrid).forEach((card) => {
        const trigger = () => {
          const p = CFG.proofs[Number(card.getAttribute("data-proof-idx"))];
          if (p && p.image) openLightbox(p.image, p.title, p.subtitle);
        };
        card.addEventListener("click", trigger);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            trigger();
          }
        });
      });
    }

    const timelineGrid = $("#timelineGrid");
    if (timelineGrid && Array.isArray(CFG.milestones)) {
      timelineGrid.innerHTML = CFG.milestones
        .map(
          (m) => `
          <div class="t-item">
            <span class="t-dot" aria-hidden="true"></span>
            <div class="t-time">${escapeHtml(m.time)}</div>
            <h3>${escapeHtml(m.title)}</h3>
            <p>${escapeHtml(m.desc)}</p>
          </div>`
        )
        .join("");
    }
  }

  /* -------- 9. Team Grid & Footer Crew -------- */
  const teamGrid = $("#teamGrid");
  const footerCrew = $("#footerCrew");
  if (Array.isArray(CFG.team)) {
    if (teamGrid) {
      teamGrid.innerHTML = CFG.team
        .map(
          (m) => `
          <article class="member-card ${m.lead ? "is-lead" : ""}">
            <img src="${escapeHtml(m.photo)}" alt="Chân dung ${escapeHtml(m.name)}" loading="lazy">
            <div class="member-info">
              <strong>${escapeHtml(m.name)}</strong>
              <span>${escapeHtml(m.role)}</span>
            </div>
          </article>`
        )
        .join("");
    }
    if (footerCrew) {
      footerCrew.innerHTML = CFG.team
        .map((m) => `<span class="crew-pill">${escapeHtml(m.name)}</span>`)
        .join("");
    }
  }

  /* -------- 10. Expandable Photo Gallery -------- */
  const galleryGrid = $("#galleryGrid");
  const galleryToggleBtn = $("#galleryToggleBtn");
  const INITIAL_GALLERY = 9;
  let galleryExpanded = false;

  function renderGallery() {
    if (!galleryGrid || !gallery.length) return;
    galleryGrid.innerHTML = gallery
      .map(
        (g, i) => `
        <button type="button" class="gallery-tile" data-gal-idx="${i}" ${!galleryExpanded && i >= INITIAL_GALLERY ? "hidden" : ""}>
          <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption)}" loading="lazy">
          <span class="gallery-cap">
            <strong>${escapeHtml(g.tag)}</strong>
            ${escapeHtml(g.caption)}
          </span>
        </button>`
      )
      .join("");

    $$("[data-gal-idx]", galleryGrid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const g = gallery[Number(btn.getAttribute("data-gal-idx"))];
        if (g) openLightbox(g.src, g.tag, g.caption);
      });
    });

    if (galleryToggleBtn) {
      if (gallery.length <= INITIAL_GALLERY) {
        galleryToggleBtn.hidden = true;
      } else {
        galleryToggleBtn.hidden = false;
        galleryToggleBtn.textContent = galleryExpanded
          ? "Thu gọn thư viện"
          : `Xem tất cả ${gallery.length} ảnh`;
      }
    }
  }

  galleryToggleBtn?.addEventListener("click", () => {
    galleryExpanded = !galleryExpanded;
    renderGallery();
  });
  renderGallery();

  /* -------- 11. Online Orders & Lookup (Google Sheets Apps Script) -------- */
  const apiUrl = String(CFG.apiUrl || "").trim();
  const apiStatusNote = $("#apiStatusNote");
  if (apiStatusNote) {
    apiStatusNote.textContent = apiUrl
      ? "Đã kết nối hệ thống lưu đơn trực tuyến qua Google Sheets."
      : "Chế độ xem trước: chưa gắn URL Google Apps Script trong config.js — bạn vẫn có thể bấm Gửi nhanh qua Zalo để chốt đơn ngay.";
  }

  function setMsg(el, kind, html) {
    if (!el) return;
    el.className = `form-msg is-${kind}`;
    el.innerHTML = html;
    el.hidden = false;
  }

  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(() => {});
    }
  }

  $("#sellerZaloBtn")?.addEventListener("click", () => {
    copyText(buildZaloOrderMessage());
    showToast("Đã sao chép tóm tắt đơn để dán vào Zalo");
  });
  $("#orderZaloDirect")?.addEventListener("click", () => {
    copyText(buildZaloOrderMessage());
    showToast("Đã sao chép nội dung đơn — dán vào Zalo để gửi");
  });

  const orderForm = $("#orderForm");
  const orderMsg = $("#orderMsg");
  const submitBtn = $("#submitOrderBtn");

  orderForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const items = getCartItems();
    const name = ($("#custName").value || "").trim();
    const phone = ($("#custPhone").value || "").trim();
    const phoneDigits = phone.replace(/\D+/g, "");
    const address = ($("#custAddress").value || "").trim();
    const deliveryTime = ($("#custTime").value || "").trim();
    const note = ($("#custNote").value || "").trim();

    if (!items.length) {
      setMsg(orderMsg, "error", "Vui lòng chọn ít nhất 1 phân loại sản phẩm trước khi gửi đơn.");
      return;
    }
    if (!name || phoneDigits.length < 9 || !address) {
      setMsg(orderMsg, "error", "Vui lòng điền đầy đủ họ tên, số điện thoại hợp lệ (tối thiểu 9 số) và địa chỉ nhận hàng.");
      return;
    }

    const { totalQty, totalAmount, label: totalLabel } = summarizeCart(items);
    const total = totalAmount;

    if (!apiUrl) {
      const msgText = buildZaloOrderMessage();
      copyText(msgText);
      setMsg(
        orderMsg,
        "info",
        `Đã sao chép nội dung đơn (${escapeHtml(String(totalQty))} món · tạm tính <strong class="num">${escapeHtml(totalLabel)}</strong>). Bấm <strong>Gửi nhanh qua Zalo</strong> để chốt đơn ngay với số <strong>${escapeHtml(CFG.contact?.phoneDisplay || "0346 761 380")}</strong>.`
      );
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi đơn…";

    try {
      // Dùng text/plain để tránh CORS preflight khi gọi Google Apps Script
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "create",
          order: { name, phone, address, items, total, deliveryTime, note },
        }),
      });
      const data = await res.json();
      if (!data || !data.ok) {
        throw new Error((data && data.error) || "Không thể ghi nhận đơn hàng lúc này.");
      }

      copyText(buildZaloOrderMessage(data.code));
      setMsg(
        orderMsg,
        "ok",
        `<strong>Đặt hàng thành công!</strong> Mã đơn của bạn là <strong class="num">${escapeHtml(data.code)}</strong> (trạng thái: ${escapeHtml(data.status)}). Vui lòng lưu mã để tra cứu ở mục bên dưới hoặc nhắn Zalo xác nhận nhanh.`
      );
      orderForm.reset();
      cart.clear();
      renderCart();
      if ($("#trackPhone")) $("#trackPhone").value = phone;
      if ($("#trackCode")) $("#trackCode").value = data.code;
    } catch (err) {
      setMsg(
        orderMsg,
        "error",
        `Chưa gửi được đơn online (${escapeHtml(err.message)}). Bạn có thể thử lại hoặc bấm <strong>Gửi nhanh qua Zalo</strong>.`
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Gửi đơn hàng";
    }
  });

  const trackForm = $("#trackForm");
  const trackResult = $("#trackResult");
  const trackBtn = $("#trackBtn");

  trackForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const phone = ($("#trackPhone").value || "").trim().replace(/\D+/g, "");
    const code = ($("#trackCode").value || "").trim().toUpperCase();
    if (phone.length < 9 || !code) {
      trackResult.hidden = false;
      trackResult.innerHTML = `<span style="color:var(--err)">Vui lòng nhập đầy đủ số điện thoại và mã đơn hàng (ví dụ: TM-XXXXXX).</span>`;
      return;
    }

    if (!apiUrl) {
      trackResult.hidden = false;
      trackResult.innerHTML = `Chưa kết nối Google Sheets API trong <code>config.js</code> nên chưa tra cứu được trực tuyến. Vui lòng liên hệ Zalo <strong>${escapeHtml(CFG.contact?.phoneDisplay || "0346 761 380")}</strong> để kiểm tra nhanh đơn hàng.`;
      return;
    }

    trackBtn.disabled = true;
    trackBtn.textContent = "Đang tìm…";
    try {
      const url = `${apiUrl}?action=lookup&phone=${encodeURIComponent(phone)}&code=${encodeURIComponent(code)}`;
      const res = await fetch(url);
      const data = await res.json();
      trackResult.hidden = false;
      if (!data || !data.ok || !data.order) {
        trackResult.innerHTML = `<span style="color:var(--err)">${escapeHtml((data && data.error) || "Không tìm thấy đơn hàng.")}</span>`;
        return;
      }
      const o = data.order;
      const itemsHtml = (o.items || [])
        .map((it) => `<li>${escapeHtml(it.name)} × <strong>${escapeHtml(it.qty)}</strong></li>`)
        .join("");
      trackResult.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.5rem;margin-bottom:.65rem">
          <strong>Mã đơn: <span class="num">${escapeHtml(o.code)}</span></strong>
          <span class="status-chip">${escapeHtml(o.status)}</span>
        </div>
        <p style="margin:.25rem 0">Khách hàng: <strong>${escapeHtml(o.name)}</strong> (${escapeHtml(o.phone)})</p>
        <ul style="margin:.45rem 0 .6rem;padding-left:1.2rem">${itemsHtml}</ul>
        <p style="margin:.2rem 0">Tổng tiền: <strong class="num">${o.total > 0 ? formatVnd(o.total) : "Báo giá qua Zalo"}</strong></p>
        ${o.adminNote ? `<p style="margin:.45rem 0 0;color:var(--que-dam)">Ghi chú từ nhóm: ${escapeHtml(o.adminNote)}</p>` : ""}`;
    } catch (err) {
      trackResult.hidden = false;
      trackResult.innerHTML = `<span style="color:var(--err)">Lỗi kết nối khi tra cứu (${escapeHtml(err.message)}).</span>`;
    } finally {
      trackBtn.disabled = false;
      trackBtn.textContent = "Tra cứu";
    }
  });
})();
