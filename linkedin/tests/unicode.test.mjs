import { test } from 'node:test';
import assert from 'node:assert/strict';
import { convert, normalize, addLines, getFormattingState, lastLetter, toggleList, nextListItem, fromMarkdown, looksLikeMarkdown } from '../unicode.js';

test('styles letters and digits, and comes back', () => {
  assert.equal(convert('Ab1', 'sans-bold'), '𝗔𝗯𝟭');
  assert.equal(normalize('𝗔𝗯𝟭 … ™'), 'Ab1 … ™');
  assert.equal(normalize(convert('h Zz 09', 'monospace')), 'h Zz 09');
});

test('accented letters are styled and restored as single characters', () => {
  const bold = convert('Été ça', 'sans-bold');
  assert.equal(bold, '𝗘\u0301𝘁𝗲\u0301 𝗰\u0327𝗮');
  assert.equal(normalize(bold), 'Été ça');
});

test('underline and strikethrough skip spaces and emoji, stack with bold, and clear', () => {
  assert.equal(addLines('a b', { isUnderline: true }), 'a\u0332 b\u0332');
  assert.equal(addLines('👩‍💻👍🏽', { isStrike: true }), '👩‍💻👍🏽');
  const both = addLines(convert('é1', 'sans-bold'), { isUnderline: true, isStrike: true });
  assert.deepEqual(getFormattingState(both), { isBold: true, isItalic: false, isScript: false, isUnderline: true, isStrike: true });
  assert.equal(normalize(both), 'é1');
});

test('the letter before the caret keeps its marks', () => {
  assert.equal(lastLetter('x a\u0332  '), 'a\u0332');
  assert.equal(lastLetter(''), '');
});

test('lists toggle on, off and between kinds', () => {
  assert.equal(toggleList('a\n\nb', false), '• a\n\n• b');
  assert.equal(toggleList('• a\n\n• b', false), 'a\n\nb');
  assert.equal(toggleList('• a\n• b', true), '1. a\n2. b');
});

test('Enter continues a list and leaves it on an empty item', () => {
  assert.equal(nextListItem('• a'), '• ');
  assert.equal(nextListItem('9. a'), '10. ');
  assert.equal(nextListItem('• '), '');
  assert.equal(nextListItem('plain'), null);
});

test('Markdown becomes styled text; lookalikes stay', () => {
  const style = (t, s) => `<${Object.keys(s).map(k => k[2]).join('')}:${t}>`;
  assert.equal(fromMarkdown('# Big **news**\n- **one** and *two*\n~~old~~ [site](https://a.b/c_d_e)', style), '<B:Big news>\n• <B:one> and <I:two>\n<S:old> site (https://a.b/c_d_e)');
  assert.equal(fromMarkdown('2 * 3 * 4 and snake_case_name', style), '2 * 3 * 4 and snake_case_name');
  assert.ok(looksLikeMarkdown('- item') && looksLikeMarkdown('a **b**') && !looksLikeMarkdown('plain • text'));
});
