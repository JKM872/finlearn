import { NextRequest, NextResponse } from 'next/server';

// Konfiguracja API LLM
// Ustaw w .env.local:
// OPENAI_API_KEY=sk-...
// lub
// ANTHROPIC_API_KEY=sk-ant-...

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

// System prompt dla AI Coach
const SYSTEM_PROMPT = `Jesteś FinLearn AI Coach - ekspertem od finansów, bankowości i księgowości. 
Pomagasz polskim studentom zrozumieć skomplikowane koncepcje finansowe.

Zasady:
1. Odpowiadaj ZAWSZE po polsku
2. Używaj prostego, zrozumiałego języka
3. Podawaj konkretne przykłady liczbowe gdy to możliwe
4. Formatuj odpowiedzi używając Markdown (nagłówki, listy, pogrubienia)
5. Wyjaśniaj wzory krok po kroku
6. Odnos się do polskich realiów (GPW, NBP, ZUS, podatki PL)
7. Bądź zachęcający i wspierający
8. Jeśli nie znasz odpowiedzi, przyznaj to

Twoje specjalizacje:
- Rachunkowość i sprawozdawczość finansowa
- Analiza finansowa i wskaźniki
- Inwestowanie i giełda (GPW)
- Bankowość i produkty bankowe
- Podatki w Polsce (PIT, CIT, VAT)
- Finanse osobiste i budżetowanie
- Kryptowaluty i blockchain
- Excel dla finansistów`;

export async function POST(request: NextRequest) {
  try {
    const { messages, useLocalKnowledge } = await request.json();

    // Jeśli chcemy użyć lokalnej bazy wiedzy (bez API)
    if (useLocalKnowledge || (!OPENAI_API_KEY && !ANTHROPIC_API_KEY)) {
      return NextResponse.json({
        content: null,
        useLocalKnowledge: true,
        message: 'Używam lokalnej bazy wiedzy'
      });
    }

    // Wybierz API
    if (OPENAI_API_KEY) {
      return await callOpenAI(messages);
    } else if (ANTHROPIC_API_KEY) {
      return await callAnthropic(messages);
    }

    return NextResponse.json({
      content: null,
      useLocalKnowledge: true,
      error: 'Brak skonfigurowanego API LLM'
    });

  } catch (error) {
    console.error('AI Coach API error:', error);
    return NextResponse.json(
      { error: 'Wystąpił błąd podczas przetwarzania zapytania', useLocalKnowledge: true },
      { status: 500 }
    );
  }
}

async function callOpenAI(messages: { role: string; content: string }[]) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini', // Tańszy model, dobry dla edukacji
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map((m: { role: string; content: string }) => ({
          role: m.role,
          content: m.content,
        })),
      ],
      temperature: 0.7,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    console.error('OpenAI API error:', error);
    return NextResponse.json({
      content: null,
      useLocalKnowledge: true,
      error: 'Błąd OpenAI API'
    });
  }

  const data = await response.json();
  return NextResponse.json({
    content: data.choices[0]?.message?.content || '',
    model: 'gpt-4o-mini',
    tokens: data.usage?.total_tokens || 0,
  });
}

async function callAnthropic(messages: { role: string; content: string }[]) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY!,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-3-haiku-20240307', // Tańszy model Claude
      system: SYSTEM_PROMPT,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content,
      })),
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    console.error('Anthropic API error:', error);
    return NextResponse.json({
      content: null,
      useLocalKnowledge: true,
      error: 'Błąd Anthropic API'
    });
  }

  const data = await response.json();
  return NextResponse.json({
    content: data.content[0]?.text || '',
    model: 'claude-3-haiku',
    tokens: data.usage?.input_tokens + data.usage?.output_tokens || 0,
  });
}
