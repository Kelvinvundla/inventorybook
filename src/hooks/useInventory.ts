import { useState, useEffect } from 'react';
import { Product } from '../types';

const STORAGE_KEY = 'inventory_products';

export const useInventory = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      // Initialize with enhanced sample data
      const sampleProducts: Product[] = [
        {
          id: '1',
          name: 'Wireless Headphones',
          description: 'High-quality wireless headphones with noise cancellation',
          category: 'Electronics',
          price: 299.99,
          stock: 25,
          minStock: 5,
          sku: 'WH-001',
          colors: ['#4ECDC4', '#FF6B6B'],
          sizes: ['Small', 'Medium', 'Large'],
          design: 'Modern Wireless',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Coffee Mug',
          description: 'Ceramic coffee mug with company logo',
          category: 'Office Supplies',
          price: 12.99,
          stock: 3,
          minStock: 10,
          sku: 'MUG-001',
          colors: ['#FF6B6B', '#45B7D1'],
          sizes: ['12oz', '16oz'],
          design: 'Classic Logo',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '3',
          name: 'Laptop Stand',
          description: 'Adjustable aluminum laptop stand',
          category: 'Electronics',
          price: 89.99,
          stock: 15,
          minStock: 5,
          sku: 'LS-001',
          colors: ['#45B7D1', '#96CEB4'],
          design: 'Adjustable Pro',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '4',
          name: 'Desk Organizer',
          description: 'Bamboo desk organizer with multiple compartments',
          category: 'Office Supplies',
          price: 34.99,
          stock: 12,
          minStock: 8,
          sku: 'DO-001',
          colors: ['#96CEB4', '#FFEAA7'],
          sizes: ['Small', 'Large'],
          design: 'Bamboo Multi-compartment',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '5',
          name: 'Bluetooth Speaker',
          description: 'Portable waterproof Bluetooth speaker',
          category: 'Electronics',
          price: 79.99,
          stock: 8,
          minStock: 5,
          sku: 'BS-001',
          colors: ['#FFEAA7', '#DDA0DD'],
          sizes: ['Compact', 'Standard'],
          design: 'Waterproof Portable',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '6',
          name: 'Custom T-Shirt',
          description: 'Premium cotton t-shirt with custom design',
          category: 'Apparel',
          price: 24.99,
          stock: 150,
          minStock: 20,
          sku: 'TS-001',
          colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'],
          sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
          design: 'Custom Print Ready',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];
      setProducts(sampleProducts);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleProducts));
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProducts));
  };

  const addProduct = (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveProducts([...products, newProduct]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const updatedProducts = products.map(product =>
      product.id === id
        ? { ...product, ...updates, updatedAt: new Date().toISOString() }
        : product
    );
    saveProducts(updatedProducts);
  };

  const deleteProduct = (id: string) => {
    const filteredProducts = products.filter(product => product.id !== id);
    saveProducts(filteredProducts);
  };

  const updateStock = (productId: string, newStock: number) => {
    updateProduct(productId, { stock: newStock });
  };

  const getLowStockProducts = () => {
    return products.filter(product => product.stock <= product.minStock);
  };

  const getOutOfStockProducts = () => {
    return products.filter(product => product.stock === 0);
  };

  const getOverStockProducts = () => {
    return products.filter(product => product.stock > product.minStock * 5);
  };

  const getProductById = (id: string) => {
    return products.find(product => product.id === id);
  };

  const getTotalValue = () => {
    return products.reduce((total, product) => total + (product.price * product.stock), 0);
  };

  const getTopProducts = (limit = 5) => {
    // This would typically come from sales data, but for demo purposes
    // we'll simulate based on stock levels (assuming higher stock = more popular)
    return products
      .map(product => ({
        product,
        totalSold: Math.floor(Math.random() * 50) + 1, // Simulated sales
        revenue: (Math.floor(Math.random() * 50) + 1) * product.price,
      }))
      .sort((a, b) => b.totalSold - a.totalSold)
      .slice(0, limit);
  };

  const getCategoriesStats = () => {
    const categoryStats = products.reduce((acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = { count: 0, value: 0 };
      }
      acc[product.category].count++;
      acc[product.category].value += product.price * product.stock;
      return acc;
    }, {} as Record<string, { count: number; value: number }>);

    return Object.entries(categoryStats).map(([category, stats]) => ({
      category,
      ...stats,
    }));
  };

  const generateInventoryReport = () => {
    const reportData = {
      totalProducts: products.length,
      totalValue: getTotalValue(),
      lowStockItems: getLowStockProducts().length,
      outOfStockItems: getOutOfStockProducts().length,
      overStockItems: getOverStockProducts().length,
      categories: getCategoriesStats(),
      products: products.map(p => ({
        name: p.name,
        sku: p.sku,
        category: p.category,
        stock: p.stock,
        value: p.price * p.stock,
        status: p.stock === 0 ? 'Out of Stock' : 
                p.stock <= p.minStock ? 'Low Stock' : 
                p.stock > p.minStock * 5 ? 'Overstock' : 'Normal'
      })),
      generatedAt: new Date().toISOString()
    };
    
    return reportData;
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    getLowStockProducts,
    getOutOfStockProducts,
    getOverStockProducts,
    getProductById,
    getTotalValue,
    getTopProducts,
    getCategoriesStats,
    generateInventoryReport,
  };
};