import React, { useState } from 'react';
import { RefreshCw, Eye, EyeOff } from 'lucide-react';

export default function QuestionBoard({ questionData }) {
  const [userAnswers, setUserAnswers] = useState({});
  const [showReference, setShowReference] = useState(false);

  React.useEffect(() => {
    setUserAnswers({});
    setShowReference(false);
  }, [questionData]);

  if (!questionData) return <div className="glass-panel">Vui lòng chọn một câu hỏi.</div>;

  const isTableFormat = questionData.headers && questionData.rows;

  const handleClear = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bài làm hiện tại không?')) {
      setUserAnswers({});
    }
  };

  const handleCellChange = (rIndex, cIndex, value) => {
    setUserAnswers(prev => ({
      ...prev,
      [`${rIndex}-${cIndex}`]: value
    }));
  };

  return (
    <div className="glass-panel">
      <div className="controls" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <button className="btn btn-outline" onClick={handleClear}>
          <RefreshCw size={18} />
          Làm lại từ đầu
        </button>
        
        {!showReference ? (
          <button className="btn btn-primary" onClick={() => setShowReference(true)}>
            <Eye size={18} /> Xem đáp án để tự dò
          </button>
        ) : (
          <button className="btn btn-primary" onClick={() => setShowReference(false)}>
            <EyeOff size={18} /> Ẩn đáp án
          </button>
        )}
      </div>

      <div style={{ marginBottom: '1.5rem', background: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--accent-color)' }}>
        <h3 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Đề bài:</h3>
        <p style={{ fontSize: '1.2rem', fontWeight: 600 }}>{questionData.question}</p>
      </div>

      {isTableFormat ? (
        <div className="table-responsive" style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table className="practice-table">
            <thead>
              <tr>
                {questionData.headers.map((h, i) => <th key={i}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {questionData.rows.map((row, rIndex) => (
                <tr key={rIndex}>
                  <td className="row-header" style={{ fontSize: '1.1rem' }}>{row[0]}</td>
                  {row.slice(1).map((cell, cIndex) => {
                    const realCIndex = cIndex + 1;
                    return (
                      <td key={realCIndex}>
                        <textarea
                          className="table-input"
                          placeholder="Nhập ý của bạn vào đây..."
                          value={userAnswers[`${rIndex}-${realCIndex}`] || ''}
                          onChange={(e) => handleCellChange(rIndex, realCIndex, e.target.value)}
                        />
                        {showReference && (
                          <div className="table-ref-answer" style={{ marginTop: '0.8rem', padding: '1rem', background: 'rgba(16, 185, 129, 0.15)', borderLeft: '4px solid var(--success-color)', borderRadius: '4px' }}>
                            <strong style={{ display: 'block', marginBottom: '0.3rem', color: 'var(--success-color)' }}>Đáp án mẫu:</strong> 
                            <span style={{ fontSize: '1.05rem', whiteSpace: 'pre-wrap' }}>{cell}</span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="board-grid">
          <div className="board-col">
            <div className="col-header">Bài làm của bạn</div>
            <textarea
              className="content-box"
              style={{ minHeight: '300px', fontSize: '1.1rem' }}
              placeholder="Nhập câu trả lời của bạn vào đây..."
              value={userAnswers['text'] || ''}
              onChange={(e) => setUserAnswers({text: e.target.value})}
            />
          </div>
          
          {showReference && (
            <div className="board-col" style={{ animation: 'fadeIn 0.3s ease' }}>
              <div className="col-header" style={{ color: 'var(--success-color)' }}>Đáp án mẫu</div>
              <div className="content-box" style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                <pre style={{ fontSize: '1.1rem' }}>{questionData.answer}</pre>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
