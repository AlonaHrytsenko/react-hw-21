import { configureStore } from '@reduxjs/toolkit'
import questionnaireReducer from '../src/components/features/questionnaire/questionnaireSlice'

export const store = configureStore({
  reducer: {
    questionnaire: questionnaireReducer,
  },
})
