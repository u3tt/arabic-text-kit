# Arabic Text Kit | أدوات النص العربي

A small, dependency-free JavaScript toolkit for approximate Arabic text search, data cleaning and word statistics. Runs in Node.js 18+ and modern browsers. This is an early-stage project; adoption and download figures are not yet established.

مكتبة جافاسكربت خفيفة لمعالجة النصوص العربية والبحث فيها وتحليل تكرار الكلمات، دون مكتبات خارجية. المشروع في نسخته الأولية.

## Quick start

Download or clone the repository, then import the module:

```js
import { normalizeArabic, matchesArabic, wordFrequency } from './index.mjs';

normalizeArabic('أَهْـلًا  ٢٠٢٦'); // 'اهلا 2026'
matchesArabic('مدرسة الأمل', 'الامل'); // true
wordFrequency('أمل امل'); // [{ word: 'امل', count: 2 }]
```

## API

| Function | Purpose |
| --- | --- |
| `stripDiacritics(text)` | Remove common Arabic vowel and annotation marks. |
| `toAsciiDigits(text)` | Convert both Arabic-Indic digit sets to ASCII. |
| `normalizeArabic(text, options)` | Fold alif variants, remove tatweel and collapse whitespace. |
| `tokenize(text, options)` | Split into Unicode letter/number tokens. |
| `matchesArabic(text, query, options)` | Case-insensitive approximate search. Set `wholeWord: true` for token-sequence matching. |
| `wordFrequency(text, options)` | Return normalized tokens and counts, sorted by frequency. |

Normalization options: `foldTaMarbuta` defaults to `false`; `foldAlifMaqsura` defaults to `true`.

## Try the demo

Open `demo.html` through a local HTTP server (for example `python -m http.server 8000`, then visit `http://localhost:8000/demo.html`). Input is processed locally; no external services are called.

## Tests

```sh
npm test
```

No dependency installation is required. Requires Node.js 18 or later.

## Limitations

Normalization is deliberately lossy and can merge distinct Arabic words. Keep the original text for display, legal or religious quotations, or exact matching. Tokenization is not morphological analysis or stemming. This initial version is not yet published to npm.

## Contributing

Bug reports and improvements are welcome. Include a reproducible example and add a test for behavioral changes. Please run `npm test` before submitting changes. Future work: additional Unicode edge cases, benchmarks and wider browser testing.

## License

MIT. See LICENSE.
