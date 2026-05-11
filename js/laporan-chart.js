let stokBarChart = null;
let stokDoughnutChart = null;
let doProgressChart = null;

function initLaporanCharts() {
    if (typeof dataBahanAjar === "undefined") {
        console.warn("dataBahanAjar tidak tersedia");
        return;
    }
    
    renderStatCards();
    
    renderBarChart();
    
    renderDoughnutChart();
    
    renderDOProgressChart();
    
    renderReportTable();
    
    renderDOTrackingInfo();
}

function renderStatCards() {
    const statsGrid = document.getElementById("statsGrid");
    if (!statsGrid) return;
    
    const totalItems = dataBahanAjar.length;
    const totalStok = dataBahanAjar.reduce((sum, item) => sum + item.stok, 0);
    const avgStok = totalItems > 0 ? Math.round(totalStok / totalItems) : 0;
    const lowStockCount = dataBahanAjar.filter(item => item.stok < 200).length;
    const highStockCount = dataBahanAjar.filter(item => item.stok >= 400).length;
    
    statsGrid.innerHTML = `
        <div class="stat-card">
            <div class="stat-icon"><i class="fas fa-book"></i></div>
            <div class="stat-title">Total Jenis Bahan Ajar</div>
            <div class="stat-value">${totalItems}</div>
            <small>Materi BMP & Modul</small>
        </div>
        <div class="stat-card">
            <div class="stat-icon"><i class="fas fa-boxes"></i></div>
            <div class="stat-title">Total Stok Keseluruhan</div>
            <div class="stat-value">${totalStok.toLocaleString()}</div>
            <small>Eksemplar</small>
        </div>
        <div class="stat-card">
            <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
            <div class="stat-title">Rata-rata Stok</div>
            <div class="stat-value">${avgStok}</div>
            <small>Per judul bahan ajar</small>
        </div>
        <div class="stat-card">
            <div class="stat-icon"><i class="fas fa-exclamation-triangle"></i></div>
            <div class="stat-title">Stok Menipis (<200)</div>
            <div class="stat-value">${lowStockCount}</div>
            <small>Perlu perhatian</small>
        </div>
    `;
}

function renderBarChart() {
    const ctx = document.getElementById('stokBarChart').getContext('2d');
    let labels = [];
    let stokData = [];
    
    let sortedByStock = [...dataBahanAjar].sort((a,b) => b.stok - a.stok);
    let topData = sortedByStock.slice(0, 6);
    topData.forEach(item => {
        let shortName = item.namaBarang.length > 18 ? item.namaBarang.substring(0,15)+'...' : item.namaBarang;
        labels.push(shortName);
        stokData.push(item.stok);
    });
    
    if (stokBarChart) stokBarChart.destroy();
    stokBarChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Jumlah Stok (eksemplar)',
                data: stokData,
                backgroundColor: 'rgba(26, 109, 76, 0.7)',
                borderColor: '#1a6d4c',
                borderWidth: 1,
                borderRadius: 8,
                barPercentage: 0.65
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: { callbacks: { label: (ctx) => `${ctx.raw} eksemplar` } }
            },
            scales: {
                y: { beginAtZero: true, title: { display: true, text: 'Stok (unit)' } },
                x: { ticks: { font: { size: 11 } } }
            }
        }
    });
}

function renderDoughnutChart() {
    const ctx = document.getElementById('stokDoughnutChart').getContext('2d');
    let stokBMP = 0;
    let stokLain = 0;
    dataBahanAjar.forEach(item => {
        if (item.jenisBarang && item.jenisBarang.toUpperCase().includes('BMP')) {
            stokBMP += item.stok;
        } else {
            stokLain += item.stok;
        }
    });
    if (stokLain === 0 && stokBMP > 0) stokLain = 1;
    
    if (stokDoughnutChart) stokDoughnutChart.destroy();
    stokDoughnutChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['BMP (Buku Materi Pokok)', 'Modul / Lainnya'],
            datasets: [{
                data: [stokBMP, stokLain],
                backgroundColor: ['#1a6d4c', '#ffb74d'],
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' },
                tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw.toLocaleString()} eksemplar (${((ctx.raw/(stokBMP+stokLain))*100).toFixed(1)}%)` } }
            }
        }
    });
}

function renderDOProgressChart() {
    const ctx = document.getElementById('doProgressChart').getContext('2d');
    let inTransit = 0;
    let delivered = 0;
    let other = 0;
    
    if (typeof dataTracking !== "undefined") {
        for (let key in dataTracking) {
            let track = dataTracking[key];
            if (track.status === "Dalam Perjalanan") inTransit++;
            else if (track.status === "Dikirim" || track.status.includes("Dikirim")) delivered++;
            else other++;
        }
    } else {
        inTransit = 1; delivered = 1;
    }
    if (inTransit === 0 && delivered === 0) { inTransit = 1; delivered = 1; }
    
    if (doProgressChart) doProgressChart.destroy();
    doProgressChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Dalam Perjalanan', 'Sudah Dikirim / Selesai'],
            datasets: [{
                data: [inTransit, delivered],
                backgroundColor: ['#f59e0b', '#10b981'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' },
                tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw} DO` } }
            }
        }
    });
}

