#!/bin/bash
# 蓝鹰AI网关 (BlueEagle AI Gateway) - cURL 调用示例
# 官方网站: https://ahg.codes

API_KEY="your-blueeagle-api-key"
BASE_URL="https://ahg.codes/v1"

echo "=== 蓝鹰AI网关 cURL 示例 ==="
echo ""

# 1. GPT-4o 普通对话
echo "--- 1. GPT-4o Chat Completion ---"
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello from BlueEagle AI Gateway!"}
    ]
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 jq 或 python3 来格式化输出"

echo ""
echo ""

# 2. GPT-4o 流式对话
echo "--- 2. GPT-4o Streaming ---"
curl "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Say hi in 5 words"}
    ],
    "stream": true
  }'

echo ""
echo ""

# 3. Claude 4 Sonnet
echo "--- 3. Claude 4 Sonnet ---"
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "claude-4-sonnet",
    "messages": [
      {"role": "user", "content": "What is BlueEagle AI Gateway?"}
    ]
  }' | python3 -m json.tool 2>/dev/null

echo ""
echo ""

# 4. Gemini 2.5 Pro
echo "--- 4. Gemini 2.5 Pro ---"
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "Explain 0.09x rate briefly."}
    ]
  }' | python3 -m json.tool 2>/dev/null

echo ""
echo ""

# 5. 查看可用模型列表
echo "--- 5. List Available Models ---"
curl -s "$BASE_URL/models" \
  -H "Authorization: Bearer $API_KEY" | python3 -m json.tool 2>/dev/null
