import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  // Disable body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 bg-bauhaus-black/60 transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Dialog Box */}
      <div className="relative w-full max-w-lg bg-bauhaus-white border-4 border-bauhaus-black shadow-hard-lg rounded-none z-10 animate-in fade-in slide-in-from-bottom-4 duration-200">
        
        {/* Header */}
        <div className="bg-bauhaus-black text-white px-6 py-4 flex items-center justify-between border-b-4 border-bauhaus-black">
          <h2 className="font-black uppercase tracking-wider text-lg">
            {title}
          </h2>
          <button 
            onClick={onClose}
            className="text-white hover:text-bauhaus-yellow transition-colors duration-150 focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};
