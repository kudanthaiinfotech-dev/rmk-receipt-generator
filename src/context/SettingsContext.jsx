import { createContext, useCallback, useEffect, useState } from 'react';
import { getSettings, updateSettings } from '../services/settingsService';
import { useAuth } from '../hooks/useAuth';

export const DEFAULT_SETTINGS = {
  businessName: 'RMK Cars and Bikes',
  ownerName: 'Prop R Krishnaprabhu MBA',
  tagline: 'Pre-Owned Cars & Two-Wheelers | Buy • Sell • Exchange',
  address: 'Kumbakonam, Tamil Nadu',
  phone: '+91 88076 71489',
  email: 'rmkcarsandbikes@gmail.com',
  website: 'rmkcarsandbikes.in',
  instagram: '@rmkcarsandbikes',
  youtube: 'RMK Cars and Bikes',
  receiptTitle: 'VEHICLE BUYING & SELLING RECEIPT',
  declarationText:
    'I/We hereby declare that the above vehicle is free from all encumbrances, legal dues, finance, and theft. All the details provided above are true to the best of my/our knowledge. This receipt is issued as a proof of transaction between the buyer and seller.',
  footerText: 'Thank you for choosing RMK Cars and Bikes',
  logoUrl: '',
  signatureUrl: '',
  signaturePublicId: '',
};

export const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const { admin } = useAuth();
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(false);

  const refreshSettings = useCallback(async () => {
    if (!admin) {
      setSettings(DEFAULT_SETTINGS);
      return;
    }
    setLoading(true);
    try {
      const data = await getSettings();
      if (data?.settings) {
        setSettings({ ...DEFAULT_SETTINGS, ...data.settings });
      }
    } catch {
      // Keep default settings if fetch fails
    } finally {
      setLoading(false);
    }
  }, [admin]);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  const saveSettings = async (payload) => {
    const data = await updateSettings(payload);
    if (data?.settings) {
      setSettings({ ...DEFAULT_SETTINGS, ...data.settings });
    }
    return data;
  };

  return (
    <SettingsContext.Provider value={{ settings, loading, refreshSettings, saveSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};
