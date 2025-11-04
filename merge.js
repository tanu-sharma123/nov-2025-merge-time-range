/**
 * @param {Array<[number, number]>} ranges 
 * @param {number} threshold 
 * @returns {Array<[number, number]>} 
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) return [];

  // Sort the ranges by starting time
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const merged = [];

  let [currentStart, currentEnd] = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];

    // If overlapping or within threshold, merge them
    if (nextStart <= currentEnd || nextStart - currentEnd <= threshold) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      merged.push([currentStart, currentEnd]);
      [currentStart, currentEnd] = sorted[i];
    }
  }

  merged.push([currentStart, currentEnd]);
  return merged;
};

module.exports = { mergeTimeRanges };
