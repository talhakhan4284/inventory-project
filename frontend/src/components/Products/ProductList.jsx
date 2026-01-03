import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Box,
  Typography,
  Chip,
} from '@mui/material';
import { Add, Delete, Edit, Visibility } from '@mui/icons-material';

const ProductList = ({
  products = [],
  loading = false,
  pagination = {},
  filters = {},
  onFilterChange = () => {},
  onPageChange = () => {},
  onEdit = () => {},
  onDelete = () => {},
  onStockUpdate = () => {},
}) => {
  if (loading && products.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography>Loading products...</Typography>
      </Box>
    );
  }

  // Helper function to format price
  const formatPrice = (price) => {
    if (!price && price !== 0) return '$0.00';
    
    // Convert to number if it's a string
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    
    // Check if it's a valid number
    if (isNaN(numPrice)) return '$0.00';
    
    return `$${numPrice.toFixed(2)}`;
  };

  // Helper function to get quantity as number
  const getQuantity = (quantity) => {
    if (!quantity && quantity !== 0) return 0;
    const numQuantity = typeof quantity === 'string' ? parseFloat(quantity) : quantity;
    return isNaN(numQuantity) ? 0 : numQuantity;
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>SKU</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Quantity</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} align="center">
                <Typography variant="body2" color="text.secondary">
                  No products found
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            products.map((product) => {
              const quantity = getQuantity(product.quantity);
              const price = formatPrice(product.price);
              
              return (
                <TableRow key={product._id || product.id}>
                  <TableCell>{product.sku || 'N/A'}</TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="medium">
                      {product.name || 'Unnamed Product'}
                    </Typography>
                    {product.description && (
                      <Typography variant="caption" color="text.secondary">
                        {typeof product.description === 'string' 
                          ? product.description.substring(0, 50)
                          : ''}...
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    {product.category?.name || product.category || '-'}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography
                        variant="body2"
                        fontWeight={quantity <= 10 ? 'bold' : 'normal'}
                        color={quantity === 0 ? 'error' : quantity <= 10 ? 'warning' : 'inherit'}
                      >
                        {quantity}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    {price}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={product.isActive !== false ? 'Active' : 'Inactive'}
                      color={product.isActive !== false ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => onStockUpdate(product, 'IN')}
                        title="Stock In"
                      >
                        <Add />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="info"
                        onClick={() => {}}
                        title="View Details"
                      >
                        <Visibility />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="warning"
                        onClick={() => onEdit(product)}
                        title="Edit"
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => onDelete(product)}
                        title="Delete"
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductList;