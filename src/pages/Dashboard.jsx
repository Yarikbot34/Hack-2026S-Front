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

    const graphData = {
        nodes: [
            { id: 'elon', name: 'Илон Маск', type: 'person', isCenter: true },
            { id: 'spacex', name: 'SpaceX', type: 'organization' },
            { id: 'tesla', name: 'Tesla', type: 'organization' },
            { id: 'neuralink', name: 'Neuralink', type: 'organization' }
        ],
        links: [
            { source: 'elon', target: 'spacex', relation: 'основатель' },
            { source: 'elon', target: 'tesla', relation: 'CEO' },
            { source: 'elon', target: 'neuralink', relation: 'сооснователь' }
        ]
    };

    // SVG иконка газеты
    const NewspaperIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <line x1="6" y1="8" x2="18" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="6" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="6" y1="16" x2="10" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M18 12H16V16H18V12Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        </svg>
    );

    // SVG иконка огонька (тренды/популярное)
    const FireIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C12 2 8 6 8 10C8 12.2091 9.79086 14 12 14C14.2091 14 16 12.2091 16 10C16 6 12 2 12 2Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <path d="M12 14C8.68629 14 6 16.6863 6 20H18C18 16.6863 15.3137 14 12 14Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <path d="M12 10C12 8.89543 11.1046 8 10 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
    );

    const handleSearch = async (query) => {
        setLoading(true);
        setSearchQuery(query);
        setTimeout(() => {
            setAnswer(`По запросу "${query}" найдены материалы. Илон Маск связан с SpaceX, Tesla и Neuralink. 
Основные события: запуск Starship, новые планы по колонизации Марса, рекордные продажи Tesla, разработки Neuralink.`);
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
            <div style={{ maxWidth: '1400px', margin: '0 auto 20px' }}>
                <SearchBar onSearch={handleSearch} loading={loading} />
            </div>

            <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 320px', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
                                <span style={{ color: '#818cf8', fontSize: '13px', fontWeight: '600' }}>✓ Выбрано:</span>
                                <span style={{ color: '#e0e7ff', fontSize: '15px', fontWeight: '700', marginLeft: '8px' }}>{selectedNode.name}</span>
                                <span style={{ color: '#c7d2fe', fontSize: '11px', marginLeft: '8px', background: 'rgba(99, 102, 241, 0.3)', padding: '3px 10px', borderRadius: '20px', fontWeight: '600' }}>{getNodeType(selectedNode.type)}</span>
                            </div>
                        </div>
                    )}

                    <div style={{
                        background: 'rgba(30, 41, 59, 0.6)',
                        backdropFilter: 'blur(12px)',
                        padding: '20px',
                        borderRadius: '16px',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        minHeight: '450px',
                        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)'
                    }}>
                        <h2 style={{ margin: '0 0 16px', fontSize: '16px', color: '#e0e7ff', fontWeight: '700', letterSpacing: '0.3px' }}>Граф связей</h2>
                        <GraphView data={graphData} onNodeClick={setSelectedNode} selectedNode={selectedNode} />
                    </div>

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
                                <NewspaperIcon />
                                Новости о: {selectedNode.name}
                            </h2>
                            <RelatedNews selectedNode={selectedNode} />
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{
                        background: 'rgba(30, 41, 59, 0.6)',
                        backdropFilter: 'blur(12px)',
                        padding: '20px',
                        borderRadius: '16px',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)'
                    }}>
                        <h2 style={{ margin: '0 0 16px', fontSize: '16px', color: '#e0e7ff', fontWeight: '700' }}>Фильтры</h2>
                        <FiltersPanel filters={filters} onFilterChange={setFilters} />
                    </div>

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
                            <FireIcon />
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