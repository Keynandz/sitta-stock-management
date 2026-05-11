function attachLogoutListener() {
    const logoutBtn = document.getElementById("logoutButton");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("sitta_user");
            window.location.href = "index.html";
        });
    }
}

function initLoginPage() {
    const form = document.getElementById("loginForm");
    const lupaBtn = document.getElementById("lupaPasswordBtn");
    const daftarBtn = document.getElementById("daftarBtn");
    const modalLupa = document.getElementById("modalLupa");
    const modalDaftar = document.getElementById("modalDaftar");
    const closeLupa = document.getElementById("closeLupa");
    const closeDaftar = document.getElementById("closeDaftar");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();
            if (!email || !password) {
                alert("Email dan password harus diisi!");
                return;
            }
            const user = dataPengguna.find(u => u.email === email && u.password === password);
            if (user) {
                localStorage.setItem("sitta_user", JSON.stringify({ nama: user.nama, email: user.email, role: user.role }));
                window.location.href = "dashboard.html";
            } else {
                alert("email/password yang anda masukkan salah");
            }
        });
    }

    function openModal(modal) { if (modal) modal.style.display = "flex"; }
    function closeModal(modal) { if (modal) modal.style.display = "none"; }
    if (lupaBtn) lupaBtn.onclick = () => openModal(modalLupa);
    if (daftarBtn) daftarBtn.onclick = () => openModal(modalDaftar);
    if (closeLupa) closeLupa.onclick = () => closeModal(modalLupa);
    if (closeDaftar) closeDaftar.onclick = () => closeModal(modalDaftar);
    window.onclick = (e) => {
        if (e.target === modalLupa) closeModal(modalLupa);
        if (e.target === modalDaftar) closeModal(modalDaftar);
    };
}

function initDashboard() {
    const userStr = localStorage.getItem("sitta_user");
    if (!userStr) { window.location.href = "index.html"; return; }
    const user = JSON.parse(userStr);
    const hours = new Date().getHours();
    let waktu = "Malam";
    if (hours < 10) waktu = "Pagi";
    else if (hours < 15) waktu = "Siang";
    else if (hours < 19) waktu = "Sore";
    const greetingEl = document.getElementById("greetingText");
    if (greetingEl) greetingEl.innerText = `Selamat ${waktu}, ${user.nama}`;
    attachLogoutListener();
}

function initTracking() {
    const userStr = localStorage.getItem("sitta_user");
    if (!userStr) { window.location.href = "index.html"; return; }
    const searchBtn = document.getElementById("searchDoBtn");
    const doInput = document.getElementById("doNumber");
    const resultDiv = document.getElementById("trackingResult");
    if (searchBtn) {
        searchBtn.addEventListener("click", () => {
            const doNum = doInput.value.trim();
            if (!doNum) {
                alert("Harap masukkan Nomor Delivery Order terlebih dahulu!");
                return;
            }
            const track = dataTracking[doNum];
            if (!track) {
                alert("Nomor Delivery Order tidak ditemukan! Silakan coba nomor: 2023001234 atau 2023005678");
                resultDiv.innerHTML = "";
                return;
            }
            let perjalananHtml = "";
            if (track.perjalanan) {
                perjalananHtml = `<div style="margin-top: 20px;"><h4>Riwayat Perjalanan</h4><ul style="list-style: none;">`;
                track.perjalanan.forEach(p => {
                    perjalananHtml += `<li style="margin: 12px 0; border-left: 3px solid #1a6d4c; padding-left: 15px;"><strong>${p.waktu}</strong><br/>${p.keterangan}</li>`;
                });
                perjalananHtml += `</ul></div>`;
            }
            const statusClass = track.status === "Dalam Perjalanan" ? "status-dalam-perjalanan" : "status-dikirim";
            resultDiv.innerHTML = `
                <div class="tracking-detail">
                    <h3>Delivery Order: ${track.nomorDO}</h3>
                    <p><strong>Nama Mahasiswa:</strong> ${track.nama}</p>
                    <p><strong>Status Pengiriman:</strong> <span class="${statusClass}">${track.status}</span></p>
                    <div class="bar-progress"><div class="progress-fill" style="width: ${track.status === 'Dalam Perjalanan' ? '45%' : '100%'}"></div></div>
                    <p><strong>Ekspedisi:</strong> ${track.ekspedisi}</p>
                    <p><strong>Tanggal Kirim:</strong> ${track.tanggalKirim}</p>
                    <p><strong>Jenis Paket:</strong> ${track.paket}</p>
                    <p><strong>Total Pembayaran:</strong> ${track.total}</p>
                    ${perjalananHtml}
                </div>
            `;
        });
    }
    attachLogoutListener();
}

function initLaporan() {
    const userStr = localStorage.getItem("sitta_user");
    if (!userStr) { window.location.href = "index.html"; return; }
    const contentDiv = document.getElementById("laporanContent");
    if (!contentDiv) return;
    const totalBahan = dataBahanAjar.length;
    const totalStok = dataBahanAjar.reduce((sum, b) => sum + b.stok, 0);
    const lowStock = dataBahanAjar.filter(b => b.stok < 200).length;
    let html = `
        <div class="panel-card">
            <h3><i class="fas fa-chart-line"></i> Rekap Bahan Ajar</h3>
            <p><strong>Total Jenis Bahan Ajar:</strong> ${totalBahan}</p>
            <p><strong>Total Stok Keseluruhan:</strong> ${totalStok}</p>
            <p><strong>Bahan Ajar dengan Stok < 200:</strong> ${lowStock}</p>
            <hr style="margin: 20px 0;">
            <h4>Monitoring Progress DO Bahan Ajar</h4>
            <ul>
                <li>DO #2023001234 - Dalam Perjalanan (JNE)</li>
                <li>DO #2023005678 - Dikirim (Pos Indonesia)</li>
            </ul>
            <p><em>*Data dummy progres pengiriman berdasarkan tracking</em></p>
            <button id="exportBtn" class="btn-add" style="margin-top:20px;"><i class="fas fa-download"></i> Simpan Rekap (Simulasi)</button>
        </div>
    `;
    contentDiv.innerHTML = html;
    const exportBtn = document.getElementById("exportBtn");
    if (exportBtn) exportBtn.addEventListener("click", () => alert("Laporan rekap siap diekspor (CSV). Data sementara tersedia."));
    attachLogoutListener();
}

document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("login.html") || window.location.pathname === "/" || window.location.pathname.endsWith("index.html")) {
        initLoginPage();
    } else if (window.location.pathname.includes("dashboard.html")) {
        initDashboard();
    } else if (window.location.pathname.includes("tracking.html")) {
        initTracking();
    } else if (window.location.pathname.includes("laporan.html")) {
        initLaporan();
    }
});