import React, { useState } from 'react';

const SearchBar = ({ onSearch, loading }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(30, 41, 59, 0.7)',
                backdropFilter: 'blur(12px)',
                borderRadius: '50px',
                border: '2px solid rgba(99, 102, 241, 0.3)',
                padding: '6px 8px 6px 16px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
            }}>
                {/* Иконка лупы */}
                <span style={{
                    fontSize: '20px',
                    marginRight: '12px',
                    color: '#818cf8',
                    display: 'flex',
                    alignItems: 'center'
                }}>🔍</span>

                <input
                    type="text"
                    style={{
                        flex: 1,
                        padding: '12px 0',
                        background: 'transparent',
                        border: 'none',
                        color: '#e0e7ff',
                        fontSize: '15px',
                        fontFamily: 'Inter, sans-serif',
                        outline: 'none',
                        fontWeight: '500',
                        '::placeholder': {
                            color: 'rgba(165, 180, 252, 0.6)'
                        }
                    }}
                    placeholder="Введите запрос, например: Какие компании связаны с Илоном Маском?"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={loading}
                />

                <button
                    type="submit"
                    style={{
                        padding: '10px 32px',
                        background: 'linear-gradient(135deg, #7F6DEC 0%, #5C3BE1 100%)',
                        border: 'none',
                        borderRadius: '25px',
                        color: '#ffffff',
                        cursor: 'pointer',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: '600',
                        fontSize: '14px',
                        transition: 'all 0.2s',
                        boxShadow: '0 2px 12px rgba(92, 59, 225, 0.4)'
                    }}
                    disabled={loading || !query.trim()}
                    onMouseEnter={(e) => {
                        if (!loading && query.trim()) {
                            e.target.style.background = 'linear-gradient(135deg, #6356B3 0%, #2F1F70 100%)';
                            e.target.style.transform = 'scale(1.03)';
                        }
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.background = 'linear-gradient(135deg, #7F6DEC 0%, #5C3BE1 100%)';
                        e.target.style.transform = 'scale(1)';
                    }}
                >
                    {loading ? 'Поиск...' : 'Найти'}
                </button>
            </div>
        </form>
    );
};

export default SearchBar;