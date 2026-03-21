import React, { useState } from 'react';
import SearchBar from '../components/Search/SearchBar';
import AnswerPanel from '../components/Search/AnswerPanel';
import GraphView from '../components/Graph/GraphView';
import FiltersPanel from '../components/Filters/FiltersPanel';
import NewsList from '../components/News/NewsList';
import RelatedNews from '../components/News/RelatedNews';

const Dashboard = () => {
    const [selectedNode, setSelectedNode] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [answer, setAnswer] = useState('');
    const [filters, setFilters] = useState({ date: '', topic: '' });
    const [loading, setLoading] = useState(false);

    const mockGraphData = {
        nodes: [
            { id: 'elon', name: 'Илон Маск', type: 'person' },
            { id: 'spacex', name: 'SpaceX', type: 'organization' },
            { id: 'tesla', name: 'Tesla', type: 'organization' },
            { id: 'neuralink', name: 'Neuralink', type: 'organization' },  // ✅ Добавлен узел
        ],
        links: [
            { source: 'elon', target: 'spacex', relation: 'основатель' },
            { source: 'elon', target: 'tesla', relation: 'CEO' },
            { source: 'elon', target: 'neuralink', relation: 'сооснователь' },  // ✅ Добавлена связь
        ]
    };

    const handleSearch = async (query) => {
        setLoading(true);
        setSearchQuery(query);
        setTimeout(() => {
            setAnswer(`По запросу "${query}" найдены материалы. Илон Маск связан с SpaceX и Tesla. 
Основные события: запуск Starship, новые планы по колонизации Марса, рекордные продажи Tesla.`);
            setLoading(false);
        }, 1000);
    };

    const getNodeType = (type) => {
        if (type === 'person') return 'Человек';
        if (type === 'organization') return 'Организация';
        return 'Событие';
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
            width: '100%',
            padding: '16px 24px'
        }}>
            {/* Header с поиском - на всю ширину */}
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto 20px'
            }}>
                <SearchBar onSearch={handleSearch} loading={loading} />
            </div>

            {/* Main Content Grid */}
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: '1fr 320px',
                gap: '16px'
            }}>
                {/* Left Column - шире */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* Ответ AI */}
                    {answer && (
                        <div style={{
                            background: 'rgba(30, 41, 59, 0.6)',
                            backdropFilter: 'blur(12px)',
                            padding: '20px',
                            borderRadius: '16px',
                            border: '1px solid rgba(99, 102, 241, 0.2)',
                            boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)'
                        }}>
                            <AnswerPanel answer={answer} query={searchQuery} />
                        </div>
                    )}

                    {/* Выбранный узел */}
                    {selectedNode && (
                        <div style={{
                            background: 'rgba(30, 41, 59, 0.6)',
                            backdropFilter: 'blur(12px)',
                            padding: '14px 20px',
                            borderRadius: '14px',
                            border: '1px solid rgba(99, 102, 241, 0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            boxShadow: '0 4px 24px rgba(0, 0, 0, 0.2)'
                        }}>
                            <span style={{ fontSize: '20px' }}>
                                {selectedNode.type === 'person' ? '👤' : '🏢'}
                            </span>
                            <div>
                                <span style={{
                                    color: '#818cf8',
                                    fontSize: '13px',
                                    fontWeight: '600'
                                }}>✓ Выбрано:</span>
                                <span style={{
                                    color: '#e0e7ff',
                                    fontSize: '15px',
                                    fontWeight: '700',
                                    marginLeft: '8px'
                                }}>{selectedNode.name}</span>
                                <span style={{
                                    color: '#c7d2fe',
                                    fontSize: '11px',
                                    marginLeft: '8px',
                                    background: 'rgba(99, 102, 241, 0.3)',
                                    padding: '3px 10px',
                                    borderRadius: '20px',
                                    fontWeight: '600'
                                }}>{getNodeType(selectedNode.type)}</span>
                            </div>
                        </div>
                    )}

                    {/* Граф связей */}
                    <div style={{
                        background: 'rgba(30, 41, 59, 0.6)',
                        backdropFilter: 'blur(12px)',
                        padding: '20px',
                        borderRadius: '16px',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        minHeight: '380px',
                        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)'
                    }}>
                        <h2 style={{
                            margin: '0 0 16px',
                            fontSize: '16px',
                            color: '#e0e7ff',
                            fontWeight: '700',
                            letterSpacing: '0.3px'
                        }}>Граф связей</h2>
                        <GraphView
                            data={mockGraphData}
                            onNodeClick={setSelectedNode}
                            selectedNode={selectedNode}
                        />
                    </div>

                    {/* Новости по выбранному узлу */}
                    {selectedNode && (
                        <div style={{
                            background: 'rgba(30, 41, 59, 0.6)',
                            backdropFilter: 'blur(12px)',
                            padding: '20px',
                            borderRadius: '16px',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            borderLeft: '3px solid #ef4444',
                            boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)'
                        }}>
                            <h2 style={{
                                margin: '0 0 16px',
                                fontSize: '16px',
                                color: '#e0e7ff',
                                fontWeight: '700',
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

                {/* Right Column - два блока */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* Фильтры */}
                    <div style={{
                        background: 'rgba(30, 41, 59, 0.6)',
                        backdropFilter: 'blur(12px)',
                        padding: '20px',
                        borderRadius: '16px',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)'
                    }}>
                        <h2 style={{
                            margin: '0 0 16px',
                            fontSize: '16px',
                            color: '#e0e7ff',
                            fontWeight: '700'
                        }}>Фильтры</h2>
                        <FiltersPanel filters={filters} onFilterChange={setFilters} />
                    </div>

                    {/* Последние новости */}
                    <div style={{
                        background: 'rgba(30, 41, 59, 0.6)',
                        backdropFilter: 'blur(12px)',
                        padding: '20px',
                        borderRadius: '16px',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        flex: 1,
                        minHeight: '280px',
                        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)'
                    }}>
                        <h2 style={{
                            margin: '0 0 16px',
                            fontSize: '16px',
                            color: '#e0e7ff',
                            fontWeight: '700',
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
    );
};

export default Dashboard;