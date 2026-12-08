let light = document.getElementById("light");
let dark = document.getElementById("dark");
let gradient = document.getElementById("gradient");

function setTheme(themeName) {
    document.body.classList.remove("dark");
    document.body.classList.remove("gradient");

    if (themeName === "dark") {
        document.body.classList.add("dark");
        dark.checked = true;
    } else if (themeName === "gradient") {
        document.body.classList.add("gradient");
        gradient.checked = true;
    } else {
        light.checked = true;
    }

    localStorage.setItem("theme", themeName);
}

let savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    setTheme(savedTheme);
}

light.addEventListener("change", function() {
    setTheme("light");
});

dark.addEventListener("change", function() {
    setTheme("dark");
});

gradient.addEventListener("change", function() {
    setTheme("gradient");
});