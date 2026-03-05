# 📅 Year Progress Tracker with AI

> **ติดตามความคืบหน้าของปี พร้อม AI ช่วยสร้างแรงบันดาลใจและวางแผนเป้าหมาย**

![Year Progress Tracker](https://img.shields.io/badge/Version-1.0.0-blue) ![License](https://img.shields.io/badge/License-MIT-green) ![Language](https://img.shields.io/badge/Language-JavaScript-yellow)

---

## 🌟 ฟีเจอร์หลัก

- **📊 Year Progress Bar** — แสดงเปอร์เซ็นต์ที่ผ่านมาของปีแบบ Real-time
- **🗓️ Day Grid** — แสดงวงกลมทุกวันของปี แยกสีตามอดีต/วันนี้/อนาคต
- **⚡ เติมไฟประจำวัน** — ให้ AI สร้างคำคมและแรงบันดาลใจให้เข้ากับวันนี้
- **🎯 วางแผนเป้าหมาย** — ให้ AI ช่วยแตกเป้าหมายเป็น Action Plan ที่ทำได้จริง
- **🤖 รองรับหลาย AI Provider** — Gemini, OpenAI (ChatGPT), Anthropic (Claude), และ Custom/Local AI

---

## 🗂️ โครงสร้างโปรเจกต์

```
Year1/
├── index.html      # โครงสร้างหน้าเว็บหลัก (HTML)
├── style.css       # สไตล์เพิ่มเติม (CSS)
├── script.js       # Logic หลักทั้งหมด (JavaScript)
├── config.js       # ตั้งค่า API Key และ AI Provider
└── README.md       # ไฟล์นี้
```

---

## ⚙️ วิธีตั้งค่า (Setup)

### 1. เลือก AI Provider และใส่ API Key

เปิดไฟล์ **`config.js`** แล้วแก้ไขค่าดังนี้:

```js
const CONFIG = {
    CURRENT_PROVIDER: 'gemini', // เปลี่ยน provider ที่ต้องการใช้

    PROVIDERS: {
        gemini: {
            apiKey: "YOUR_GEMINI_API_KEY", // 🔑 ใส่ API Key ของ Google Gemini
            model: "gemini-2.5-flash-preview-09-2025"
        },
        openai: {
            apiKey: "YOUR_OPENAI_API_KEY", // 🔑 ใส่ API Key ของ OpenAI
            model: "gpt-3.5-turbo"
        },
        anthropic: {
            apiKey: "YOUR_ANTHROPIC_API_KEY", // 🔑 ใส่ API Key ของ Anthropic
            model: "claude-3-haiku-20240307"
        },
        custom: {
            apiKey: "YOUR_CUSTOM_API_KEY",
            endpoint: "http://localhost:1234/v1", // URL ของ Local AI (เช่น LM Studio)
            model: "your-local-model-name"
        }
    }
};
```

### 2. รับ API Key

| Provider | ลิงก์สมัคร |
|----------|------------|
| ✨ Google Gemini | [aistudio.google.com](https://aistudio.google.com/app/apikey) |
| 🧠 OpenAI | [platform.openai.com](https://platform.openai.com/api-keys) |
| 🤖 Anthropic Claude | [console.anthropic.com](https://console.anthropic.com/) |
| 🔧 Custom/Local | ใช้กับ [LM Studio](https://lmstudio.ai/) หรือ [Ollama](https://ollama.ai/) |

---

## 🚀 วิธีรัน (Run)

โปรเจกต์นี้เป็น **Static HTML** ไม่ต้องติดตั้งอะไรเพิ่ม!

### วิธีที่ 1: VS Code Live Server (แนะนำ)
1. ติดตั้ง Extension **"Live Server"** ใน VS Code
2. คลิกขวาที่ `index.html` → **"Open with Live Server"**
3. เบราว์เซอร์จะเปิดที่ `http://127.0.0.1:5500`

### วิธีที่ 2: เปิดตรง (ง่ายที่สุด)
- ดับเบิลคลิกที่ไฟล์ `index.html` เพื่อเปิดในเบราว์เซอร์โดยตรง
- ⚠️ หมายเหตุ: การเรียก API บางตัวอาจถูก CORS บล็อกเมื่อเปิดแบบ `file://`

---

## 🎨 UI Overview

```
┌────────────────────────────────────────────┐
│  [AI Provider ▼]   Year Progress 2026  [⏳]│
│                                            │
│  ปีนี้ผ่านไปแล้ว  ████████░░░░  เหลืออีก  │
│       65%        [Progress Bar]   132 วัน  │
│                                            │
│  ┌─────────────┐  ┌─────────────────────┐  │
│  │ ⚡ เติมไฟ   │  │ 🎯 วางแผนเป้าหมาย  │  │
│  │  ประจำวัน   │  │                     │  │
│  └─────────────┘  └─────────────────────┘  │
│                                            │
│  ● ● ● ● ● ● ● ● ● ● ● ● ... (Day Grid)  │
└────────────────────────────────────────────┘
```

---

## 🛠️ เทคโนโลยีที่ใช้

| เทคโนโลยี | วัตถุประสงค์ |
|-----------|-------------|
| **HTML5** | โครงสร้างหน้าเว็บ |
| **Tailwind CSS** (CDN) | Styling และ Responsive Layout |
| **Vanilla JavaScript** | Logic และการเชื่อมต่อ API |
| **Google Fonts (Kanit)** | ฟอนต์ภาษาไทย |
| **AI Provider APIs** | สร้างแรงบันดาลใจและแผนเป้าหมาย |

---

## 💡 หมายเหตุสำคัญ

> ⚠️ **ความปลอดภัย:** ไม่ควร Commit ไฟล์ `config.js` ที่มี API Key จริงขึ้น GitHub  
> แนะนำให้เพิ่ม `config.js` ใน `.gitignore` หากใช้ร่วมกับผู้อื่น

---

## 📄 License

MIT License © 2026
