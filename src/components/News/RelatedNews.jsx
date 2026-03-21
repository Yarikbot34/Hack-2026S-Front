import React, { useState, useEffect } from 'react';
import NewsModal from './NewsModal';

const RelatedNews = ({ selectedNode }) => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedArticle, setSelectedArticle] = useState(null);

    // ТЕСТОВЫЕ ДАННЫЕ
    const TEST_NEWS = {
        'Илон Маск': [
            {
                id: 101,
                title: 'Илон Маск представил новые планы по колонизации Марса',
                publication_date: '2024-03-19',
                text: 'Глава SpaceX рассказал о планах на ближайшие 5 лет...',
                fullText: `Глава SpaceX Илон Маск представил амбициозные планы по созданию города на Марсе в ближайшие 5 лет.

Основные цели:
• Создание постоянной базы на Марсе
• Доставка первых колонистов к 2028 году
• Построение самоподдерживающегося города к 2035 году

Технические детали:
• Использование Starship для транспортировки
• Автономные системы жизнеобеспечения
• 3D-печать зданий из марсианского грунта`,
                category: 'Технологии'
            },
            {
                id: 102,
                title: 'Илон Маск стал самым богатым человеком в мире',
                publication_date: '2024-03-15',
                text: 'Состояние Маска достигло рекордных $250 миллиардов...',
                fullText: `Состояние Илона Маска достигло рекордных $250 миллиардов, что сделало его самым богатым человеком в мире.

Основные источники дохода:
• Акции Tesla: $120 млрд
• Акции SpaceX: $80 млрд
• Другие инвестиции: $50 млрд

Эксперты прогнозируют дальнейший рост состояния в связи с развитием космических программ.`,
                category: 'Бизнес'
            }
        ],
        'SpaceX': [
            {
                id: 201,
                title: 'SpaceX успешно запустила Starship',
                publication_date: '2024-03-20',
                text: 'Пятый испытательный полет Starship прошел успешно...',
                fullText: `Пятый испытательный полет Starship прошел успешно, корабль достиг орбиты.

Детали запуска:
• Успешный старт с космодрома Starbase
• Выход на орбиту через 8 минут после старта
• Успешное отделение всех ступеней
• Подготовка к посадке для повторного использования`,
                category: 'Космос'
            }
        ],
        'Tesla': [
            {
                id: 301,
                title: 'Tesla отчиталась о рекордных продажах',
                publication_date: '2024-03-18',
                text: 'Продажи электромобилей выросли на 25%...',
                fullText: `Продажи электромобилей выросли на 25% по сравнению с прошлым кварталом.

Показатели:
• Продано 450,000 автомобилей
• Выручка: $25 миллиардов
• Чистая прибыль: $4.5 миллиарда

Акции компании выросли на 8% после публикации отчета.`,
                category: 'Бизнес'
            }
        ]
    };

    useEffect(() => {
        if (!selectedNode) {
            setNews([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);

        // Имитация загрузки
        setTimeout(() => {
            const nodeName = selectedNode.name;
            const relatedNews = TEST_NEWS[nodeName] || [];
            setNews(relatedNews);
            setLoading(false);
        }, 300);

    }, [selectedNode]);

    if (!selectedNode) {
        return null;
    }

    if (loading) {
        return (
            <div style={{
                textAlign: 'center',
                padding: '40px',
                color: '#94a3b8'
            }}>
                ⏳ Загрузка...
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
                📭 Нет новостей по этому узлу
            </div>
        );
    }

    return (
        <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {news.map(item => (
                    <div
                        key={item.id}
                        onClick={() => setSelectedArticle(item)}
                        style={{
                            padding: '16px',
                            background: '#0f172a',
                            borderRadius: '12px',
                            border: '1px solid #334155',
                            transition: 'all 0.2s',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = '#6366f1';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 8px 16px rgba(99, 102, 241, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = '#334155';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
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
                            {item.category && (
                                <span style={{
                                    background: 'rgba(99, 102, 241, 0.2)',
                                    padding: '2px 8px',
                                    borderRadius: '4px',
                                    color: '#818cf8',
                                    fontSize: '11px'
                                }}>
                                    {item.category}
                                </span>
                            )}
                        </div>
                        <div style={{
                            fontSize: '13px',
                            color: '#cbd5e1',
                            lineHeight: 1.5,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                        }}>
                            {item.text}
                        </div>
                    </div>
                ))}
            </div>

            {selectedArticle && (
                <NewsModal
                    article={selectedArticle}
                    onClose={() => setSelectedArticle(null)}
                />
            )}
        </>
    );
};

export default RelatedNews;