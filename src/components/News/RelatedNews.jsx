import React from 'react';

const RelatedNews = ({ selectedNode }) => {
    const relatedNewsData = {
        'Илон Маск': [
            {
                id: 1,
                title: "Илон Маск представил новые планы по колонизации Марса",
                date: "2024-03-19",
                summary: "Глава SpaceX рассказал о планах на ближайшие 5 лет по созданию города на Марсе."
            },
            {
                id: 2,
                title: "Илон Маск стал самым богатым человеком в мире",
                date: "2024-03-15",
                summary: "Состояние Маска достигло рекордных $250 миллиардов."
            }
        ],
        'SpaceX': [
            {
                id: 1,
                title: "SpaceX успешно запустила Starship",
                date: "2024-03-20",
                summary: "Пятый испытательный полет Starship прошел успешно, корабль достиг орбиты."
            },
            {
                id: 2,
                title: "SpaceX запустила очередную партию спутников Starlink",
                date: "2024-03-17",
                summary: "На орбиту выведено 60 новых спутников для глобального интернета."
            }
        ],
        'Tesla': [
            {
                id: 1,
                title: "Tesla отчиталась о рекордных продажах",
                date: "2024-03-18",
                summary: "Продажи электромобилей выросли на 25% по сравнению с прошлым кварталом."
            },
            {
                id: 2,
                title: "Tesla открыла новый завод в Европе",
                date: "2024-03-14",
                summary: "Завод в Германии начнет производство к концу года."
            }
        ]
    };
    const news = relatedNewsData[selectedNode?.name] || [];

    if (news.length === 0) {
        return (
            <div style={{
                textAlign: 'center',
                padding: '40px',
                color: '#a5b4fc',
                fontSize: '14px',
                fontWeight: '500'
            }}>
                📭 Нет новостей по этому узлу
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {news.map(item => (
                <div key={item.id} style={{
                    padding: '14px',
                    background: 'rgba(15, 23, 42, 0.5)',
                    borderRadius: '12px',
                    border: '1px solid rgba(99, 102, 241, 0.2)',
                    transition: 'all 0.2s'
                }}>
                    <div style={{
                        fontWeight: '700',
                        marginBottom: '8px',
                        fontSize: '14px',
                        color: '#e0e7ff',
                        lineHeight: 1.4
                    }}>
                        {item.title}
                    </div>
                    <div style={{
                        fontSize: '11px',
                        color: '#818cf8',
                        marginBottom: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontWeight: '500'
                    }}>
                        <span>📅 {item.date}</span>
                    </div>
                    <div style={{
                        fontSize: '12px',
                        color: '#c7d2fe',
                        lineHeight: 1.5,
                        fontWeight: '500'
                    }}>
                        {item.summary}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default RelatedNews;