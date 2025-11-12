import React from 'react';
import { Part } from '../../types';
import PartCard from '../PartCard';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import './PartsList.css';

interface PartsListProps {
  parts: Part[];
  onPartSelect: (part: Part) => void;
  loading?: boolean;
  emptyMessage?: string;
}

const PartsList: React.FC<PartsListProps> = ({
  parts,
  onPartSelect,
  loading = false,
  emptyMessage = 'No parts available'
}) => {
  if (loading) {
    return (
      <div className="parts-list-loading">
        <LoadingSpinner message="Loading parts..." />
      </div>
    );
  }

  if (parts.length === 0) {
    return (
      <div className="parts-list-empty">
        <div className="empty-icon">📦</div>
        <h3>No Parts Found</h3>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="parts-list">
      <div className="parts-grid">
        {parts.map((part) => (
          <PartCard
            key={part._id}
            part={part}
            onSelect={() => onPartSelect(part)}
          />
        ))}
      </div>
    </div>
  );
};

export default PartsList;