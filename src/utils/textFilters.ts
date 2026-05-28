export type RemovalReason = 'contained' | 'duplicate';

export interface FilterLogEntry {
  removedTerm: string;
  matchedTerm: string;
  reason: RemovalReason;
  description: string;
}

export interface FilterResult<TSummary> {
  outputTerms: string[];
  logs: FilterLogEntry[];
  summary: TSummary;
}

export interface SingleGroupSummary {
  inputCount: number;
  uniqueCount: number;
  keptCount: number;
  removedCount: number;
  duplicateCount: number;
  containedCount: number;
}

export interface CrossGroupSummary {
  sourceCount: number;
  sourceUniqueCount: number;
  targetCount: number;
  targetUniqueCount: number;
  keptCount: number;
  removedCount: number;
  duplicateCount: number;
  matchedCount: number;
}

interface IndexedLogEntry extends FilterLogEntry {
  order: number;
}

interface UniqueTermCollection {
  uniqueTerms: string[];
  firstIndexes: Map<string, number>;
  duplicateLogs: IndexedLogEntry[];
}

/**
 * 按指定分隔符拆分输入文本，并统一做 trim 与空值过滤。
 * 这样业务层只需要处理“有效词条数组”。
 */
export function splitTerms(text: string, delimiter: string): string[] {
  if (delimiter === '') {
    throw new Error('分隔符不能为空。');
  }

  return text
    .split(delimiter)
    .map((term) => term.trim())
    .filter((term) => term.length > 0);
}

/**
 * 将结果数组重新拼接回文本，便于直接放回页面文本框中复制。
 */
export function formatTermsForOutput(terms: string[], delimiter: string): string {
  if (delimiter === '') {
    throw new Error('分隔符不能为空。');
  }

  return terms.join(delimiter);
}

/**
 * 对单组词条做“内部包含去除”。
 * 如果一个词包含了同组中的另一个词，则这个更长的词会被移除。
 * 同时会自动去掉重复项，并保留首个出现的原始顺序。
 */
export function filterContainedTerms(
  terms: string[],
): FilterResult<SingleGroupSummary> {
  const { uniqueTerms, firstIndexes, duplicateLogs } = collectUniqueTerms(terms);
  const containedLogs: IndexedLogEntry[] = [];
  const outputTerms: string[] = [];

  for (const term of uniqueTerms) {
    const matchedTerm = findBestMatch(term, uniqueTerms, false);

    if (matchedTerm) {
      containedLogs.push({
        removedTerm: term,
        matchedTerm,
        reason: 'contained',
        description: `已移除“${term}”，因为它包含同组中的“${matchedTerm}”。`,
        order: firstIndexes.get(term) ?? 0,
      });
      continue;
    }

    outputTerms.push(term);
  }

  const logs = sortLogs([...duplicateLogs, ...containedLogs]);

  return {
    outputTerms,
    logs,
    summary: {
      inputCount: terms.length,
      uniqueCount: uniqueTerms.length,
      keptCount: outputTerms.length,
      removedCount: logs.length,
      duplicateCount: duplicateLogs.length,
      containedCount: containedLogs.length,
    },
  };
}

/**
 * 用第一组词条作为参考，将第二组中“包含第一组词条”的元素移除。
 * 例如第一组存在“苹果”，第二组中的“苹果手机”就会被移除。
 */
export function filterTermsContainedBySource(
  sourceTerms: string[],
  targetTerms: string[],
): FilterResult<CrossGroupSummary> {
  const sourceUniqueTerms = collectUniqueTerms(sourceTerms).uniqueTerms;
  const {
    uniqueTerms: uniqueTargetTerms,
    firstIndexes,
    duplicateLogs,
  } = collectUniqueTerms(targetTerms);
  const matchedLogs: IndexedLogEntry[] = [];
  const outputTerms: string[] = [];

  for (const term of uniqueTargetTerms) {
    const matchedTerm = findBestMatch(term, sourceUniqueTerms, true);

    if (matchedTerm) {
      matchedLogs.push({
        removedTerm: term,
        matchedTerm,
        reason: 'contained',
        description: `已移除“${term}”，因为它命中了第一组中的“${matchedTerm}”。`,
        order: firstIndexes.get(term) ?? 0,
      });
      continue;
    }

    outputTerms.push(term);
  }

  const logs = sortLogs([...duplicateLogs, ...matchedLogs]);

  return {
    outputTerms,
    logs,
    summary: {
      sourceCount: sourceTerms.length,
      sourceUniqueCount: sourceUniqueTerms.length,
      targetCount: targetTerms.length,
      targetUniqueCount: uniqueTargetTerms.length,
      keptCount: outputTerms.length,
      removedCount: logs.length,
      duplicateCount: duplicateLogs.length,
      matchedCount: matchedLogs.length,
    },
  };
}

function collectUniqueTerms(terms: string[]): UniqueTermCollection {
  const firstIndexes = new Map<string, number>();
  const uniqueTerms: string[] = [];
  const duplicateLogs: IndexedLogEntry[] = [];

  terms.forEach((term, index) => {
    if (firstIndexes.has(term)) {
      duplicateLogs.push({
        removedTerm: term,
        matchedTerm: term,
        reason: 'duplicate',
        description: `已移除重复项“${term}”，保留首次出现的同名词条。`,
        order: index,
      });
      return;
    }

    firstIndexes.set(term, index);
    uniqueTerms.push(term);
  });

  return {
    uniqueTerms,
    firstIndexes,
    duplicateLogs,
  };
}

/**
 * 如果同一个候选词同时命中多个参考词，则优先返回“最长命中词”。
 * 这样日志里的原因更具体，例如“苹果手机壳”会优先标记命中了“苹果手机”。
 */
function findBestMatch(
  candidate: string,
  references: string[],
  allowExactMatch: boolean,
): string | null {
  let bestMatch: string | null = null;

  for (const reference of references) {
    if (!allowExactMatch && candidate === reference) {
      continue;
    }

    if (!candidate.includes(reference)) {
      continue;
    }

    if (!bestMatch || reference.length > bestMatch.length) {
      bestMatch = reference;
    }
  }

  return bestMatch;
}

function sortLogs(logs: IndexedLogEntry[]): FilterLogEntry[] {
  return [...logs]
    .sort((left, right) => left.order - right.order)
    .map(({ order: _order, ...log }) => log);
}
