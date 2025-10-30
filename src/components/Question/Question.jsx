import styles from './Question.module.css'
import { useDispatch, useSelector } from 'react-redux'
import { answerQuestion } from '../features/questionnaire/questionnaireSlice'

const Question = ({ id, text, options }) => {
  const dispatch = useDispatch()
  const selected = useSelector(
    (state) => state.questionnaire.questions.find((q) => q.id === id)?.answer
  )

  return (
    <div className={styles.question}>
      <h3>{text}</h3>
      <div className={styles.options}>
        {options.map((opt) => (
          <button
            key={opt}
            className={`${styles.option} ${
              selected === opt ? styles.active : ''
            }`}
            onClick={() => dispatch(answerQuestion({ id, answer: opt }))}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Question
