
import React from 'react';
import { Category } from '../types';

interface Props {
  selected: Category;
  onSelect: (cat: Category) => void;
}

const CategoryFilter: React.FC<Props> = ({ selected, onSelect }) => {
  const categories = Object.values(Category);

  const getIcon = (cat: Category) => {
    switch(cat) {
      case Category.ALL: return 'fa-border-all';
      case Category.CAKES: return 'fa-cake-candles';
      case Category.PIZZA: return 'fa-pizza-slice';
      case Category.BURGERS: return 'fa-hamburger';
      case Category.COOKIES: return 'fa-cookie';
      case Category.JUICE: return 'fa-glass-water';
      case Category.FOOD: return 'fa-utensils';
      default: return 'fa-utensils';
    }
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-6 px-2 no-scrollbar">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`
            flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-2xl font-semibold transition-all btn-3d
            ${selected === cat 
              ? 'bg-[#cc0000] text-white btn-3d-red shadow-lg translate-y-[-2px]' 
              : 'bg-white text-slate-500 hover:text-slate-800 shadow-md border border-slate-100'
            }
          `}
        >
          <i className={`fa-solid ${getIcon(cat)} text-lg`}></i>
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
