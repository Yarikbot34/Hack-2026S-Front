import React from 'react';

const NewsList = ({ selectedNode, filters }) => {
    const mockNews = [
        {
            id: 1,
            title: "SpaceX успешно запустила Starship",
            date: "2024-03-20",
            topic: "technology",
            summary: "Пятый испытательный полет Starship прошел успешно",
            entities: ["SpaceX", "Starship"]
        },
        {
            id: 2,
            title: "Илон Маск представил новые планы по колонизации Марса",
            date: "2024-03-19",
            topic: "technology",
            summary: "Глава SpaceX рассказал о планах на ближайшие 5 лет",
            entities: ["Илон Маск", "SpaceX"]
        },
        {
            id: 3,
            title: "Tesla отчиталась о рекордных продажах",
            date: "2024-03-18",
            topic: "business",
            summary: "Продажи электромобилей выросли на 25%",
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

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredNews.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
                    📭 Новостей не найдено
                </div>
            ) : (
                filteredNews.map(news => (
                    <div key={news.id} style={{
                        padding: '16px',
                        background: '#0f172a',
                        borderRadius: '8px'
                    }}>
                        <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>{news.title}</div>
                        <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '8px', fontFamily: 'GTA Russian, monospace' }}>
                            📅 {news.date} | 🏷️ {news.topic}
                        </div>
                        <div style={{ fontSize: '13px', color: '#cbd5e1' }}>{news.summary}</div>
                    </div>
                ))
            )}
        </div>
    );
};

export default NewsList;