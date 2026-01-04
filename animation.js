let initialPath = `M 0 150 Q 945 150 1890 150`;
let finalPath = `M 0 150 Q 945 150 1890 150`;
let guitarLine = document.querySelector("#guitar_line");

guitarLine.addEventListener("mousemove", (e) => {
    initialPath = `M 0 150 Q ${e.x} ${e.y} 1890 150`;
    gsap.to("svg path", {
        attr:{d:initialPath},
        duration:0.3,
        ease:"power3.out"
    })
})
guitarLine.addEventListener("mouseleave", () => {
    gsap.to("svg path", {
        attr:{d:finalPath},
        duration:1.5,
        ease:"elastic.out(1.2,0.2)"
    })
})