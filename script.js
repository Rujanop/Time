// --- Global Variables ---
let globalDaysLeft = 0;
let globalPercent = 0;
let globalCurrentDate = "";
let globalRealDateObj = null;

// --- UI HANDLERS ---
function updateProvider() {
    const selector = document.getElementById('aiProviderSelector');
    if (selector) {
        CONFIG.CURRENT_PROVIDER = selector.value;
        console.log(`Switched to: ${CONFIG.CURRENT_PROVIDER}`);
    }
}

// --- TIME SYNC SYSTEM 🌐 ---
async function fetchRealTime() {
    try {
        const response = await fetch('https://timeapi.io/api/Time/current/zone?timeZone=Asia/Bangkok', {
            signal: AbortSignal.timeout(3000)
        });

        if (!response.ok) throw new Error("API Error");

        const data = await response.json();
        const serverDate = new Date(data.dateTime);

        const badge = document.getElementById('timeSourceBadge');
        badge.innerHTML = "🌐 Online Time (Synced)";
        badge.className = "absolute top-0 right-0 text-[10px] px-2 py-1 rounded-full bg-emerald-900/50 text-emerald-400 border border-emerald-700 hidden sm:block";

        return serverDate;

    } catch (error) {
        console.warn("Cannot fetch server time, using local time:", error);
        const badge = document.getElementById('timeSourceBadge');
        badge.innerHTML = "💻 Local Time";
        badge.className = "absolute top-0 right-0 text-[10px] px-2 py-1 rounded-full bg-slate-700/50 text-slate-400 hidden sm:block";
        return new Date();
    }
}

// --- ส่วน Logic การคำนวณวัน ---
async function initTracker() {
    const today = await fetchRealTime();
    globalRealDateObj = today;

    const currentYear = today.getFullYear();
    const startOfYear = new Date(currentYear, 0, 1);

    const isLeap = (year) => (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    const totalDays = isLeap(currentYear) ? 366 : 365;

    const startMs = startOfYear.getTime();
    const currentMs = today.getTime();
    const diffTime = Math.abs(currentMs - startMs);
    const dayOfYear = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const percentage = ((dayOfYear / totalDays) * 100).toFixed(1);
    const daysLeft = totalDays - dayOfYear;

    globalDaysLeft = daysLeft;
    globalPercent = percentage;
    globalCurrentDate = today.toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' });

    document.getElementById('currentYearDisplay').innerText = currentYear;
    document.getElementById('percentDisplay').innerText = `${percentage}%`;
    document.getElementById('daysLeftDisplay').innerText = daysLeft;
    document.getElementById('plannerDaysLeft').innerText = daysLeft;

    updateDynamicColors(percentage);

    setTimeout(() => {
        document.getElementById('progressBarFill').style.width = `${percentage}%`;
    }, 100);

    // Render Grid
    const gridContainer = document.getElementById('daysGrid');
    gridContainer.innerHTML = '';

    for (let i = 1; i <= totalDays; i++) {
        const circle = document.createElement('div');
        const dateForTooltip = new Date(currentYear, 0, i);
        const dateString = dateForTooltip.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });

        let className = "w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-300 cursor-pointer hover:scale-150";

        if (i < dayOfYear) {
            className += " bg-slate-500 opacity-20 hover:opacity-100 hover:bg-slate-400";
            circle.title = `ผ่านไปแล้ว: ${dateString}`;
        } else if (i === dayOfYear) {
            className += " bg-pink-500 animate-pulse shadow-[0_0_15px_rgba(236,72,153,0.8)] scale-110";
            circle.title = `วันนี้! : ${dateString}`;
        } else {
            className += " bg-emerald-500 hover:bg-emerald-400 hover:shadow-[0_0_10px_rgba(52,211,153,0.5)]";
            circle.title = `รอหน่อยนะ: ${dateString}`;
        }

        circle.className = className;
        circle.setAttribute('data-date', dateString);
        gridContainer.appendChild(circle);
    }

    // Load Saved Data AFTER init
    loadUserData();
}

// --- LOCAL STORAGE SYSTEM 💾 ---
function saveUserData() {
    const goal = document.getElementById('goalInput').value;
    // บันทึกเป้าหมาย
    localStorage.setItem('userGoal', goal);
}

function savePlanData(planHtml) {
    // บันทึกผลลัพธ์แผนที่ AI คิดให้
    localStorage.setItem('userPlanResult', planHtml);
}

