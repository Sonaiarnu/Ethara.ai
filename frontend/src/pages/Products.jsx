import React, { useState, useEffect } from 'react';
import { getProducts, createProduct } from '../api/api';
import { Plus, Package, Search } from 'lucide-react';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ sku: '', name: '', description: '', price: 0, stock_quantity: 0 });
    const [error, setError] = useState('');

    const fetchProducts = async () => {
        const res = await getProducts();
        setProducts(res.data);
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createProduct(formData);
            setShowForm(false);
            setFormData({ sku: '', name: '', description: '', price: 0, stock_quantity: 0 });
            fetchProducts();
        } catch (err) {
            setError(err.response?.data?.detail || 'Operation failed');
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <div className="relative w-72">
                    <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                    <input type="text" placeholder="Search products..." className="input pl-10" />
                </div>
                <button onClick={() => setShowForm(true)} className="btn btn-primary">
                    <Plus size={18} /> Add Product
                </button>
            </div>

            {showForm && (
                <div className="glass-card mb-6">
                    <h3 className="text-lg font-medium mb-4">New Product</h3>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input placeholder="SKU" className="input" value={formData.sku} onChange={e => setFormData({ ...formData, sku: e.target.value })} required />
                        <input placeholder="Name" className="input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                        <input placeholder="Description" className="input col-span-2" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                        <input type="number" placeholder="Price" className="input" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
                        <input type="number" placeholder="Stock" className="input" value={formData.stock_quantity} onChange={e => setFormData({ ...formData, stock_quantity: e.target.value })} required />
                        <div className="col-span-2 flex justify-end gap-3 mt-2">
                            <button type="button" onClick={() => setShowForm(false)} className="btn bg-slate-800 text-white">Cancel</button>
                            <button type="submit" className="btn btn-primary">Create Product</button>
                        </div>
                    </form>
                    {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
                </div>
            )}

            <div className="glass-card table-container">
                <table>
                    <thead>
                        <tr>
                            <th>SKU</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id}>
                                <td className="font-mono text-blue-400">{p.sku}</td>
                                <td>{p.name}</td>
                                <td>${p.price.toFixed(2)}</td>
                                <td>{p.stock_quantity}</td>
                                <td>
                                    <span className={`badge ${p.stock_quantity > 10 ? 'badge-success' : p.stock_quantity > 0 ? 'badge-warning' : 'badge-error'}`}>
                                        {p.stock_quantity > 10 ? 'In Stock' : p.stock_quantity > 0 ? 'Low Stock' : 'Out of Stock'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Products;
