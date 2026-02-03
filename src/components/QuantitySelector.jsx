
import React from 'react';
import { Minus, Plus } from 'lucide-react';

const QuantitySelector = ({ quantity, onDecrease, onIncrease, min = 1, max = 99 }) => {
  return (
    <div className="flex items-center border border-cece-border rounded-lg overflow-hidden">
      <button
        onClick={onDecrease}
        disabled={quantity <= min}
        className="px-4 py-3 hover:bg-cece-ivory transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <Minus className="w-4 h-4 text-cece-gray" />
      </button>
      
      <div className="px-6 py-3 min-w-[60px] text-center font-medium text-cece-black border-x border-cece-border">
        {quantity}
      </div>
      
      <button
        onClick={onIncrease}
        disabled={quantity >= max}
        className="px-4 py-3 hover:bg-cece-ivory transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <Plus className="w-4 h-4 text-cece-gray" />
      </button>
    </div>
  );
};

export default QuantitySelector;
