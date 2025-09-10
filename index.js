var isOdd = require('is-odd')
var isIsOdd = require('is-is-odd')
var isIsIsOdd = require('is-is-is-odd')
var isIsIsIsOdd = require('is-is-is-is-odd')
var isIsIsIsIsOdd = require('5-is-odd')
var isIsIsIsIsIsOdd = require('6-is-odd')
var isIsIsIsIsIsIsOdd = require('fixed-7-is-odd')

var isEven = require('is-even')
var isIsEven = (f) => f == isEven
var isIsIsEven = (f) => f == isIsEven
var isIsIsIsEven = (f) => f == isIsIsEven
var isIsIsIsIsEven = (f) => f == isIsIsIsEven
var isIsIsIsIsIsEven = (f) => f == isIsIsIsIsEven
var isIsIsIsIsIsIsEven = (f) => f == isIsIsIsIsIsEven

module.exports = {
  isOdd: isOdd,
  isIsOdd: isIsOdd,
  isIsIsOdd: isIsIsOdd,
  isIsIsIsOdd: isIsIsIsOdd,
  isIsIsIsIsOdd: isIsIsIsIsOdd,
  isIsIsIsIsIsOdd: isIsIsIsIsIsOdd,
  isIsIsIsIsIsIsOdd: isIsIsIsIsIsIsOdd,

  isEven: isEven,
  isIsEven: isIsEven,
  isIsIsEven: isIsIsEven,
  isIsIsIsEven: isIsIsIsEven,
  isIsIsIsIsEven: isIsIsIsIsEven,
  isIsIsIsIsIsEven: isIsIsIsIsIsEven,
  isIsIsIsIsIsIsEven: isIsIsIsIsIsIsEven
}