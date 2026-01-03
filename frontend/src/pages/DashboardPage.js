import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Divider,
  Chip,
  LinearProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Inventory,
  Category,
  People,
  Warning,
  Refresh
} from '@mui/icons-material';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStock: 0,
    totalCategories: 0,
    totalSuppliers: 0
  });
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch all data in parallel - REMOVED the low-stock endpoint
      const [productsRes, categoriesRes, suppliersRes] = await Promise.all([
        api.get('/products'),
        api.get('/categories'),
        api.get('/suppliers')
      ]);

      const products = productsRes.data.data || [];
      
      // Calculate low stock count from all products
      const lowStockCount = products.filter(product => 
        product.quantity <= product.reorderLevel
      ).length || 0;

      // Get low stock products
      const lowStock = products.filter(product => 
        product.quantity <= product.reorderLevel
      );

      // Get recent products (last 5)
      const recent = products.slice(0, 5) || [];

      setStats({
        totalProducts: productsRes.data.count || products.length || 0,
        lowStock: lowStockCount,
        totalCategories: categoriesRes.data.count || 0,
        totalSuppliers: suppliersRes.data.count || 0
      });

      setLowStockProducts(lowStock);
      setRecentProducts(recent);
      setError('');
    } catch (err) {
      console.error('Dashboard error details:', err);
      console.error('Error response:', err.response);
      setError('Failed to fetch dashboard data: ' + (err.message || 'Check if backend is running'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const StatCard = ({ title, value, icon, color, trend }) => (
    <Card>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography color="textSecondary" variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="div">
              {value}
            </Typography>
          </Box>
          <Box
            sx={{
              backgroundColor: `${color}.light`,
              borderRadius: '50%',
              width: 56,
              height: 56,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {icon}
          </Box>
        </Box>
        {trend && (
          <Box mt={2}>
            <Chip
              icon={trend.direction === 'up' ? <TrendingUp /> : <TrendingDown />}
              label={`${trend.value}%`}
              color={trend.direction === 'up' ? 'success' : 'error'}
              size="small"
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <Box p={3}>
        <LinearProgress />
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Dashboard
        </Typography>
        <Button
          variant="outlined"
          startIcon={<Refresh />}
          onClick={fetchDashboardData}
        >
          Refresh
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Stats Grid */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Products"
            value={stats.totalProducts}
            icon={<Inventory sx={{ color: 'primary.main', fontSize: 28 }} />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Low Stock"
            value={stats.lowStock}
            icon={<Warning sx={{ color: 'warning.main', fontSize: 28 }} />}
            color="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Categories"
            value={stats.totalCategories}
            icon={<Category sx={{ color: 'success.main', fontSize: 28 }} />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Suppliers"
            value={stats.totalSuppliers}
            icon={<People sx={{ color: 'info.main', fontSize: 28 }} />}
            color="info"
          />
        </Grid>
      </Grid>

      {/* Content Grid */}
      <Grid container spacing={3}>
        {/* Low Stock Alert */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Low Stock Alerts"
              action={
                <Chip
                  label={`${lowStockProducts.length} items`}
                  color="warning"
                  size="small"
                />
              }
            />
            <Divider />
            <CardContent>
              {lowStockProducts.length === 0 ? (
                <Typography color="textSecondary" align="center">
                  No low stock items
                </Typography>
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Product</TableCell>
                        <TableCell>SKU</TableCell>
                        <TableCell align="right">Current</TableCell>
                        <TableCell align="right">Reorder Level</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {lowStockProducts.map((product) => (
                        <TableRow key={product._id}>
                          <TableCell>{product.name}</TableCell>
                          <TableCell>{product.sku}</TableCell>
                          <TableCell align="right">
                            <Chip
                              label={product.quantity}
                              color={product.quantity === 0 ? 'error' : 'warning'}
                              size="small"
                            />
                          </TableCell>
                          <TableCell align="right">
                            {product.reorderLevel}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Products */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader title="Recent Products" />
            <Divider />
            <CardContent>
              {recentProducts.length === 0 ? (
                <Typography color="textSecondary" align="center">
                  No products found
                </Typography>
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Product</TableCell>
                        <TableCell>Category</TableCell>
                        <TableCell align="right">Stock</TableCell>
                        <TableCell align="right">Price</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentProducts.map((product) => (
                        <TableRow key={product._id}>
                          <TableCell>{product.name}</TableCell>
                          <TableCell>{product.category}</TableCell>
                          <TableCell align="right">
                            {product.quantity} {product.unit}
                          </TableCell>
                          <TableCell align="right">
                            ${product.price ? product.price.toFixed(2) : '0.00'}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;