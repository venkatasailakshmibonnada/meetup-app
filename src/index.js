import React from 'react'
import ReactDOM from 'react-dom'
import App from './App'

const topicsList = [
  { id: 'ARTS_AND_CULTURE', displayText: 'Arts and Culture' },
  { id: 'CAREER_AND_BUSINESS', displayText: 'Career and Business' },
  { id: 'EDUCATION_AND_LEARNING', displayText: 'Education and Learning' },
  { id: 'FASHION_AND_BEAUTY', displayText: 'Fashion and Beauty' },
  { id: 'GAMES', displayText: 'Games' },
]

ReactDOM.render(
  <React.StrictMode>
    <App topicsList={topicsList} />
  </React.StrictMode>,
  document.getElementById('root')
)