function loadUserData() {
    // โหลดเป้าหมายกลับมา
    const savedGoal = localStorage.getItem('userGoal');
    if (savedGoal) {
        document.getElementById('goalInput').value = savedGoal;
    }

    // โหลดแผนที่วางไว้กลับมา
    const savedPlan = localStorage.getItem('userPlanResult');
    if (savedPlan) {
        const resultBox = document.getElementById('planResult');
        const contentBox = document.getElementById('planContent');
        contentBox.innerHTML = savedPlan;
        resultBox.classList.remove('hidden');
    }
}

function clearPlan() {
    if (confirm("ต้องการลบแผนที่วางไว้ใช่ไหมคะ?")) {
        localStorage.removeItem('userPlanResult');
        document.getElementById('planResult').classList.add('hidden');
        document.getElementById('planContent').innerHTML = '';
    }
}

// --- AUTO REFRESH SYSTEM 🔄 ---
setInterval(async () => {
    const now = new Date();
    const currentDayCheck = now.toLocaleDateString('th-TH', { day: 'numeric', month: 'long' });
}, 60000);

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        console.log("Welcome back! Syncing time...");
        initTracker();
    }
});

// --- Color Interpolation Function ---
function updateDynamicColors(percent) {
    const p = percent / 100;
    const startColor = { r: 236, g: 182, b: 153 }; // Pink (Note: User code had different values here, fixing slightly if needed, but keeping original logic: 236, 72, 153)
    // Wait, copying exactly what was provided:
    // startColor = { r: 236, g: 72, b: 153 };
    const startColorReal = { r: 236, g: 72, b: 153 };
    const endColor = { r: 6, g: 182, b: 212 };    // Cyan

    const r = Math.round(startColorReal.r + (endColor.r - startColorReal.r) * p);
    const g = Math.round(startColorReal.g + (endColor.g - startColorReal.g) * p);
    const b = Math.round(startColorReal.b + (endColor.b - startColorReal.b) * p);

    const dynamicColor = `rgb(${r}, ${g}, ${b})`;
    document.getElementById('mainTitle').style.color = dynamicColor;
    document.getElementById('percentDisplay').style.color = dynamicColor;
}

// --- GEMINI API INTEGRATION ---
// --- AI PROVIDER HANDLER ---

// Function หลักที่ปุ่มต่างๆ จะเรียกใช้ (แทน callGemini เดิม)
async function callAI(prompt) {
    const providerName = CONFIG.CURRENT_PROVIDER;
    const providerConfig = CONFIG.PROVIDERS[providerName];

    if (!providerConfig) {
        return "ไม่พบการตั้งค่าของ Provider ที่เลือก";
    }

    const { apiKey, model, endpoint } = providerConfig;

    if (!apiKey && providerName !== 'custom') {
        alert(`กรุณาใส่ API Key ของ ${providerName.toUpperCase()} ในไฟล์ config.js ก่อนนะคะ`);
        return "กรุณาตั้งค่า API Key ก่อน";
    }

    try {
        switch (providerName) {
            case 'gemini':
                return await callGeminiAPI(apiKey, model, prompt);
            case 'openai':
                return await callOpenAIAPI(apiKey, model, prompt);
            case 'anthropic':
                return await callAnthropicAPI(apiKey, model, prompt);
            case 'custom':
                return await callCustomAPI(apiKey, model, endpoint, prompt);
            default:
                return "ไม่พบ Provider ที่เลือก";
        }
    } catch (error) {
        console.error("AI Error:", error);
        return `เกิดข้อผิดพลาด: ${error.message}`;
    }
}

// 1. Google Gemini Logic
async function callGeminiAPI(key, model, prompt) {
    const finalModel = model || "gemini-1.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${finalModel}:generateContent?key=${key}`;

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { maxOutputTokens: 500 }
        })
    });

    if (!response.ok) throw new Error(`Gemini Error: ${response.status}`);
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
}

