import {
  convertTraditionalToSimplified,
  normalizeInputText,
} from '../chineseConversion';

describe('convertTraditionalToSimplified', () => {
  it('converts traditional chinese text into simplified chinese', () => {
    expect(convertTraditionalToSimplified('學習漢語與蘋果手機殼')).toBe(
      '学习汉语与苹果手机壳',
    );
  });
});

describe('normalizeInputText', () => {
  it('returns the original text when conversion is disabled', () => {
    expect(normalizeInputText('學習漢語', false)).toBe('學習漢語');
  });

  it('converts the text before processing when conversion is enabled', () => {
    expect(normalizeInputText('學習漢語', true)).toBe('学习汉语');
  });
});
