const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pollTwitterApiIo, pollXApi, tioFetch } = require('../lib/sources');
const { xSearch } = require('../lib/story');

const url = 'https://api.twitterapi.io/twitter/user/info?userName=x';

test('other 410s keep their body and do not disable later requests', async t => {
  const request = t.mock.method(globalThis, 'fetch', async () => new Response('gone', { status: 410 }));
  assert.equal(await (await tioFetch(url, 'first')).text(), 'gone');
  assert.equal((await tioFetch(url, 'second')).status, 410);
  assert.equal(request.mock.callCount(), 2);
});

test('a shutdown stops new calls across polls, stories and key checks but leaves X usable', async t => {
  const cfg = { keys: { twitterapiIos: ['first', 'second'], xBearers: ['official'] } };
  const request = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ code: 'service_discontinued' }, { status: 410 }));
  const poll = () => pollTwitterApiIo(cfg, ['one', 'two'], assert.fail);
  await assert.rejects(poll(), /410/);
  await assert.rejects(poll(), /410/);
  const story = await xSearch({ mint: 'example' }, cfg.keys.twitterapiIos);
  assert.equal(story.ok, false);
  assert.match(story.note, /410/);
  await assert.rejects(tioFetch(url, 'third'), /410/);
  assert.equal(request.mock.callCount(), 1);

  request.mock.mockImplementation(async () => Response.json({ data: [] }));
  await pollXApi(cfg, ['one'], assert.fail);
  const [endpoint, options] = request.mock.calls[1].arguments;
  assert.equal(new URL(endpoint).hostname, 'api.x.com');
  assert.deepEqual(options.headers, { Authorization: 'Bearer official' });
});
