export const DEFAULT_ARRAY = [3, 8, 12, 17, 23, 31, 38, 42, 56];
export const DEFAULT_TARGET = 31;

export const PRESET_ARRAYS = [
  { label: 'Default (9)', array: [3, 8, 12, 17, 23, 31, 38, 42, 56], target: 31 },
  { label: 'Sorted (7)', array: [2, 7, 11, 18, 25, 34, 49], target: 25 },
  { label: 'Duplicates', array: [4, 10, 10, 15, 22, 22, 40], target: 22 },
  { label: 'Not Found', array: [5, 12, 19, 27, 33, 45], target: 20 },
];

/**
 * Parses a comma-separated or JSON array string into a sorted number array.
 */
export function parseArrayInput(raw) {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { error: 'Please enter at least one number.' };
  }

  let parts;
  if (trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (!Array.isArray(parsed)) {
        return { error: 'JSON input must be an array of numbers.' };
      }
      parts = parsed;
    } catch {
      return { error: 'Invalid JSON array syntax.' };
    }
  } else {
    parts = trimmed
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== '');
  }

  if (parts.length === 0) {
    return { error: 'Array cannot be empty.' };
  }
  if (parts.length > 15) {
    return { error: 'Please use at most 15 elements for clear visualization.' };
  }

  const nums = parts.map(Number);
  if (nums.some((n) => Number.isNaN(n) || !Number.isFinite(n))) {
    return { error: 'All elements must be valid numbers.' };
  }

  for (let i = 1; i < nums.length; i += 1) {
    if (nums[i] < nums[i - 1]) {
      return { error: 'Binary Search requires the array to be sorted in ascending order.' };
    }
  }

  return { array: nums, error: null };
}

/**
 * Computes the exact Binary Search iterations for any sorted array and target.
 */
export function computeBinarySearchSteps(array, target) {
  const steps = [];
  let low = 0;
  let high = array.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const value = array[mid];
    if (value === target) {
      steps.push({
        step: steps.length + 1,
        low,
        high,
        mid,
        value,
        found: true,
        note: `${value} == ${target}, target found`,
      });
      break;
    } else if (value < target) {
      steps.push({
        step: steps.length + 1,
        low,
        high,
        mid,
        value,
        found: false,
        note: `${value} < ${target}, move low to ${mid + 1}`,
      });
      low = mid + 1;
    } else {
      steps.push({
        step: steps.length + 1,
        low,
        high,
        mid,
        value,
        found: false,
        note: `${value} > ${target}, move high to ${mid - 1}`,
      });
      high = mid - 1;
    }
  }

  return steps;
}
