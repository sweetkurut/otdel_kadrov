// Анимация появления секций
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    },
    { threshold: 0.2 }
);
sections.forEach((section) => observer.observe(section));

// Диаграмма HR
const chart = document.getElementById("chart");
const nodes = chart.querySelectorAll(".node");

function drawLine(x1, y1, x2, y2) {
    const line = document.createElement("div");
    line.classList.add("line");
    const length = Math.hypot(x2 - x1, y2 - y1);
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    line.style.width = length + "px";
    line.style.top = y1 + "px";
    line.style.left = x1 + "px";
    line.style.transform = `rotate(${angle}deg)`;
    chart.appendChild(line);
}

function connectNodes() {
    const rects = Array.from(nodes).map((n) => n.getBoundingClientRect());
    chart.querySelectorAll(".line").forEach((l) => l.remove());
    const offsetTop = chart.getBoundingClientRect().top;
    const offsetLeft = chart.getBoundingClientRect().left;

    rects.forEach((r1, i) => {
        rects.forEach((r2, j) => {
            if (i === 0 && j !== 0) {
                const x1 = r1.left + r1.width / 2 - offsetLeft;
                const y1 = r1.top + r1.height / 2 - offsetTop;
                const x2 = r2.left + r2.width / 2 - offsetLeft;
                const y2 = r2.top + r2.height / 2 - offsetTop;
                drawLine(x1, y1, x2, y2);
            }
        });
    });
}

window.addEventListener("load", connectNodes);
window.addEventListener("resize", connectNodes);
