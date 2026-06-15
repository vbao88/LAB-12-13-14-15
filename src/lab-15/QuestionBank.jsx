import React, { useReducer } from 'react';

// 1. Định nghĩa state ban đầu
const initialState = {
  questions: [
    {
      id: 1,
      question: 'What is the capital of Australia?',
      options: ['Sydney', 'Canberra', 'Melbourne', 'Perth'],
      answer: 'Canberra',
    },
    {
      id: 2,
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      answer: 'Mars',
    },
    {
      id: 3,
      question: 'What is the largest ocean on Earth?',
      options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
      answer: 'Pacific',
    }
  ],
  currentQuestion: 0,
  selectedOption: '',
  score: 0,
  showScore: false,
};

// 2. Định nghĩa hàm reducer
function quizReducer(state, action) {
  switch (action.type) {
    case 'SELECT_OPTION':
      return { ...state, selectedOption: action.payload };
      
    case 'NEXT_QUESTION':
      // Kiểm tra đáp án đúng
      const isCorrect = state.selectedOption === state.questions[state.currentQuestion].answer;
      const newScore = isCorrect ? state.score + 1 : state.score;
      
      const nextQuestionIndex = state.currentQuestion + 1;
      
      // Nếu còn câu hỏi thì chuyển câu tiếp, nếu hết thì show điểm
      if (nextQuestionIndex < state.questions.length) {
        return { 
          ...state, 
          currentQuestion: nextQuestionIndex, 
          selectedOption: '', 
          score: newScore 
        };
      } else {
        return { ...state, showScore: true, score: newScore };
      }
      
    case 'RESTART_QUIZ':
      return initialState;
      
    default:
      return state;
  }
}

function QuestionBank() {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  // Nếu đã hoàn thành bài thi
  if (state.showScore) {
    return (
      <div style={{ backgroundColor: '#282c34', color: 'white', padding: '40px', textAlign: 'center', borderRadius: '8px' }}>
        <h1>Your Score: {state.score}/{state.questions.length}</h1>
        <button 
          onClick={() => dispatch({ type: 'RESTART_QUIZ' })}
          style={{ padding: '10px 20px', fontSize: '18px', cursor: 'pointer', marginTop: '20px' }}
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  // Đang làm bài thi
  const question = state.questions[state.currentQuestion];

  return (
    <div style={{ backgroundColor: '#282c34', color: 'white', padding: '40px', textAlign: 'center', borderRadius: '8px' }}>
      <h2>Question {state.currentQuestion + 1}</h2>
      <h1>{question.question}</h1>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', margin: '20px 0', flexWrap: 'wrap' }}>
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => dispatch({ type: 'SELECT_OPTION', payload: option })}
            style={{
              padding: '10px 20px',
              fontSize: '18px',
              cursor: 'pointer',
              backgroundColor: state.selectedOption === option ? '#a8a8a8' : '#f0f0f0',
              border: state.selectedOption === option ? '2px solid black' : '1px solid #ccc',
              color: 'black'
            }}
          >
            {option}
          </button>
        ))}
      </div>

      <button
        onClick={() => dispatch({ type: 'NEXT_QUESTION' })}
        disabled={!state.selectedOption} // Khóa nút Next nếu chưa chọn đáp án
        style={{
          padding: '10px 30px',
          fontSize: '18px',
          cursor: state.selectedOption ? 'pointer' : 'not-allowed',
          backgroundColor: state.selectedOption ? '#e0e0e0' : '#555',
          color: state.selectedOption ? 'black' : '#888',
          border: 'none'
        }}
      >
        Next
      </button>
    </div>
  );
}

export default QuestionBank;