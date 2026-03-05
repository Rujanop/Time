const CONFIG = {
    // ⚙️ เลือก Provider ที่ต้องการใช้งานตรงนี้: 'gemini', 'openai', 'anthropic', 'custom'
    CURRENT_PROVIDER: 'gemini',

    PROVIDERS: {
        gemini: {
            apiKey: "", // 🔑 ใส่ Key Google Gemini
            model: "gemini-2.5-flash-preview-09-2025"
        },
        openai: {
            apiKey: "", // 🔑 ใส่ Key OpenAI
            model: "gpt-3.5-turbo"
        },
        anthropic: {
            apiKey: "", // 🔑 ใส่ Key Anthropic
            model: "claude-3-haiku-20240307"
        },
        custom: {
            apiKey: "", // (ถ้ามี)
            endpoint: "", // สำหรับ LocalAI / LM Studio
            model: ""
        }
    }
};

