import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const Accordion = ({ children }) => {
  return <div className="divide-y divide-[#2A2A2A] border-t border-b border-[#2A2A2A]">{children}</div>;
};

export const AccordionItem = ({ title, children, dataTestId }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="py-4" data-testid={dataTestId}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left font-heading text-lg font-semibold text-white transition-all hover:text-[#0055FF] py-2"
        data-testid={`${dataTestId}-trigger`}
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[#A3A3A3] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-250 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0 overflow-hidden'}`}
      >
        <div className="overflow-hidden text-[#A3A3A3] font-body text-base leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};
