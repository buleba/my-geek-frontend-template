module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    // 'plugin:vue/vue3-essential', // Vue 用这个
    'plugin:react/recommended', // React 用这个
    'plugin:react/jsx-runtime',
    'prettier'
  ],
  plugins: ['prettier'],
  rules: {
    'prettier/prettier': 'error'
  }
}