function renderReportTable() {
    const tbody = document.getElementById("reportTableBody");
    if (!tbody) return;
    tbody.innerHTML = "";
    dataBahanAjar.forEach(item => {
        let stockCategory = "";
        let badgeClass = "";
        if (item.stok >= 400) {
            stockCategory = "Stok Aman";
            badgeClass = "bg-success-light";
        } else if (item.stok >= 150) {
            stockCategory = "Stok Sedang";
            badgeClass = "bg-warning-light";
        } else {
            stockCategory = "Stok Kritis";
            badgeClass = "bg-danger-light";
        }
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.kodeBarang || "-"}</td>
            <td>${item.namaBarang || "-"}</td>
            <td>${item.stok}</td>
            <td><span class="badge-stok ${badgeClass}">${stockCategory}</span></td>
            <td>${item.kodeLokasi || "pusat"}</td>
        `;
        tbody.appendChild(row);
    });
}

function renderDOTrackingInfo() {
    const container = document.getElementById("doTrackingList");
    if (!container) return;
    if (typeof dataTracking === "undefined") {
        container.innerHTML = "<p>Tidak ada data tracking tersedia.</p>";
        return;
    }
    let html = `<ul style="list-style: none; padding-left: 0;">`;
    for (let key in dataTracking) {
        let doItem = dataTracking[key];
        let statusBadge = doItem.status === "Dalam Perjalanan" 
            ? '<span style="background:#fef3c7; color:#b45309; padding:4px 12px; border-radius:40px;">🚚 Dalam Perjalanan</span>' 
            : '<span style="background:#dcfce7; color:#15803d; padding:4px 12px; border-radius:40px;">✅ Dikirim / Selesai</span>';
        html += `
            <li style="margin-bottom: 18px; border-bottom:1px solid #eef2f5; padding-bottom:10px;">
                <strong>📦 DO: ${doItem.nomorDO}</strong> &nbsp; ${statusBadge}<br>
                <small>Nama: ${doItem.nama} | Ekspedisi: ${doItem.ekspedisi} | Total: ${doItem.total}</small>
            </li>
        `;
    }
    html += `</ul><p style="margin-top:12px; font-size:13px;">*Monitoring pengiriman bahan ajar ter-update berdasarkan data tracking terbaru.</p>`;
    container.innerHTML = html;
}

function exportReportToCSV() {
    let csvRows = [];
    csvRows.push(["Kode Barang", "Nama Barang", "Jenis", "Edisi", "Stok", "Kode Lokasi"]);
    dataBahanAjar.forEach(item => {
        csvRows.push([
            `"${item.kodeBarang || ""}"`,
            `"${item.namaBarang || ""}"`,
            `"${item.jenisBarang || ""}"`,
            `"${item.edisi || ""}"`,
            item.stok,
            `"${item.kodeLokasi || ""}"`
        ]);
    });
    const csvContent = csvRows.map(row => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute("download", "laporan_stok_sitta.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    alert("✅ Laporan CSV berhasil diekspor!");
}

function initLaporanPage() {
    const userStr = localStorage.getItem("sitta_user");
    if (!userStr) {
        window.location.href = "index.html";
        return;
    }
    if (typeof dataBahanAjar !== "undefined") {
        initLaporanCharts();
    } else {
        const waitInterval = setInterval(() => {
            if (typeof dataBahanAjar !== "undefined") {
                clearInterval(waitInterval);
                initLaporanCharts();
            }
        }, 100);
        setTimeout(() => clearInterval(waitInterval), 2000);
    }
    
    const exportBtn = document.getElementById("exportReportBtn");
    if (exportBtn) exportBtn.addEventListener("click", exportReportToCSV);
    
    const logoutBtn = document.getElementById("logoutButton");
    if (logoutBtn) logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("sitta_user");
        window.location.href = "index.html";
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLaporanPage);
} else {
    initLaporanPage();
}