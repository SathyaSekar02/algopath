export function bubbleSortSteps(input) {
  const a = [...input], steps = [{ array: [...a], comparing: [], message: "Starting Bubble Sort." }];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      steps.push({ array: [...a], comparing: [j, j + 1], message: `Compare ${a[j]} and ${a[j + 1]}.` });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({ array: [...a], comparing: [j, j + 1], message: "They are out of order, so swap them." });
      }
    }
  }
  steps.push({ array: [...a], comparing: [], message: "Array is sorted." });
  return steps;
}

export function selectionSortSteps(input) {
  const a = [...input], steps = [{ array: [...a], comparing: [], message: "Starting Selection Sort." }];
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      steps.push({ array: [...a], comparing: [min, j], message: `Compare current minimum ${a[min]} with ${a[j]}.` });
      if (a[j] < a[min]) min = j;
    }
    if (min !== i) {
      [a[i], a[min]] = [a[min], a[i]];
      steps.push({ array: [...a], comparing: [i, min], message: `Place ${a[i]} in the sorted position.` });
    }
  }
  steps.push({ array: [...a], comparing: [], message: "Array is sorted." });
  return steps;
}

export function linearSearchSteps(input, target) {
  const steps = [{ array: [...input], comparing: [], message: `Search for ${target}.` }];
  for (let i = 0; i < input.length; i++) {
    steps.push({ array: [...input], comparing: [i], message: `Check index ${i}: ${input[i]}.` });
    if (input[i] === target) {
      steps.push({ array: [...input], comparing: [i], found: i, message: `Target found at index ${i}.` });
      return steps;
    }
  }
  steps.push({ array: [...input], comparing: [], found: -1, message: "Target was not found." });
  return steps;
}

export function binarySearchSteps(input, target) {
  const a = [...input].sort((x, y) => x - y);
  const steps = [{ array: [...a], low: 0, high: a.length - 1, mid: -1, comparing: [], message: "Binary Search requires sorted data." }];
  let low = 0, high = a.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    steps.push({ array: [...a], low, high, mid, comparing: [mid], message: `Middle value is ${a[mid]}.` });
    if (a[mid] === target) {
      steps.push({ array: [...a], low, high, mid, comparing: [mid], found: mid, message: `Target found at index ${mid}.` });
      return steps;
    }
    if (a[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  steps.push({ array: [...a], low, high, mid: -1, comparing: [], found: -1, message: "Target was not found." });
  return steps;
}
