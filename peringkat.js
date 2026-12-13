/** Menampilkan peringkat wilayah berdasarkan persentase sampah terkelola. */
const urut = [...SAMPAH_DATA].sort((a, b) => b.terkelola - a.terkelola);
const rankingContainer = document.getElementById("peringkat");

urut.forEach((kota, index) => {
    const item = document.createElement("div");
    item.className = "ranking-item";

    const heading = document.createElement("div");
    heading.className = "d-flex justify-content-between gap-2";

    const name = document.createElement("span");
    name.textContent = `${index + 1}. ${kota.short}`;

    const value = document.createElement("strong");
    value.textContent = `${kota.terkelola.toLocaleString("id-ID")} %`;

    const progress = document.createElement("progress");
    progress.max = 100;
    progress.value = kota.terkelola;
    progress.setAttribute("aria-label", `Persentase sampah terkelola ${kota.short}`);

    heading.append(name, value);
    item.append(heading, progress);
    rankingContainer.append(item);
});
