const lintStagedConfig = {
  "*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}": ["prettier --write", "eslint"],
  "*.{css,scss}": ["stylelint --fix", "prettier --write"],
  "*.{json,jsonc,md,yml,yaml}": ["prettier --write"],
};

export default lintStagedConfig;
