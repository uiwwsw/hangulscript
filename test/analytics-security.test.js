import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('CSP does not allow Google Analytics or Tag Manager domains',async()=>{
  const config=JSON.parse(await readFile('vercel.json','utf8'));
  const parent=config.headers[0].headers.find(header=>header.key==='Content-Security-Policy').value;
  const runner=config.headers.find(rule=>rule.source==='/runner.html').headers.find(header=>header.key==='Content-Security-Policy').value;
  assert.doesNotMatch(parent,/googletagmanager/);
  assert.doesNotMatch(parent,/google-analytics/);
  assert.doesNotMatch(parent,/google\.com/);
  assert.doesNotMatch(parent,/'unsafe-inline'|'unsafe-eval'/);
  assert.match(runner,/connect-src 'none'/);
  assert.match(runner,/default-src 'none'/);
  assert.doesNotMatch(runner,/google/);
});
