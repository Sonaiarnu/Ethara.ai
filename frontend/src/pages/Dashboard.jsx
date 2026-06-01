import React, { useEffect, useState } from 'react';
import { getProducts, getCustomers, getOrders } from '../api/api';
import { Package, Users, ShoppingCart, AlertCircle } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({ products: 0, customers: 0, orders: 0, lowStock: 0 });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [p, c, o] = await Promise.all([getProducts(), getCustomers(), getOrders()]);
                setStats({
                    products: p.data.length,
                    customers: c.data.length,
                    orders: o.data.length,
                    lowStock: p.data.filter(product => product.stock_quantity < 10).length,
                });
            } catch (err) {
                console.error("Failed to fetch dashboard stats", err);
            }
        };
        fetchData();
    }, []);

    const cards = [
        { label: 'Total Products', value: stats.products, icon: <Package className="text-blue-400" />, color: 'blue' },
        { label: 'Total Customers', value: stats.customers, icon: <Users className="text-purple-400" />, color: 'purple' },
        { label: 'Total Orders', value: stats.orders, icon: <ShoppingCart className="text-green-400" />, color: 'green' },
        { label: 'Low Stock Items', value: stats.lowStock, icon: <AlertCircle className="text-red-400" />, color: 'red' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, i) => (
                <div key={i} className="glass-card flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-${card.color}-500/10`}>
                        {card.icon}
                    </div>
                    <div>
                        <p className="text-sm text-slate-400">{card.label}</p>
                        <p className="text-2xl font-bold">{card.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Dashboard;
