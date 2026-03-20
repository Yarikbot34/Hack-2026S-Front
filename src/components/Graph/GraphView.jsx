import React from 'react';

const GraphView = ({ data, onNodeClick, selectedNode }) => {
    return (
        <div>
            <div style={{
                minHeight: '320px',
                background: '#0f172a',
                borderRadius: '12px',
                padding: '24px'
            }}>
                <div style={{
                    textAlign: 'center',
                    marginBottom: '20px',
                    color: '#94a3b8',
                    fontSize: '13px',
                    fontWeight: '500'
                }}>
                    📊 {data?.nodes?.length || 0} узлов • {data?.links?.length || 0} связей
                </div>
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    {data?.nodes?.map(node => (
                        <button
                            key={node.id}
                            onClick={() => onNodeClick(node)}
                            style={{
                                padding: '10px 24px',
                                background: selectedNode?.id === node.id ? '#6366f1' : '#1e293b',
                                border: selectedNode?.id === node.id ? 'none' : '1px solid #334155',
                                borderRadius: '40px',
                                color: 'white',
                                cursor: 'pointer',
                                fontSize: '14px',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: selectedNode?.id === node.id ? '600' : '400',
                                transition: 'all 0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                            onMouseEnter={(e) => {
                                if (selectedNode?.id !== node.id) {
                                    e.target.style.background = '#334155';
                                    e.target.style.transform = 'translateY(-2px)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (selectedNode?.id !== node.id) {
                                    e.target.style.background = '#1e293b';
                                    e.target.style.transform = 'translateY(0)';
                                }
                            }}
                        >
              <span>
                {node.type === 'person' ? '👤' : node.type === 'organization' ? '🏢' : '📅'}
              </span>
                            {node.name}
                        </button>
                    ))}
                </div>
            </div>
            {selectedNode && (
                <div style={{
                    marginTop: '16px',
                    padding: '14px 16px',
                    background: '#0f172a',
                    borderRadius: '12px',
                    borderLeft: '3px solid #6366f1',
                    fontSize: '13px'
                }}>
                    <strong style={{ color: '#6366f1' }}>✓ Выбрано:</strong> {selectedNode.name}
                    <span style={{ color: '#94a3b8', marginLeft: '8px' }}>
            ({selectedNode.type === 'person' ? 'Человек' : 'Организация'})
          </span>
                </div>
            )}
        </div>
    );
};

export default GraphView;