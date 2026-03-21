import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';

const NewsModal = ({ article, onClose }) => {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    if (!article) return null;

    // Рендерим в портал, чтобы модалка была вне всех родительских стилей
    return ReactDOM.createPortal(
        <div
            style={{
                all: 'initial',
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                width: '100%',
                height: '100%',
                zIndex: 99999,
                display: 'block',
            }}
        >
            {/* Затемненный фон */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.85)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    cursor: 'pointer',
                }}
                onClick={onClose}
            />

            {/* Центрирование */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px',
                }}
            >
                {/* Модальное окно */}
                <div
                    style={{
                        backgroundColor: '#1e293b',
                        borderRadius: '24px',
                        width: '90%',
                        maxWidth: '1200px',
                        height: 'auto',
                        maxHeight: '85vh',
                        overflow: 'auto',
                        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
                        border: '2px solid #6366f1',
                        display: 'flex',
                        flexDirection: 'column',
                        fontFamily: 'system-ui, -apple-system, "Inter", sans-serif',
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div
                        style={{
                            padding: '28px 32px',
                            borderBottom: '1px solid #334155',
                            backgroundColor: '#0f172a',
                            borderTopLeftRadius: '24px',
                            borderTopRightRadius: '24px',
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px' }}>
                            <div style={{ flex: 1 }}>
                                <h2 style={{
                                    margin: '0 0 12px 0',
                                    fontSize: '26px',
                                    fontWeight: 'bold',
                                    color: '#ffffff',
                                    lineHeight: 1.3,
                                }}>
                                    {article.title}
                                </h2>
                                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                    <span style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        padding: '6px 12px',
                                        backgroundColor: 'rgba(99, 102, 241, 0.2)',
                                        borderRadius: '8px',
                                        fontSize: '13px',
                                        color: '#a5b4fc',
                                    }}>
                                        📅 {article.publication_date || article.date}
                                    </span>
                                    {article.category && (
                                        <span style={{
                                            padding: '6px 12px',
                                            backgroundColor: 'rgba(99, 102, 241, 0.15)',
                                            borderRadius: '8px',
                                            fontSize: '13px',
                                            color: '#818cf8',
                                        }}>
                                            {article.category}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                style={{
                                    background: 'rgba(239, 68, 68, 0.2)',
                                    border: 'none',
                                    borderRadius: '12px',
                                    padding: '10px 16px',
                                    cursor: 'pointer',
                                    color: '#ef4444',
                                    fontSize: '24px',
                                    lineHeight: 1,
                                    fontWeight: 'bold',
                                    minWidth: '48px',
                                    minHeight: '48px',
                                    transition: 'all 0.2s',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.4)';
                                    e.currentTarget.style.transform = 'scale(1.05)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.2)';
                                    e.currentTarget.style.transform = 'scale(1)';
                                }}
                            >
                                ✕
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div
                        style={{
                            padding: '32px 40px',
                            backgroundColor: '#1e293b',
                            flex: 1,
                            overflowY: 'auto',
                            fontSize: '16px',
                            lineHeight: 1.7,
                            color: '#e2e8f0',
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word',
                        }}
                    >
                        {article.fullText || article.text || article.summary || 'Нет текста статьи'}
                    </div>

                    {/* Footer */}
                    <div
                        style={{
                            padding: '20px 32px',
                            borderTop: '1px solid #334155',
                            backgroundColor: '#0f172a',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            borderBottomLeftRadius: '24px',
                            borderBottomRightRadius: '24px',
                        }}
                    >
                        <button
                            onClick={onClose}
                            style={{
                                padding: '12px 32px',
                                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                                border: 'none',
                                borderRadius: '12px',
                                color: '#ffffff',
                                fontSize: '15px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 8px 20px rgba(99, 102, 241, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            Закрыть
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default NewsModal;