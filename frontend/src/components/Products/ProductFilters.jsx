import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
} from '@mui/material';
import { Close } from '@mui/icons-material';

const ProductFilters = ({
  open = false,
  onClose = () => {},
  filters = {},
  onFilterChange = () => {},
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (key, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleApply = () => {
    onFilterChange(localFilters);
    onClose();
  };

  const handleClear = () => {
    const clearedFilters = {
      category: '',
      supplier: '',
      lowStock: '',
      isActive: '',
    };
    setLocalFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const hasActiveFilters = Object.keys(filters).some(key => 
    ['category', 'supplier', 'lowStock', 'isActive'].includes(key) && 
    filters[key]
  );

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
    >
      <Box sx={{ width: 350, p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6">Filters</Typography>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>

        {hasActiveFilters && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Active Filters:
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {Object.entries(filters).map(([key, value]) => {
                if (value && ['category', 'supplier', 'lowStock', 'isActive'].includes(key)) {
                  let label = '';
                  switch (key) {
                    case 'category':
                      label = `Category: ${value}`;
                      break;
                    case 'supplier':
                      label = `Supplier: ${value}`;
                      break;
                    case 'lowStock':
                      label = 'Low Stock Only';
                      break;
                    case 'isActive':
                      label = value === 'true' ? 'Active Only' : 'Inactive Only';
                      break;
                    default:
                      label = `${key}: ${value}`;
                  }
                  return (
                    <Chip
                      key={key}
                      label={label}
                      size="small"
                      onDelete={() => {
                        handleFilterChange(key, '');
                        const newFilters = { ...filters, [key]: '' };
                        onFilterChange(newFilters);
                      }}
                    />
                  );
                }
                return null;
              })}
            </Box>
          </Box>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              value={localFilters.category || ''}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              label="Category"
            >
              <MenuItem value="">All Categories</MenuItem>
              <MenuItem value="1">Electronics</MenuItem>
              <MenuItem value="2">Clothing</MenuItem>
              <MenuItem value="3">Food</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Stock Status</InputLabel>
            <Select
              value={localFilters.lowStock || ''}
              onChange={(e) => handleFilterChange('lowStock', e.target.value)}
              label="Stock Status"
            >
              <MenuItem value="">All Stock Levels</MenuItem>
              <MenuItem value="true">Low Stock Only</MenuItem>
              <MenuItem value="false">Adequate Stock</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              value={localFilters.isActive || ''}
              onChange={(e) => handleFilterChange('isActive', e.target.value)}
              label="Status"
            >
              <MenuItem value="">All Status</MenuItem>
              <MenuItem value="true">Active Only</MenuItem>
              <MenuItem value="false">Inactive Only</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={handleClear}
          >
            Clear All
          </Button>
          <Button
            fullWidth
            variant="contained"
            onClick={handleApply}
          >
            Apply Filters
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
};

export default ProductFilters;