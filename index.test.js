const attempt = require("attempt-statement")
const noop = require("noop10")
const clc = require("cli-color")
const leftPad = require("left-pad")
const LEFT_PAD_INPUT = 10
const library = require('./index')

function runTest(description, testFn) {

  attempt(() => {
    testFn()
  })
    .rescue((error) => {
      console.error(clc.red(leftPad("× TESTS FAILED: " + description, LEFT_PAD_INPUT)))
      console.error(error.message)
    })
    .else(() => {
      console.log(clc.green(leftPad("✓ TESTS PASSED: " + description, LEFT_PAD_INPUT)))
    }).ensure(noop).end()
}



console.log('\n--- Testing is-(...)-odd Functions ---')

//2 is odd
runTest('isIsOdd should be true when passed the isOdd function', () => {
  if (!library.isIsOdd(library.isOdd)) {
    throw new Error('isIsOdd test failed. It should be true for the isOdd function.')
  }
})

// 3 is odd

runTest('isIsIsOdd should be true when passed the isIsOdd function', () => {
  if (!library.isIsIsOdd(library.isIsOdd)) {
    throw new Error('isIsIsIsOdd test failed. It should be true for the isIsOdd function.')
  }
})

// 4 is odd

runTest('isIsIsIsOdd should be true when passed the isIsIsOdd function', () => {
  if (!library.isIsIsIsOdd(library.isIsIsOdd)) {
    throw new Error('isIsIsIsIsOdd test failed. It should be true for the isIsIsOdd function.')
  }
})

// 5 is odd

runTest('isIsIsIsIsOdd should be true when passed the isIsIsIsOdd function', () => {
  if (!library.isIsIsIsIsOdd(library.isIsIsIsOdd)) {
    throw new Error('isIsIsIsIsIsOdd test failed. It should be true for the isIsIsIsOdd function.')
  }
})

// 6 is odd

runTest('isIsIsIsIsIsOdd should be true when passed the isIsIsIsIsOdd function', () => {
  if (!library.isIsIsIsIsIsOdd(library.isIsIsIsIsOdd)) {
    throw new Error('isIsIsIsIsIsIsOdd test failed. It should be true for the isIsIsIsIsOdd function.')
  }
})

// 7 is odd

runTest('isIsIsIsIsIsIsOdd should be true when passed the isIsIsIsIsIsOdd function', () => {
  if (!library.isIsIsIsIsIsIsOdd(library.isIsIsIsIsIsOdd)) {
    throw new Error('isIsIsIsIsIsIsIsOdd test failed. It should be true for the isIsIsIsIsIsOdd function.')
  }
})

console.log('\n--- Testing is-(...)-even Functions ---')

runTest('isIsEven should be true when passed the isEven function', () => {
  if (!library.isIsEven(library.isEven)) {
    throw new Error('isIsEven test failed. It should be true for the isEven function.')
  }
})

runTest('isIsIsEven should be true when passed the isIsEven function', () => {
  if (!library.isIsIsEven(library.isIsEven)) {
    throw new Error('isIsIsIsEven test failed. It should be true for the isIsEven function.')
  }
})

runTest('isIsIsIsEven should be true when passed the isIsIsIsEven function', () => {
  if (!library.isIsIsIsEven(library.isIsIsEven)) {
    throw new Error('isIsIsIsIsEven test failed. It should be true for the isIsIsIsEven function.')
  }
})

runTest('isIsIsIsIsEven should be true when passed the isIsIsIsIsEven function', () => {
  if (!library.isIsIsIsIsEven(library.isIsIsIsEven)) {
    throw new Error('isIsIsIsIsIsEven test failed. It should be true for the isIsIsIsIsEven function.')
  }
})

runTest('isIsIsIsIsIsEven should be true when passed the isIsIsIsIsIsEven function', () => {
  if (!library.isIsIsIsIsIsEven(library.isIsIsIsIsEven)) {
    throw new Error('isIsIsIsIsIsIsEven test failed. It should be true for the isIsIsIsIsIsEven function.')
  }
})

runTest('isIsIsIsIsIsIsEven should be true when passed the isIsIsIsIsIsIsEven function', () => {
  if (!library.isIsIsIsIsIsIsEven(library.isIsIsIsIsIsEven)) {
    throw new Error('isIsIsIsIsIsIsIsEven test failed. It should be true for the isIsIsIsIsIsIsEven function.')
  }
})