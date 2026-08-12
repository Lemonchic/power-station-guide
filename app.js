const stationsData = [
    {
        name: "EcoFlow River 2 Pro",
        capacity: 768,
        power: 800,
        weight: 7.8,
        dimensions: "27.0 × 22.6 × 26.0 см",
        ergonomicsBadge: "🟢 ⭐⭐⭐⭐⭐ (Дуже легко)",
        ergoCategory: "easy",
        runtimeStr: "~16–18 год (або 1.5 дні)",
        priceUah: "22 000 – 28 000 ₴",
        minPrice: 22000
    },
    {
        name: "Bluetti AC70",
        capacity: 768,
        power: 1000,
        weight: 10.2,
        dimensions: "31.4 × 20.9 × 25.6 см",
        ergonomicsBadge: "🟡 ⭐⭐⭐⭐☆ (Легко)",
        ergoCategory: "optimal",
        runtimeStr: "~16–18 год",
        priceUah: "24 000 – 31 000 ₴",
        minPrice: 24000
    },
    {
        name: "Jackery Explorer 1000 v2",
        capacity: 1070,
        power: 1500,
        weight: 10.8,
        dimensions: "32.7 × 22.4 × 24.7 см",
        ergonomicsBadge: "🟡 ⭐⭐⭐⭐★ (Ідеальний баланс)",
        ergoCategory: "optimal",
        runtimeStr: "~22–24 год (~1 доба)",
        priceUah: "32 000 – 38 000 ₴",
        minPrice: 32000
    },
    {
        name: "Anker Solix C1000 Gen2",
        capacity: 1056,
        power: 1800,
        weight: 11.3,
        dimensions: "38.4 × 20.8 × 24.4 см",
        ergonomicsBadge: "🟡 ⭐⭐⭐⭐★ (Ідеальний баланс)",
        ergoCategory: "optimal",
        runtimeStr: "~22–24 год (~1 доба)",
        priceUah: "34 000 – 42 000 ₴",
        minPrice: 34000
    },
    {
        name: "Fossibot F1200",
        capacity: 1024,
        power: 1200,
        weight: 11.5,
        dimensions: "32.4 × 20.5 × 26.4 см",
        ergonomicsBadge: "🟡 ⭐⭐⭐⭐★ (Ідеальний баланс)",
        ergoCategory: "optimal",
        runtimeStr: "~21–23 год (~1 доба)",
        priceUah: "22 500 – 27 500 ₴",
        minPrice: 22500
    },
    {
        name: "EcoFlow Delta 2",
        capacity: 1024,
        power: 1800,
        weight: 12.0,
        dimensions: "40.0 × 21.1 × 28.1 см",
        ergonomicsBadge: "🟡 ⭐⭐⭐⭐☆ (Оптимально)",
        ergoCategory: "optimal",
        runtimeStr: "~21–23 год",
        priceUah: "29 000 – 38 000 ₴",
        minPrice: 29000
    },
    {
        name: "Bluetti AC180",
        capacity: 1152,
        power: 1800,
        weight: 16.0,
        dimensions: "34.0 × 24.7 × 31.7 см",
        ergonomicsBadge: "🟠 ⭐⭐⭐☆☆ (Важко)",
        ergoCategory: "heavy",
        runtimeStr: "~24–26 год",
        priceUah: "35 000 – 45 000 ₴",
        minPrice: 35000
    },
    {
        name: "EcoFlow Delta 2 + Extra Battery",
        capacity: 2048,
        power: 1800,
        weight: 21.5, // 12 + 9.5
        dimensions: "40×21×28 см (кожна)",
        ergonomicsBadge: "🟢 ⭐⭐⭐⭐⭐ (Модульно / 2 ходки)",
        ergoCategory: "optimal",
        runtimeStr: "~2.5 доби (2048 Вт·год)",
        priceUah: "54 000 – 66 000 ₴",
        minPrice: 54000
    },
    {
        name: "Fossibot F2400",
        capacity: 2048,
        power: 2400,
        weight: 22.0,
        dimensions: "38.6 × 28.4 × 32.1 см",
        ergonomicsBadge: "🔴 ⭐⭐☆☆☆ (Занадто важко)",
        ergoCategory: "danger",
        runtimeStr: "~2.5 доби",
        priceUah: "36 000 – 46 000 ₴",
        minPrice: 36000
    },
    {
        name: "EcoFlow Delta 2 Max",
        capacity: 2048,
        power: 2400,
        weight: 23.0,
        dimensions: "49.7 × 24.2 × 30.5 см",
        ergonomicsBadge: "🔴 ⭐⭐☆☆☆ (Занадто важко)",
        ergoCategory: "danger",
        runtimeStr: "~2.5 доби",
        priceUah: "58 000 – 68 000 ₴",
        minPrice: 58000
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const laptopsInput = document.getElementById('laptops');
    const phonesInput = document.getElementById('phones');
    const lightsInput = document.getElementById('lights');
    const daysInput = document.getElementById('days');

    const laptopsVal = document.getElementById('laptops-val');
    const phonesVal = document.getElementById('phones-val');
    const lightsVal = document.getElementById('lights-val');
    const daysVal = document.getElementById('days-val');

    const calcCapacity = document.getElementById('calc-capacity');
    const calcPower = document.getElementById('calc-power');
    const calcRecommendation = document.getElementById('calc-recommendation');
    const btnFilterRecommended = document.getElementById('btn-filter-recommended');

    const weightFilter = document.getElementById('weight-filter');
    const sortBy = document.getElementById('sort-by');
    const tableBody = document.getElementById('stations-table-body');

    // Calculator function
    function updateCalculator() {
        const laptops = parseInt(laptopsInput.value);
        const phones = parseInt(phonesInput.value);
        const lights = parseInt(lightsInput.value);
        const days = parseInt(daysInput.value);

        laptopsVal.textContent = laptops;
        phonesVal.textContent = phones;
        lightsVal.textContent = lights;
        daysVal.textContent = days;

        // Daily Wh calculation
        // Laptop: ~100Wh/day, Phone: ~20Wh/day, Light/Wi-Fi: 15W * 10h = 150Wh/day
        const dailyWh = (laptops * 100) + (phones * 20) + (lights * 150);
        const totalWhNeeded = Math.round((dailyWh * days) / 0.85); // 85% efficiency

        calcCapacity.textContent = `${totalWhNeeded} Вт·год`;

        let recPower = "від 500 Вт";
        let recText = "";

        if (totalWhNeeded <= 800) {
            recPower = "500–800 Вт";
            recText = "Вам підійде супер-легка станція вагою 7–8 кг (наприклад EcoFlow River 2 Pro). Її дуже легко піднімати на 5 поверх.";
        } else if (totalWhNeeded <= 1500) {
            recPower = "1000–1800 Вт";
            recText = "Рекомендовано оптимум на 1000 Вт·год вагою 10.8–12 кг (Delta 2, Fossibot F1200, Jackery 1000 v2). Ідеальний баланс.";
        } else {
            recPower = "1800–2400 Вт";
            recText = "Для такої ємності рекомендовано модульне рішення (станція + дод. батарея), яке піднімається за 2 окремі ходки (12 кг + 9.5 кг).";
        }

        calcPower.textContent = recPower;
        calcRecommendation.querySelector('.rec-desc').textContent = recText;
    }

    [laptopsInput, phonesInput, lightsInput, daysInput].forEach(input => {
        input.addEventListener('input', updateCalculator);
    });

    updateCalculator();

    // Render Table
    function renderTable() {
        const filterVal = weightFilter.value;
        const sortVal = sortBy.value;

        let filtered = stationsData.filter(item => {
            if (filterVal === 'easy') return item.weight <= 8.0;
            if (filterVal === 'optimal') return item.weight <= 13.0;
            if (filterVal === 'heavy') return item.weight <= 17.0;
            return true;
        });

        // Sorting
        filtered.sort((a, b) => {
            if (sortVal === 'weight-asc') return a.weight - b.weight;
            if (sortVal === 'capacity-desc') return b.capacity - a.capacity;
            if (sortVal === 'price-asc') return a.minPrice - b.minPrice;
            return 0;
        });

        tableBody.innerHTML = '';

        filtered.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${item.name}</strong></td>
                <td>${item.capacity} Вт·год</td>
                <td>${item.power} Вт</td>
                <td><strong>${item.weight} кг</strong></td>
                <td>${item.dimensions}</td>
                <td>${item.ergonomicsBadge}</td>
                <td><strong style="color: var(--accent-cyan)">${item.priceUah}</strong></td>
            `;
            tableBody.appendChild(tr);
        });
    }

    weightFilter.addEventListener('change', renderTable);
    sortBy.addEventListener('change', renderTable);

    btnFilterRecommended.addEventListener('click', () => {
        document.getElementById('comparison').scrollIntoView({ behavior: 'smooth' });
    });

    renderTable();
});
