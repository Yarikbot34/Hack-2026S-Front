import React from 'react';

const AnswerPanel = ({ answer, query }) => {
    if (!answer) return null;

    return (
        <div>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '12px'
            }}>
                <span style={{ fontSize: '18px' }}>🤖</span>
                <h3 style={{
                    margin: 0,
                    fontSize: '14px',
                    color: '#e0e7ff',
                    fontWeight: '700'
                }}>
                    Ответ на запрос: "{query}"
                </h3>
            </div>
            <p style={{
                margin: 0,
                lineHeight: 1.65,
                color: '#c7d2fe',
                fontSize: '14px',
                fontWeight: '500'
            }}>{answer}</p>
        </div>
    );
};

export default AnswerPanel;