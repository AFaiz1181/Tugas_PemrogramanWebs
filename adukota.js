/** Membandingkan indikator sampah dari dua wilayah yang dipilih. */
(() => {
    const data = SAMPAH_DATA;
    const selectA = document.getElementById("aduA");
    const selectB = document.getElementById("aduB");

    const indicators = [
        { key: "terkelola", label: "Sampah yang dikelola", unit: "%", format: value => `${value}%` },
        { key: "timbulan", label: "Timbulan sampah per hari", unit: "ton", format: value => `${value.toLocaleString("id-ID")} ton` },
        { key: "bsuAktif", label: "BSU aktif", unit: "unit", format: value => `${value.toLocaleString("id-ID")} unit` }
    ];

    function addOptions(select) {
        data.forEach(({ short }) => {
            const option = document.createElement("option");
            option.value = short;
            option.textContent = short;
            select.append(option);
        });
    }

    function updateIndicator(key, suffix, city, maxValue) {
        const idPart = key === "terkelola" ? "Terkelola" : key === "timbulan" ? "Timbulan" : "Bsu";
        const label = document.getElementById(`label${idPart}${suffix}`);
        const progress = document.getElementById(`bar${idPart}${suffix}`);
        const output = document.getElementById(`span${idPart}${suffix}`);
        const indicator = indicators.find(item => item.key === key);
        if (!label || !progress || !output || !indicator) return;

        label.textContent = city.short;
        progress.max = maxValue || 1;
        progress.value = city[key];
        output.textContent = indicator.format(city[key]);
    }

    function render() {
        const cityA = data.find(city => city.short === selectA.value);
        const cityB = data.find(city => city.short === selectB.value);
        if (!cityA || !cityB) return;

        indicators.forEach(({ key }) => {
            const maxValue = key === "terkelola" ? 100 : Math.max(cityA[key], cityB[key], 1);
            updateIndicator(key, "A", cityA, maxValue);
            updateIndicator(key, "B", cityB, maxValue);
        });
    }

    addOptions(selectA);
    addOptions(selectB);
    selectA.value = "Pulau Seribu";
    selectB.value = "Jakarta Timur";
    selectA.addEventListener("change", render);
    selectB.addEventListener("change", render);
    render();
})();
