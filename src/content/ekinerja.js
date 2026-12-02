// ==========================================================================
// ONE SPACE — Asisten Otomasi e-Kinerja BKN (Full Features Unlocked)
// Berdasarkan ekinerja-helper — Semua fitur aktif tanpa batasan lisensi/token
// ==========================================================================

(function initOneSpaceEkinerja() {
    console.log('[ONE SPACE] e-Kinerja Assistant script starting...');

    // Koleksi Ikon Vektor SVG
    const ICONS = {
        crest: `<svg class="ek-crest-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/>
        </svg>`,
        chevronUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="m18 15-6-6-6 6"/>
        </svg>`,
        chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="m6 9 6 6 6-6"/>
        </svg>`,
        thumbsUp: `<svg class="ek-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 10v12"/>
            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3"/>
        </svg>`,
        copy: `<svg class="ek-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
        </svg>`,
        paste: `<svg class="ek-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
            <path d="m9 14 2 2 4-4"/>
        </svg>`,
        star: `<svg class="ek-footer-crest" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>`,
        sparkle: `<svg class="ek-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
        </svg>`,
        award: `<svg class="ek-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="6"/>
            <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.204 0l-3.58 2.687a.5.5 0 0 1-.81-.47l1.515-8.526"/>
        </svg>`,
        close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 6 6 18M6 6l12 12"/>
        </svg>`,
        refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/>
            <path d="M16 21h5v-5"/>
        </svg>`,
        check: `<svg class="ek-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
        </svg>`
    };

    // Bersihkan panel lama jika ada
    const existingPanel = document.getElementById('onespace-ekinerja-panel') || document.getElementById('ekinerja-helper-panel');
    if (existingPanel) {
        existingPanel.remove();
    }

    // Buat Floating Panel Elegan
    const panel = document.createElement('div');
    panel.id = 'onespace-ekinerja-panel';
    panel.className = 'onespace-ekinerja-panel-root';
    panel.innerHTML = `
        <div class="ek-header" id="ek-header-drag">
            <div class="ek-brand-group">
                ${ICONS.crest}
                <div class="ek-title-wrap">
                    <span class="ek-title">ONE SPACE</span>
                    <span class="ek-badge-subtitle">Kinerja Assistant</span>
                </div>
            </div>
            <div class="ek-header-actions">
                <button id="ek-btn-toggle" class="ek-btn-toggle" title="Ciutkan / Rentangkan">
                    ${ICONS.chevronUp}
                </button>
                <button id="ek-btn-close" class="ek-btn-toggle ek-btn-close" title="Tutup Panel">
                    ${ICONS.close}
                </button>
            </div>
        </div>
        <div id="ek-panel-content" class="ek-body">
            <!-- STATUS AKSES FULL FITUR -->
            <div class="ek-license-box" id="ek-license-box">
                <div class="ek-license-header">
                    <span class="ek-field-label">Status Akses:</span>
                    <span class="ek-license-badge ek-badge-active">
                        <span class="ek-badge-dot ek-dot-green"></span> Full Unlocked
                    </span>
                </div>
                <div class="ek-id-row">
                    <span>NIP Terdeteksi: <b id="ek-display-nip" class="ek-id-value">Mendeteksi...</b></span>
                    <button id="ek-btn-copy-nip" class="ek-btn-copy-id" title="Salin NIP">Salin</button>
                </div>
            </div>

            <!-- SEKSI 1: PENILAIAN ATASAN -->
            <div class="ek-section" id="ek-sec-atasan">
                <div class="ek-section-title">Penilaian Kinerja (Atasan)</div>
                
                <div class="ek-rating-row">
                    <label class="ek-field-label">Target Rating:</label>
                    <select id="ek-select-rating" class="ek-select">
                        <option value="DIATAS EKSPEKTASI">Diatas Ekspektasi</option>
                        <option value="SESUAI EKSPEKTASI" selected>Sesuai Ekspektasi</option>
                        <option value="BUTUH PERBAIKAN">Butuh Perbaikan</option>
                        <option value="KURANG">Kurang</option>
                        <option value="SANGAT KURANG">Sangat Kurang</option>
                    </select>
                </div>

                <button id="ek-btn-all-in-one" class="ek-btn ek-btn-gradient" title="Auto Jempol semua RHK lalu otomatis set Rating Hasil & Perilaku">
                    ${ICONS.sparkle} All-in-One Penilaian
                </button>

                <div class="ek-grid-2">
                    <button id="ek-btn-jempol" class="ek-btn ek-btn-amber" title="Hanya Auto Jempol feedback RHK">
                        ${ICONS.thumbsUp} Auto Jempol
                    </button>
                    <button id="ek-btn-set-rating" class="ek-btn ek-btn-purple" title="Hanya set Rating Hasil & Perilaku">
                        ${ICONS.award} Set Rating
                    </button>
                </div>
            </div>

            <!-- SEKSI 2: RENCANA AKSI -->
            <div class="ek-section" id="ek-sec-aksi">
                <div class="ek-section-title">Rencana Aksi</div>
                <div class="ek-grid-2">
                    <button id="ek-btn-salin-aksi" class="ek-btn ek-btn-blue">
                        ${ICONS.copy} Salin
                    </button>
                    <button id="ek-btn-tempel-aksi" class="ek-btn ek-btn-green">
                        ${ICONS.paste} Tempel
                    </button>
                </div>
            </div>

            <!-- SEKSI 3: BUKTI DUKUNG -->
            <div class="ek-section" id="ek-sec-bukti">
                <div class="ek-section-title">Bukti Dukung (G-Drive)</div>
                <div class="ek-grid-2">
                    <button id="ek-btn-salin-bukti" class="ek-btn ek-btn-blue">
                        ${ICONS.copy} Salin
                    </button>
                    <button id="ek-btn-tempel-bukti" class="ek-btn ek-btn-green">
                        ${ICONS.paste} Tempel
                    </button>
                </div>
            </div>

            <!-- SEKSI 4: REALISASI -->
            <div class="ek-section" id="ek-sec-realisasi">
                <div class="ek-section-title">Realisasi & Sumber Data</div>
                <div class="ek-grid-2">
                    <button id="ek-btn-salin-realisasi" class="ek-btn ek-btn-blue">
                        ${ICONS.copy} Salin
                    </button>
                    <button id="ek-btn-tempel-realisasi" class="ek-btn ek-btn-green">
                        ${ICONS.paste} Tempel
                    </button>
                </div>
            </div>

            <!-- STATUS BAR -->
            <div class="ek-status-bar">
                <div id="ek-status-dot" class="ek-status-dot ek-done"></div>
                <span id="ek-status-text" class="ek-status-text">Siap digunakan (Full Edition)</span>
            </div>

            <!-- FOOTER SIGNATURE -->
            <div class="ek-footer">
                ${ICONS.star}
                <span class="ek-footer-text">ONE SPACE · <span class="ek-footer-author">Semua Fitur Terbuka</span></span>
            </div>
        </div>
    `;

    panel.style.display = 'none';

    // Pulihkan posisi terakhir
    try {
        const savedPos = localStorage.getItem('ekinerja_panel_pos');
        if (savedPos) {
            const { left, top } = JSON.parse(savedPos);
            panel.style.left = left;
            panel.style.top = top;
            panel.style.right = 'auto';
            panel.style.bottom = 'auto';
        } else {
            panel.style.top = '75px';
            panel.style.right = '260px';
        }
    } catch (e) {
        panel.style.top = '75px';
        panel.style.right = '260px';
    }

    // Pasang panel ke DOM secara aman
    const attachPanel = () => {
        if (document.body) {
            document.body.appendChild(panel);
            setupPanelEvents();
        } else {
            window.addEventListener('DOMContentLoaded', () => {
                if (document.body) {
                    document.body.appendChild(panel);
                    setupPanelEvents();
                }
            });
        }
    };

    function setupPanelEvents() {
        const dragHeader = panel.querySelector('#ek-header-drag');
        if (dragHeader) {
            let isDragging = false;
            let startX = 0, startY = 0;
            let initialLeft = 0, initialTop = 0;

            dragHeader.addEventListener('dblclick', (e) => {
                if (e.target.closest('#ek-btn-toggle, #ek-btn-close')) return;
                panel.style.left = 'auto';
                panel.style.bottom = 'auto';
                panel.style.top = '75px';
                panel.style.right = '260px';
                localStorage.removeItem('ekinerja_panel_pos');
                setStatus("Posisi di-reset ke default", 'done');
            });

            dragHeader.addEventListener('mousedown', (e) => {
                if (e.target.closest('#ek-btn-toggle, #ek-btn-close')) return;
                isDragging = true;
                panel.classList.add('ek-dragging');

                const rect = panel.getBoundingClientRect();
                startX = e.clientX;
                startY = e.clientY;
                initialLeft = rect.left;
                initialTop = rect.top;

                panel.style.bottom = 'auto';
                panel.style.right = 'auto';
                panel.style.left = `${initialLeft}px`;
                panel.style.top = `${initialTop}px`;

                const onMouseMove = (moveEvt) => {
                    if (!isDragging) return;
                    const dx = moveEvt.clientX - startX;
                    const dy = moveEvt.clientY - startY;

                    let newLeft = initialLeft + dx;
                    let newTop = initialTop + dy;

                    const maxLeft = window.innerWidth - panel.offsetWidth - 8;
                    const maxTop = window.innerHeight - panel.offsetHeight - 8;

                    newLeft = Math.max(8, Math.min(newLeft, maxLeft));
                    newTop = Math.max(8, Math.min(newTop, maxTop));

                    panel.style.left = `${newLeft}px`;
                    panel.style.top = `${newTop}px`;
                };

                const onMouseUp = () => {
                    isDragging = false;
                    panel.classList.remove('ek-dragging');
                    localStorage.setItem('ekinerja_panel_pos', JSON.stringify({
                        left: panel.style.left,
                        top: panel.style.top
                    }));
                    window.removeEventListener('mousemove', onMouseMove);
                    window.removeEventListener('mouseup', onMouseUp);
                };

                window.addEventListener('mousemove', onMouseMove);
                window.addEventListener('mouseup', onMouseUp);
            });
        }

        const toggleBtn = panel.querySelector('#ek-btn-toggle');
        const panelContent = panel.querySelector('#ek-panel-content');
        if (toggleBtn && panelContent) {
            toggleBtn.onclick = (e) => {
                e.stopPropagation();
                if (panelContent.style.display === 'none') {
                    panelContent.style.display = 'flex';
                    toggleBtn.innerHTML = ICONS.chevronUp;
                    toggleBtn.title = "Ciutkan";
                } else {
                    panelContent.style.display = 'none';
                    toggleBtn.innerHTML = ICONS.chevronDown;
                    toggleBtn.title = "Rentangkan";
                }
            };
        }

        const closeBtn = panel.querySelector('#ek-btn-close');
        if (closeBtn) {
            closeBtn.onclick = (e) => {
                e.stopPropagation();
                togglePanelVisibility();
            };
        }

        const copyNipBtn = panel.querySelector('#ek-btn-copy-nip');
        if (copyNipBtn) {
            copyNipBtn.onclick = () => {
                const nip = detectUserNip();
                if (nip) {
                    navigator.clipboard.writeText(nip).then(() => {
                        copyNipBtn.innerText = "Disalin!";
                        setTimeout(() => copyNipBtn.innerText = "Salin", 1500);
                    });
                }
            };
        }

        const allInOneBtn = panel.querySelector('#ek-btn-all-in-one');
        if (allInOneBtn) {
            allInOneBtn.onclick = async () => {
                setStatus("Memulai Penilaian Lengkap...", 'working');
                const resJempol = await runAutoJempol(false);
                await sleep(500);
                await runAutoSetRating(false);
                setStatus("Semua Penilaian Selesai!", 'done');
                const countJempol = resJempol.count > 0 ? `${resJempol.count} Feedback Jempol` : `Semua Jempol Sudah Terisi`;
                showCustomModal({
                    type: 'success',
                    title: 'Penilaian Selesai!',
                    subtitle: 'Semua penilaian atasan telah berhasil diselesaikan secara otomatis.',
                    preview: [
                        { key: 'Feedback Jempol', val: `${countJempol} berhasil diisi 👍` },
                        { key: 'Rating Kinerja & Perilaku', val: 'Berhasil diatur sesuai ekspektasi' }
                    ],
                    confirmText: 'Sip, Mantap'
                });
            };
        }

        const jempolBtn = panel.querySelector('#ek-btn-jempol');
        if (jempolBtn) jempolBtn.onclick = () => runAutoJempol(true);

        const setRatingBtn = panel.querySelector('#ek-btn-set-rating');
        if (setRatingBtn) setRatingBtn.onclick = () => runAutoSetRating(true);

        const salinAksiBtn = panel.querySelector('#ek-btn-salin-aksi');
        if (salinAksiBtn) salinAksiBtn.onclick = () => executeSalinAksi(true);

        const tempelAksiBtn = panel.querySelector('#ek-btn-tempel-aksi');
        if (tempelAksiBtn) tempelAksiBtn.onclick = () => executeTempelAksi(true);

        const salinBuktiBtn = panel.querySelector('#ek-btn-salin-bukti');
        if (salinBuktiBtn) salinBuktiBtn.onclick = () => executeSalinBukti(true);

        const tempelBuktiBtn = panel.querySelector('#ek-btn-tempel-bukti');
        if (tempelBuktiBtn) tempelBuktiBtn.onclick = () => executeTempelBukti(true);

        const salinRealisasiBtn = panel.querySelector('#ek-btn-salin-realisasi');
        if (salinRealisasiBtn) salinRealisasiBtn.onclick = () => executeSalinRealisasi(true);

        const tempelRealisasiBtn = panel.querySelector('#ek-btn-tempel-realisasi');
        if (tempelRealisasiBtn) tempelRealisasiBtn.onclick = () => executeTempelRealisasi(true);
    }

    // Toggle Panel Visibility
    function togglePanelVisibility() {
        if (panel.style.display === 'none') {
            panel.style.display = 'flex';
            panel.classList.remove('ek-closing');
            panel.classList.add('ek-opening');
            setStatus("Siap digunakan (Full Edition)", "done");
            updateNipDisplay();
        } else {
            panel.classList.remove('ek-opening');
            panel.classList.add('ek-closing');
            setTimeout(() => {
                panel.style.display = 'none';
                panel.classList.remove('ek-closing');
            }, 180);
        }
    }

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));
    
    // Status updater helper
    const setStatus = (txt, state = 'working') => {
        const textEl = panel.querySelector('#ek-status-text');
        const dotEl = panel.querySelector('#ek-status-dot');
        if (textEl) textEl.innerText = txt;
        if (dotEl) {
            dotEl.className = 'ek-status-dot';
            if (state === 'working') {
                dotEl.classList.add('ek-working');
            } else if (state === 'done') {
                dotEl.classList.add('ek-done');
            }
        }
    };

    // Deteksi NIP Pengguna dari teks halaman
    function detectUserNip() {
        try {
            const text = document.body ? (document.body.innerText || '') : '';
            const matches = text.match(/\b(?:19|20)\d{16}\b/g);
            if (matches && matches.length > 0) {
                return matches[0];
            }
        } catch (e) {}
        return '';
    }

    function updateNipDisplay() {
        const nip = detectUserNip();
        const nipEl = panel.querySelector('#ek-display-nip');
        if (nipEl) {
            nipEl.innerText = nip || 'Terhubung';
        }
    }

    // FUNGSI KHUSUS REACT & YUP: Mengisi input dan memicu validasi form
    function setReactValue(element, value) {
        if (!element || value === undefined || value === null) return;
        element.focus();

        const isTextArea = element.tagName.toLowerCase() === 'textarea';
        const proto = isTextArea ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
        const nativeSetter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;

        if (nativeSetter) {
            nativeSetter.call(element, value);
        } else {
            element.value = value;
        }

        element.dispatchEvent(new Event('input', { bubbles: true }));
        element.dispatchEvent(new Event('change', { bubbles: true }));
        element.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true }));
        element.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
        element.blur();
    }

    // Dapatkan Modal Popup aktif
    function getActiveModal() {
        const modals = Array.from(document.querySelectorAll('.modal, div[role="dialog"]'))
            .filter(el => {
                const style = window.getComputedStyle(el);
                return style.display !== 'none' && style.visibility !== 'hidden' && el.offsetHeight > 0;
            });
        return modals[modals.length - 1] || null;
    }

    // Cari tombol Ubah untuk rating hasil / perilaku
    function findRatingUbahButton(type) {
        const keyword = type === 'hasil' ? 'HASIL KINERJA' : 'PERILAKU KERJA';
        const fallbackKeyword = type === 'hasil' ? 'RATING HASIL' : 'RATING PERILAKU';

        const candidateNodes = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
            const val = (n.nodeValue || '').toUpperCase();
            if (val.includes(keyword) || val.includes(fallbackKeyword)) {
                if (n.parentElement && n.parentElement.offsetParent !== null) {
                    candidateNodes.push(n.parentElement);
                }
            }
        }

        if (candidateNodes.length === 0) return null;

        candidateNodes.sort((a, b) => (a.innerText?.length || 999) - (b.innerText?.length || 999));
        const targetLabel = candidateNodes[0];

        const isUbahBtn = (el) => {
            if (!el || el.offsetParent === null) return false;
            const txt = (el.innerText || '').trim().toUpperCase();
            return txt === 'UBAH';
        };

        const container = targetLabel.closest('tr, td, .card, div') || targetLabel.parentElement;
        if (container) {
            const btn = Array.from(container.querySelectorAll('button, a')).find(isUbahBtn);
            if (btn) return btn;
        }

        let sibling = targetLabel.nextElementSibling;
        for (let i = 0; i < 6 && sibling; i++) {
            if (isUbahBtn(sibling)) return sibling;
            const btn = Array.from(sibling.querySelectorAll('button, a')).find(isUbahBtn);
            if (btn) return btn;
            sibling = sibling.nextElementSibling;
        }

        let parentSibling = targetLabel.parentElement ? targetLabel.parentElement.nextElementSibling : null;
        for (let i = 0; i < 6 && parentSibling; i++) {
            if (isUbahBtn(parentSibling)) return parentSibling;
            const btn = Array.from(parentSibling.querySelectorAll('button, a')).find(isUbahBtn);
            if (btn) return btn;
            parentSibling = parentSibling.nextElementSibling;
        }

        const allUbah = Array.from(document.querySelectorAll('button, a')).filter(isUbahBtn);
        const followingUbah = allUbah.find(b => 
            (targetLabel.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0
        );
        if (followingUbah) return followingUbah;

        return null;
    }

    // Eksekusi pengisian satu rating (hasil atau perilaku)
    async function fillSingleRating(type, desiredRating) {
        const labelName = type === 'hasil' ? 'Rating Hasil Kinerja' : 'Rating Perilaku Kerja';
        setStatus(`Mencari Ubah ${labelName}...`, 'working');

        const ubahBtn = findRatingUbahButton(type);
        if (!ubahBtn) {
            return { success: false, reason: `Tombol 'Ubah' untuk ${labelName} tidak ditemukan.` };
        }

        ubahBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        ubahBtn.click();
        await sleep(900);

        const modal = getActiveModal();
        if (!modal) {
            return { success: false, reason: `Modal ${labelName} tidak muncul.` };
        }

        let selected = false;
        const select = modal.querySelector('select');

        if (select) {
            const option = Array.from(select.options).find(opt => {
                const txt = (opt.text || '').toUpperCase();
                const val = (opt.value || '').toUpperCase();
                return txt.includes(desiredRating.toUpperCase()) || val.includes(desiredRating.toUpperCase());
            });

            if (option) {
                select.value = option.value;
                select.dispatchEvent(new Event('change', { bubbles: true }));
                select.dispatchEvent(new Event('input', { bubbles: true }));
                selected = true;
            }
        }

        if (!selected) {
            const trigger = modal.querySelector('.select2-selection, [role="combobox"], .dropdown-toggle');
            if (trigger) {
                trigger.click();
                await sleep(300);
            }

            const items = Array.from(document.querySelectorAll('.modal, .select2-results, div[role="dialog"], ul, li'))
                .filter(el => el.offsetParent !== null && (el.innerText || '').trim().toUpperCase() === desiredRating.toUpperCase());
            if (items.length > 0) {
                items[0].click();
                selected = true;
            }
        }

        await sleep(500);

        const okBtn = Array.from(modal.querySelectorAll('button, input[type="submit"]'))
            .find(el => el.offsetParent !== null && (
                el.innerText.trim().toUpperCase() === 'OK' ||
                el.innerText.trim().toUpperCase() === 'SIMPAN' ||
                el.innerText.trim().toUpperCase() === 'SAVE'
            ));

        if (okBtn) {
            okBtn.click();
        } else {
            const primaryBtn = modal.querySelector('button.btn-primary, button.btn-success, button[type="submit"]');
            if (primaryBtn) primaryBtn.click();
        }

        await sleep(1400);
        return { success: true };
    }

    // Auto Jempol Feedback
    async function runAutoJempol(isStandalone = true) {
        const btns = Array.from(document.querySelectorAll('button, a'))
            .filter(el => el.offsetParent !== null && el.innerText.trim() === 'Tambah');

        if (btns.length === 0) {
            if (isStandalone) {
                showCustomModal({
                    type: 'warning',
                    title: 'Tidak Ada Feedback Kosong',
                    subtitle: 'Semua feedback jempol di halaman ini sudah terisi, atau tidak ada tombol <b>Tambah</b>.',
                    confirmText: 'Tutup'
                });
            }
            return { count: 0 };
        }

        for (let i = 0; i < btns.length; i++) {
            setStatus(`Jempol [${i + 1}/${btns.length}]...`, 'working');
            btns[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
            btns[i].click();
            await sleep(800);

            const modal = getActiveModal();
            if (modal) {
                const jempol = Array.from(modal.querySelectorAll('button, a, div[role="button"], span'))
                    .find(el => el.offsetParent !== null && (
                        el.innerText.includes('👍') ||
                        el.innerHTML.includes('👍') ||
                        el.classList.contains('fa-thumbs-up') ||
                        el.querySelector('.fa-thumbs-up')
                    ));
                if (jempol) jempol.click();
                await sleep(400);

                const okBtn = Array.from(modal.querySelectorAll('button, input[type="submit"]'))
                    .find(el => el.offsetParent !== null && el.innerText.trim() === 'OK');
                if (okBtn) okBtn.click();
            }
            await sleep(1300);
        }

        setStatus("Selesai Jempol!", 'done');
        if (isStandalone) {
            showCustomModal({
                type: 'success',
                title: 'Feedback Jempol Selesai!',
                subtitle: `Berhasil mengisikan <b>${btns.length} feedback jempol</b> secara otomatis.`,
                confirmText: 'Sip, Mantap'
            });
        }
        return { count: btns.length };
    }

    // Set Rating Hasil & Perilaku Kerja
    async function runAutoSetRating(isStandalone = true, customRating = null) {
        const selectRatingEl = panel.querySelector('#ek-select-rating');
        const targetRating = customRating || (selectRatingEl ? selectRatingEl.value : 'SESUAI EKSPEKTASI');

        setStatus("Mengatur Rating Hasil...", 'working');
        const resHasil = await fillSingleRating('hasil', targetRating);

        setStatus("Mengatur Rating Perilaku...", 'working');
        const resPerilaku = await fillSingleRating('perilaku', targetRating);

        if (resHasil.success && resPerilaku.success) {
            setStatus("Rating berhasil diset!", 'done');
            if (isStandalone) {
                showCustomModal({
                    type: 'success',
                    title: 'Rating Berhasil Diatur!',
                    subtitle: `Rating Hasil Kinerja & Perilaku Kerja berhasil diset ke <b>"${targetRating}"</b>.`,
                    confirmText: 'Sip, Mantap'
                });
            }
            return { success: true, rating: targetRating };
        } else {
            const errs = [];
            if (!resHasil.success) errs.push(resHasil.reason);
            if (!resPerilaku.success) errs.push(resPerilaku.reason);
            setStatus("Periksa Rating", 'done');
            if (isStandalone) {
                showCustomModal({
                    type: 'warning',
                    title: 'Periksa Rating',
                    subtitle: errs.join('<br>'),
                    confirmText: 'Tutup'
                });
            }
            return { success: false, reason: errs.join(', ') };
        }
    }

    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function showToastNotification(message, type = 'success', duration = 2600) {
        document.querySelectorAll('#onespace-floating-toast').forEach(el => el.remove());

        const toast = document.createElement('div');
        toast.id = 'onespace-floating-toast';
        toast.className = `onespace-toast onespace-toast--${type}`;

        let iconSvg = ICONS.check;
        if (type === 'blue') iconSvg = ICONS.copy;
        if (type === 'warning') iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;

        toast.innerHTML = `
            <div class="onespace-toast-icon">${iconSvg}</div>
            <div class="onespace-toast-text">${message}</div>
        `;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('onespace-toast--leaving');
            setTimeout(() => {
                if (toast.parentNode) toast.parentNode.removeChild(toast);
            }, 250);
        }, duration);
    }

    function showCustomModal({
        type = 'success',
        title = '',
        subtitle = '',
        preview = null,
        confirmText = 'OK',
        onConfirm = null
    }) {
        document.querySelectorAll('#ek-custom-modal-overlay, .ek-modal-overlay').forEach(el => el.remove());

        const overlay = document.createElement('div');
        overlay.id = 'ek-custom-modal-overlay';
        overlay.className = 'ek-modal-overlay';

        let iconSvg = ICONS.check;
        let iconClass = 'ek-modal-icon-green';
        let btnClass = 'ek-modal-btn-green';

        if (type === 'blue') {
            iconSvg = ICONS.copy;
            iconClass = 'ek-modal-icon-blue';
            btnClass = 'ek-modal-btn-blue';
        } else if (type === 'warning') {
            iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
            iconClass = 'ek-modal-icon-amber';
            btnClass = 'ek-modal-btn-amber';
        }

        let previewHtml = '';
        if (Array.isArray(preview) && preview.length > 0) {
            const rowsHtml = preview.map(p => `
                <div class="ek-preview-row">
                    <span class="ek-preview-key">${escapeHtml(p.key)}:</span>
                    <span class="ek-preview-val">${escapeHtml(p.val)}</span>
                </div>
            `).join('');
            previewHtml = `<div class="ek-preview-box">${rowsHtml}</div>`;
        }

        overlay.innerHTML = `
            <div class="ek-modal-card">
                <button class="ek-modal-btn-close" id="ek-modal-close-btn" title="Tutup">${ICONS.close}</button>
                <div class="ek-modal-icon-wrap ${iconClass}">
                    ${iconSvg}
                </div>
                <div class="ek-modal-title">${title}</div>
                <div class="ek-modal-subtitle">${subtitle}</div>
                ${previewHtml}
                <div class="ek-modal-actions">
                    <button class="ek-modal-btn-confirm ${btnClass}" id="ek-modal-ok-btn">
                        ${confirmText}
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        const closeModal = () => {
            overlay.classList.add('ek-modal-closing');
            setTimeout(() => {
                if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
                if (typeof onConfirm === 'function') onConfirm();
            }, 180);
        };

        const okBtn = overlay.querySelector('#ek-modal-ok-btn');
        const closeBtn = overlay.querySelector('#ek-modal-close-btn');

        if (okBtn) {
            okBtn.onclick = closeModal;
            okBtn.focus();
        }
        if (closeBtn) closeBtn.onclick = closeModal;

        overlay.onclick = (e) => {
            if (e.target === overlay) closeModal();
        };

        const handleKey = (e) => {
            if (e.key === 'Escape' || e.key === 'Enter') {
                e.preventDefault();
                window.removeEventListener('keydown', handleKey);
                closeModal();
            }
        };
        window.addEventListener('keydown', handleKey);
    }

    // ==========================================
    // RENCANA AKSI: SALIN & TEMPEL
    // ==========================================
    function getRencanaAksiRows() {
        const tables = Array.from(document.querySelectorAll('table'));
        const aksiTable = tables.find(t => {
            const txt = (t.innerText || '').toLowerCase();
            return txt.includes('rencana aksi') && !txt.includes('pejabat penilai kinerja');
        }) || tables.find(t => (t.innerText || '').toLowerCase().includes('target :')) || tables[tables.length - 1];

        const rawRows = aksiTable
            ? Array.from(aksiTable.querySelectorAll('tbody tr'))
            : Array.from(document.querySelectorAll('table tbody tr'));

        return rawRows
            .map(tr => {
                if (tr.querySelector('th') && !tr.querySelector('td')) return null;
                const tds = Array.from(tr.querySelectorAll('td'));
                if (tds.length === 0) return null;

                let tdAksi = tds[tds.length - 1];
                const matchedTd = tds.find(td => /Target\s*:/i.test(td.innerText) || /Tambah|Edit|Hapus/i.test(td.innerText));
                if (matchedTd) tdAksi = matchedTd;

                return { tr, tdAksi };
            })
            .filter(Boolean);
    }

    async function executeSalinAksi(isStandalone = true) {
        const rows = getRencanaAksiRows();
        const dataRencanaAksiByRow = [];

        rows.forEach(({ tdAksi }) => {
            // Clone dan bersihkan tombol/badge
            const clone = tdAksi.cloneNode(true);
            clone.querySelectorAll('button, a, .btn, [role="button"], .badge').forEach(b => b.remove());

            const rawText = clone.innerText || tdAksi.innerText;
            const rowItems = [];

            if (/Target\s*:/i.test(rawText)) {
                const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
                let currentRencana = "";

                for (let i = 0; i < lines.length; i++) {
                    const line = lines[i];
                    if (/Target\s*:/i.test(line)) {
                        const parts = line.split(/Target\s*:/i);
                        const targetTeks = (parts[1] || '').replace(/Tambah|Edit|Hapus/gi, '').trim();
                        let rencanaTeks = (parts[0] || '').replace(/^\d+[\.\)]\s*/, '').replace(/Tambah|Edit|Hapus/gi, '').trim();

                        if (!rencanaTeks && currentRencana) {
                            rencanaTeks = currentRencana;
                        }

                        if (rencanaTeks && targetTeks) {
                            rowItems.push({ rencana: rencanaTeks, target: targetTeks });
                            currentRencana = "";
                        }
                    } else {
                        const cleaned = line.replace(/^\d+[\.\)]\s*/, '').replace(/Tambah|Edit|Hapus/gi, '').trim();
                        if (cleaned && !cleaned.toLowerCase().includes('tambah')) {
                            currentRencana = currentRencana ? `${currentRencana} ${cleaned}` : cleaned;
                        }
                    }
                }
            }

            // Simpan per baris (termasuk [] jika baris RHK kosong) agar urutan baris tetap sesuai
            dataRencanaAksiByRow.push(rowItems);
        });

        const totalItems = dataRencanaAksiByRow.reduce((sum, items) => sum + items.length, 0);
        if (totalItems === 0) {
            showToastNotification('Gagal: Tidak ada Rencana Aksi yang ditemukan', 'warning');
            return { success: false, count: 0 };
        }

        localStorage.setItem('ekinerja_saved_rencana_aksi', JSON.stringify(dataRencanaAksiByRow));
        setStatus(`Disalin: ${totalItems} Rencana Aksi`, 'done');
        showToastNotification(`📋 Berhasil Menyalin ${totalItems} Rencana Aksi (${dataRencanaAksiByRow.length} baris)!`, 'blue');
        return { success: true, count: totalItems, data: dataRencanaAksiByRow };
    }

    async function executeTempelAksi(isStandalone = true) {
        const raw = localStorage.getItem('ekinerja_saved_rencana_aksi');
        if (!raw) {
            showToastNotification('Belum ada data Rencana Aksi yang disalin', 'warning');
            return { success: false, reason: 'Belum ada data disalin' };
        }

        const parsed = JSON.parse(raw);
        // Kompatibilitas mundur jika data lama masih flat array
        const rowsData = (Array.isArray(parsed) && parsed.length > 0 && !Array.isArray(parsed[0]))
            ? parsed.map(item => item ? [item] : [])
            : parsed;

        const rows = getRencanaAksiRows();
        const totalToPaste = rowsData.reduce((sum, items) => sum + (Array.isArray(items) ? items.length : 0), 0);

        if (rows.length === 0 || totalToPaste === 0) {
            showToastNotification('Tombol Tambah atau data Rencana Aksi tidak ditemukan', 'warning');
            return { success: false, reason: 'Data/baris tidak ditemukan' };
        }

        let diproses = 0;
        for (let i = 0; i < rows.length; i++) {
            const rowItems = rowsData[i];
            if (!Array.isArray(rowItems) || rowItems.length === 0) {
                // Baris kosong pada data yang disalin -> skip agar urutan baris RHK tetap sinkron
                continue;
            }

            for (const item of rowItems) {
                if (!item) continue;

                const addBtn = Array.from(rows[i].tdAksi.querySelectorAll('button, a'))
                    .find(el => el.offsetParent !== null && el.innerText.trim() === 'Tambah');
                if (!addBtn) break;

                diproses++;
                setStatus(`Menempel Aksi [${diproses}/${totalToPaste}]...`, 'working');
                addBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                addBtn.click();
                await sleep(900);

                const modal = getActiveModal();
                if (!modal) continue;

                const inputs = Array.from(modal.querySelectorAll('input:not([type="hidden"]), textarea'));
                const inputRencana = modal.querySelector('textarea, input[name="rencana_aksi"]') || inputs[0];
                const inputTarget = modal.querySelector('input[name="target"]') || (inputs.length > 1 ? inputs[inputs.length - 1] : null);

                if (inputRencana) setReactValue(inputRencana, item.rencana);
                if (inputTarget) setReactValue(inputTarget, item.target);
                await sleep(600);

                const okBtn = Array.from(modal.querySelectorAll('button, input[type="submit"]')).find(el => el.offsetParent !== null && el.innerText.trim() === 'OK');
                if (okBtn) okBtn.click();
                await sleep(1500);
            }
        }

        if (diproses === 0) {
            showToastNotification('Tombol Tambah tidak ditemukan di baris yang sesuai', 'warning');
            return { success: false, reason: 'Tombol Tambah tidak ditemukan' };
        }

        setStatus("Selesai Rencana Aksi!", 'done');
        showToastNotification(`✅ Selesai Menempel ${diproses} Rencana Aksi!`, 'success');
        return { success: true, count: diproses };
    }

    // ==========================================
    // HELPER DETEKSI TABEL & KOLOM SKP
    // ==========================================
    function getSkpTable() {
        const tables = Array.from(document.querySelectorAll('table'));
        for (const t of tables) {
            const ths = Array.from(t.querySelectorAll('th'));
            const thText = ths.map(th => th.innerText.toLowerCase()).join(' ');
            if (thText.includes('realisasi') || thText.includes('bukti dukung') || thText.includes('rencana aksi')) {
                return t;
            }
        }
        const candidate = tables.find(t => {
            const txt = t.innerText.toLowerCase();
            return (txt.includes('realisasi') || txt.includes('bukti dukung') || txt.includes('rencana aksi')) && !txt.includes('pejabat penilai kinerja');
        });
        return candidate || tables[tables.length - 1];
    }

    function getSkpDataRows() {
        const table = getSkpTable();
        if (!table) return [];

        const allRows = Array.from(table.querySelectorAll('tbody tr'));
        return allRows.filter(tr => {
            if (tr.children.length < 3) return false;

            const text = tr.innerText.trim().toLowerCase();
            if (text === 'utama' || text === 'tambahan') return false;

            if (text.includes('pejabat penilai') || text.includes('pegawai yang dinilai') || text.includes('nip :') || text.includes('pangkat / gol')) {
                return false;
            }

            const hasButton = tr.querySelector('button, a, .btn');
            const hasAspek = /kuantitas|kualitas|waktu|biaya/i.test(text);
            const hasTarget = /laporan|dokumen|kegiatan|bulan|%/i.test(text) || tr.children.length >= 5;

            return hasButton || hasAspek || hasTarget;
        });
    }

    function getRowColumns(tr) {
        if (!tr || !tr.children || tr.children.length < 3) {
            return { tdBukti: null, tdRealisasi: null };
        }

        const cells = Array.from(tr.children);
        const total = cells.length;

        const table = tr.closest('table') || document;
        const ths = Array.from(table.querySelectorAll('thead th'));
        
        let hasFeedbackHeader = false;
        if (ths.length > 0) {
            hasFeedbackHeader = ths.some(th => th.innerText.toLowerCase().includes('feedback'));
        }

        const lastCell = cells[total - 1];
        const isLastCellFeedback = hasFeedbackHeader || (lastCell && (
            lastCell.innerText.includes('👍') ||
            lastCell.querySelector('svg, [class*="thumb"], i') ||
            lastCell.innerText.toLowerCase().includes('feedback')
        ));

        let tdBukti = null;
        let tdRealisasi = null;

        if (isLastCellFeedback) {
            tdBukti = cells[total - 3];
            tdRealisasi = cells[total - 2];
        } else {
            tdBukti = cells[total - 2];
            tdRealisasi = cells[total - 1];
        }

        return { tdBukti, tdRealisasi };
    }

    function extractBuktiDukung(tdBukti) {
        if (!tdBukti) return { nama: "", link: "" };

        let nama = "";
        let link = "";

        const anchor = tdBukti.querySelector('a');
        if (anchor) {
            const href = anchor.href || anchor.getAttribute('href') || '';
            if (href && href.startsWith('http')) link = href;
            nama = anchor.innerText.replace(/Tambah|Edit|Hapus/g, '').trim();
        }

        if (!nama) {
            const li = tdBukti.querySelector('li');
            if (li) {
                nama = li.innerText.replace(/Tambah|Edit|Hapus/g, '').trim();
            } else {
                const clone = tdBukti.cloneNode(true);
                clone.querySelectorAll('button, a, .btn, [role="button"]').forEach(b => b.remove());
                nama = clone.innerText.trim();
            }
        }

        if (!link) {
            const urlMatch = tdBukti.innerText.match(/https?:\/\/[^\s"'<>]+/);
            if (urlMatch) link = urlMatch[0];
        }

        nama = nama.replace(/Tambah|Edit|Hapus/g, '').replace(/^[•\-\*\d\.\s]+/, '').trim();
        link = link.replace(/Tambah|Edit|Hapus/g, '').trim();

        return { nama, link };
    }

    // ==========================================
    // BUKTI DUKUNG: SALIN & TEMPEL
    // ==========================================
    async function executeSalinBukti(isStandalone = true) {
        const rows = getSkpDataRows();
        const dataBukti = [];

        rows.forEach(tr => {
            const { tdBukti } = getRowColumns(tr);
            if (!tdBukti) return;

            const extracted = extractBuktiDukung(tdBukti);
            dataBukti.push(extracted);
        });

        const tersalin = dataBukti.filter(d => d.nama || d.link);
        if (tersalin.length === 0) {
            showToastNotification('Gagal: Kolom Bukti Dukung masih kosong', 'warning');
            return { success: false, count: 0 };
        }

        localStorage.setItem('ekinerja_saved_bukti_dukung', JSON.stringify(dataBukti));
        setStatus(`Disalin: ${tersalin.length} Bukti Dukung`, 'done');
        showToastNotification(`📁 Berhasil Menyalin ${tersalin.length} Bukti Dukung!`, 'blue');
        return { success: true, count: tersalin.length, data: dataBukti };
    }

    async function executeTempelBukti(isStandalone = true) {
        const raw = localStorage.getItem('ekinerja_saved_bukti_dukung');
        if (!raw) {
            showToastNotification('Belum ada data Bukti Dukung yang disalin', 'warning');
            return { success: false, reason: 'Belum ada data disalin' };
        }

        const dataBukti = JSON.parse(raw);
        const rows = getSkpDataRows();
        let diproses = 0;

        for (let i = 0; i < rows.length; i++) {
            const item = dataBukti[i];
            if (!item || (!item.nama && !item.link)) continue;

            const { tdBukti } = getRowColumns(rows[i]);
            if (!tdBukti) continue;

            const btn = Array.from(tdBukti.querySelectorAll('button, a'))
                .find(el => el.innerText.trim() === 'Edit' || el.innerText.trim() === 'Tambah');

            if (!btn) continue;

            diproses++;
            setStatus(`Bukti Dukung ke-${diproses}...`, 'working');
            btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
            btn.click();
            await sleep(900);

            const modal = getActiveModal();
            if (!modal) continue;

            const allInputs = Array.from(modal.querySelectorAll('input:not([type="hidden"]), textarea'));
            const inputNama = modal.querySelector('input[name="nama_bukti"], textarea[name="nama"]') || allInputs[0];
            const inputLink = modal.querySelector('input[name="link_bukti"], input[type="url"]') || (allInputs.length > 1 ? allInputs[1] : null);

            if (inputNama && item.nama) setReactValue(inputNama, item.nama);
            if (inputLink && item.link) setReactValue(inputLink, item.link);
            await sleep(600);

            const okBtn = Array.from(modal.querySelectorAll('button, input[type="submit"]')).find(el => el.offsetParent !== null && el.innerText.trim() === 'OK');
            if (okBtn) okBtn.click();
            await sleep(1500);
        }

        setStatus("Selesai Bukti Dukung!", 'done');
        showToastNotification(`✅ Selesai Menempel ${diproses} Bukti Dukung!`, 'success');
        return { success: true, count: diproses };
    }

    // ==========================================
    // REALISASI: SALIN & TEMPEL
    // ==========================================
    function parseRealisasiDanSumber(text) {
        if (!text) return { realisasi: "", sumber: "" };

        let clean = text
            .replace(/^(Tambah|Edit|Hapus)\s*/gi, '')
            .replace(/\s*(Tambah|Edit|Hapus)$/gi, '')
            .trim();

        let realisasi = "";
        let sumber = "";

        if (/Sumber\s*Data\s*:/i.test(clean)) {
            const parts = clean.split(/Sumber\s*Data\s*:/i);
            realisasi = parts[0].trim();
            sumber = parts.slice(1).join("Sumber Data:").trim();
        } else if (/Sumber\s*:/i.test(clean)) {
            const parts = clean.split(/Sumber\s*:/i);
            realisasi = parts[0].trim();
            sumber = parts.slice(1).join("Sumber:").trim();
        } else if (/\bberdasarkan\b/i.test(clean)) {
            const parts = clean.split(/\bberdasarkan\b/i);
            realisasi = parts[0].trim();
            sumber = parts.slice(1).join("berdasarkan").trim();
        } else if (clean.includes("\n")) {
            const lines = clean.split("\n").map(l => l.trim()).filter(Boolean);
            if (lines.length >= 2) {
                realisasi = lines[0];
                sumber = lines.slice(1).join(" ");
            } else {
                realisasi = clean;
            }
        } else {
            realisasi = clean;
        }

        realisasi = realisasi.replace(/^realisasi\s*[:\-]?\s*/i, '').trim();
        sumber = sumber.replace(/^[:\-\s]+/, '').replace(/^(sumber\s*data|sumber)\s*[:\-]?\s*/i, '').trim();

        if (realisasi.endsWith('(') && sumber.endsWith(')')) {
            realisasi = realisasi.slice(0, -1).trim();
            sumber = sumber.slice(0, -1).trim();
        }

        realisasi = realisasi.replace(/\b(Tambah|Edit|Hapus)\b/gi, '').trim();
        sumber = sumber.replace(/\b(Tambah|Edit|Hapus)\b/gi, '').trim();

        return { realisasi, sumber };
    }

    async function executeSalinRealisasi(isStandalone = true) {
        const rows = getSkpDataRows();
        const dataRealisasi = [];

        rows.forEach(tr => {
            const { tdRealisasi } = getRowColumns(tr);
            if (!tdRealisasi) return;

            const clone = tdRealisasi.cloneNode(true);
            clone.querySelectorAll('button, a, .btn, [role="button"]').forEach(el => el.remove());
            let rawText = clone.innerText.trim();

            if (!rawText) {
                rawText = tdRealisasi.innerText.replace(/\b(Tambah|Edit|Hapus)\b/gi, '').trim();
            }

            const parsed = parseRealisasiDanSumber(rawText);
            dataRealisasi.push({ realisasi: parsed.realisasi, sumber: parsed.sumber });
        });

        const tersalin = dataRealisasi.filter(d => d.realisasi || d.sumber);
        if (tersalin.length === 0) {
            showToastNotification('Gagal: Kolom Realisasi masih kosong', 'warning');
            return { success: false, count: 0 };
        }

        localStorage.setItem('ekinerja_saved_realisasi', JSON.stringify(dataRealisasi));
        setStatus(`Disalin: ${tersalin.length} Realisasi`, 'done');
        showToastNotification(`📊 Berhasil Menyalin ${tersalin.length} Realisasi & Sumber Data!`, 'blue');
        return { success: true, count: tersalin.length, data: dataRealisasi };
    }

    async function executeTempelRealisasi(isStandalone = true) {
        const raw = localStorage.getItem('ekinerja_saved_realisasi');
        if (!raw) {
            showToastNotification('Belum ada data Realisasi yang disalin', 'warning');
            return { success: false, reason: 'Belum ada data disalin' };
        }

        const dataRealisasi = JSON.parse(raw);
        const rows = getSkpDataRows();
        let diproses = 0;

        for (let i = 0; i < rows.length; i++) {
            const item = dataRealisasi[i];
            if (!item || (!item.realisasi && !item.sumber)) continue;

            const { tdRealisasi } = getRowColumns(rows[i]);
            if (!tdRealisasi) continue;

            const btn = Array.from(tdRealisasi.querySelectorAll('button, a'))
                .find(el => el.innerText.trim() === 'Edit' || el.innerText.trim() === 'Tambah');

            if (!btn) continue;

            let targetRealisasi = item.realisasi || "";
            let targetSumber = item.sumber || "";

            if (!targetSumber && targetRealisasi && (/\bberdasarkan\b/i.test(targetRealisasi) || /sumber/i.test(targetRealisasi))) {
                const autoFixed = parseRealisasiDanSumber(targetRealisasi);
                if (autoFixed.sumber) {
                    targetRealisasi = autoFixed.realisasi;
                    targetSumber = autoFixed.sumber;
                }
            }

            diproses++;
            setStatus(`Realisasi ke-${diproses}...`, 'working');
            btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
            btn.click();
            await sleep(900);

            const modal = getActiveModal();
            if (!modal) continue;

            const allInputs = Array.from(modal.querySelectorAll('input:not([type="hidden"]), textarea'));

            let inputRealisasi = modal.querySelector('input[name*="realisasi" i], textarea[name*="realisasi" i], input[placeholder*="realisasi" i]');
            if (!inputRealisasi) {
                const labels = Array.from(modal.querySelectorAll('label'));
                const rLabel = labels.find(l => l.innerText.toLowerCase().includes('realisasi'));
                if (rLabel) {
                    inputRealisasi = rLabel.parentElement?.querySelector('input, textarea') || rLabel.nextElementSibling?.querySelector('input, textarea');
                }
            }
            if (!inputRealisasi) inputRealisasi = allInputs[0];

            let inputSumber = modal.querySelector('input[name*="sumber" i], textarea[name*="sumber" i], input[placeholder*="sumber" i]');
            if (!inputSumber) {
                const labels = Array.from(modal.querySelectorAll('label'));
                const sLabel = labels.find(l => l.innerText.toLowerCase().includes('sumber'));
                if (sLabel) {
                    inputSumber = sLabel.parentElement?.querySelector('input, textarea') || sLabel.nextElementSibling?.querySelector('input, textarea');
                }
            }
            if (!inputSumber && allInputs.length > 1) {
                inputSumber = allInputs.find(inp => inp !== inputRealisasi) || allInputs[1];
            }

            if (inputRealisasi && targetRealisasi !== undefined) setReactValue(inputRealisasi, targetRealisasi);
            if (inputSumber && targetSumber !== undefined) setReactValue(inputSumber, targetSumber);
            await sleep(600);

            const okBtn = Array.from(modal.querySelectorAll('button, input[type="submit"]')).find(el => el.offsetParent !== null && el.innerText.trim() === 'OK');
            if (okBtn) okBtn.click();
            await sleep(1500);
        }

        setStatus("Selesai Realisasi!", 'done');
        showToastNotification(`✅ Selesai Menempel ${diproses} Realisasi!`, 'success');
        return { success: true, count: diproses };
    }

    // ==========================================
    // RUNTIME MESSAGE LISTENER (DUAL CONTROL DARI POPUP / SIDEPANEL)
    // ==========================================
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            console.log('[ONE SPACE] Content script received message:', request);

            if (request.action === "toggle_ekinerja_panel") {
                togglePanelVisibility();
                sendResponse({ status: "ok", visible: panel.style.display !== 'none' });
                return false;
            }

            if (request.action === "GET_EKINERJA_STATUS" || request.action === "PING") {
                const nip = detectUserNip();
                let aksiCount = 0;
                let buktiCount = 0;
                let realisasiCount = 0;
                try {
                    const rawAksi = localStorage.getItem('ekinerja_saved_rencana_aksi');
                    if (rawAksi) aksiCount = JSON.parse(rawAksi).length;
                } catch (e) {}
                try {
                    const rawBukti = localStorage.getItem('ekinerja_saved_bukti_dukung');
                    if (rawBukti) buktiCount = JSON.parse(rawBukti).length;
                } catch (e) {}
                try {
                    const rawRealisasi = localStorage.getItem('ekinerja_saved_realisasi');
                    if (rawRealisasi) realisasiCount = JSON.parse(rawRealisasi).length;
                } catch (e) {}

                sendResponse({
                    connected: true,
                    url: window.location.href,
                    title: document.title,
                    nip: nip || null,
                    panelVisible: panel.style.display !== 'none',
                    savedAksiCount: aksiCount,
                    savedBuktiCount: buktiCount,
                    savedRealisasiCount: realisasiCount
                });
                return false;
            }

            if (request.action === "EXEC_ACTION") {
                const { type, payload } = request;
                (async () => {
                    try {
                        if (type === 'ALL_IN_ONE') {
                            const resJempol = await runAutoJempol(false);
                            await sleep(500);
                            const resRating = await runAutoSetRating(false, payload?.rating);
                            sendResponse({ success: true, jempolCount: resJempol.count, ratingRes: resRating });
                        } else if (type === 'AUTO_JEMPOL') {
                            const res = await runAutoJempol(true);
                            sendResponse({ success: true, count: res.count });
                        } else if (type === 'SET_RATING') {
                            const res = await runAutoSetRating(true, payload?.rating);
                            sendResponse(res);
                        } else if (type === 'SALIN_AKSI') {
                            const res = await executeSalinAksi(true);
                            sendResponse(res);
                        } else if (type === 'TEMPEL_AKSI') {
                            const res = await executeTempelAksi(true);
                            sendResponse(res);
                        } else if (type === 'SALIN_BUKTI') {
                            const res = await executeSalinBukti(true);
                            sendResponse(res);
                        } else if (type === 'TEMPEL_BUKTI') {
                            const res = await executeTempelBukti(true);
                            sendResponse(res);
                        } else if (type === 'SALIN_REALISASI') {
                            const res = await executeSalinRealisasi(true);
                            sendResponse(res);
                        } else if (type === 'TEMPEL_REALISASI') {
                            const res = await executeTempelRealisasi(true);
                            sendResponse(res);
                        } else if (type === 'CLEAR_MEMORY') {
                            localStorage.removeItem('ekinerja_saved_rencana_aksi');
                            localStorage.removeItem('ekinerja_saved_bukti_dukung');
                            localStorage.removeItem('ekinerja_saved_realisasi');
                            sendResponse({ success: true });
                        } else {
                            sendResponse({ success: false, reason: 'Aksi tidak dikenal' });
                        }
                    } catch (err) {
                        sendResponse({ success: false, reason: err.message });
                    }
                })();
                return true;
            }

            return false;
        });
    }

    // Inisialisasi pemasangan ke DOM
    attachPanel();

    setTimeout(() => {
        updateNipDisplay();
    }, 1000);
})();
