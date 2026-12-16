// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useEffect } from 'react';

import { PluginPayload, speraxOS } from '@/client';

export const useOnStandalonePluginInit = <T = any>(
  callback: (payload: PluginPayload<T>) => void,
) => {
  useEffect(() => {
    speraxOS.getPluginPayload().then((e) => {
      if (!e) return;

      callback(e);
    });
  }, []);
};

