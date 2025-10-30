import React from 'react'
import styles from './Result.module.css'
import { useSelector, useDispatch } from 'react-redux'
import { reset } from '../features/questionnaire/questionnaireSlice'

const Result = () => {
  const result = useSelector((state) => state.questionnaire.result)
  const dispatch = useDispatch()

  if (!result) return null

  return (
    <div className={styles.result}>
      <h2>{result}</h2>
      <button onClick={() => dispatch(reset())}>Try again</button>
    </div>
  )
}

export default Result
