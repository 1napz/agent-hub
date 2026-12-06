import fs from 'node:fs/promises';
import path from 'node:path';

const RESULTS = 'test-results/results.json';
const OUT = 'test-results/ai-triage.json';
const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';

const CATEGORIES = [
  'TIMEOUT',
  'SELECTOR_NOT_FOUND',
  'DATA_COLLISION',
  'AUTH_EXPIRED',
  'NETWORK_ERROR',
  'FLAKY_TIMING',
  'ACTUAL_BUG',
  'ASSERTION_MISMATCH',
  'UNKNOWN',
];

function collectFailures(json) {
  const failures = [];
  const walk = (suite, projectName) => {
    for (const spec of suite.specs ?? []) {
      for (const test of spec.tests ?? []) {
        for (const result of test.results ?? []) {
          if (result.status === 'failed' || result.status === 'timedOut') {
            failures.push({
              title: `${suite.title} › ${spec.title}`.trim(),
              project: projectName,
              status: result.status,
              duration: result.duration,
              retry: result.retry,
              error: result.error?.message ?? result.error?.value ?? '',
              stack: (result.error?.stack ?? '').split('\n').slice(0, 8).join('\n'),
              attachments: (result.attachments ?? [])
                .filter((a) => a.contentType === 'application/zip')
                .map((a) => a.path),
            });
          }
        }
      }
    }
    for (const child of suite.suites ?? []) walk(child, projectName);
  };

  for (const suite of json.suites ?? []) walk(suite, suite.title);
  return failures;
}

async function triageOne(failure, apiKey) {
  const prompt = `You are a QA triage assistant for Playwright tests.

Classify the failure into exactly one of: ${CATEGORIES.join(', ')}.

Test: ${failure.title}
Project: ${failure.project}
Status: ${failure.status}
Duration: ${failure.duration}ms
Retry: ${failure.retry}

Error:
${failure.error}

Stack (trimmed):
${failure.stack}

Respond in JSON with:
{"category":"<one of categories>","confidence":0.0-1.0,"summary":"<one sentence>","suggestion":"<one concrete action>"}`;

  const res = await fetch(OPENAI_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0,
    }),
  });

  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const content = JSON.parse(data.choices[0].message.content);

  if (!CATEGORIES.includes(content.category)) {
    content.category = 'UNKNOWN';
  }
  return content;
}

async function main() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.log('⚠️  OPENAI_API_KEY not set — skip AI triage');
    return;
  }

  let raw;
  try {
    raw = JSON.parse(await fs.readFile(RESULTS, 'utf8'));
  } catch {
    console.log('No results.json — skip');
    return;
  }

  const failures = collectFailures(raw);
  console.log(`Triage ${failures.length} failures...`);

  const results = [];
  // จำกัด concurrency เพื่อไม่ให้ rate limit
  for (const f of failures) {
    try {
      const t = await triageOne(f, apiKey);
      results.push({ ...f, triage: t });
    } catch (err) {
      results.push({ ...f, triage: { category: 'UNKNOWN', confidence: 0, summary: String(err), suggestion: '' } });
    }
  }

  await fs.mkdir(path.dirname(OUT), { recursive: true });
  await fs.writeFile(OUT, JSON.stringify(results, null, 2));

  // summary per category
  const summary = {};
  for (const r of results) {
    summary[r.triage.category] = (summary[r.triage.category] ?? 0) + 1;
  }
  console.log('📊 Triage summary:', summary);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});