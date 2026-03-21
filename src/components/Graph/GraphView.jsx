// components/Graph/GraphView.jsx
import React, { useState, useEffect } from 'react';

const GraphView = ({ data, onNodeClick, selectedNode }) => {
    const [nodePositions, setNodePositions] = useState({});
    const [containerWidth, setContainerWidth] = useState(800);

    // Вычисляем позиции узлов (как у вас было)
    useEffect(() => {
        if (data?.nodes) {
            const positions = {};
            const centerX = containerWidth / 2;

            if (selectedNode) {
                positions[selectedNode.id] = { x: centerX, y: 50 };
                const otherNodes = data.nodes.filter(n => n.id !== selectedNode.id);
                const radius = 150;
                const angleStep = (2 * Math.PI) / otherNodes.length;
                otherNodes.forEach((node, index) => {
                    const angle = -Math.PI / 2 + (index + 1) * angleStep - (angleStep / 2);
                    positions[node.id] = {
                        x: centerX + radius * Math.cos(angle),
                        y: 180 + radius * Math.sin(angle) * 0.6
                    };
                });
            } else {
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
                    zIndex: 1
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
                            {isConnectedToSelected && (
                                <line
                                    x1={sourcePos.x}
                                    y1={sourcePos.y}
                                    x2={targetPos.x}
                                    y2={targetPos.y}
                                    stroke="#6366f1"
                                    strokeWidth={8}
                                    strokeOpacity="0.2"
                                    style={{ filter: 'blur(6px)' }}
                                />
                            )}
                            <line
                                x1={sourcePos.x}
                                y1={sourcePos.y}
                                x2={targetPos.x}
                                y2={targetPos.y}
                                stroke={isConnectedToSelected ? 'url(#lineGradient)' : '#475569'}
                                strokeWidth={isConnectedToSelected ? 3 : 2}
                                strokeOpacity={isConnectedToSelected ? 1 : 0.6}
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
            {/* КОНТЕЙНЕР С ПРОКРУТКОЙ */}
            <div
                id="graph-container"
                style={{
                    position: 'relative',
                    height: '280px',
                    width: '100%',
                    overflowY: 'auto'
                }}
            >
                {/* СТАТИСТИКА - САМЫЙ ВЕРХНИЙ СЛОЙ */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '20px',
                    color: '#94a3b8',
                    fontSize: '13px',
                    fontWeight: '500',
                    position: 'sticky',
                    top: 0,
                    background: '#0f172a',
                    zIndex: 20,
                    padding: '8px 0'
                }}>
                    📊 {data?.nodes?.length || 0} узлов • {data?.links?.length || 0} связей
                </div>

                {/* КОНТЕЙНЕР ДЛЯ ГРАФА */}
                <div style={{ position: 'relative', minHeight: '300px' }}>
                    {/* ЛИНИИ (сзади) */}
                    {renderLinks()}

                    {/* КРУЖКИ (спереди) */}
                    <div style={{ position: 'relative', zIndex: 10 }}>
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
                                >
                                    <span style={{ fontSize: '30px' }}>
                                        {node.type === 'person' ? '👤' : node.type === 'organization' ? '🏢' : '📅'}
                                    </span>
                                    <span style={{
                                        textAlign: 'center',
                                        maxWidth: '80px',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap'
                                    }}>
                                        {node.name}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GraphView;