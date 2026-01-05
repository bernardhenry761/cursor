import { PropsWithChildren, useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';

import { queryClient } from '@/lib/queryClient';
import { useAppStore } from '@/state/appStore';
import { getOrCreateDeviceId } from '@/lib/storage';

export function AppProviders({ children }: PropsWithChildren) {
  const hydrate = useAppStore((s) => s.hydrate);

  useEffect(() => {
    // Fire-and-forget hydration + device id creation.
    hydrate();
    void getOrCreateDeviceId();
  }, [hydrate]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

