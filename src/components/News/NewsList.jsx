import React from 'react';

const NewsList = ({ selectedNode, filters, limit }) => {
    const mockNews = [
        {
            id: 1,
            title: "SpaceX успешно запустила Starship",
            date: "2024-03-20",
            topic: "technology",
            summary: "Пятый испытательный полет Starship прошел успешно, корабль достиг орбиты.",
            entities: ["SpaceX", "Starship"]
        },
        {
            id: 2,
            title: "Илон Маск представил новые планы по колонизации Марса",
            date: "2024-03-19",
            topic: "technology",
            summary: "Глава SpaceX рассказал о планах на ближайшие 5 лет по созданию города на Марсе.",
            entities: ["Илон Маск", "SpaceX"]
        },
        {
            id: 3,
            title: "Tesla отчиталась о рекордных продажах",
            date: "2024-03-18",
            topic: "business",
            summary: "Продажи электромобилей выросли на 25% по сравнению с прошлым кварталом.",
            entities: ["Tesla", "Илон Маск"]
        }
    ];
    let filteredNews = [...mockNews];

    if (selectedNode) {
        filteredNews = filteredNews.filter(news =>
            news.entities.some(entity =>
                entity.toLowerCase().includes(selectedNode.name.toLowerCase())
            )
        );
    }

    if (filters.topic && filters.topic !== '') {
        filteredNews = filteredNews.filter(news => news.topic === filters.topic);
    }

    if (filters.date && filters.date !== '') {
        filteredNews = filteredNews.filter(news => news.date === filters.date);
    }

    if (limit && !selectedNode) {
        filteredNews = filteredNews.slice(0, limit);
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredNews.length === 0 ? (
                <div style={{
                    textAlign: 'center',
                    padding: '40px',
                    color: '#a5b4fc',
                    fontSize: '14px',
                    fontWeight: '500'
                }}>
                    📭 Новостей не найдено
                </div>
            ) : (
                filteredNews.map(news => (
                    <div key={news.id} style={{
                        padding: '14px',
                        background: 'rgba(15, 23, 42, 0.5)',
                        borderRadius: '12px',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        transition: 'all 0.2s'
                    }}>
                        <div style={{
                            fontWeight: '700',
                            marginBottom: '8px',
                            color: '#e0e7ff',
                            fontSize: '14px',
                            lineHeight: 1.4
                        }}>
                            {news.title}
                        </div>
                        <div style={{
                            fontSize: '11px',
                            color: '#818cf8',
                            marginBottom: '8px',
                            fontWeight: '500'
                        }}>
                            📅 {news.date}
                        </div>
                        <div style={{
                            fontSize: '12px',
                            color: '#c7d2fe',
                            lineHeight: 1.5,
                            fontWeight: '500'
                        }}>
                            {news.summary}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default NewsList;