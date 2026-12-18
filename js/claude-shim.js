// claude-shim.js
// The page was first built as a Claude artifact, where `window.claude.use(name)` gives it
// capabilities such as `sample` (ask Claude). Outside Claude there is no such object, so
// this shim provides the one capability the page needs, `sample`, backed by the
// Anthropic Messages API and a key the user saves in Settings (localStorage "job-hub-key").
// Every other capability (db, user, ...) resolves to null, so the page saves to localStorage.
(() => {
  const MODEL = 'claude-sonnet-5-5';
  const KEY = 'job-hub-key';
  const key = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };

  async function sample(input, opts = {}) {
    const k = key();
    if (!k) throw { code: 'not_granted', message: 'Add an Anthropic API key in Settings.' };
    const messages = typeof input === 'string' ? [{ role: 'user', content: input }] : input;
    const body = { model: MODEL, max_tokens: 2000, stream: true, messages };
    if (opts.webSearch) body.tools = [{ type: 'web_search_20250305', name: 'web_search', max_uses: 5 }];

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      signal: opts.signal,
      headers: {
        'content-type': 'application/json',
        'x-api-key': k,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      let msg = res.statusText;
      try { msg = (await res.json()).error?.message || msg; } catch {}
      throw { code: res.status === 429 ? 'rate_limited' : res.status === 401 ? 'not_granted' : 'error', message: msg };
    }

    // Read the server-sent events stream.
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = '', text = '', truncated = false;
    const sources = [];
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf('\n\n')) >= 0) {
        const chunk = buf.slice(0, i); buf = buf.slice(i + 2);
        const line = chunk.split('\n').find(l => l.startsWith('data: '));
        if (!line) continue;
        let ev; try { ev = JSON.parse(line.slice(6)); } catch { continue; }
        if (ev.type === 'content_block_start' && ev.content_block?.type === 'web_search_tool_result') {
          for (const r of ev.content_block.content || []) if (r.url) sources.push({ url: r.url, title: r.title || r.url });
        }
        if (ev.type === 'content_block_delta' && ev.delta?.type === 'text_delta') {
          text += ev.delta.text;
          opts.onText?.({ text, delta: ev.delta.text });
        }
        if (ev.type === 'message_delta' && ev.delta?.stop_reason === 'max_tokens') truncated = true;
        if (ev.type === 'error') throw { code: 'error', message: ev.error?.message || 'Stream error' };
      }
    }
    const seen = new Set();
    return { text: text.trim(), truncated, sources: sources.filter(s => !seen.has(s.url) && seen.add(s.url)) };
  }

  // Ask for JSON and parse the first {...} block in the answer.
  sample.json = async (input, opts = {}) => {
    const { text } = await sample(input, opts);
    const a = text.indexOf('{'), b = text.lastIndexOf('}');
    if (a < 0 || b <= a) throw { code: 'error', message: 'No JSON in the answer.' };
    return JSON.parse(text.slice(a, b + 1));
  };
  sample.limits = async () => ({ webSearch: true, images: false });

  window.claude = {
    use: async name => (name === 'sample' && key() ? sample : null),
  };
})();
