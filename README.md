# turkish-text-utils

A lightweight, zero-dependency utility library for handling Turkish string operations. It provides reliable methods for Turkish text normalization, URL-friendly slug generation, and locale-aware case-insensitive substring searching.

## Installation

Install using npm:

```bash
npm install turkish-text-utils
```

Or using yarn:

```bash
yarn add turkish-text-utils
```

Or using pnpm:

```bash
pnpm add turkish-text-utils
```

## Usage

You can import the required utility functions directly from the package:

```javascript
import { normalizeTr, toSlug, includesInsensitive } from 'turkish-text-utils';
```

If you are using CommonJS:

```javascript
const { normalizeTr, toSlug, includesInsensitive } = require('turkish-text-utils');
```

## API

### `normalizeTr(text: string): string`

Converts all Turkish-specific characters in a given string to their English/ASCII lowercase equivalents.

```javascript
// Example
const text = "Şeker Fıstıkçı Şahap ÖĞÜTÜCÜ";
console.log(normalizeTr(text)); 
// Output: "seker fistikci sahap ogutucu"
```

### `toSlug(text: string): string`

Generates a URL-friendly slug from a given Turkish string. It automatically normalizes Turkish characters, removes irregular symbols, and replaces spaces with hyphens `-`.

```javascript
// Example
const title = "Türkiye'nin En Güzel Dağları ve Gölleri 2024!";
console.log(toSlug(title)); 
// Output: "turkiyenin-en-guzel-daglari-ve-golleri-2024"
```

### `includesInsensitive(text: string, search: string): boolean`

Performs a locale-aware, case-insensitive check to determine if the `search` string is found within `text`. This correctly handles the `I`/`ı` and `İ`/`i` problems inherent in the Turkish alphabet.

```javascript
// Example
const content = "İstanbul BÜYÜKŞEHİR Belediyesi";

console.log(includesInsensitive(content, "istanbul")); // true
console.log(includesInsensitive(content, "BÜYÜK")); // true
console.log(includesInsensitive(content, "sehir")); // true
console.log(includesInsensitive(content, "Ankara")); // false
```

## License

[MIT](LICENSE)
