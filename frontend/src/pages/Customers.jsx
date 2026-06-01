import React, { useState, useEffect } from 'react';
import { getCustomers, createCustomer } from '../api/api';
import { Plus, UserPlus } from 'lucide-react';

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [error, setError] = useState('');

    const fetchCustomers = async () => {
        const res = await getCustomers();
        setCustomers(res.data);
    };

    useEffect(() => { fetchCustomers(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createCustomer(formData);
            setShowForm(false);
            setFormData({ name: '', email: '' });
            fetchCustomers();
        } catch (err) {
            setError(err.response?.data?.detail || 'Operation failed');
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-end">
                <button onClick={() => setShowForm(true)} className="btn btn-primary">
                    <UserPlus size={18} /> Add Customer
                </button>
            </div>

            {showForm && (
                <div className="glass-card mb-6 max-w-2xl">
                    <h3 className="text-lg font-medium mb-4">New Customer</h3>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input placeholder="Full Name" className="input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                        <input type="email" placeholder="Email Address" className="input" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                        <div className="col-span-2 flex justify-end gap-3 mt-2">
                            <button type="button" onClick={() => setShowForm(false)} className="btn bg-slate-800 text-white">Cancel</button>
                            <button type="submit" className="btn btn-primary">Create Customer</button>
                        </div>
                    </form>
                    {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
                </div>
            )}

            <div className="glass-card table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Orders</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map(c => (
                            <tr key={c.id}>
                                <td className="font-medium">{c.name}</td>
                                <td className="text-slate-400">{c.email}</td>
                                <td>-</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Customers;
