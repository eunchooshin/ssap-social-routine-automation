import fs from 'node:fs';

const now = new Date();
const posts = [
  { id: 'sample-1', url: 'https://www.threads.com/', topic: 'AI automation', text: '반복 업무 자동화' },
  { id: 'sample-2', url: 'https://www.threads.com/', topic: 'small business', text: '고객 피드백 반영' },
  { id: 'sample-3', url: 'https://www.threads.com/', topic: 'English education', text: '수업 자료 반복 작업' }
];

function agentBrowserDiscover(items) {
  return items.map((item, index) => ({ ...item, normalizedId: `candidate-${index + 1}`, discovered: true }));
}

function subagentDrivenPlan(items) {
  const drafts = [
    '반복 업무는 기준을 먼저 정리한 뒤 자동화했을 때 효과가 컸어요. 실제 적용 사례가 궁금합니다.',
    '고객 피드백을 다음 행동으로 연결하는 구조가 핵심인 것 같아요. 공유 감사합니다.',
    '수업 자료는 검수 기준을 먼저 정하면 시간이 더 줄더라고요. 현장 관점에서 공감합니다.'
  ];
  return items.map((item, index) => ({ ...item, relevanceScore: 90 - index * 3, draft: drafts[index] }));
}

function browserUsePrepare(items) {
  const seen = new Set();
  return items.map(item => {
    const key = `${item.url}|${item.draft}`;
    const duplicate = seen.has(key);
    seen.add(key);
    return { ...item, duplicate, action: duplicate ? 'skip' : 'review', externalPost: false };
  });
}

function webappRender(result) {
  const rows = result.items.map(item => `<tr><td>${item.normalizedId}</td><td>${item.topic}</td><td>${item.relevanceScore}</td><td>${item.action}</td><td>${item.draft}</td></tr>`).join('');
  return `<!doctype html><meta charset="utf-8"><title>SSAP Routine</title><h1>SSAP Social Routine Automation</h1><p>Dry-run: 사람 승인 후 외부 게시</p><p>매일 00:00 Asia/Seoul</p><table>${rows}</table>`;
}

const discovered = agentBrowserDiscover(posts);
const planned = subagentDrivenPlan(discovered);
const prepared = browserUsePrepare(planned);
const result = {
  executedAt: now.toISOString(), timezone: 'Asia/Seoul', schedule: 'daily 00:00', mode: 'dry-run',
  stages: ['agent-browser-skill', 'subagent-driven', 'browser-use', 'webapp-skill'],
  guardrails: ['no duplicates', 'one comment per post', 'manual approval', 'no private data'],
  counts: { discovered: discovered.length, planned: planned.length, review: prepared.filter(x => x.action === 'review').length },
  items: prepared
};
fs.mkdirSync('output', { recursive: true });
fs.writeFileSync('output/run-output.json', JSON.stringify(result, null, 2));
fs.writeFileSync('output/report.html', webappRender(result));
console.log(JSON.stringify({ ok: true, ...result.counts, mode: result.mode }));
