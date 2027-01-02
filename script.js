
// CYBERRAKSHAK - MAIN JAVASCRIPT

// 1. URL FRAUD CHECKER
function checkURL() {
    const url = document.getElementById("url").value.toLowerCase().trim();
    const result = document.getElementById("urlResult");

    if (!url) {
        result.innerText = "Please enter a website address.";
        return;
    }

    const suspicious = [
        "verify", "login", "claim", "free",
        "bonus", "otp", "password", "secure"
    ];

    const found = suspicious.filter(word => url.includes(word));

    if (found.length > 0) {
        result.innerText =
            "WARNING: Warning signs found: " + found.join(", ") +
            ". Verify this website independently.";

        result.style.cssText =
            "display:block;color:#b91c1c;background:#fee2e2;" +
            "border:2px solid #dc2626;padding:15px;border-radius:8px;" +
            "font-weight:bold;margin-top:15px;";
    } else {
        result.innerText =
            "No common warning signs found. This does not prove safety.";

        result.style.cssText =
            "display:block;color:#166534;background:#dcfce7;" +
            "border:2px solid #16a34a;padding:15px;border-radius:8px;" +
            "font-weight:bold;margin-top:15px;";
    }
}


// 2. SMS FRAUD CHECKER
function checkSMS() {
    const sms = document.getElementById("sms").value.toLowerCase().trim();
    const result = document.getElementById("smsResult");

    if (!sms) {
        result.innerText = "Please enter a message.";
        result.style.cssText = "";
        return;
    }

    const suspicious = [
        "share otp",
        "send otp",
        "account blocked",
        "urgent payment",
        "upi pin",
        "click this link",
        "win prize",
        "bank account blocked",
        "kyc update",
        "verify your account",
        "send your password",
        "claim your reward",
        "limited time offer",
        "transfer money immediately",
        "your account will be suspended"
    ];

    const found = suspicious.filter(word => sms.includes(word));

    if (found.length > 0) {
        result.innerText =
            "WARNING! Suspicious phrases found: " +
            found.join(", ") +
            ". Do not share your OTP, PIN or personal information.";

        result.style.cssText =
            "display:block;color:#b91c1c;background:#fee2e2;" +
            "border:2px solid #dc2626;padding:15px;border-radius:8px;" +
            "font-weight:bold;margin-top:15px;";
    } else {
        result.innerText =
            "No common suspicious phrases found. This does not prove safety.";

        result.style.cssText =
            "display:block;color:#166534;background:#dcfce7;" +
            "border:2px solid #16a34a;padding:15px;border-radius:8px;" +
            "font-weight:bold;margin-top:15px;";
    }
}


// 3. VOICE FILE UPLOAD
function checkVoice() {
    const file = document.getElementById("voiceFile").files[0];
    const result = document.getElementById("voiceResult");

    if (!file) {
        result.innerText = "Please upload an audio file.";
        return;
    }

    result.innerText =
        "Audio uploaded successfully: " + file.name +
        ". AI voice-cloning detection is not connected yet.";
}


// 4. FACE DETECTION
// Face detection is handled separately inside face.html.
// Do not use this function as a replacement for the face model.


// 5. REPORT A SCAM
function reportScam() {
    const reportText =
        document.getElementById("reportText").value.trim();

    const result = document.getElementById("reportResult");

    if (reportText.length < 10) {
        result.innerText = "Please enter at least 10 characters.";
        return;
    }

    let reports = [];

    try {
        reports = JSON.parse(localStorage.getItem("cyberReports")) || [];
        if (!Array.isArray(reports)) reports = [];
    } catch (error) {
        reports = [];
    }

    reports.push({
        description: reportText,
        date: new Date().toLocaleString(),
        status: "Pending Review"
    });

    localStorage.setItem("cyberReports", JSON.stringify(reports));

    result.innerText =
        "Your demo report has been saved successfully.";

    document.getElementById("reportText").value = "";
}


// 6. ADMIN DASHBOARD
function viewReports() {
    const reportList = document.getElementById("reportList");

    if (!reportList) return;

    let reports = [];

    try {
        reports = JSON.parse(localStorage.getItem("cyberReports")) || [];
        if (!Array.isArray(reports)) reports = [];
    } catch (error) {
        reports = [];
    }

    if (reports.length === 0) {
        reportList.innerText = "No reports found.";
        return;
    }

    reportList.innerHTML = "";

    reports.forEach((report, index) => {
        const item = document.createElement("div");
        const heading = document.createElement("h3");
        const description = document.createElement("p");
        const date = document.createElement("p");
        const status = document.createElement("p");

        heading.textContent = "Report " + (index + 1);
        description.textContent = "Description: " + report.description;
        date.textContent = "Date: " + report.date;
        status.textContent = "Status: " + report.status;

        item.append(heading, description, date, status);
        reportList.appendChild(item);
    });
}


// 7. START WEBSITE
function startWebsite() {
    const cover = document.querySelector(".cover-page");
    const home = document.getElementById("homePage");

    if (cover) cover.style.display = "none";
    if (home) home.style.display = "block";
}
