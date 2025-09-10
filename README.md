# unknown-odd

Every `is-(...)-odd` functions and `is-(...)-even` functions in one package.

## Installation

Install with your favorite package manager.

NPM:

```bash
$ npm install --save unknown-odd
```

Yarn:

```bash
$ yarn add unknown-odd
```

PNPM:

```bash
$ pnpm add unknown-odd
```

## Usage

All functions are just exported after a require.

```js
const { isOdd, isIsOdd, isIsEven, isIsIsEven } = require('unknown-odd')
const assert = require('assert-fn')

assert(isOdd(1))
assert(!isOdd(4))
assert(isIsOdd(isOdd))
assert(isIsIsEven(isIsEven))
```

## Tests
This library is 100% tested.

## License
MIT Licensed