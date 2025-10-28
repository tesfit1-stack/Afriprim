import '../styles/globals.css';
import { I18nProvider } from '../components/i18n';

export default function App({ Component, pageProps }) {
  return (
    <I18nProvider>
      <Component {...pageProps} />
    </I18nProvider>
  );
}
