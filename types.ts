export type Quizz = {
  id: number
  title: string
  minimumScore: number
  successMessage: string
  failureMessage: string
  questions: Question[]
}

export type Question = {
  question: string
  choices: string[]
  answer: string
}
