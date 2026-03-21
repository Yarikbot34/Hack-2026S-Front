// components/Graph/GraphView.jsx
import React, { useState, useEffect } from 'react';

const GraphView = ({ data, onNodeClick, selectedNode }) => {
    const [nodePositions, setNodePositions] = useState({});
    const [containerWidth, setContainerWidth] = useState(800);

    // Вычисляем позиции узлов
    useEffect(() => {
        if (data?.nodes) {
            const positions = {};
            const centerX = containerWidth / 2;

            if (selectedNode) {
                // Выбранный узел в центре сверху
                positions[selectedNode.id] = { x: centerX, y: 50 };

                // Остальные узлы распределяем вокруг
                const otherNodes = data.nodes.filter(n => n.id !== selectedNode.id);
                const radius = 150;
                const angleStep = (2 * Math.PI) / otherNodes.length;

                otherNodes.forEach((node, index) => {
                    // Распределяем узлы полукругом снизу
                    const angle = -Math.PI / 2 + (index + 1) * angleStep - (angleStep / 2);
                    positions[node.id] = {
                        x: centerX + radius * Math.cos(angle),
                        y: 180 + radius * Math.sin(angle) * 0.6
                    };
                });
            } else {
                // Без выбора - распределяем все узлы равномерно
                const radius = 120;
                const angleStep = (2 * Math.PI) / data.nodes.length;

                data.nodes.forEach((node, index) => {
                    const angle = index * angleStep - Math.PI / 2;
                    positions[node.id] = {
                        x: centerX + radius * Math.cos(angle),
                        y: 130 + radius * Math.sin(angle) * 0.4
                    };
                });
            }

            setNodePositions(positions);
        }
    }, [data, selectedNode, containerWidth]);

    // Обновляем ширину контейнера
    useEffect(() => {
        const updateWidth = () => {
            const container = document.getElementById('graph-container');
            if (container) {
                setContainerWidth(container.offsetWidth);
            }
        };

        updateWidth();
        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
    }, []);

    // Отрисовка линий связей
    const renderLinks = () => {
        if (!data?.links || Object.keys(nodePositions).length === 0) return null;

        return (
            <svg
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    zIndex: 0
                }}
            >
                <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                    </linearGradient>
                </defs>
                {data.links.map((link, index) => {
                    const sourcePos = nodePositions[link.source];
                    const targetPos = nodePositions[link.target];

                    if (!sourcePos || !targetPos) return null;

                    const isConnectedToSelected = selectedNode &&
                        (link.source === selectedNode.id || link.target === selectedNode.id);

                    return (
                        <g key={`link-${index}`}>
                            {/* Свечение для активных линий */}
                            {isConnectedToSelected && (
                                <line
                                    x1={sourcePos.x}
                                    y1={sourcePos.y}
                                    x2={targetPos.x}
                                    y2={targetPos.y}
                                    stroke="#6366f1"
                                    strokeWidth={8}
                                    strokeOpacity="0.2"
                                    style={{
                                        filter: 'blur(6px)',
                                        transition: 'all 0.5s ease'
                                    }}
                                />
                            )}
                            {/* Основная линия */}
                            <line
                                x1={sourcePos.x}
                                y1={sourcePos.y}
                                x2={targetPos.x}
                                y2={targetPos.y}
                                stroke={isConnectedToSelected ? 'url(#lineGradient)' : '#475569'}
                                strokeWidth={isConnectedToSelected ? 3 : 2}
                                strokeOpacity={isConnectedToSelected ? 1 : 0.6}
                                style={{
                                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}
                            />
                        </g>
                    );
                })}
            </svg>
        );
    };

    return (
        <div style={{
            minHeight: '320px',
            background: '#0f172a',
            borderRadius: '12px',
            padding: '24px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Статистика */}
            <div style={{
                textAlign: 'center',
                marginBottom: '20px',
                color: '#94a3b8',
                fontSize: '13px',
                fontWeight: '500'
            }}>
                📊 {data?.nodes?.length || 0} узлов • {data?.links?.length || 0} связей
            </div>

            {/* Контейнер графа */}
            <div
                id="graph-container"
                style={{
                    position: 'relative',
                    height: '280px',
                    width: '100%'
                }}
            >
                {/* Линии связей - рендерим ПЕРЕД узлами */}
                {renderLinks()}

                {/* Узлы графа */}
                {data?.nodes?.map(node => {
                    const pos = nodePositions[node.id];
                    if (!pos) return null;

                    const isSelected = selectedNode?.id === node.id;
                    const isConnectedToSelected = selectedNode && data?.links?.some(
                        link => (link.source === selectedNode.id && link.target === node.id) ||
                            (link.target === selectedNode.id && link.source === node.id)
                    );

                    return (
                        <button
                            key={node.id}
                            onClick={() => onNodeClick(node)}
                            style={{
                                position: 'absolute',
                                left: `${pos.x - 50}px`,
                                top: `${pos.y - 50}px`,
                                width: '100px',
                                height: '100px',
                                borderRadius: '50%',
                                background: isSelected
                                    ? 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)'
                                    : 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                                border: isSelected
                                    ? '3px solid #818cf8'
                                    : isConnectedToSelected
                                        ? '2px solid #6366f1'
                                        : '2px solid #334155',
                                boxShadow: isSelected
                                    ? '0 0 35px rgba(99, 102, 241, 0.7), inset 0 2px 8px rgba(255,255,255,0.15)'
                                    : isConnectedToSelected
                                        ? '0 0 20px rgba(99, 102, 241, 0.4)'
                                        : '0 8px 16px rgba(0,0,0,0.4)',
                                color: 'white',
                                cursor: 'pointer',
                                fontSize: '12px',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: isSelected ? '600' : '500',
                                transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px',
                                zIndex: isSelected ? 20 : (isConnectedToSelected ? 10 : 1),
                                padding: '8px',
                                outline: 'none'
                            }}
                            onMouseEnter={(e) => {
                                if (!isSelected) {
                                    e.currentTarget.style.transform = 'scale(1.08) translateY(-3px)';
                                    e.currentTarget.style.borderColor = '#6366f1';
                                    e.currentTarget.style.boxShadow = '0 12px 28px rgba(99, 102, 241, 0.4)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isSelected) {
                                    e.currentTarget.style.transform = 'scale(1) translateY(0)';
                                    e.currentTarget.style.borderColor = isConnectedToSelected ? '#6366f1' : '#334155';
                                    e.currentTarget.style.boxShadow = isConnectedToSelected
                                        ? '0 0 20px rgba(99, 102, 241, 0.4)'
                                        : '0 8px 16px rgba(0,0,0,0.4)';
                                }
                            }}
                        >
                            <span style={{
                                fontSize: '30px',
                                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))'
                            }}>
                                {node.type === 'person' ? '👤' : node.type === 'organization' ? '🏢' : '📅'}
                            </span>
                            <span style={{
                                textAlign: 'center',
                                lineHeight: '1.2',
                                maxWidth: '80px',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                textShadow: '0 1px 3px rgba(0,0,0,0.6)',
                                fontWeight: isSelected ? '600' : '500'
                            }}>
                                {node.name}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Информация о выбранном узле */}
            {selectedNode && (
                <div style={{
                    marginTop: '16px',
                    padding: '14px 16px',
                    background: '#1e293b',
                    borderRadius: '12px',
                    borderLeft: '3px solid #6366f1',
                    fontSize: '13px',
                    animation: 'fadeIn 0.3s ease'
                }}>
                    <strong style={{ color: '#6366f1' }}>✓ Выбрано: {selectedNode.name}</strong>
                    <span style={{ color: '#94a3b8', marginLeft: '8px' }}>
                        ({selectedNode.type === 'person' ? 'Человек' : 'Организация'})
                    </span>
                </div>
            )}

            {/* CSS анимации */}
            <style>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
};

export default GraphView;