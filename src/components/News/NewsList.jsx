import React, { useState, useEffect } from 'react';
import { fetchNews } from '../../services/api';

const NewsList = ({ selectedNode, filters, limit }) => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadNews = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchNews({
                    date: filters.date,
                    topic: filters.topic,
                    limit: limit || 10,
                });
                setNews(data);
            } catch (err) {
                setError('Не удалось загрузить новости');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadNews();
    }, [filters, limit, selectedNode]);

    if (loading) {
        return (
            <div style={{
                textAlign: 'center',
                padding: '40px',
                color: '#94a3b8'
            }}>
                ⏳ Загрузка новостей...
            </div>
        );
    }

    if (error) {
        return (
            <div style={{
                textAlign: 'center',
                padding: '40px',
                color: '#ef4444'
            }}>
                ❌ {error}
            </div>
        );
    }

    if (news.length === 0) {
        return (
            <div style={{
                textAlign: 'center',
                padding: '40px',
                color: '#94a3b8'
            }}>
                📭 Новостей не найдено
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {news.map(item => (
                <div key={item.id} style={{
                    padding: '16px',
                    background: '#0f172a',
                    borderRadius: '12px',
                    border: '1px solid #334155',
                    transition: 'all 0.2s'
                }}>
                    <div style={{
                        fontWeight: '600',
                        marginBottom: '8px',
                        fontSize: '15px',
                        color: '#f1f5f9'
                    }}>
                        {item.title}
                    </div>
                    <div style={{
                        fontSize: '12px',
                        color: '#94a3b8',
                        marginBottom: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        <span>📅 {item.publication_date}</span>
                    </div>
                    <div style={{
                        fontSize: '13px',
                        color: '#cbd5e1',
                        lineHeight: 1.5
                    }}>
                        {item.text}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default NewsList;