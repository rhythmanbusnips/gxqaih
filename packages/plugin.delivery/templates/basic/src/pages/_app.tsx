// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ThemeProvider } from '@lobehub/ui';
import type { AppProps } from 'next/app';

import './global.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider themeMode={'auto'}>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

