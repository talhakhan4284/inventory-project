import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import api from '../config/api';
import { debounce } from '../utils/helpers';

const useProducts = (initialFilters = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    sort: 'createdAt',
    order: 'desc',
    search: '',
    category: '',
    supplier: '',
    lowStock: '',
    isActive: '',
    ...initialFilters,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [stockDialogOpen, setStockDialogOpen] = useState(false);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await api.products.getAll(filters);
      setProducts(response.data);
      setPagination(response.pagination);
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
      toast.error(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const debouncedFetchProducts = useCallback(
    debounce(fetchProducts, 500),
    [fetchProducts]
  );

  useEffect(() => {
    debouncedFetchProducts();
  }, [debouncedFetchProducts]);

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      page: 1, // Reset to first page when filters change
    }));
  };

  const handlePageChange = (page) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const handleSearch = (searchTerm) => {
    handleFilterChange({ search: searchTerm });
  };

  const createProduct = async (productData) => {
    try {
      const response = await api.products.create(productData);
      toast.success('Product created successfully');
      fetchProducts();
      return response;
    } catch (err) {
      toast.error(err.message || 'Failed to create product');
      throw err;
    }
  };

  const updateProduct = async (id, productData) => {
    try {
      const response = await api.products.update(id, productData);
      toast.success('Product updated successfully');
      fetchProducts();
      return response;
    } catch (err) {
      toast.error(err.message || 'Failed to update product');
      throw err;
    }
  };

  const deleteProduct = async (id) => {
    try {
      await api.products.delete(id);
      toast.success('Product deleted successfully');
      fetchProducts();
    } catch (err) {
      toast.error(err.message || 'Failed to delete product');
      throw err;
    }
  };

  const updateStock = async (id, stockData) => {
    try {
      const response = await api.products.updateStock(id, stockData);
      toast.success('Stock updated successfully');
      fetchProducts();
      return response;
    } catch (err) {
      toast.error(err.message || 'Failed to update stock');
      throw err;
    }
  };

  const getLowStockAlerts = async () => {
    try {
      const response = await api.products.getLowStock();
      return response.data;
    } catch (err) {
      toast.error(err.message || 'Failed to fetch low stock alerts');
      throw err;
    }
  };

  const getProductStats = async () => {
    try {
      const response = await api.products.getStats();
      return response.data;
    } catch (err) {
      toast.error(err.message || 'Failed to fetch product statistics');
      throw err;
    }
  };

  return {
    products,
    loading,
    error,
    filters,
    pagination,
    selectedProduct,
    dialogOpen,
    stockDialogOpen,
    setSelectedProduct,
    setDialogOpen,
    setStockDialogOpen,
    handleFilterChange,
    handlePageChange,
    handleSearch,
    createProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    getLowStockAlerts,
    getProductStats,
    refresh: fetchProducts,
  };
};

export default useProducts;