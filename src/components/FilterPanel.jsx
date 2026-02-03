
import React from 'react';
import { useFilters } from '@/context/FilterContext';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { categories as categoryData } from '@/data/categories';

const FilterPanel = () => {
  const { filters, toggleArrayFilter, updateFilter, clearFilters, hasActiveFilters } = useFilters();

  // Combined styles/materials for simplified view
  const styles = ['Delicate', 'Statement', 'Layering', 'Boho', 'Minimalist'];

  return (
    <div className="space-y-8 animate-fade-in bg-white p-6 rounded-xl border border-cece-border/50 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-cece-border pb-4">
        <h2 className="font-bodoni text-xl text-cece-black">Filter</h2>
        {hasActiveFilters() && (
          <Button
            variant="link"
            size="sm"
            onClick={clearFilters}
            className="text-cece-deep-aqua hover:text-cece-black text-xs font-medium p-0 h-auto"
          >
            Reset
          </Button>
        )}
      </div>

      {/* Categories */}
      <div className="space-y-4 pt-2">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-cece-gray">Category</h3>
        <div className="space-y-2">
          {categoryData.map((category) => (
            <div key={category.id} className="flex items-center space-x-3 group">
              <Checkbox
                id={`cat-${category.name}`}
                checked={filters.categories.includes(category.name)}
                onCheckedChange={() => toggleArrayFilter('categories', category.name)}
                className="data-[state=checked]:bg-cece-deep-aqua data-[state=checked]:border-cece-deep-aqua w-4 h-4 rounded-sm"
              />
              <Label
                htmlFor={`cat-${category.name}`}
                className="text-sm text-cece-black cursor-pointer group-hover:text-cece-deep-aqua transition-colors font-light"
              >
                {category.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4 pt-4 border-t border-cece-border">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-cece-gray">Price</h3>
        <div className="space-y-6">
          <Slider
            value={filters.priceRange}
            onValueChange={(value) => updateFilter('priceRange', value)}
            max={3000}
            step={50}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-cece-black font-medium">
            <span className="bg-cece-ivory px-2 py-1 rounded text-xs">${filters.priceRange[0]}</span>
            <span className="bg-cece-ivory px-2 py-1 rounded text-xs">${filters.priceRange[1]}+</span>
          </div>
        </div>
      </div>

      {/* Style */}
      <div className="space-y-4 pt-4 border-t border-cece-border">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-cece-gray">Style</h3>
        <div className="flex flex-wrap gap-2">
          {styles.map((item) => {
            // Mapping style to 'materials' context array as per strategy to reuse existing context
            const isSelected = filters.materials.includes(item);
            return (
              <button
                key={item}
                onClick={() => toggleArrayFilter('materials', item)}
                className={`
                  px-3 py-1.5 rounded-full text-xs transition-all border
                  ${isSelected 
                    ? 'bg-cece-black text-white border-cece-black shadow-md' 
                    : 'bg-white text-cece-gray border-cece-border hover:border-cece-deep-aqua hover:text-cece-deep-aqua'
                  }
                `}
              >
                {item}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
