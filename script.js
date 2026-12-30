
const sheetLinks = {
    "01": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=1901112775&single=true&output=csv",
    "02": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=761522376&single=true&output=csv",
    "03": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=427047031&single=true&output=csv",
    "04": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=1456994350&single=true&output=csv",
    "05": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=605689359&single=true&output=csv",
    "06": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=1218108803&single=true&output=csv",
    "07": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=975199346&single=true&output=csv",
    "08": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=878375304&single=true&output=csv",
    "09": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=1634226018&single=true&output=csv",
    "10": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=954794309&single=true&output=csv",
    "11": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=930192024&single=true&output=csv",
    "12": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-WCr3FsRxVvSIPLpvielgaKj1npAQjPq0ow_cPCmMntNN2FeXbqxn1ZuXrQ3fKOWjKO9y8--6_DHX/pub?gid=1626189679&single=true&output=csv"
};

const monthNames = [
    "Styczeń", "Luty", "Marzec", "Kwiecień",
    "Maj", "Czerwiec", "Lipiec", "Sierpień",
    "Wrzesień", "Październik", "Listopad", "Grudzień"
];

const logoUrl = "logo.png";

let currentViewMonth = String(
    new Date().getMonth() + 1
).padStart(2, '0');


// ODCZYT DANYCH CSV

function parseCSVLine(line) {
    const result = [];
    let cur = "";
    let inQuote = false;
    const sep = line.includes(';') ? ';' : ',';

    for (let i = 0; i < line.length; i++) {
        let char = line[i];

        if (char === '"') {
            inQuote = !inQuote;
        } else if (char === sep && !inQuote) {
            result.push(cur.trim());
            cur = "";
        } else {
            cur += char;
        }
    }

    result.push(cur.trim());

    return result.map(cell =>
        cell.replace(/^"(.*)"$/, '$1')
    );
}


// ROZPOZNAWANIE WEEKENDÓW

function isWeekend(row) {
    const date = (row[1] || "").trim();

    const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(date);

    // Sprawdzanie weekendu na podstawie daty
    if (match) {
        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);

        const parsed = new Date(
            Date.UTC(year, month - 1, day)
        );

        if (
            parsed.getUTCFullYear() === year &&
            parsed.getUTCMonth() === month - 1 &&
            parsed.getUTCDate() === day
        ) {
            return (
                parsed.getUTCDay() === 0 ||
                parsed.getUTCDay() === 6
            );
        }
    }

    // Zapasowe sprawdzanie na podstawie nazwy dnia
    const name = (row[0] || "")
        .trim()
        .toLowerCase()
        .replace(/\.$/, "");

    return /^(sobota|sob|niedziela|nd|niedz|ndz)$/.test(name);
}


// POBIERANIE DANYCH I GENEROWANIE TABELI

