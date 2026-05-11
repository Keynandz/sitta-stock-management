function initImageViewer() {
    const modal = document.getElementById("imageViewerModal");
    const modalImg = document.getElementById("fullImagePreview");
    const closeBtn = document.getElementById("closeImageViewer");
    
    if (!modal || !modalImg) return;
    
    window.openImageModal = function(imageSrc) {
        modal.style.display = "flex";
        modalImg.src = imageSrc;
    };
    
    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.style.display = "none";
        };
    }
    
    modal.onclick = function(e) {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    };
    
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && modal.style.display === "flex") {
            modal.style.display = "none";
        }
    });
}

let currentImageDataUrl = null;

function renderStokTable(data) {
    const tbody = document.getElementById("stokTableBody");
    if (!tbody) return;
    tbody.innerHTML = "";
    data.forEach((item, index) => {
        const row = document.createElement("tr");
        let coverSrc = item.cover && item.cover !== "" ? item.cover : "assets/img/placeholder.jpg";
        
        row.innerHTML = `
            <td>${escapeHtml(item.kodeLokasi)}</td>
            <td>${escapeHtml(item.kodeBarang)}</td>
            <td>${escapeHtml(item.namaBarang)}</td>
            <td>${escapeHtml(item.jenisBarang)}</td>
            <td>${escapeHtml(item.edisi)}</td>
            <td>${item.stok}</td>
            <td>
                <img src="${coverSrc}" 
                     class="table-img" 
                     alt="Cover ${escapeHtml(item.namaBarang)}"
                     onerror="this.src='assets/img/placeholder.jpg'"
                     onclick="openImageModal('${coverSrc.replace(/'/g, "\\'")}')">
            </td>
        `;
        tbody.appendChild(row);
    });
}

function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>]/g, function(m) {
        if (m === "&") return "&amp;";
        if (m === "<") return "&lt;";
        if (m === ">") return "&gt;";
        return m;
    }).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function(c) {
        return c;
    });
}

