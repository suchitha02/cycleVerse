import React from 'react';
import { Category } from '../../types';
import './CategoryList.css';

interface CategoryListProps {
  categories: Category[];
  selectedCategory: string;
  onCategorySelect: (categoryId: string) => void;
}

const CategoryList: React.FC<CategoryListProps> = ({
  categories,
  selectedCategory,
  onCategorySelect
}) => {
  const getCategoryIcon = (categoryName: string) => {
    const icons: Record<string, string> = {
      frame: '🚲',
      wheels: '⚙️',
      tyres: '⭕',
      handlebars: '🎯',
      saddle: '🪑',
      brakes: '🛑',
      accessories: '🔧'
    };
    return icons[categoryName] || '📦';
  };

  return (
    <div className="category-list">
      {categories.map((category) => (
        <button
          key={category._id}
          className={`category-item ${
            selectedCategory === category._id ? 'active' : ''
          }`}
          onClick={() => onCategorySelect(category._id)}
        >
          <span className="category-icon">
            {getCategoryIcon(category.name)}
          </span>
          <div className="category-info">
            <span className="category-name">{category.displayName}</span>
            <span className="category-count">
              {category.partCount} part{category.partCount !== 1 ? 's' : ''}
            </span>
          </div>
        </button>
      ))}
      
      {categories.length === 0 && (
        <div className="empty-categories">
          <span className="empty-icon">📦</span>
          <p>No categories available</p>
        </div>
      )}
    </div>
  );
};

export default CategoryList;