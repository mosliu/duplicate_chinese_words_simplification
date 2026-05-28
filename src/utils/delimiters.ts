/**
 * 输入文本固定按这些分隔符拆分：
 * 1. 换行符 \n
 * 2. 回车符 \r
 * 3. 竖线 |
 * 4. 中文逗号 ，
 */
export const DEFAULT_INPUT_DELIMITER_PATTERN = /[\n\r|，]+/;

/**
 * 页面上的说明文案统一复用这一份，避免各个组件各写各的。
 */
export const DEFAULT_DELIMITER_HINT = '\\n、\\r、|、，';

/**
 * 结果统一按换行输出，便于阅读和复制。
 */
export const DEFAULT_OUTPUT_DELIMITER = '\n';
