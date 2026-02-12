import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  debounceMs?: number;
  autoFocus?: boolean;
  style?: React.CSSProperties;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Поиск товаров...',
  value: controlledValue,
  onChange,
  onFocus,
  onBlur,
  debounceMs = 250,
  autoFocus = false,
  style,
}) => {
  const [internalValue, setInternalValue] = useState(controlledValue ?? '');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const displayValue = controlledValue !== undefined ? controlledValue : internalValue;

  useEffect(() => {
    if (controlledValue !== undefined) {
      setInternalValue(controlledValue);
    }
  }, [controlledValue]);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  const debouncedOnChange = useCallback(
    (val: string) => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = setTimeout(() => onChange?.(val), debounceMs);
    },
    [onChange, debounceMs]
  );

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setInternalValue(v);
    debouncedOnChange(v);
  };

  const handleClear = () => {
    setInternalValue('');
    onChange?.('');
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    inputRef.current?.focus();
  };

  return (
    <div style={{ position: 'relative', width: '100%', ...style }}>
      <motion.div
        style={{
          display: 'flex',
          alignItems: 'center',
          width: '100%',
          background: 'var(--color-bg-input)',
          border: `1.5px solid ${isFocused ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
          borderRadius: 'var(--radius-md)',
          padding: '0 14px',
          gap: '10px',
          minHeight: '42px',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
          boxShadow: isFocused ? '0 0 0 3px rgba(108, 92, 231, 0.12)' : 'none',
        }}
        animate={{
          borderColor: isFocused ? 'var(--accent-primary)' : 'var(--glass-border)',
        }}
        transition={{ duration: 0.15 }}
      >
        <Search
          size={18}
          style={{
            flexShrink: 0,
            color: isFocused ? 'var(--accent-primary)' : 'var(--text-tertiary)',
            transition: 'color 0.2s ease',
          }}
          strokeWidth={1.8}
        />
        <input
          ref={inputRef}
          type="text"
          value={displayValue}
          onChange={handleChange}
          onFocus={() => { setIsFocused(true); onFocus?.(); }}
          onBlur={() => { setIsFocused(false); onBlur?.(); }}
          placeholder={placeholder}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary)',
            fontSize: '15px',
            fontFamily: 'inherit',
            fontWeight: 400,
            padding: '10px 0',
            width: '100%',
            caretColor: 'var(--accent-primary)',
          }}
        />
        <AnimatePresence>
          {displayValue && (
            <motion.button
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.12 }}
              onClick={handleClear}
              type="button"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--color-surface-hover)',
                border: 'none',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                cursor: 'pointer',
                padding: 0,
                flexShrink: 0,
                color: 'var(--text-secondary)',
              }}
            >
              <X size={12} />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default SearchBar;