async function loadData() {
    const url = sheetLinks[currentViewMonth];

    try {
        const res = await fetch(url);
        const rawData = await res.text();

        const rows = rawData
            .split(/\r?\n/)
            .filter(line => line.trim() !== "")
            .map(parseCSVLine);

        const now = new Date();

        const isAlarmTime =
            (now.getHours() > 15) ||
            (now.getHours() === 15 && now.getMinutes() >= 30);

        const todayCSV =
            `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

        const realMonth = String(
            now.getMonth() + 1
        ).padStart(2, '0');

        const isCurrentMonthViewed =
            (currentViewMonth === realMonth);

        let html = "<table>";

        html += `
            <colgroup>
                <col style="width: 100px;">
                <col style="width: 130px;">
                <col style="width: auto;">
                <col style="width: auto;">
                <col style="width: auto;">
                <col style="width: auto;">
            </colgroup>
        `;

        let weekCounter = 0;

        rows.forEach((row, i) => {

            // UKRYWANIE SOBÓT I NIEDZIEL
            // Pierwsze dwa wiersze to nagłówki
            if (i > 1 && isWeekend(row)) {
                return;
            }

            // Zmiana koloru kolejnego tygodnia
            if (
                i > 1 &&
                row[0] &&
                row[0].toLowerCase().includes("poniedziałek")
            ) {
                weekCounter++;
            }

            const weekClass =
                weekCounter % 2 === 0
                    ? "week-even"
                    : "week-odd";

            const isToday =
                row[1] && row[1].trim() === todayCSV;

            const todayRowClass =
                isToday ? " today-row" : "";

            html += `<tr class="${weekClass}${todayRowClass}">`;

            row.forEach((cell, j) => {

                if (j > 5) return;

                // PIERWSZY WIERSZ NAGŁÓWKA

                if (i === 0) {

                    if (j === 0) {
                        html += `
                            <th
                                class="logo-space"
                                rowspan="2"
                                colspan="2"
                                id="main-logo-container">
                            </th>
                        `;
                    } else if (j > 1) {

                        const nameColors = [
                            "",
                            "",
                            "#38bdf8",
                            "#818cf8",
                            "#fbbf24",
                            "#f472b6"
                        ];

                        html += `
                            <th style="
                                color: ${nameColors[j]};
                                font-size: 2.2vh;
                                font-weight: bold;">
                                ${cell}
                            </th>
                        `;
                    }

                }

                // DRUGI WIERSZ NAGŁÓWKA

                else if (i === 1) {

                    if (j > 1) {
                        html += `
                            <th style="
                                color: #64748b;
                                font-size: 1.4vh;
                                font-weight: normal;">
                                ${cell}
                            </th>
                        `;
                    }

                }

                // DANE HARMONOGRAMU

                else {

                    let className =
                        (j === 0) ? "day" :
                        (j === 1) ? "date" :
                        "tech-data";

                    let content =
                        (j === 0) ? shortenDay(cell) :
                        (j === 1) ? shortenDate(cell) :
                        cell;

                    let inlineStyle = "";
                    let specialClass = "";

                    const cellText = cell.toLowerCase();

                    // Sprawdzanie miesiąca wiersza

                    const rowDatePart =
                        row[1] ? row[1].split("-") : null;

                    const rowMonth =
                        rowDatePart ? rowDatePart[1] : null;

                    const isCellInSelectedMonth =
                        (rowMonth === currentViewMonth) || isToday;

                    if (j > 1) {

                        // Wygaszanie dni spoza miesiąca

                        if (!isCellInSelectedMonth) {

                            inlineStyle = "color: #64748b;";

                        } else {

                            // Alarm po godzinie 15:30

                            if (
                                cellText.includes("8-16") &&
                                isToday &&
                                isAlarmTime
                            ) {
                                specialClass = " alarm-pulse";
                            }

                            // Niebieskie podświetlenie 8-16

                            if (cellText.includes("8-16")) {

                                content = content.replace(
                                    /8-16/i,
                                    '<span class="neon-blue-text">8-16</span>'
                                );

                            } else if (
                                cellText.includes("parking") ||
                                cellText.includes("8:00")
                            ) {

                                inlineStyle = "color: #64748b;";

                            }
                        }

                    } else {

                        // Wygaszanie kolumn Dzień i Data

                        if (!isCellInSelectedMonth) {
                            inlineStyle = "color: #475569;";
                        }
                    }

                    html += `
                        <td class="${className}${specialClass}">
                            <div class="marquee-box">
                                <span style="${inlineStyle}">
                                    ${content}
                                </span>
                            </div>
                        </td>
                    `;
                }
            });

            html += "</tr>";
        });

        html += "</table>";

        document.getElementById(
            "table-container"
        ).innerHTML = html;

        // LOGO

        const logoCont = document.getElementById(
            "main-logo-container"
        );

        if (logoCont) {
            logoCont.innerHTML = `
                <img
                    src="${logoUrl}"
                    alt="Logo"
                    class="table-logo">
            `;
        }

        // GODZINA OSTATNIEJ AKTUALIZACJI

        document.getElementById(
            "update-time"
        ).innerText = new Date().toLocaleTimeString();

        setTimeout(initSmartMarquee, 200);

    } catch (err) {

        console.error("Błąd CSV:", err);

        // Ponowienie pobierania po 10 sekundach

        setTimeout(loadData, 10000);
    }
}


// AUTOMATYCZNE PRZEWIJANIE DŁUGIEGO TEKSTU

function initSmartMarquee() {

    const spans = document.querySelectorAll(
        '.tech-data span'
    );

    spans.forEach(span => {

        const box = span.parentElement;

        span.classList.remove('animate-scroll');

        if (span.offsetWidth > box.offsetWidth) {

            box.style.justifyContent = "flex-start";

            const distance =
                span.offsetWidth - box.offsetWidth + 25;

            span.style.setProperty(
                '--scroll-dist',
                `-${distance}px`
            );

            span.classList.add('animate-scroll');

        } else {

            box.style.justifyContent = "center";

        }
    });
}


// SKRACANIE NAZW DNI

function shortenDay(day) {

    const days = {
        "poniedziałek": "Pon",
        "wtorek": "Wt",
        "środa": "Śr",
        "czwartek": "Czw",
        "piątek": "Pt",
        "sobota": "Sob",
        "niedziela": "Nd"
    };

    return days[day.toLowerCase()] || day;
}


// SKRACANIE DATY

function shortenDate(dateStr) {

    const parts = dateStr.split("-");

    return parts.length === 3
        ? `${parts[2]}.${parts[1]}`
        : dateStr;
}


// PRZYCISKI WYBORU MIESIĄCA

function renderNav() {

    let navHtml = "";

    for (let i = 1; i <= 12; i++) {

        const m = String(i).padStart(2, '0');

        navHtml += `
            <button
                class="nav-btn ${m === currentViewMonth ? 'active' : ''}"
                onclick="changeMonth('${m}')">
                ${monthNames[i - 1]}
            </button>
        `;
    }

    document.getElementById(
        "month-nav"
    ).innerHTML = navHtml;
}


// ZMIANA MIESIĄCA

function changeMonth(m) {

    currentViewMonth = m;

    renderNav();
    loadData();
}


// ZEGAR I NAGŁÓWEK MIESIĄCA

function updateClock() {

    const clock = document.getElementById("clock");

    const now = new Date();

    if (clock) {
        clock.innerText = now.toLocaleTimeString("pl-PL");
    }

    const monthHeader = document.getElementById(
        "current-month-name"
    );

    if (monthHeader) {
        monthHeader.innerText =
            `${monthNames[parseInt(currentViewMonth) - 1].toUpperCase()} ${now.getFullYear()}`;
    }
}


// URUCHOMIENIE HARMONOGRAMU

renderNav();

loadData();

setInterval(updateClock, 1000);

updateClock();

// Automatyczna aktualizacja co 3 minuty

setInterval(loadData, 180000);
