function deepCopy(value, seen = new WeakMap()) {
    // примитивы, функции
    if (value === null || typeof value !== "object") return value;
    if (typeof value === "function") return value;
  
    // защита от циклов
    if (seen.has(value)) return seen.get(value);
  
    // спец. типы
    if (value instanceof Date) return new Date(value);
    if (value instanceof RegExp) return new RegExp(value.source, value.flags);
  
    // Map
    if (value instanceof Map) {
      const copy = new Map();
      seen.set(value, copy);
      for (const [k, v] of value) {
        copy.set(deepCopy(k, seen), deepCopy(v, seen));
      }
      return copy;
    }
  
    // Set
    if (value instanceof Set) {
      const copy = new Set();
      seen.set(value, copy);
      for (const v of value) {
        copy.add(deepCopy(v, seen));
      }
      return copy;
    }
  
    // массив или обычный объект
    const copy = Array.isArray(value) ? [] : {};
    seen.set(value, copy);
    for (const key of Object.keys(value)) {
      copy[key] = deepCopy(value[key], seen);
    }
    return copy;
  }
  