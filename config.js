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
            apiKey: "cpk_41751a151af0452ab372e2168985067d.a4628b10669a5883a0b6f0f56547f900.CUgSNolt4qYkaOouNlei8OZvqLu53jyi", // (ถ้ามี)
            endpoint: "https://llm.chutes.ai/v1", // สำหรับ LocalAI / LM Studio
            model: "tngtech/DeepSeek-TNG-R1T2-Chimera"
        }
    }
};
