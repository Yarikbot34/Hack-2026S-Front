import React, { useState } from 'react';

const FiltersPanel = ({ filters, onFilterChange }) => {
    const [localFilters, setLocalFilters] = useState(filters);

    const handleChange = (key, value) => {
        const newFilters = { ...localFilters, [key]: value };
        setLocalFilters(newFilters);
        onFilterChange(newFilters);
    };

    // SVG иконка календаря для подписи
    const CalendarLabelIcon = () => (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginRight: '8px' }}
        >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
    );

    // SVG иконка календаря для поля ввода (серая)
    const CalendarInputIcon = () => (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
    );

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
        }}>
            {/* Поле Дата */}
            <div style={{ width: '100%' }}>
                <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: '13px',
                    fontWeight: '500',
                    marginBottom: '8px',
                    color: '#94a3b8'
                }}>
                    <CalendarLabelIcon />
                    Дата
                </label>
                <div style={{ position: 'relative', width: '100%' }}>
                    <input
                        type="date"
                        placeholder="дд.мм.гггг"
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
                    {/* Серая иконка календаря справа в поле ввода */}
                    <span style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: '#64748b',
                        pointerEvents: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <CalendarInputIcon />
                    </span>
                </div>
            </div>

            {/* Кнопка сброса */}
            <button
                onClick={() => {
                    const resetFilters = { date: '' };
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
                    marginTop: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#1e293b';
                    e.currentTarget.style.borderColor = '#6366f1';
                    e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = '#334155';
                    e.currentTarget.style.color = '#94a3b8';
                }}
            >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 6H21M19 6V20C19 21.1 18.1 22 17 22H7C5.9 22 5 21.1 5 20V6M8 6V4C8 2.9 8.9 2 10 2H14C15.1 2 16 2.9 16 4V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="10" y1="11" x2="10" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="14" y1="11" x2="14" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Сбросить фильтры
            </button>

            {/* Стили */}
            <style>{`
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
                
                input[type="date"] {
                    color-scheme: dark;
                }
                
                /* Стиль плейсхолдера — серый, как иконка */
                input[type="date"]::-webkit-input-placeholder {
                    color: #64748b;
                    font-family: 'Inter', sans-serif;
                    font-size: 14px;
                }
                
                input[type="date"]::-moz-placeholder {
                    color: #64748b;
                    font-family: 'Inter', sans-serif;
                    font-size: 14px;
                }
                
                input[type="date"]:-ms-input-placeholder {
                    color: #64748b;
                    font-family: 'Inter', sans-serif;
                    font-size: 14px;
                }
                
                input[type="date"]::placeholder {
                    color: #64748b;
                    font-family: 'Inter', sans-serif;
                    font-size: 14px;
                }
            `}</style>
        </div>
    );
};

export default FiltersPanel;