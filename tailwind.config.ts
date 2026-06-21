import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        toss: {
          blue: '#3182F6',
          ink: '#191F28',
          gray: '#6B7684',
          lightgray: '#F2F4F6',
          border: '#E5E8EB',
          red: '#F04452',
          mint: '#00B894',
        },
      },
      fontFamily: {
        pretendard: [
          'Pretendard Variable',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
export default config
