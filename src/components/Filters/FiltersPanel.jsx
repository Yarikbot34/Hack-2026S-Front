import React, { useState } from 'react';

const FiltersPanel = ({ filters, onFilterChange }) => {
    const [localFilters, setLocalFilters] = useState(filters);

    const handleChange = (key, value) => {
        const newFilters = { ...localFilters, [key]: value };
        setLocalFilters(newFilters);
        onFilterChange(newFilters);
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
        }}>
            {/* Поле Дата */}
            <div style={{ width: '100%' }}>
                <label style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '500',
                    marginBottom: '8px',
                    color: '#94a3b8'
                }}>
                    📅 Дата
                </label>
                <div style={{ position: 'relative', width: '100%' }}>
                    <input
                        type="date"
                        style={{
                            width: '100%',
                            padding: '12px 40px 12px 12px',
                            background: '#0f172a',
                            border: '1px solid #334155',
                            borderRadius: '12px',
                            color: 'white',
                            fontSize: '14px',
                            fontFamily: 'Inter, sans-serif',
                            cursor: 'pointer',
                            outline: 'none',
                            transition: 'all 0.2s ease'
                        }}
                        value={localFilters.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#6366f1';
                            e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = '#334155';
                            e.target.style.boxShadow = 'none';
                        }}
                    />
                    {/* Иконка календаря справа */}
                    <span style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'white',
                        fontSize: '16px',
                        pointerEvents: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
            📅
          </span>
                </div>
            </div>

            {/* Поле Тема */}
            <div style={{ width: '100%' }}>
                <label style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '500',
                    marginBottom: '8px',
                    color: '#94a3b8'
                }}>
                    🏷️ Тема
                </label>
                <div style={{ position: 'relative', width: '100%' }}>
                    <select
                        style={{
                            width: '100%',
                            padding: '12px 40px 12px 12px',
                            background: '#0f172a',
                            border: '1px solid #334155',
                            borderRadius: '12px',
                            color: 'white',
                            fontSize: '14px',
                            fontFamily: 'Inter, sans-serif',
                            cursor: 'pointer',
                            outline: 'none',
                            appearance: 'none',
                            transition: 'all 0.2s ease'
                        }}
                        value={localFilters.topic}
                        onChange={(e) => handleChange('topic', e.target.value)}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#6366f1';
                            e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = '#334155';
                            e.target.style.boxShadow = 'none';
                        }}
                    >
                        <option value="">Все темы</option>
                        <option value="technology">Технологии</option>
                        <option value="business">Бизнес</option>
                        <option value="science">Наука</option>
                        <option value="politics">Политика</option>
                    </select>
                    {/* Стрелочка справа - теперь левее */}
                    <span style={{
                        position: 'absolute',
                        right: '17.5px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'white',
                        fontSize: '15px',
                        pointerEvents: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
            ▼
          </span>
                </div>
            </div>

            {/* Кнопка сброса */}
            <button
                onClick={() => {
                    const resetFilters = { date: '', topic: '' };
                    setLocalFilters(resetFilters);
                    onFilterChange(resetFilters);
                }}
                style={{
                    width: '100%',
                    padding: '12px',
                    background: 'transparent',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: '500',
                    transition: 'all 0.2s ease',
                    marginTop: '4px'
                }}
                onMouseEnter={(e) => {
                    e.target.style.background = '#1e293b';
                    e.target.style.borderColor = '#6366f1';
                    e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.borderColor = '#334155';
                    e.target.style.color = '#94a3b8';
                }}
            >
                Сбросить фильтры
            </button>

            {/* Скрываем стандартную иконку календаря */}
            <style>{`
        /* Скрываем стандартную иконку календаря */
        input[type="date"]::-webkit-calendar-picker-indicator {
          opacity: 0;
          width: 100%;
          height: 100%;
          position: absolute;
          right: 0;
          top: 0;
          cursor: pointer;
          z-index: 1;
        }
        
        /* Для Firefox - скрываем иконку */
        input[type="date"] {
          color-scheme: dark;
        }
      `}</style>
        </div>
    );
};

export default FiltersPanel;