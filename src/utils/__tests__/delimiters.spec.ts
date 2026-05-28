import {
  decodeEscapedDelimiter,
  getDelimiterLabel,
  resolveDelimiter,
} from '../delimiters';

describe('delimiters', () => {
  it('decodes escaped newline and tab characters', () => {
    expect(decodeEscapedDelimiter('\\n\\t')).toBe('\n\t');
  });

  it('throws when custom delimiter is empty', () => {
    expect(() => decodeEscapedDelimiter('')).toThrow('自定义分隔符不能为空。');
  });

  it('resolves preset delimiters', () => {
    expect(resolveDelimiter('comma', '')).toBe(',');
    expect(resolveDelimiter('tab', '')).toBe('\t');
  });

  it('resolves custom delimiters through escape decoding', () => {
    expect(resolveDelimiter('custom', '\\n')).toBe('\n');
  });

  it('throws when an unknown delimiter preset is forced in', () => {
    expect(() =>
      resolveDelimiter('unexpected' as never, ''),
    ).toThrow('未知的分隔符类型。');
  });

  it('returns readable labels for preset and custom values', () => {
    expect(getDelimiterLabel('newline', '')).toBe('换行');
    expect(getDelimiterLabel('custom', '\\n')).toBe('\\n');
  });
});
