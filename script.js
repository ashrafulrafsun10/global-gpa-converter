function convertGPA() {

    let bdGpa = parseFloat(document.getElementById("bdGpa").value);

    // Validation
    if (isNaN(bdGpa)) {
        document.getElementById("result").innerHTML =
            "<span style='color:red;'>Please enter your GPA.</span>";
        return;
    }

    if (bdGpa < 0 || bdGpa > 5) {
        document.getElementById("result").innerHTML =
            "<span style='color:red;'>Bangladesh GPA must be between 0.00 and 5.00.</span>";
        return;
    }

    let usGpa;

    if (bdGpa >= 4.80) {
        usGpa = 4.00;
    }
    else if (bdGpa >= 4.50) {
        usGpa = 3.80;
    }
    else if (bdGpa >= 4.00) {
        usGpa = 3.50;
    }
    else if (bdGpa >= 3.50) {
        usGpa = 3.00;
    }
    else if (bdGpa >= 3.00) {
        usGpa = 2.50;
    }
    else {
        usGpa = 2.00;
    }

    let badge = "";

    if (usGpa >= 3.7) {
        badge = "🌟 EXCELLENT";
    }
    else if (usGpa >= 3.3) {
        badge = "✅ VERY GOOD";
    }
    else if (usGpa >= 3.0) {
        badge = "👍 GOOD";
    }
    else {
        badge = "📘 AVERAGE";
    }

    document.getElementById("result").innerHTML =
        "<span class='score'>" + usGpa.toFixed(2) + " / 4.00</span><br><br>" + badge;
}

// ===== Dark Mode =====

const darkModeToggle = document.getElementById("darkMode");

darkModeToggle.addEventListener("change", function () {
    document.body.classList.toggle("dark-mode");
});
