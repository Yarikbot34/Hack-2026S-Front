import React, { useState } from 'react';
import SearchBar from '../components/Search/SearchBar';
import AnswerPanel from '../components/Search/AnswerPanel';
import GraphView from '../components/Graph/GraphView';
import FiltersPanel from '../components/Filters/FiltersPanel';
import NewsList from '../components/News/NewsList';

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
        ],
        links: [
            { source: 'elon', target: 'spacex', relation: 'основатель' },
            { source: 'elon', target: 'tesla', relation: 'CEO' },
        ]
    };

    const handleSearch = async (query) => {
        setLoading(true);
        setSearchQuery(query);
        setTimeout(() => {
            setAnswer(`По запросу "${query}" найдены материалы. Илон Маск связан с SpaceX и Tesla.`);
            setLoading(false);
        }, 1000);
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
                <h1 style={{ margin: 0, fontSize: '28px' }}>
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
                        <div style={{
                            background: '#1e293b',
                            padding: '24px',
                            borderRadius: '16px'
                        }}>
                            <SearchBar onSearch={handleSearch} loading={loading} />
                            {answer && <AnswerPanel answer={answer} query={searchQuery} />}
                        </div>

                        <div style={{
                            background: '#1e293b',
                            padding: '24px',
                            borderRadius: '16px'
                        }}>
                            <h2 style={{
                                margin: '0 0 20px',
                                fontSize: '20px'
                            }}>
                                Граф связей
                            </h2>
                            <GraphView
                                data={mockGraphData}
                                onNodeClick={setSelectedNode}
                                selectedNode={selectedNode}
                            />
                        </div>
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
                                fontSize: '20px'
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
                                fontSize: '20px'
                            }}>
                                Новости
                            </h2>
                            <NewsList selectedNode={selectedNode} filters={filters} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;