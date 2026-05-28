export type DelimiterPreset =
  | 'newline'
  | 'comma'
  | 'cnComma'
  | 'semicolon'
  | 'pipe'
  | 'tab'
  | 'custom';

export interface DelimiterOption {
  key: DelimiterPreset;
  label: string;
  helper: string;
  value: string;
}

export const delimiterOptions: DelimiterOption[] = [
  {
    key: 'newline',
    label: '换行',
    helper: '每行一个词',
    value: '\n',
  },
  {
    key: 'comma',
    label: '英文逗号',
    helper: ',',
    value: ',',
  },
  {
    key: 'cnComma',
    label: '中文逗号',
    helper: '，',
    value: '，',
  },
  {
    key: 'semicolon',
    label: '英文分号',
    helper: ';',
    value: ';',
  },
  {
    key: 'pipe',
    label: '竖线',
    helper: '|',
    value: '|',
  },
  {
    key: 'tab',
    label: '制表符',
    helper: '\\t',
    value: '\t',
  },
  {
    key: 'custom',
    label: '自定义',
    helper: '支持 \\n / \\t',
    value: '',
  },
];

/**
 * 将用户输入的转义文本还原成真正的分隔符字符。
 * 例如输入 "\\n" 时，返回真正的换行符。
 */
export function decodeEscapedDelimiter(rawDelimiter: string): string {
  if (rawDelimiter === '') {
    throw new Error('自定义分隔符不能为空。');
  }

  return rawDelimiter
    .replace(/\\r/g, '\r')
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t');
}

/**
 * 根据界面上选中的分隔符模式，计算实际参与拆分的字符。
 */
export function resolveDelimiter(
  preset: DelimiterPreset,
  customDelimiter: string,
): string {
  if (preset === 'custom') {
    return decodeEscapedDelimiter(customDelimiter);
  }

  const matchedOption = delimiterOptions.find((option) => option.key === preset);

  if (!matchedOption) {
    throw new Error('未知的分隔符类型。');
  }

  return matchedOption.value;
}

/**
 * 用于界面展示当前分隔符说明，避免输出区只显示抽象代码。
 */
export function getDelimiterLabel(
  preset: DelimiterPreset,
  customDelimiter: string,
): string {
  if (preset === 'custom') {
    return customDelimiter || '自定义';
  }

  return (
    delimiterOptions.find((option) => option.key === preset)?.label ?? '未知分隔符'
  );
}
