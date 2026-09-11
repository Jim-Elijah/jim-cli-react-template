/** @type {import('lint-staged').Configuration} */
export default {
  '*.{js,jsx,ts,tsx}': ['eslint --fix', 'prettier --write'],
  '*.{css,scss}': ['stylelint --fix --allow-empty-input', 'prettier --write'],
  '*.md': ['prettier --write', 'markdownlint-cli2'],
  '*.{html,json,yml,yaml}': ['prettier --write'],
};
