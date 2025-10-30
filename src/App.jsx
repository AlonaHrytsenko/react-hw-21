import { useDispatch, useSelector } from 'react-redux'

import { submitAnswers } from './components/features/questionnaire/questionnaireSlice'
import Question from './components/Question/Question'
import Result from './components/Result/Result'

function App() {
  const dispatch = useDispatch()
  const { questions, result } = useSelector((state) => state.questionnaire)

  return (
    <div style={{ maxWidth: 600, margin: '40px auto' }}>
      <h1>Questionnaire</h1>

      {!result && (
        <>
          {questions.map((q) => (
            <Question key={q.id} {...q} />
          ))}

          <button
            onClick={() => dispatch(submitAnswers())}
            style={{
              padding: '10px 20px',
              background: '#4f46e5',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Отправить
          </button>
        </>
      )}

      <Result />
    </div>
  )
}

export default App
