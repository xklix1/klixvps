import { useToast } from '@/components/ui/Toast';

/**
 * Copy text to clipboard with toast notification
 */
export function useCopyToClipboard() {
  const { toast } = useToast();

  return useCallback(async (text: string, label = 'النص') => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        type: 'success',
        title: 'تم النسخ',
        message: 'تم نسخ ' + label + ' إلى الحافظة',
      });
      return true;
    } catch {
      toast({
        type: 'error',
        title: 'فشل النسخ',
        message: 'يرجى النسخ يدوياً',
      });
      return false;
    }
  }, [toast]);
}

import { useCallback } from 'react';