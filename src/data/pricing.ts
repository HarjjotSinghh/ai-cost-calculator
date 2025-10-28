export interface ModelPricing {
  id: string
  name: string
  provider: string
  inputPricePer1M: number  // Price per 1 million input tokens
  outputPricePer1M: number // Price per 1 million output tokens
}

export const pricingData: ModelPricing[] = [
  // OpenAI Models
  {
    id: 'gpt-5',
    name: 'GPT-5',
    provider: 'OpenAI',
    inputPricePer1M: 1.25,
    outputPricePer1M: 10.00,
  },
  {
    id: 'gpt-5-mini',
    name: 'GPT-5 Mini',
    provider: 'OpenAI',
    inputPricePer1M: 0.25,
    outputPricePer1M: 2.00,
  },
  {
    id: 'gpt-5-nano',
    name: 'GPT-5 Nano',
    provider: 'OpenAI',
    inputPricePer1M: 0.05,
    outputPricePer1M: 0.40,
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    inputPricePer1M: 2.50,
    outputPricePer1M: 10.00,
  },
  {
    id: 'gpt-4o-mini',
    name: 'GPT-4o Mini',
    provider: 'OpenAI',
    inputPricePer1M: 0.15,
    outputPricePer1M: 0.60,
  },
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    inputPricePer1M: 10.00,
    outputPricePer1M: 30.00,
  },
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    inputPricePer1M: 30.00,
    outputPricePer1M: 60.00,
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    provider: 'OpenAI',
    inputPricePer1M: 0.50,
    outputPricePer1M: 1.50,
  },

  // Anthropic Models
  {
    id: 'claude-4.1-opus',
    name: 'Claude 4.1 Opus',
    provider: 'Anthropic',
    inputPricePer1M: 15.00,
    outputPricePer1M: 75.00,
  },
  {
    id: 'claude-4-sonnet',
    name: 'Claude 4 Sonnet',
    provider: 'Anthropic',
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
  },
  {
    id: 'claude-3.7-sonnet',
    name: 'Claude 3.7 Sonnet',
    provider: 'Anthropic',
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
  },
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    inputPricePer1M: 15.00,
    outputPricePer1M: 75.00,
  },
  {
    id: 'claude-3-sonnet',
    name: 'Claude 3 Sonnet',
    provider: 'Anthropic',
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
  },
  {
    id: 'claude-3.7-haiku',
    name: 'Claude 3.7 Haiku',
    provider: 'Anthropic',
    inputPricePer1M: 0.25,
    outputPricePer1M: 1.25,
  },
  {
    id: 'claude-3.5-haiku',
    name: 'Claude 3.5 Haiku',
    provider: 'Anthropic',
    inputPricePer1M: 0.80,
    outputPricePer1M: 4.00,
  },
  {
    id: 'claude-3-haiku',
    name: 'Claude 3 Haiku',
    provider: 'Anthropic',
    inputPricePer1M: 0.25,
    outputPricePer1M: 1.25,
  },
  {
    id: 'claude-haiku-4.5',
    name: 'Claude Haiku 4.5',
    provider: 'Anthropic',
    inputPricePer1M: 1.00,
    outputPricePer1M: 5.00,
  },

  // Google Models
  {
    id: 'gemini-2.5-pro',
    name: 'Gemini 2.5 Pro',
    provider: 'Google',
    inputPricePer1M: 1.25,
    outputPricePer1M: 10.00,
  },
  {
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    inputPricePer1M: 1.25,
    outputPricePer1M: 5.00,
  },
  {
    id: 'gemini-1.5-flash',
    name: 'Gemini 1.5 Flash',
    provider: 'Google',
    inputPricePer1M: 0.075,
    outputPricePer1M: 0.30,
  },
  {
    id: 'gemini-1.0-pro',
    name: 'Gemini 1.0 Pro',
    provider: 'Google',
    inputPricePer1M: 0.50,
    outputPricePer1M: 1.50,
  },

  // Meta Models (via various providers)
  {
    id: 'llama-3.1-405b',
    name: 'Llama 3.1 405B',
    provider: 'Meta',
    inputPricePer1M: 2.00,
    outputPricePer1M: 2.00,
  },
  {
    id: 'llama-3.1-70b',
    name: 'Llama 3.1 70B',
    provider: 'Meta',
    inputPricePer1M: 0.60,
    outputPricePer1M: 0.60,
  },
  {
    id: 'llama-3.1-8b',
    name: 'Llama 3.1 8B',
    provider: 'Meta',
    inputPricePer1M: 0.10,
    outputPricePer1M: 0.10,
  },
  {
    id: 'llama-3.3-70b',
    name: 'Llama 3.3 70B',
    provider: 'Meta',
    inputPricePer1M: 0.59,
    outputPricePer1M: 0.79,
  },
  {
    id: 'llama-4-maverick',
    name: 'Llama 4 Maverick',
    provider: 'Meta',
    inputPricePer1M: 0.27,
    outputPricePer1M: 0.85,
  },
  {
    id: 'llama-4-scout',
    name: 'Llama 4 Scout (17Bx16E)',
    provider: 'Meta',
    inputPricePer1M: 0.11,
    outputPricePer1M: 0.34,
  },

  // Mistral Models
  {
    id: 'mistral-large',
    name: 'Mistral Large',
    provider: 'Mistral AI',
    inputPricePer1M: 3.00,
    outputPricePer1M: 9.00,
  },
  {
    id: 'mistral-medium-3',
    name: 'Mistral Medium 3',
    provider: 'Mistral AI',
    inputPricePer1M: 0.40,
    outputPricePer1M: 2.00,
  },
  {
    id: 'mistral-medium',
    name: 'Mistral Medium',
    provider: 'Mistral AI',
    inputPricePer1M: 2.70,
    outputPricePer1M: 8.10,
  },
  {
    id: 'mistral-small',
    name: 'Mistral Small',
    provider: 'Mistral AI',
    inputPricePer1M: 0.20,
    outputPricePer1M: 0.60,
  },
  {
    id: 'mixtral-8x7b',
    name: 'Mixtral 8x7B Instruct',
    provider: 'Mistral AI',
    inputPricePer1M: 0.60,
    outputPricePer1M: 0.60,
  },

  // Cohere Models
  {
    id: 'command-r-plus',
    name: 'Command R+',
    provider: 'Cohere',
    inputPricePer1M: 2.50,
    outputPricePer1M: 10.00,
  },
  {
    id: 'command-a',
    name: 'Command A',
    provider: 'Cohere',
    inputPricePer1M: 2.50,
    outputPricePer1M: 10.00,
  },
  {
    id: 'command-r',
    name: 'Command R',
    provider: 'Cohere',
    inputPricePer1M: 0.15,
    outputPricePer1M: 0.60,
  },
  {
    id: 'command-r7b',
    name: 'Command R7B',
    provider: 'Cohere',
    inputPricePer1M: 0.0375,
    outputPricePer1M: 0.15,
  },
  {
    id: 'aya-expanse',
    name: 'Aya Expanse',
    provider: 'Cohere',
    inputPricePer1M: 0.50,
    outputPricePer1M: 1.50,
  },

  // AI21 Labs Models
  {
    id: 'jamba-large',
    name: 'Jamba 1.5 Large',
    provider: 'AI21 Labs',
    inputPricePer1M: 2.00,
    outputPricePer1M: 8.00,
  },
  {
    id: 'jamba-mini',
    name: 'Jamba Mini',
    provider: 'AI21 Labs',
    inputPricePer1M: 0.20,
    outputPricePer1M: 0.40,
  },

  // DeepSeek Models
  {
    id: 'deepseek-v3',
    name: 'DeepSeek V3',
    provider: 'DeepSeek',
    inputPricePer1M: 0.27,
    outputPricePer1M: 1.10,
  },
  {
    id: 'deepseek-v3.2',
    name: 'DeepSeek V3.2',
    provider: 'DeepSeek',
    inputPricePer1M: 0.14,
    outputPricePer1M: 0.55,
  },
  {
    id: 'deepseek-chat',
    name: 'DeepSeek Chat',
    provider: 'DeepSeek',
    inputPricePer1M: 0.14,
    outputPricePer1M: 0.28,
  },
  {
    id: 'deepseek-reasoner',
    name: 'DeepSeek Reasoner',
    provider: 'DeepSeek',
    inputPricePer1M: 0.14,
    outputPricePer1M: 0.28,
  },

  // xAI Models
  {
    id: 'grok-4',
    name: 'Grok 4',
    provider: 'xAI',
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
  },
  {
    id: 'grok-4-fast',
    name: 'Grok 4 Fast',
    provider: 'xAI',
    inputPricePer1M: 0.20,
    outputPricePer1M: 0.50,
  },
  {
    id: 'grok-3',
    name: 'Grok 3',
    provider: 'xAI',
    inputPricePer1M: 3.50,
    outputPricePer1M: 10.50,
  },
  {
    id: 'grok-2',
    name: 'Grok 2',
    provider: 'xAI',
    inputPricePer1M: 2.00,
    outputPricePer1M: 10.00,
  },
  {
    id: 'grok-2-vision',
    name: 'Grok 2 Vision',
    provider: 'xAI',
    inputPricePer1M: 2.00,
    outputPricePer1M: 10.00,
  },
  {
    id: 'grok-vision',
    name: 'Grok Vision',
    provider: 'xAI',
    inputPricePer1M: 5.00,
    outputPricePer1M: 15.00,
  },

  // Together AI Models
  {
    id: 'together-llama-4-maverick',
    name: 'Llama 4 Maverick',
    provider: 'Together AI',
    inputPricePer1M: 0.27,
    outputPricePer1M: 0.85,
  },
  {
    id: 'together-deepseek-v3',
    name: 'DeepSeek V3',
    provider: 'Together AI',
    inputPricePer1M: 1.25,
    outputPricePer1M: 1.25,
  },
  {
    id: 'together-mixtral-8x7b',
    name: 'Mixtral 8x7B Instruct',
    provider: 'Together AI',
    inputPricePer1M: 0.60,
    outputPricePer1M: 0.60,
  },
  {
    id: 'together-kimi-k2',
    name: 'Kimi K2 Instruct',
    provider: 'Together AI',
    inputPricePer1M: 1.00,
    outputPricePer1M: 3.00,
  },

  // Groq Models
  {
    id: 'groq-llama-3.1-8b',
    name: 'Llama 3.1 8B Instant',
    provider: 'Groq',
    inputPricePer1M: 0.05,
    outputPricePer1M: 0.08,
  },
  {
    id: 'groq-llama-4-scout',
    name: 'Llama 4 Scout',
    provider: 'Groq',
    inputPricePer1M: 0.11,
    outputPricePer1M: 0.34,
  },
  {
    id: 'groq-llama-3.3-70b',
    name: 'Llama 3.3 70B Versatile',
    provider: 'Groq',
    inputPricePer1M: 0.59,
    outputPricePer1M: 0.79,
  },
  {
    id: 'groq-gpt-oss-20b',
    name: 'GPT OSS 20B',
    provider: 'Groq',
    inputPricePer1M: 0.10,
    outputPricePer1M: 0.50,
  },
  {
    id: 'groq-gpt-oss-120b',
    name: 'GPT OSS 120B',
    provider: 'Groq',
    inputPricePer1M: 0.15,
    outputPricePer1M: 0.75,
  },
  {
    id: 'groq-qwen3-32b',
    name: 'Qwen3 32B',
    provider: 'Groq',
    inputPricePer1M: 0.29,
    outputPricePer1M: 0.59,
  },
  {
    id: 'groq-kimi-k2',
    name: 'Kimi K2-0905 1T',
    provider: 'Groq',
    inputPricePer1M: 1.00,
    outputPricePer1M: 3.00,
  },

  // Cerebras Models
  {
    id: 'cerebras-qwen3-235b',
    name: 'Qwen3 235B Instruct',
    provider: 'Cerebras',
    inputPricePer1M: 0.60,
    outputPricePer1M: 0.60,
  },
  {
    id: 'cerebras-qwen3-coder-480b',
    name: 'Qwen3 Coder 480B',
    provider: 'Cerebras',
    inputPricePer1M: 2.00,
    outputPricePer1M: 2.00,
  },
  {
    id: 'cerebras-gpt-oss-120b',
    name: 'GPT OSS 120B',
    provider: 'Cerebras',
    inputPricePer1M: 0.60,
    outputPricePer1M: 0.60,
  },
  {
    id: 'cerebras-llama-3.1-8b',
    name: 'Llama 3.1 8B',
    provider: 'Cerebras',
    inputPricePer1M: 0.10,
    outputPricePer1M: 0.10,
  },

  // Fireworks AI Models (Base pricing tiers)
  {
    id: 'fireworks-small-4b',
    name: 'Models < 4B parameters',
    provider: 'Fireworks AI',
    inputPricePer1M: 0.10,
    outputPricePer1M: 0.10,
  },
  {
    id: 'fireworks-medium-16b',
    name: 'Models 4B-16B parameters',
    provider: 'Fireworks AI',
    inputPricePer1M: 0.20,
    outputPricePer1M: 0.20,
  },
  {
    id: 'fireworks-large',
    name: 'Models > 16B parameters',
    provider: 'Fireworks AI',
    inputPricePer1M: 0.90,
    outputPricePer1M: 0.90,
  },
]

export const providers = Array.from(new Set(pricingData.map(m => m.provider))).sort()
