import {
  filterContainedTerms,
  filterTermsContainedBySource,
  formatTermsForOutput,
  splitTerms,
} from '../textFilters';

describe('splitTerms', () => {
  it('splits, trims and removes empty terms', () => {
    expect(splitTerms(' 苹果 \n\n香蕉\n 西瓜 ', '\n')).toEqual([
      '苹果',
      '香蕉',
      '西瓜',
    ]);
  });

  it('throws when delimiter is empty', () => {
    expect(() => splitTerms('苹果', '')).toThrow('分隔符不能为空。');
  });
});

describe('formatTermsForOutput', () => {
  it('joins output terms with the original delimiter', () => {
    expect(formatTermsForOutput(['苹果', '香蕉'], '||')).toBe('苹果||香蕉');
  });

  it('throws when formatting without a delimiter', () => {
    expect(() => formatTermsForOutput(['苹果'], '')).toThrow('分隔符不能为空。');
  });
});

describe('filterContainedTerms', () => {
  it('removes contained terms and later duplicates while preserving order', () => {
    const result = filterContainedTerms([
      '苹果',
      '苹果手机',
      '苹果手机壳',
      '蓝牙耳机',
      '蓝牙',
      '苹果',
    ]);

    expect(result.outputTerms).toEqual(['苹果', '蓝牙']);
    expect(result.summary).toEqual({
      inputCount: 6,
      uniqueCount: 5,
      keptCount: 2,
      removedCount: 4,
      duplicateCount: 1,
      containedCount: 3,
    });
    expect(result.logs).toEqual([
      {
        removedTerm: '苹果手机',
        matchedTerm: '苹果',
        reason: 'contained',
        description: '已移除“苹果手机”，因为它包含同组中的“苹果”。',
      },
      {
        removedTerm: '苹果手机壳',
        matchedTerm: '苹果手机',
        reason: 'contained',
        description: '已移除“苹果手机壳”，因为它包含同组中的“苹果手机”。',
      },
      {
        removedTerm: '蓝牙耳机',
        matchedTerm: '蓝牙',
        reason: 'contained',
        description: '已移除“蓝牙耳机”，因为它包含同组中的“蓝牙”。',
      },
      {
        removedTerm: '苹果',
        matchedTerm: '苹果',
        reason: 'duplicate',
        description: '已移除重复项“苹果”，保留首次出现的同名词条。',
      },
    ]);
  });

  it('returns empty result for blank input', () => {
    const result = filterContainedTerms([]);

    expect(result.outputTerms).toEqual([]);
    expect(result.logs).toEqual([]);
    expect(result.summary.keptCount).toBe(0);
  });
});

describe('filterTermsContainedBySource', () => {
  it('removes target terms that include source terms and target duplicates', () => {
    const result = filterTermsContainedBySource(
      ['苹果', '蓝牙', '苹果'],
      ['苹果手机', '充电器', '蓝牙耳机', '蓝牙耳机', '苹果'],
    );

    expect(result.outputTerms).toEqual(['充电器']);
    expect(result.summary).toEqual({
      sourceCount: 3,
      sourceUniqueCount: 2,
      targetCount: 5,
      targetUniqueCount: 4,
      keptCount: 1,
      removedCount: 4,
      duplicateCount: 1,
      matchedCount: 3,
    });
    expect(result.logs).toEqual([
      {
        removedTerm: '苹果手机',
        matchedTerm: '苹果',
        reason: 'contained',
        description: '已移除“苹果手机”，因为它命中了第一组中的“苹果”。',
      },
      {
        removedTerm: '蓝牙耳机',
        matchedTerm: '蓝牙',
        reason: 'contained',
        description: '已移除“蓝牙耳机”，因为它命中了第一组中的“蓝牙”。',
      },
      {
        removedTerm: '蓝牙耳机',
        matchedTerm: '蓝牙耳机',
        reason: 'duplicate',
        description: '已移除重复项“蓝牙耳机”，保留首次出现的同名词条。',
      },
      {
        removedTerm: '苹果',
        matchedTerm: '苹果',
        reason: 'contained',
        description: '已移除“苹果”，因为它命中了第一组中的“苹果”。',
      },
    ]);
  });
});
