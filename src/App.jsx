import React, { useState } from 'react';
import questionsData from './data/image_questions.json';
import QuestionBoard from './components/QuestionBoard';
import './index.css';

function App() {
  const [activeQuestionId, setActiveQuestionId] = useState(questionsData.length > 0 ? questionsData[0].id : null);

  const activeQuestion = questionsData.find(q => q.id === activeQuestionId);

  return (
    <div className="app-container">
      <header>
        <h1>Luyện Tập Tự Luận - Bảng So Sánh</h1>
      </header>

      <main>
        <div className="question-selector glass-panel">
          {questionsData.map((q, index) => (
            <button
              key={q.id}
              className={`question-pill ${activeQuestionId === q.id ? 'active' : ''}`}
              onClick={() => setActiveQuestionId(q.id)}
            >
              Bảng {index + 1}
            </button>
          ))}
        </div>

        <QuestionBoard questionData={activeQuestion} />
      </main>
    </div>
  );
}

export default App;