function initStokForm() {
    const formContainer = document.getElementById("formContainer");
    if (!formContainer) return;
    
    const addFormHtml = `
        <div class="form-card" id="addBookForm">
            <h3><i class="fas fa-plus-circle"></i> Tambah Bahan Ajar Baru</h3>
            <div class="form-grid">
                <div class="form-group">
                    <label>Kode Lokasi *</label>
                    <input type="text" id="newKodeLokasi" placeholder="Contoh: 0JKT01" maxlength="20">
                </div>
                <div class="form-group">
                    <label>Kode Barang *</label>
                    <input type="text" id="newKodeBarang" placeholder="Contoh: EKMA4216" maxlength="20">
                </div>
                <div class="form-group">
                    <label>Nama Barang *</label>
                    <input type="text" id="newNamaBarang" placeholder="Nama Bahan Ajar">
                </div>
                <div class="form-group">
                    <label>Jenis Barang</label>
                    <input type="text" id="newJenisBarang" placeholder="BMP / MODUL" value="BMP">
                </div>
                <div class="form-group">
                    <label>Edisi</label>
                    <input type="text" id="newEdisi" placeholder="Edisi" value="1">
                </div>
                <div class="form-group">
                    <label>Stok *</label>
                    <input type="number" id="newStok" placeholder="Jumlah stok" value="0" min="0">
                </div>
                <div class="form-group">
                    <label>Upload Cover Gambar</label>
                    <input type="file" id="imageUpload" accept="image/jpeg, image/png, image/jpg, image/webp">
                    <small style="color:#5a6e7c;">Format: JPG, PNG, WEBP. Maks 2MB (simulasi client)</small>
                </div>
            </div>
            <div class="image-preview" id="imagePreviewArea"></div>
            <div style="display: flex; gap: 12px; margin-top: 16px; flex-wrap: wrap;">
                <button id="submitNewItemBtn" class="btn-primary" style="width:auto;"><i class="fas fa-save"></i> Simpan Bahan Ajar</button>
                <button id="cancelFormBtn" class="btn-secondary"><i class="fas fa-times"></i> Batal</button>
            </div>
        </div>
    `;
    formContainer.innerHTML = addFormHtml;
    
    const fileInput = document.getElementById("imageUpload");
    const previewArea = document.getElementById("imagePreviewArea");
    currentImageDataUrl = null;
    
    if (fileInput) {
        fileInput.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                if (!file.type.startsWith("image/")) {
                    alert("Error: Format file harus gambar (JPEG, PNG, WEBP)");
                    fileInput.value = "";
                    previewArea.innerHTML = "";
                    currentImageDataUrl = null;
                    return;
                }
                if (file.size > 2 * 1024 * 1024) {
                    alert("Error: Ukuran gambar terlalu besar! Maksimal 2MB.");
                    fileInput.value = "";
                    previewArea.innerHTML = "";
                    currentImageDataUrl = null;
                    return;
                }
                const reader = new FileReader();
                reader.onload = function(ev) {
                    currentImageDataUrl = ev.target.result;
                    previewArea.innerHTML = `
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <img src="${currentImageDataUrl}" alt="Preview" style="width:80px;height:80px;border-radius:12px;object-fit:cover;border:2px solid #1a6d4c;">
                            <span style="font-size:13px;">Cover siap digunakan</span>
                        </div>
                    `;
                };
                reader.onerror = function() {
                    alert("Gagal membaca file gambar. Silakan coba lagi.");
                    currentImageDataUrl = null;
                    previewArea.innerHTML = "";
                };
                reader.readAsDataURL(file);
            } else {
                currentImageDataUrl = null;
                previewArea.innerHTML = "";
            }
        });
    }
    
    const submitBtn = document.getElementById("submitNewItemBtn");
    if (submitBtn) {
        submitBtn.addEventListener("click", () => {
            const kodeLokasi = document.getElementById("newKodeLokasi")?.value.trim();
            const kodeBarang = document.getElementById("newKodeBarang")?.value.trim();
            const namaBarang = document.getElementById("newNamaBarang")?.value.trim();
            const jenisBarang = document.getElementById("newJenisBarang")?.value.trim();
            const edisi = document.getElementById("newEdisi")?.value.trim();
            const stokRaw = document.getElementById("newStok")?.value;
            
            if (!kodeLokasi) {
                alert("Validasi gagal: Kode Lokasi wajib diisi!");
                return;
            }
            if (!kodeBarang) {
                alert("Validasi gagal: Kode Barang wajib diisi!");
                return;
            }
            if (!namaBarang) {
                alert("Validasi gagal: Nama Barang wajib diisi!");
                return;
            }
            if (!jenisBarang) {
                alert("Validasi gagal: Jenis Barang tidak boleh kosong. Isi dengan BMP atau MODUL");
                return;
            }
            if (!edisi) {
                alert("Validasi gagal: Edisi tidak boleh kosong!");
                return;
            }
            const stok = parseInt(stokRaw);
            if (isNaN(stok) || stok < 0) {
                alert("Validasi gagal: Stok harus berupa angka positif!");
                return;
            }
            
            const duplicate = dataBahanAjar.some(item => item.kodeBarang === kodeBarang);
            if (duplicate) {
                if (!confirm("Kode Barang sudah ada. Tetap tambahkan data baru? (duplikat mungkin terjadi)")) {
                    return;
                }
            }
            
            let coverPath = "assets/img/placeholder.jpg";
            if (currentImageDataUrl) {
                coverPath = currentImageDataUrl;
            }
            
            const newItem = {
                kodeLokasi: kodeLokasi,
                kodeBarang: kodeBarang,
                namaBarang: namaBarang,
                jenisBarang: jenisBarang,
                edisi: edisi,
                stok: stok,
                cover: coverPath
            };
            
            dataBahanAjar.push(newItem);
            renderStokTable(dataBahanAjar);
            alert("✓ Bahan ajar berhasil ditambahkan ke tabel!");
            
            if (fileInput) fileInput.value = "";
            if (previewArea) previewArea.innerHTML = "";
            currentImageDataUrl = null;
            document.getElementById("newKodeLokasi").value = "";
            document.getElementById("newKodeBarang").value = "";
            document.getElementById("newNamaBarang").value = "";
            document.getElementById("newJenisBarang").value = "BMP";
            document.getElementById("newEdisi").value = "1";
            document.getElementById("newStok").value = "0";
        });
    }
    
    const cancelBtn = document.getElementById("cancelFormBtn");
    if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
            if (fileInput) fileInput.value = "";
            if (previewArea) previewArea.innerHTML = "";
            currentImageDataUrl = null;
            document.getElementById("newKodeLokasi").value = "";
            document.getElementById("newKodeBarang").value = "";
            document.getElementById("newNamaBarang").value = "";
            document.getElementById("newJenisBarang").value = "BMP";
            document.getElementById("newEdisi").value = "1";
            document.getElementById("newStok").value = "0";
            alert("Form dibatalkan, data tidak tersimpan.");
        });
    }
}

function initStok() {
    const userStr = localStorage.getItem("sitta_user");
    if (!userStr) {
        window.location.href = "index.html";
        return;
    }
    
    if (typeof dataBahanAjar === "undefined") {
        console.error("dataBahanAjar not loaded");
        return;
    }
    
    initImageViewer();
    
    renderStokTable(dataBahanAjar);
    
    initStokForm();

    const logoutBtn = document.getElementById("logoutButton");
    if (logoutBtn) logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("sitta_user");
        window.location.href = "index.html";
    });
}

window.openImageModal = function(imageSrc) {
    const modal = document.getElementById("imageViewerModal");
    const modalImg = document.getElementById("fullImagePreview");
    if (modal && modalImg) {
        modal.style.display = "flex";
        modalImg.src = imageSrc;
    } else {
        alert("Viewer tidak tersedia, tetapi gambar bisa dilihat.");
    }
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStok);
} else {
    initStok();
}