
import React, { createContext, useContext, useState } from 'react';

const FilterContext = createContext();

export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within FilterProvider');
  }
  return context;
};

export const FilterProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    categories: [],
    colors: [],
    materials: [],
    priceRange: [0, 100],
  });

  const [sortBy, setSortBy] = useState('featured');

  const updateFilter = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const toggleArrayFilter = (filterType, value) => {
    setFilters(prev => {
      const currentValues = prev[filterType];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value];
      
      return {
        ...prev,
        [filterType]: newValues,
      };
    });
  };

  const clearFilters = () => {
    setFilters({
      categories: [],
      colors: [],
      materials: [],
      priceRange: [0, 100],
    });
  };

  const hasActiveFilters = () => {
    return (
      filters.categories.length > 0 ||
      filters.colors.length > 0 ||
      filters.materials.length > 0 ||
      filters.priceRange[0] > 0 ||
      filters.priceRange[1] < 100
    );
  };

  return (
    <FilterContext.Provider
      value={{
        filters,
        sortBy,
        setSortBy,
        updateFilter,
        toggleArrayFilter,
        clearFilters,
        hasActiveFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export default FilterContext;
