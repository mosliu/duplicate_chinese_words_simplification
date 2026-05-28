import OpenCC from 'opencc-js/t2cn';

// 使用通用繁体到大陆简体的转换方向，避免界面层重复创建转换器实例。
const traditionalToSimplifiedConverter = OpenCC.Converter({
  from: 't',
  to: 'cn',
});

export function convertTraditionalToSimplified(text: string): string {
  return traditionalToSimplifiedConverter(text);
}

export function normalizeInputText(
  text: string,
  shouldConvertTraditional: boolean,
): string {
  if (!shouldConvertTraditional) {
    return text;
  }

  return convertTraditionalToSimplified(text);
}
