/** Menampilkan detail satu wilayah tanpa menyisipkan data sebagai HTML mentah. */
const buttonDetail = document.getElementById("buttonDetail");
const optionDetail = document.getElementById("optionDetail");

const detailSelect = document.createElement("select");
detailSelect.id = "pilih";
detailSelect.className = "form-select";
detailSelect.setAttribute("aria-label", "Pilih wilayah untuk melihat detail");

SAMPAH_DATA.forEach(kota => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "detail-choice";
    button.dataset.id = kota.id;
    button.textContent = `${kota.short} · ${Math.round(kota.terkelola)}%`;
    button.addEventListener("click", () => showDetail(kota.id));
    buttonDetail.append(button);

    const option = document.createElement("option");
    option.value = kota.id;
    option.textContent = kota.nama;
    detailSelect.append(option);
});

const result = document.createElement("div");
result.id = "hasil";
optionDetail.append(detailSelect, result);

function addText(tag, text, parent = result, className = "") {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    parent.append(element);
    return element;
}

function showDetail(id) {
    const kota = SAMPAH_DATA.find(item => item.id === id);
    if (!kota) return;

    const rank = urut.findIndex(item => item.id === id) + 1;
    detailSelect.value = id;
    buttonDetail.querySelectorAll("button").forEach(button => {
        const active = button.dataset.id === id;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    result.replaceChildren();
    addText("h4", kota.nama);
    addText("p", kota.provinsi, result, "text-secondary small mb-3");

    const label = addText("label", `Sampah terkelola: ${kota.terkelola.toLocaleString("id-ID")}%`);
    label.className = "form-label mb-1";
    const progress = document.createElement("progress");
    progress.max = 100;
    progress.value = kota.terkelola;
    progress.setAttribute("aria-label", `Persentase sampah terkelola ${kota.short}`);
    result.append(progress);

    addText("p", `Timbulan sampah per hari: ${kota.timbulan.toLocaleString("id-ID")} ton`, result, "mt-3 mb-1");
    addText("p", `Bank sampah aktif: ${kota.bsuAktif.toLocaleString("id-ID")} unit`, result, "mb-1");
    addText("p", `Peringkat: ${rank} dari ${SAMPAH_DATA.length} wilayah`, result, "mb-0");
}

detailSelect.addEventListener("change", () => showDetail(detailSelect.value));
showDetail(urut[0].id);
