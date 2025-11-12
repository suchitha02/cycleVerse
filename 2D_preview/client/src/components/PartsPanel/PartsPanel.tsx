import React, { useState } from 'react';
import { Category, Part } from '../../types';
import CategoryList from '../CategoryList';
import PartsList from '../PartsList';
import SearchBar from '../SearchBar';
import './PartsPanel.css';

interface PartsPanelProps {
  categories: Category[];
  parts: Part[];
  selectedCategory: string;
  onCategorySelect: (categoryId: string) => void;
  onPartSelect: (part: Part) => void;
  loading?: boolean;
}

const PartsPanel: React.FC<PartsPanelProps> = ({
  categories,
  parts,
  selectedCategory,
  onCategorySelect,
  onPartSelect,
  loading = false
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'weight'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Filter parts based on search term
  const filteredParts = parts.filter(part =>
    part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    Object.values(part.specifications).some(spec =>
      spec.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Sort parts
  const sortedParts = [...filteredParts].sort((a, b) => {
    let aValue: string | number;
    let bValue: string | number;

    switch (sortBy) {
      case 'price':
        aValue = a.price;
        bValue = b.price;
        break;
      case 'weight':
        aValue = a.weight;
        bValue = b.weight;
        break;
      default:
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
    }

    if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
  };

  const handleSortChange = (field: 'name' | 'price' | 'weight') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const selectedCategoryData = categories.find(cat => cat._id === selectedCategory);

  return (
    <div className="parts-panel">
      <div className="parts-panel-header">
        <h2>Parts Catalog</h2>
        <p>Select parts to build your bike</p>
      </div>

      <div className="parts-panel-content">
        <div className="categories-section">
          <h3>Categories</h3>
          <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            onCategorySelect={onCategorySelect}
          />
        </div>

        <div className="parts-section">
          <div className="parts-header">
            <div className="category-info">
              <h3>
                {selectedCategoryData?.displayName || 'All Parts'}
                <span className="parts-count">({sortedParts.length})</span>
              </h3>
              {selectedCategoryData?.description && (
                <p className="category-description">
                  {selectedCategoryData.description}
                </p>
              )}
            </div>

            <SearchBar
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search parts..."
            />

            <div className="sort-controls">
              <label htmlFor="sort-select">Sort by:</label>
              <div className="sort-buttons">
                <button
                  className={`sort-button ${sortBy === 'name' ? 'active' : ''}`}
                  onClick={() => handleSortChange('name')}
                >
                  Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                </button>
                <button
                  className={`sort-button ${sortBy === 'price' ? 'active' : ''}`}
                  onClick={() => handleSortChange('price')}
                >
                  Price {sortBy === 'price' && (sortOrder === 'asc' ? '↑' : '↓')}
                </button>
                <button
                  className={`sort-button ${sortBy === 'weight' ? 'active' : ''}`}
                  onClick={() => handleSortChange('weight')}
                >
                  Weight {sortBy === 'weight' && (sortOrder === 'asc' ? '↑' : '↓')}
                </button>
              </div>
            </div>
          </div>

          <PartsList
            parts={sortedParts}
            onPartSelect={onPartSelect}
            loading={loading}
            emptyMessage={
              searchTerm
                ? `No parts found matching "${searchTerm}"`
                : selectedCategoryData
                ? `No parts available in ${selectedCategoryData.displayName}`
                : 'No parts available'
            }
          />
        </div>
      </div>
    </div>
  );
};

export default PartsPanel;