import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

const LuxurySelect = ({ options, value, onChange, label, placeholder = 'Select an option' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find(opt => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative group w-full" ref={containerRef}>
      {label && (
        <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-2 block transition-colors group-focus-within:text-luxury-gold">
          {label}
        </label>
      )}
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-gray-50/50 border rounded-2xl px-5 py-4 flex items-center justify-between outline-none transition-all duration-300 hover:bg-white hover:border-luxury-gold/20 ${
          isOpen ? 'bg-white border-luxury-gold ring-4 ring-luxury-gold/5 shadow-lg shadow-luxury-gold/5' : 'border-transparent'
        }`}
      >
        <span className={`text-sm font-bold uppercase tracking-widest ${selectedOption ? 'text-luxury-black' : 'text-gray-400'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <ChevronDown size={18} className={`${isOpen ? 'text-luxury-gold' : 'text-gray-400'}`} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute z-[100] w-full mt-3 bg-white rounded-[1.5rem] shadow-2xl border border-gray-100 overflow-hidden py-2"
          >
            <div className="max-h-60 overflow-y-auto luxury-scroll">
              {options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`w-full px-6 py-4 flex items-center justify-between group/opt transition-all duration-200 ${
                      isSelected ? 'bg-luxury-gold/5 text-luxury-gold' : 'text-gray-500 hover:bg-luxury-gold/5 hover:text-luxury-gold'
                    }`}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-[2px] transition-transform duration-200 group-hover/opt:translate-x-1">
                      {option.label}
                    </span>
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 bg-luxury-gold rounded-full flex items-center justify-center shadow-lg shadow-luxury-gold/20"
                      >
                        <Check size={12} className="text-white" strokeWidth={3} />
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LuxurySelect;
