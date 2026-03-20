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
            <div style={{ position: 'relative', display: 'flex' }}>
                <input
                    type="text"
                    style={{
                        width: '100%',
                        padding: '12px 100px 12px 16px',
                        background: '#0f172a',
                        border: '1px solid #334155',
                        borderRadius: '12px',
                        color: 'white',
                        fontSize: '15px',
                        fontFamily: 'Inter, sans-serif',
                        outline: 'none',
                        transition: 'all 0.2s'
                    }}
                    placeholder="Введите запрос, например: Какие компании связаны с Илоном Маском?"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={loading}
                    onFocus={(e) => {
                        e.target.style.borderColor = '#6366f1';
                        e.target.style.boxShadow = '0 0 0 2px rgba(99, 102, 241, 0.2)';
                    }}
                    onBlur={(e) => {
                        e.target.style.borderColor = '#334155';
                        e.target.style.boxShadow = 'none';
                    }}
                />
                <button
                    type="submit"
                    style={{
                        position: 'absolute',
                        right: '8px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        padding: '6px 20px',
                        background: '#6366f1',
                        border: 'none',
                        borderRadius: '8px',
                        color: 'white',
                        cursor: 'pointer',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: '500',
                        fontSize: '14px',
                        transition: 'all 0.2s'
                    }}
                    disabled={loading || !query.trim()}
                    onMouseEnter={(e) => {
                        if (!loading && query.trim()) {
                            e.target.style.background = '#4f46e5';
                        }
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.background = '#6366f1';
                    }}
                >
                    {loading ? 'Поиск...' : 'Найти'}
                </button>
            </div>
        </form>
    );
};

export default SearchBar;