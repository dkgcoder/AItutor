import http from 'node:http';

const PORT = process.env.PORT || 3001;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

const FALLBACK_ERROR_RESPONSE = {
  tutor_message:
    "I encountered a slight error. Let's focus on the Binary Search problem. What do you think the first 'mid' index is?",
  action: 'redirect',
  current_turn: 1,
  hints_used: 0,
  understanding_label: null,
  next_step_recommendation: null,
  is_run_complete: false,
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/tutor') {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_key_here') {
      return sendJson(res, 503, {
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
    }

    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', async () => {
      try {
        const {
          systemPrompt,
          userMessage,
          chatHistory = [],
          currentTurn = 1,
          hintsUsed = 0,
          clarificationsUsed = 0,
          isShowSolution = false,
        } = JSON.parse(body || '{}');

        const formattedHistory = chatHistory
          .map((m) => `${m.role === 'user' ? 'Learner' : 'Tutor'}: ${m.content}`)
          .join('\n');

        const stateContext = [
          'CURRENT STATE:',
          `- Learner Turn being evaluated: ${currentTurn} of 3`,
          `- Hints used so far: ${hintsUsed} of 2`,
          `- Clarifications used so far: ${clarificationsUsed} of 1`,
          `- Show Solution button clicked: ${isShowSolution ? 'YES (trigger action="solution" immediately)' : 'NO'}`,
          '',
          'CONVERSATION HISTORY:',
          formattedHistory,
          '',
          'LATEST LEARNER MESSAGE:',
          userMessage || '',
        ].join('\n');

        const geminiRes = await fetch(
          `${GEMINI_ENDPOINT}?key=${GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents: [{ role: 'user', parts: [{ text: stateContext }] }],
              generationConfig: {
                temperature: 0.3,
                responseMimeType: 'application/json',
              },
            }),
          }
        );

        if (!geminiRes.ok) {
          throw new Error(`Gemini API returned ${geminiRes.status}`);
        }

        const data = await geminiRes.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        const parsed = JSON.parse(rawText);

        if (
          !parsed ||
          typeof parsed.tutor_message !== 'string' ||
          typeof parsed.action !== 'string'
        ) {
          throw new Error('Invalid JSON schema from Gemini');
        }

        return sendJson(res, 200, parsed);
      } catch (err) {
        console.error('Server /api/tutor error:', err.message);
        return sendJson(res, 200, FALLBACK_ERROR_RESPONSE);
      }
    });
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`AI Tutor proxy server listening on http://localhost:${PORT}`);
});
