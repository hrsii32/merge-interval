/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
    if (!ranges || ranges.length === 0) return [];
  
    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [ranges[0]];
  
    for (let i = 1; i < ranges.length; i++) {
      const prev = merged[merged.length - 1];
      const current = ranges[i];
  
      if (current[0] - prev[1] <= threshold) {
        prev[1] = Math.max(prev[1], current[1]);
      } else {
        merged.push(current);
      }
    }
  
    return merged;
  };
  
  module.exports = { mergeTimeRanges };
  