import "../styles/globals.css";
import type { AppProps } from "next/app";
import WhatsAppFloatingButton from "../components/WhatsAppFloatingButton";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <WhatsAppFloatingButton />
    </>
  );
}

export default MyApp;