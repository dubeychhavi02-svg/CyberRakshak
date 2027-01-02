
// CYBERRAKSHAK - MAIN JAVASCRIPT

// 1. URL FRAUD CHECKER
function checkURL() {
    const url = document.getElementById("url").value.toLowerCase();
    const result = document.getElementById("urlResult");

    if (!url.trim()) {
        result.innerText = "Please enter a website address.";
        return;
    }

    const suspicious = [
        "verify", "login", "claim", "free",
        "bonus", "otp", "password", "secure"
    ];

    const found = suspicious.filter(word => url.includes(word));

    result.innerText = found.length
        ? "Warning signs found: " + found.join(", ") +
          ". Verify this website independently."
        : "No common warning signs found. This does not prove safety.";
}

// 2. SMS FRAUD CHECKER
function checkSMS() {

function checkSMS() {
    const sms = document.getElementById("sms").value.toLowerCase();
    const result = document.getElementById("smsResult");

    result.className = "";

    if (!sms.trim()) {
        result.innerText = "Please enter a message.";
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
        result.className = "warning";

        result.innerText =
            "⚠️ WARNING! SUSPICIOUS SMS DETECTED!\n\n" +
            "Suspicious phrases: " + found.join(", ") +
            "\n\nDo not click links, share OTPs or send money. Verify independently.";
    } else {
        result.className = "safe";

        result.innerText =
            "✓ No common suspicious phrases found.\n\n" +
            "This does not guarantee that the message is safe.";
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

// 4. FACE IMAGE UPLOAD

async function checkFace() {
    const file = document.getElementById("faceFile").files[0];
    const result = document.getElementById("faceResult");

    if (!file) {
        result.innerText = "Please upload an image.";
        return;
    }

    result.innerText = "Loading AI model... Please wait.";

    try {
        if (typeof ort === "undefined") {
            throw new Error("ONNX Runtime is not loaded.");
        }

        const model = await ort.InferenceSession.create(
            "models/model_q4f16.onnx"
        );

        const image = new Image();
        image.src = URL.createObjectURL(file);

        await new Promise((resolve, reject) => {
            image.onload = resolve;
            image.onerror = reject;
        });

        const canvas = document.createElement("canvas");
        canvas.width = 224;
        canvas.height = 224;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(image, 0, 0, 224, 224);

        const pixels = ctx.getImageData(0, 0, 224, 224).data;
        const input = new Float32Array(1 * 3 * 224 * 224);

        for (let i = 0; i < 224 * 224; i++) {
            input[i] = (pixels[i * 4] / 255 - 0.5) / 0.5;
            input[224 * 224 + i] =
                (pixels[i * 4 + 1] / 255 - 0.5) / 0.5;
            input[2 * 224 * 224 + i] =
                (pixels[i * 4 + 2] / 255 - 0.5) / 0.5;
        }

        const tensor = new ort.Tensor("float32", input, [1, 3, 224, 224]);

        const inputName = model.inputNames[0];
        const outputName = model.outputNames[0];

        const output = await model.run({
            [inputName]: tensor
        });

        const scores = output[outputName].data;
        const maxScore = Math.max(...scores);
        const probabilities = Array.from(scores, x =>
            Math.exp(x - maxScore)
        );
        const total = probabilities.reduce((a, b) => a + b, 0);

        const real = probabilities[0] / total * 100;
        const fake = probabilities[1] / total * 100;

        result.innerText =
            "AI Analysis Complete\n" +
            "Realism: " + real.toFixed(2) + "%\n" +
            "Deepfake: " + fake.toFixed(2) + "%\n" +
            "Prediction: " +
            (fake > real ? "Possible Deepfake" : "Possible Real Image") +
            "\nThis is an AI estimate, not proof of authenticity.";

        URL.revokeObjectURL(image.src);

    } catch (error) {
        result.innerText = "AI Detection Error: " + error.message;
        console.error(error);
    }
}


// 5. REPORT A SCAM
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

// 6. ADMIN DASHBOARD
function viewReports() {
    const reportList = document.getElementById("reportList");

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
    document.querySelector(".cover-page").style.display = "none";
    document.getElementById("homePage").style.display = "block";
}
