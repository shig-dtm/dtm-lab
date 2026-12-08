/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ライトモード対応（フェーズ外対応）: 色はすべてCSS変数経由で解決し、
        // src/index.cssの:root（ライト）/.dark（ダーク）で実際の値を切り替える。
        // <alpha-value>を使うことでbg-cyan-accent/10のような透過度指定も機能する。
        cyan: {
          accent: 'rgb(var(--color-cyan-accent) / <alpha-value>)',
        },
        amber: {
          accent: 'rgb(var(--color-amber-accent) / <alpha-value>)',
        },
        surface: {
          950: 'rgb(var(--color-surface-950) / <alpha-value>)',
          900: 'rgb(var(--color-surface-900) / <alpha-value>)',
          800: 'rgb(var(--color-surface-800) / <alpha-value>)',
          700: 'rgb(var(--color-surface-700) / <alpha-value>)',
          600: 'rgb(var(--color-surface-600) / <alpha-value>)',
          500: 'rgb(var(--color-surface-500) / <alpha-value>)',
        },
        slate: {
          100: 'rgb(var(--color-slate-100) / <alpha-value>)',
          200: 'rgb(var(--color-slate-200) / <alpha-value>)',
          300: 'rgb(var(--color-slate-300) / <alpha-value>)',
          400: 'rgb(var(--color-slate-400) / <alpha-value>)',
          500: 'rgb(var(--color-slate-500) / <alpha-value>)',
          600: 'rgb(var(--color-slate-600) / <alpha-value>)',
          900: 'rgb(var(--color-slate-900) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['"M PLUS 1p"', '"Hiragino Sans"', '"Hiragino Kaku Gothic ProN"', '"Noto Sans JP"', 'Meiryo', 'sans-serif'],
        display: ['Heebo', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['SF Mono', 'Menlo', 'Consolas', 'monospace'],
      },
      // デザイン試作: 角をもう一段丸くして、参考サイトのやわらかいカードに近づける
      borderRadius: {
        lg: '0.875rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
      },
      fontWeight: {
        semibold: '700',
        bold: '800',
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
      },
    },
  },
  plugins: [],
};
