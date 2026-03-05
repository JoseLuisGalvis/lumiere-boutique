// src/hooks/useToast.js

import { useState, useCallback } from "react";

export const useToast = () => {
  const [toast, setToast]   = useState(null);
  const showToast  = useCallback((msg) => setToast(msg),  []);
  const clearToast = useCallback(()    => setToast(null), []);
  return { toast, showToast, clearToast };
};