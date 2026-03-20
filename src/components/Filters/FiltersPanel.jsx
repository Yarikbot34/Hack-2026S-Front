import React, { useState } from 'react';

const FiltersPanel = ({ filters, onFilterChange }) => {
    const [localFilters, setLocalFilters] = useState(filters);

    const handleChange = (key, value) => {
        const newFilters = { ...localFilters, [key]: value };
        setLocalFilters(newFilters);
        onFilterChange(newFilters);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: '#94a3b8' }}>
                    📅 Дата
                </label>
                <input
                    type="date"
                    style={{
                        width: '100%',
                        padding: '8px 12px',
                        background: '#0f172a',
                        border: '1px solid #334155',
                        borderRadius: '6px',
                        color: 'white'
                    }}
                    value={localFilters.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                />
            </div>

            <div>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: '#94a3b8' }}>
                    🏷️ Тема
                </label>
                <select
                    style={{
                        width: '100%',
                        padding: '8px 12px',
                        background: '#0f172a',
                        border: '1px solid #334155',
                        borderRadius: '6px',
                        color: 'white'
                    }}
                    value={localFilters.topic}
                    onChange={(e) => handleChange('topic', e.target.value)}
                >
                    <option value="">Все темы</option>
                    <option value="technology">Технологии</option>
                    <option value="business">Бизнес</option>
                </select>
            </div>

            <button
                onClick={() => {
                    const resetFilters = { date: '', topic: '' };
                    setLocalFilters(resetFilters);
                    onFilterChange(resetFilters);
                }}
                style={{
                    padding: '8px',
                    background: '#334155',
                    border: 'none',
                    borderRadius: '6px',
                    color: 'white',
                    cursor: 'pointer'
                }}
            >
                Сбросить
            </button>
        </div>
    );
};

export default FiltersPanel;