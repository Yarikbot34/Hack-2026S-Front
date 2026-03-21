import React, { useState } from 'react';
import SearchBar from '../components/Search/SearchBar';
import AnswerPanel from '../components/Search/AnswerPanel';
import GraphView from '../components/Graph/GraphView';
import FiltersPanel from '../components/Filters/FiltersPanel';
import NewsList from '../components/News/NewsList';
import RelatedNews from '../components/News/RelatedNews';
import { searchNews, getAIAnswer, fetchGraphData } from '../services/api';

const Dashboard = () => {
    const [selectedNode, setSelectedNode] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [answer, setAnswer] = useState('');
    const [filters, setFilters] = useState({ date: '' });
    const [loading, setLoading] = useState(false);
    const [graphData, setGraphData] = useState({ nodes: [], links: [] });

    // Загрузка графа при монтировании
    React.useEffect(() => {
        const loadGraph = async () => {
            try {
                const data = await fetchGraphData();
                setGraphData(data);
            } catch (err) {
                console.error('Ошибка загрузки графа:', err);
            }
        };
        loadGraph();
    }, []);

    const handleSearch = async (query) => {
        setLoading(true);
        setSearchQuery(query);
        try {
            // Поиск новостей
            await searchNews(query);

            // Получение ответа от AI
            const aiResponse = await getAIAnswer(query);
            setAnswer(aiResponse.answer || aiResponse.message || 'Ответ получен');
        } catch (err) {
            setAnswer('Произошла ошибка при обработке запроса');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getNodeType = (type) => {
        if (type === 'person') return 'Человек';
        if (type === 'organization') return 'Организация';
        return 'Событие';
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: '#0f172a',
            width: '100%'
        }}>
            {/* Header */}
            <div style={{
                background: '#1e293b',
                borderBottom: '1px solid #334155',
                padding: '20px 32px'
            }}>
                <h1 style={{ margin: 0, fontSize: '28px', color: '#f1f5f9' }}>
                    📰 News Intelligence Platform
                </h1>
                <p style={{
                    margin: '8px 0 0',
                    fontSize: '14px',
                    color: '#94a3b8'
                }}>
                    Агрегатор новостей с AI-аналитикой
                </p>
            </div>

            {/* Main Content */}
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '32px'
            }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 380px',
                    gap: '24px'
                }}>
                    {/* Left Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        {/* Поиск + Ответ AI */}
                        <div style={{
                            background: '#1e293b',
                            padding: '24px',
                            borderRadius: '16px'
                        }}>
                            <SearchBar onSearch={handleSearch} loading={loading} />
                            {answer && <AnswerPanel answer={answer} query={searchQuery} />}
                        </div>

                        {/* Выбранный узел */}
                        {selectedNode && (
                            <div style={{
                                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.05))',
                                padding: '14px 20px',
                                borderRadius: '12px',
                                borderLeft: '4px solid #6366f1',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px'
                            }}>
                                <span style={{ fontSize: '20px' }}>
                                    {selectedNode.type === 'person' ? '👤' : '🏢'}
                                </span>
                                <div>
                                    <span style={{
                                        color: '#94a3b8',
                                        fontSize: '13px',
                                        fontWeight: '500'
                                    }}>
                                        ✓ Выбрано:
                                    </span>
                                    <span style={{
                                        color: '#f1f5f9',
                                        fontSize: '15px',
                                        fontWeight: '600',
                                        marginLeft: '8px'
                                    }}>
                                        {selectedNode.name}
                                    </span>
                                    <span style={{
                                        color: '#6366f1',
                                        fontSize: '12px',
                                        marginLeft: '8px',
                                        background: 'rgba(99, 102, 241, 0.2)',
                                        padding: '2px 8px',
                                        borderRadius: '20px'
                                    }}>
                                        {getNodeType(selectedNode.type)}
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Граф связей */}
                        <div style={{
                            background: '#1e293b',
                            padding: '24px',
                            borderRadius: '16px'
                        }}>
                            <h2 style={{
                                margin: '0 0 20px',
                                fontSize: '20px',
                                color: '#f1f5f9'
                            }}>
                                Граф связей
                            </h2>
                            <GraphView
                                data={graphData}
                                onNodeClick={setSelectedNode}
                                selectedNode={selectedNode}
                            />
                        </div>

                        {/* Новости по выбранному узлу */}
                        {selectedNode && (
                            <div style={{
                                background: '#1e293b',
                                padding: '24px',
                                borderRadius: '16px',
                                borderLeft: '4px solid #ef4444'
                            }}>
                                <h2 style={{
                                    margin: '0 0 16px',
                                    fontSize: '18px',
                                    color: '#f1f5f9',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}>
                                    <span>📰</span>
                                    Новости о: {selectedNode.name}
                                </h2>
                                <RelatedNews selectedNode={selectedNode} />
                            </div>
                        )}
                    </div>

                    {/* Right Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div style={{
                            background: '#1e293b',
                            padding: '24px',
                            borderRadius: '16px'
                        }}>
                            <h2 style={{
                                margin: '0 0 20px',
                                fontSize: '20px',
                                color: '#f1f5f9'
                            }}>
                                Фильтры
                            </h2>
                            <FiltersPanel filters={filters} onFilterChange={setFilters} />
                        </div>

                        <div style={{
                            background: '#1e293b',
                            padding: '24px',
                            borderRadius: '16px'
                        }}>
                            <h2 style={{
                                margin: '0 0 20px',
                                fontSize: '20px',
                                color: '#f1f5f9',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}>
                                <span>🔥</span>
                                Последние новости
                            </h2>
                            <NewsList selectedNode={null} filters={filters} limit={3} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;