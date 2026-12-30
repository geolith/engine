export default {
  '*.{md,json,jsonc,yml,yaml}': (files) => {
    const formatted = files.filter((file) => !file.endsWith('CHANGELOG.md'));
    if (formatted.length === 0) return [];
    return `oxfmt --write --no-error-on-unmatched-pattern ${formatted.join(' ')}`;
  },
  '*.{js,mjs}': (files) => [
    `oxfmt --write --no-error-on-unmatched-pattern ${files.join(' ')}`,
    `oxlint ${files.join(' ')}`,
  ],
};
