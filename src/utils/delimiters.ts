/**
 * 输入文本固定按这些分隔符拆分：
 * 1. 换行符 \n
 * 2. 回车符 \r
 * 3. 竖线 |
 * 4. 中文逗号 ，
 * 5. 半角逗号 ,
 */
export const DEFAULT_INPUT_DELIMITER_PATTERN = /[\n\r|,，]+/;

/**
 * 页面上的说明文案统一复用这一份，避免各个组件各写各的。
 */
export const DEFAULT_DELIMITER_HINT = '\\n、\\r、|、,、，';

/**
 * 输出分隔符支持在页面中切换，默认使用竖线。
 */
export const DEFAULT_OUTPUT_DELIMITER = '|';

export interface OutputDelimiterOption {
  label: string;
  value: string;
}

export const OUTPUT_DELIMITER_OPTIONS: OutputDelimiterOption[] = [
  {
    label: '竖线 |',
    value: '|',
  },
  {
    label: '换行 \\n',
    value: '\n',
  },
  {
    label: '中文逗号 ，',
    value: '，',
  },
  {
    label: '英文逗号 ,',
    value: ',',
  },
];
