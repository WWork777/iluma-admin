"use client";

import { useState } from 'react';
import './Orders.css'
import { orderHistoryData, Order } from './orders.data';

export const Card = ({ order, onPhoneClick }: { order: Order; onPhoneClick: (phone: string) => void }) => {
    const [status, setStatus] = useState(order.status);

    const toggleStatus = () => {
        setStatus(prev => prev === 'pending' ? 'completed' : 'pending');
    };

    return (
        <div className={`orderCard ${status}`}>
            <div className='orderColumn1'>
                <p className='orderInfo'>{order.name}</p>
                <p className='orderInfo clickablePhone' onClick={() => onPhoneClick(order.phone)} title="Нажмите для фильтрации по номеру">{order.phone}</p>
                
                <p className='orderInfo'>{order.amount} ₽</p>
            </div>
            <div className='orderColumn2'>
                <p className='orderInfo'>{order.id}</p>
                {status === 'pending' ? (
                    <button className="undoneOrder" onClick={toggleStatus}>
                        ❌ Не выполнен
                    </button>
                ) : (
                    <button className="doneOrder" onClick={toggleStatus}>
                        ✅ Выполнен
                    </button>
                )}
            </div>

            <div className='orderColumn3'>
                 <p className='orderInfo'>{order.composition}</p>
            </div>
            
           
            
            
            
            
            {/* <a href='#' className='orderUserInfo'>История пользователя</a> */}
        </div>
    );
};

export default function Orders() {
  const [filterPhone, setFilterPhone] = useState<string | null>(null);

  const handlePhoneClick = (phone: string) => {
      setFilterPhone(prev => prev === phone ? null : phone);
  };

  return (
    <section className='container'>
        {filterPhone && (
            <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                <p>Показаны заказы пользователя: <b>{filterPhone}</b></p>
                <button className="doneOrder" style={{ padding: '5px 15px', fontSize: '14px' }} onClick={() => setFilterPhone(null)}>
                    Сбросить фильтр
                </button>
            </div>
        )}
        {orderHistoryData.map((dayData) => {
            const filteredOrders = filterPhone ? dayData.orders.filter(o => o.phone === filterPhone) : dayData.orders;
            
            if (filteredOrders.length === 0) return null;

            return (
                <div key={dayData.date} style={{ marginBottom: '50px' }}>
                <h2 style={{ fontSize: '20px', marginBottom: '-10px', color: '#333' }}>{dayData.date}</h2>
                <div className="tableHeader">
                    <p>Телефон</p>
                    <p>Имя</p>
                    <p>Сумма</p>
                    <p>№ заказа</p>
                    <p>Состав заказа</p>
                    <p>Статус</p>
                </div>
                    {filteredOrders.map((order) => (
                        <Card key={order.id} order={order} onPhoneClick={handlePhoneClick} />
                    ))}
                </div>
            );
        })}
    </section>
  );
}