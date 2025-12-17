const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

/**
 * 取得 AI 回覆（支持 OpenAI API）
 * @param {string} message - 使用者訊息
 * @param {object} opts - 選項（如 source: 'chat'）
 * @returns {Promise<string>} - AI 回覆文本
 */
async function getAIResponse(message, opts = {}) {
  // 若無 API 金鑰或環境變數未設定，回退到 mock 回覆
  if (!OPENAI_API_KEY || OPENAI_API_KEY.trim() === '') {
    return getMockResponse(message);
  }

  try {
    return await getOpenAIResponse(message);
  } catch (err) {
    console.error('AI error:', err);
    // 失敗時回退到 mock
    return getMockResponse(message);
  }
}

/**
 * 呼叫 OpenAI API（使用 gpt-4o-mini 模型）
 * @param {string} message - 使用者訊息
 * @returns {Promise<string>} - AI 回覆
 */
async function getOpenAIResponse(message) {
  const payload = {
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: '你是一個專業且友善的公司客服代理。請用繁體中文回覆，保持簡潔與禮貌。'
      },
      {
        role: 'user',
        content: message
      }
    ],
    max_tokens: 256,
    temperature: 0.7
  };

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`OpenAI error: ${res.status} ${txt}`);
  }

  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content || '抱歉，尚無回覆。';
  return reply;
}

/**
 * Mock 回覆（開發與測試用）
 * @param {string} message - 使用者訊息
 * @returns {string} - mock 回覆
 */
function getMockResponse(message) {
  const responses = [
    '感謝您的詢問！我們會盡快回覆您。',
    '很高興為您服務。請告訴我更多資訊。',
    '您的訊息已記錄。我們的團隊將在 24 小時內聯絡您。',
    '有什麼其他方式我可以幫助您嗎？',
    '謝謝您選擇我們的服務。'
  ];
  // 根據訊息長度選擇回覆，模擬智能感知
  const idx = message.length % responses.length;
  return responses[idx];
}

module.exports = { getAIResponse };
