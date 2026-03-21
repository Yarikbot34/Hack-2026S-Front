import React from 'react';

const GraphView = ({ data, onNodeClick, selectedNode }) => {
    return (
        <div style={{
            minHeight: '300px',
            background: 'rgba(15, 23, 42, 0.5)',
            borderRadius: '12px',
            padding: '20px',
            border: '1px solid rgba(99, 102, 241, 0.2)'
        }}>
            <div style={{
                textAlign: 'center',
                marginBottom: '16px',
                color: '#a5b4fc',
                fontSize: '12px',
                fontWeight: '600'
            }}>
                📊 {data?.nodes?.length || 0} узлов • {data?.links?.length || 0} связей
            </div>

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                {data?.nodes?.map(node => (
                    <button
                        key={node.id}
                        onClick={() => onNodeClick(node)}
                        style={{
                            padding: '9px 22px',
                            background: selectedNode?.id === node.id
                                ? 'rgba(99, 102, 241, 0.4)'
                                : 'rgba(15, 23, 42, 0.6)',
                            border: selectedNode?.id === node.id
                                ? '2px solid #818cf8'
                                : '1px solid rgba(99, 102, 241, 0.3)',
                            borderRadius: '40px',
                            color: '#e0e7ff',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: selectedNode?.id === node.id ? '700' : '600',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}
                        onMouseEnter={(e) => {
                            if (selectedNode?.id !== node.id) {
                                e.target.style.background = 'rgba(30, 41, 59, 0.7)';
                                e.target.style.transform = 'translateY(-2px)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (selectedNode?.id !== node.id) {
                                e.target.style.background = selectedNode?.id === node.id
                                    ? 'rgba(99, 102, 241, 0.4)'
                                    : 'rgba(15, 23, 42, 0.6)';
                                e.target.style.transform = 'translateY(0)';
                            }
                        }}
                    >
                        {node.type === 'person' ? '👤' : node.type === 'organization' ? '🏢' : '📅'}
                        {node.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default GraphView;