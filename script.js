
function checkURL() {
    const input = document.getElementById("url").value.trim();
    const result = document.getElementById("urlResult");

    if (!input) {
        result.innerText = "Please enter a website URL.";
        result.style.cssText = "";
        return;
    }

    let url;

    try {
        const formattedURL = /^https?:\/\//i.test(input)
            ? input
            : "https://" + input;

        url = new URL(formattedURL);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid protocol");
        }
    } catch (error) {
        result.innerText = "Invalid URL. Please enter a valid website address.";
        result.style.cssText =
            "display:block;color:#b91c1c;background:#fee2e2;" +
            "border:2px solid #dc2626;padding:15px;border-radius:8px;";
        return;
    }

    const warnings = [];

    // CHECK 1: HTTPS / HTTP
    if (url.protocol === "https:") {
        warnings.push("HTTPS connection detected (encrypted connection).");
    } else {
        warnings.push("HTTP detected. Connection is not encrypted.");
    }

    // CHECK 2: SUSPICIOUS KEYWORDS
    const suspiciousKeywords = [
        "verify", "login", "claim", "free", "bonus",
        "otp", "password", "secure", "account",
        "update", "reward", "bank"
    ];

    const fullURL = input.toLowerCase();

    const found = suspiciousKeywords.filter(word =>
        fullURL.includes(word)
    );

    if (found.length > 0) {
        warnings.push("Suspicious keywords: " + found.join(", "));
    }

    // CHECK 3: SUSPICIOUS URL FORMAT
    if (url.username || url.password) {
        warnings.push("URL contains misleading login information.");
    }

    if (url.hostname.split(".").length > 4) {
        warnings.push("Unusually long subdomain structure.");
    }

    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(url.hostname)) {
        warnings.push("Website uses an IP address instead of a domain name.");
    }

    const isSuspicious =
        found.length > 0 ||
        url.protocol === "http:" ||
        Boolean(url.username || url.password) ||
        url.hostname.split(".").length > 4 ||
        /^\d{1,3}(\.\d{1,3}){3}$/.test(url.hostname);

    if (isSuspicious) {
        result.innerText =
            "⚠ URL WARNING\n\n" + warnings.join("\n") +
            "\n\nPlease verify this website before trusting it.";

        result.style.cssText =
            "display:block;white-space:pre-line;color:#b91c1c;" +
            "background:#fee2e2;border:2px solid #dc2626;" +
            "padding:15px;border-radius:8px;font-weight:bold;margin-top:15px;";
    } else {
        result.innerText =
            "URL BASIC CHECK COMPLETED\n\n" + warnings.join("\n") +
            "\n\nNo listed warning signs found. This does not prove safety.";

        result.style.cssText =
            "display:block;white-space:pre-line;color:#166534;" +
            "background:#dcfce7;border:2px solid #16a34a;" +
            "padding:15px;border-radius:8px;font-weight:bold;margin-top:15px;";
    }
}

function checkSMS() {
    const sms = document.getElementById("sms").value.toLowerCase().trim();
    const result = document.getElementById("smsResult");

    if (!sms) {
        result.innerText = "Please enter a message.";
        result.style.cssText = "";
        return;
    }

    const suspicious = [
        "share otp", "send otp", "account blocked",
        "urgent payment", "upi pin", "click this link",
        "win prize", "bank account blocked", "kyc update",
        "verify your account", "send your password",
        "claim your reward", "limited time offer",
        "transfer money immediately",
        "your account will be suspended"
    ];

    const found = suspicious.filter(word => sms.includes(word));

    if (found.length > 0) {
        result.innerText =
            "⚠ WARNING! Suspicious phrases found: " +
            found.join(", ") +
            ". Do not share personal information.";

        result.style.cssText =
            "display:block;color:#b91c1c;background:#fee2e2;" +
            "border:2px solid #dc2626;padding:15px;" +
            "border-radius:8px;font-weight:bold;margin-top:15px;";
    } else {
        result.innerText =
            "No common suspicious phrases found. This does not prove safety.";

        result.style.cssText =
            "display:block;color:#166534;background:#dcfce7;" +
            "border:2px solid #16a34a;padding:15px;" +
            "border-radius:8px;font-weight:bold;margin-top:15px;";
    }
}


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


function reportScam() {
    const reportText = document.getElementById("reportText").value.trim();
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

    result.innerText = "Your demo report has been saved successfully.";
    document.getElementById("reportText").value = "";
}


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


function startWebsite() {
    const cover = document.querySelector(".cover-page");
    const home = document.getElementById("homePage");

    if (cover) cover.style.display = "none";
    if (home) home.style.display = "block";
}
