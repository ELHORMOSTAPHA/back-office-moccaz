import { usePage } from '@inertiajs/react';
import { useEffect, type ReactNode } from 'react';
import LayoutProvider from '@/context/useLayoutContext';

type PrelineWindow = Window & {
  HSStaticMethods?: {
    autoInit: () => void;
  };
};

const autoInitPreline = () => {
  (window as PrelineWindow).HSStaticMethods?.autoInit();
};

const ProvidersWrapper = ({ children }: { children: ReactNode }) => {
  const { url } = usePage();

  useEffect(() => {
    import('preline').then(() => {
      autoInitPreline();
    });
  }, []);

  useEffect(() => {
    autoInitPreline();
  }, [url]);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      autoInitPreline();
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return <LayoutProvider>{children}</LayoutProvider>;
};

export default ProvidersWrapper;
