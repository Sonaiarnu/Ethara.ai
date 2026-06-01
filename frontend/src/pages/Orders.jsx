import React, { useState, useEffect } from 'react';
import { getOrders, createOrder, getProducts, getCustomers } from '../api/api';
import { ShoppingBag, Plus, Trash2 } from 'lucide-react';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [orderData, setOrderData] = useState({ customer_id: '', items: [{ product_id: '', quantity: 1 }] });
    const [error, setError] = useState('');

    const fetchData = async () => {
        const [o, p, c] = await Promise.all([getOrders(), getProducts(), getCustomers()]);
        setOrders(o.data);
        setProducts(p.data);
        setCustomers(c.data);
    };

    useEffect(() => { fetchData(); }, []);

    const handleAddItem = () => {
        setOrderData({ ...orderData, items: [...orderData.items, { product_id: '', quantity: 1 }] });
    };

    const handleRemoveItem = (index) => {
        const newItems = orderData.items.filter((_, i) => i !== index);
        setOrderData({ ...orderData, items: newItems });
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...orderData.items];
        newItems[index][field] = value;
        setOrderData({ ...orderData, items: newItems });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createOrder({
                customer_id: parseInt(orderData.customer_id),
                items: orderData.items.map(it => ({ product_id: parseInt(it.product_id), quantity: parseInt(it.quantity) }))
            });
            setShowForm(false);
            setOrderData({ customer_id: '', items: [{ product_id: '', quantity: 1 }] });
            fetchData();
        } catch (err) {
            setError(err.response?.data?.detail || 'Operation failed');
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-end">
                <button onClick={() => setShowForm(true)} className="btn btn-primary">
                    <ShoppingBag size={18} /> New Order
                </button>
            </div>

            {showForm && (
                <div className="glass-card mb-6">
                    <h3 className="text-lg font-medium mb-4">Create Order</h3>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <select
                            className="input"
                            value={orderData.customer_id}
                            onChange={e => setOrderData({ ...orderData, customer_id: e.target.value })}
                            required
                        >
                            <option value="">Select Customer</option>
                            {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.email})</option>)}
                        </select>

                        <div className="flex flex-col gap-3">
                            <label className="text-sm text-slate-400 font-medium">Order Items</label>
                            {orderData.items.map((item, index) => (
                                <div key={index} className="flex gap-3 items-center">
                                    <select
                                        className="input flex-1"
                                        value={item.product_id}
                                        onChange={e => handleItemChange(index, 'product_id', e.target.value)}
                                        required
                                    >
                                        <option value="">Select Product</option>
                                        {products.map(p => (
                                            <option key={p.id} value={p.id} disabled={p.stock_quantity === 0}>
                                                {p.name} (Stock: {p.stock_quantity}) - ${p.price}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="number"
                                        min="1"
                                        className="input w-24"
                                        value={item.quantity}
                                        onChange={e => handleItemChange(index, 'quantity', e.target.value)}
                                        required
                                    />
                                    {orderData.items.length > 1 && (
                                        <button type="button" onClick={() => handleRemoveItem(index)} className="p-2 text-red-400 hover:bg-red-500/10 rounded">
                                            <Trash2 size={18} />
                                        </button>
                                    )}
                                </div>
                            ))}
                            <button type="button" onClick={handleAddItem} className="text-sm text-blue-400 self-start flex items-center gap-1 hover:underline">
                                <Plus size={14} /> Add another item
                            </button>
                        </div>

                        <div className="flex justify-end gap-3 mt-4">
                            <button type="button" onClick={() => setShowForm(false)} className="btn bg-slate-800 text-white">Cancel</button>
                            <button type="submit" className="btn btn-primary">Place Order</button>
                        </div>
                    </form>
                    {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
                </div>
            )}

            <div className="glass-card table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(o => (
                            <tr key={o.id}>
                                <td className="font-mono">#ORD-{o.id}</td>
                                <td>{new Date(o.created_at).toLocaleDateString()}</td>
                                <td className="font-bold text-green-400">${o.total_amount.toFixed(2)}</td>
                                <td>
                                    <span className="badge badge-success capitalize">{o.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Orders;
