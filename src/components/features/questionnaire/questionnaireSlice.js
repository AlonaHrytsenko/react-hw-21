import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  questions: [
    {
      id: 1,
      text: 'Question 1?',
      options: ['Option 1', 'Option 2'],
      answer: null,
    },
    {
      id: 2,
      text: 'Question 2?',
      options: ['Option 1', 'Option 2'],
      answer: null,
    },
    {
      id: 3,
      text: 'Question 3?',
      options: ['Option 1', 'Option 2'],
      answer: null,
    },
    {
      id: 4,
      text: 'Question 4?',
      options: ['Option 1', 'Option 2'],
      answer: null,
    },
  ],
  result: null,
}

const questionnaireSlice = createSlice({
  name: 'questionnaire',
  initialState,
  reducers: {
    answerQuestion: (state, action) => {
      const { id, answer } = action.payload
      const question = state.questions.find((q) => q.id === id)
      if (question) question.answer = answer
    },
    submitAnswers: (state) => {
      const yesCount = state.questions.filter(
        (q) => q.answer === 'Option 1'
      ).length
      state.result = `Your score: ${yesCount}`
    },

    reset: (state) => {
      state.questions.forEach((q) => (q.answer = null))
      state.result = null
    },
  },
})

export const { answerQuestion, submitAnswers, reset } =
  questionnaireSlice.actions
export default questionnaireSlice.reducer