// 2. OpenAI Logic (ChatGPT)
async function callOpenAIAPI(key, model, prompt) {
    const finalModel = model || "gpt-3.5-turbo";
    const url = "https://api.openai.com/v1/chat/completions";

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${key}`
        },
        body: JSON.stringify({
            model: finalModel,
            messages: [{ role: "user", content: prompt }],
            max_tokens: 500
        })
    });

    if (!response.ok) throw new Error(`OpenAI Error: ${response.status}`);
    const data = await response.json();
    return data.choices?.[0]?.message?.content || "No response";
}

// 3. Anthropic Logic (Claude)
async function callAnthropicAPI(key, model, prompt) {
    const finalModel = model || "claude-3-haiku-20240307";
    const url = "https://api.anthropic.com/v1/messages";

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'x-api-key': key,
            'anthropic-version': '2023-06-01',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: finalModel,
            max_tokens: 500,
            messages: [{ role: "user", content: prompt }]
        })
    });

    if (!response.ok) throw new Error(`Anthropic Error: ${response.status}`);
    const data = await response.json();
    return data.content?.[0]?.text || "No response";
}

// 4. Custom / Local AI Logic
async function callCustomAPI(key, model, endpoint, prompt) {
    const finalEndpoint = endpoint || "http://localhost:1234/v1";
    const url = finalEndpoint.endsWith('/') ? `${finalEndpoint}chat/completions` : `${finalEndpoint}/chat/completions`;
    const finalModel = model || "local-model";

    const headers = { 'Content-Type': 'application/json' };
    if (key) headers['Authorization'] = `Bearer ${key}`;

    const response = await fetch(url, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({
            model: finalModel,
            messages: [{ role: "user", content: prompt }],
            max_tokens: 500 // 🔥 Limit tokens for speed
        })
    });

    if (!response.ok) throw new Error(`Custom API Error: ${response.status}`);
    const data = await response.json();
    return data.choices?.[0]?.message?.content || "No response";
}

async function getMotivation() {
    const btn = document.getElementById('btnMotivation');
    const resultBox = document.getElementById('motivationResult');

    const originalBtnText = btn.innerHTML;
    btn.innerHTML = `<svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> กำลังคิด...`;
    btn.disabled = true;

    const prompt = `
        บริบท: วันนี้คือวันที่ ${globalCurrentDate} ซึ่งหมายความว่าปีนี้ผ่านไปแล้ว ${globalPercent}% 
        เหลือเวลาอีก ${globalDaysLeft} วัน
        
        คำสั่ง: ช่วยแต่งคำคมสั้นๆ หรือข้อคิดเตือนใจภาษาไทย (ความยาวไม่เกิน 2 ประโยค) ที่เข้ากับช่วงเวลานี้ของปี 
        เพื่อให้กำลังใจคนใช้งาน
        
        ตัวอย่างสไตล์:
        - ถ้าต้นปี: ให้พลังเริ่มต้นใหม่
        - ถ้ากลางปี: ให้ฮึดสู้ อย่าเพิ่งท้อ
        - ถ้าปลายปี: ให้เร่งเครื่อง หรือชื่นชมความสำเร็จ
        
        เอาแบบเป็นกันเอง สนุกๆ ไม่ทางการมาก
    `;

    const text = await callAI(prompt);

    resultBox.innerText = text.trim();
    resultBox.classList.add('animate-pulse');
    setTimeout(() => resultBox.classList.remove('animate-pulse'), 500);

    btn.innerHTML = originalBtnText;
    btn.disabled = false;
}

async function generatePlan() {
    const input = document.getElementById('goalInput');
    const btn = document.getElementById('btnPlan');
    const resultBox = document.getElementById('planResult');
    const contentBox = document.getElementById('planContent');
    const goal = input.value.trim();

    if (!goal) {
        alert("กรุณากรอกเป้าหมายก่อนนะคะ");
        return;
    }

    // บันทึกเป้าหมายก่อนส่ง
    saveUserData();

    const originalBtnText = btn.innerHTML;
    btn.innerHTML = `<svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> กำลังวางแผน...`;
    btn.disabled = true;
    resultBox.classList.add('hidden');

    const prompt = `
        บริบท: ผู้ใช้ต้องการทำเป้าหมาย "${goal}" ให้สำเร็จ
        ข้อจำกัด: เหลือเวลาอีก ${globalDaysLeft} วันก่อนสิ้นปี
        
        คำสั่ง: ช่วยวางแผน Action Plan ฉบับย่อ 3-4 ข้อที่เป็นไปได้จริงภายในเวลาที่เหลืออยู่
        ขอเป็นภาษาไทย รูปแบบ Bullet point
        ไม่ต้องเกริ่นนำ ตอบเป็นข้อๆ เลย
    `;

    const text = await callAI(prompt);

    const formattedText = text.replace(/•/g, '<br>•').replace(/\*/g, '');
    const finalHtml = `<strong>แผนพิชิตเป้าหมาย (${globalDaysLeft} วัน):</strong><br>${formattedText}`;

    contentBox.innerHTML = finalHtml;
    resultBox.classList.remove('hidden');

    // บันทึกผลลัพธ์แผนลงเครื่อง
    savePlanData(finalHtml);

    btn.innerHTML = originalBtnText;
    btn.disabled = false;
}

window.onload = initTracker;
