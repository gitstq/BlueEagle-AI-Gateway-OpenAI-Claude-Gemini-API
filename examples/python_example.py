"""
蓝鹰AI网关 (BlueEagle AI Gateway) - Python 调用示例
官方网站: https://ahg.codes
"""

from openai import OpenAI

# 初始化客户端 - 只需更改 base_url 即可从OpenAI迁移
client = OpenAI(
    api_key="your-blueeagle-api-key",   # 替换为你的蓝鹰API密钥
    base_url="https://ahg.codes/v1"      # 蓝鹰网关地址
)


def chat_completion():
    """普通对话补全示例"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "介绍一下蓝鹰AI网关的优势"}
        ]
    )
    print("Response:", response.choices[0].message.content)
    print("Tokens used:", response.usage.total_tokens)


def stream_chat():
    """流式对话示例"""
    print("Stream response: ", end="")
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "用一句话介绍蓝鹰AI网关"}
        ],
        stream=True
    )
    for chunk in response:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="")
    print()


def claude_example():
    """Claude模型调用示例"""
    response = client.chat.completions.create(
        model="claude-4-sonnet",
        messages=[
            {"role": "user", "content": "What is the BlueEagle AI Gateway?"}
        ]
    )
    print("Claude Response:", response.choices[0].message.content)


def gemini_example():
    """Gemini模型调用示例"""
    response = client.chat.completions.create(
        model="gemini-2.5-pro",
        messages=[
            {"role": "user", "content": "Explain the 0.09x rate of BlueEagle."}
        ]
    )
    print("Gemini Response:", response.choices[0].message.content)


def list_models():
    """查看可用模型列表"""
    models = client.models.list()
    for model in models.data:
        print(f"  - {model.id}")


if __name__ == "__main__":
    print("=== 蓝鹰AI网关 Python 示例 ===\n")

    print("--- 1. 查看可用模型 ---")
    list_models()

    print("\n--- 2. GPT-4o 对话 ---")
    chat_completion()

    print("\n--- 3. GPT-4o 流式对话 ---")
    stream_chat()

    print("\n--- 4. Claude 4 Sonnet ---")
    claude_example()

    print("\n--- 5. Gemini 2.5 Pro ---")
    gemini_example()
