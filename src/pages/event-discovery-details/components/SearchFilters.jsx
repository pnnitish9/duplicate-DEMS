import React, { useState } from 'react';

import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const SearchFilters = ({ onFiltersChange, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [priceRange, setPriceRange] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    { value: 'academic', label: 'Academic' },
    { value: 'cultural', label: 'Cultural' },
    { value: 'sports', label: 'Sports' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'seminar', label: 'Seminar' },
    { value: 'conference', label: 'Conference' },
    { value: 'social', label: 'Social' }
  ];

  const locationOptions = [
    { value: '', label: 'All Locations' },
    { value: 'main-auditorium', label: 'Main Auditorium' },
    { value: 'library-hall', label: 'Library Hall' },
    { value: 'sports-complex', label: 'Sports Complex' },
    { value: 'conference-room', label: 'Conference Room' },
    { value: 'outdoor-campus', label: 'Outdoor Campus' },
    { value: 'virtual', label: 'Virtual Event' }
  ];

  const priceOptions = [
    { value: '', label: 'Any Price' },
    { value: 'free', label: 'Free Events' },
    { value: '0-25', label: '$0 - $25' },
    { value: '25-50', label: '$25 - $50' },
    { value: '50-100', label: '$50 - $100' },
    { value: '100+', label: '$100+' }
  ];

  const popularTags = [
    'Networking', 'Career Development', 'Technology', 'Arts', 'Music',
    'Leadership', 'Innovation', 'Research', 'Community Service', 'Health & Wellness'
  ];

  const handleSearch = () => {
    const filters = {
      query: searchQuery,
      category: selectedCategory,
      location: selectedLocation,
      dateRange,
      priceRange,
      tags: selectedTags
    };
    onSearch(filters);
  };

  const handleTagToggle = (tag) => {
    setSelectedTags(prev => 
      prev?.includes(tag) 
        ? prev?.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedLocation('');
    setDateRange({ start: '', end: '' });
    setPriceRange('');
    setSelectedTags([]);
    onFiltersChange({});
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 elevation-subtle">
      {/* Main Search Bar */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search events, organizers, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full"
          />
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="default"
            onClick={handleSearch}
            iconName="Search"
            iconPosition="left"
            className="bg-primary hover:bg-primary/90"
          >
            Search
          </Button>
          
          <Button
            variant="outline"
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            iconName={isAdvancedOpen ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            Filters
          </Button>
        </div>
      </div>
      {/* Quick Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Select
          placeholder="Select category"
          options={categoryOptions}
          value={selectedCategory}
          onChange={setSelectedCategory}
        />
        
        <Select
          placeholder="Select location"
          options={locationOptions}
          value={selectedLocation}
          onChange={setSelectedLocation}
        />
        
        <Select
          placeholder="Price range"
          options={priceOptions}
          value={priceRange}
          onChange={setPriceRange}
        />
      </div>
      {/* Advanced Filters */}
      {isAdvancedOpen && (
        <div className="border-t border-border pt-6 space-y-6 fade-in-up">
          {/* Date Range */}
          <div>
            <h4 className="text-sm font-medium text-text-primary mb-3">Date Range</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                type="date"
                label="Start Date"
                value={dateRange?.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e?.target?.value }))}
              />
              <Input
                type="date"
                label="End Date"
                value={dateRange?.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e?.target?.value }))}
              />
            </div>
          </div>

          {/* Popular Tags */}
          <div>
            <h4 className="text-sm font-medium text-text-primary mb-3">Popular Tags</h4>
            <div className="flex flex-wrap gap-2">
              {popularTags?.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagToggle(tag)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-smooth ${
                    selectedTags?.includes(tag)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Additional Options */}
          <div>
            <h4 className="text-sm font-medium text-text-primary mb-3">Additional Options</h4>
            <div className="space-y-3">
              <Checkbox
                label="Show only events with available spots"
               
                onChange={() => {}}
              />
              <Checkbox
                label="Include virtual events"
               
                onChange={() => {}}
              />
              <Checkbox
                label="Show events my friends are attending"
               
                onChange={() => {}}
              />
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex justify-between items-center pt-4 border-t border-border">
            <Button
              variant="ghost"
              onClick={clearFilters}
              iconName="X"
              iconPosition="left"
            >
              Clear All
            </Button>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setIsAdvancedOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                onClick={handleSearch}
                className="bg-primary hover:bg-primary/90"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;