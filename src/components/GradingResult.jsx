import React from 'react';
import { CheckCircle2, AlertCircle, XCircle } from 'lucide-react';

export default function GradingResult({ result }) {
  if (!result) return null;

  const getScoreColor = (score) => {
    const s = parseFloat(score);
    if (isNaN(s)) return 'score-med';
    if (s >= 8) return 'score-high';
    if (s >= 5) return 'score-med';
    return 'score-low';
  };

  const getScoreIcon = (score) => {
    const s = parseFloat(score);
    if (isNaN(s)) return <AlertCircle size={24} className="text-warning-color" />;
    if (s >= 8) return <CheckCircle2 size={24} className="text-success-color" />;
    if (s >= 5) return <AlertCircle size={24} className="text-warning-color" />;
    return <XCircle size={24} className="text-error-color" />;
  };

  return (
    <div className="glass-panel grading-panel">
      <div className="score-display">
        <div className={`score-circle ${getScoreColor(result.score)}`}>
          {result.score}
        </div>
        <div>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Kết quả chấm {getScoreIcon(result.score)}
          </h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>AI đã phân tích ngữ nghĩa câu trả lời của bạn</p>
        </div>
      </div>

      <div className="feedback-text">
        <p>{result.feedback}</p>
      </div>

      {result.missingPoints && result.missingPoints.length > 0 && (
        <div className="missing-points">
          <h4><AlertCircle size={16} style={{display: 'inline', marginRight: '4px'}}/> Các ý còn thiếu:</h4>
          <ul>
            {result.missingPoints.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
