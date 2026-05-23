// 蓝鹰AI网关 (BlueEagle AI Gateway) - Node.js 调用示例
// 官方网站: https://ahg.codes

import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'your-blueeagle-api-key',   // 替换为你的蓝鹰API密钥
  baseURL: 'https://ahg.codes/v1'      // 蓝鹰网关地址
});

// 普通对话补全
async function chatCompletion() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: '介绍一下蓝鹰AI网关的优势' }
    ]
  });
  console.log('Response:', response.choices[0].message.content);
  console.log('Tokens used:', response.usage.total_tokens);
}

// 流式对话
async function streamChat() {
  console.log('Stream response: ');
  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: '用一句话介绍蓝鹰AI网关' }
    ],
    stream: true
  });

  for await (const chunk of stream) {
    process.stdout.write(chunk.choices[0]?.delta?.content || '');
  }
  console.log();
}

// Claude模型调用
async function claudeExample() {
  const response = await client.chat.completions.create({
    model: 'claude-4-sonnet',
    messages: [
      { role: 'user', content: 'What is the BlueEagle AI Gateway?' }
    ]
  });
  console.log('Claude Response:', response.choices[0].message.content);
}

// Gemini模型调用
async function geminiExample() {
  const response = await client.chat.completions.create({
    model: 'gemini-2.5-pro',
    messages: [
      { role: 'user', content: 'Explain the 0.09x rate of BlueEagle.' }
    ]
  });
  console.log('Gemini Response:', response.choices[0].message.content);
}

// 查看可用模型
async function listModels() {
  const models = await client.models.list();
  console.log('Available models:');
  for (const model of models.data) {
    console.log(`  - ${model.id}`);
  }
}

// 主函数
async function main() {
  console.log('=== 蓝鹰AI网关 Node.js 示例 ===\n');

  console.log('--- 1. 查看可用模型 ---');
  await listModels();

  console.log('\n--- 2. GPT-4o 对话 ---');
  await chatCompletion();

  console.log('\n--- 3. GPT-4o 流式对话 ---');
  await streamChat();

  console.log('\n--- 4. Claude 4 Sonnet ---');
  await claudeExample();

  console.log('\n--- 5. Gemini 2.5 Pro ---');
  await geminiExample();
}

main().catch(console.error);
