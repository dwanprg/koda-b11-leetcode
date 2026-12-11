/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var filter = function (arr, fn) {
  const result = [];
  for (let x = 0; x < arr.length; x++) {
    if (fn(arr[x], x)) {
      result.push(arr[x]);
    }
  }
  return result;
};
