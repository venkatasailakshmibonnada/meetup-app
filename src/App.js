import React, { Component } from 'react'
import { BrowserRouter, Route, Switch } from 'react-router-dom'
import Home from './components/Home'
import Register from './components/Register'
import NotFound from './components/NotFound'

export const MeetupContext = React.createContext()

class App extends Component {
  state = {
    name: '',
    topic: '',
  }

  updateUserDetails = (name, topic) => {
    this.setState({ name, topic })
  }

  render() {
    const { topicsList } = this.props
    const { name, topic } = this.state

    return (
      <MeetupContext.Provider
        value={{
          name,
          topic,
          topicsList,
          updateUserDetails: this.updateUserDetails,
        }}
      >
        <BrowserRouter>
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/register" component={Register} />
            <Route component={NotFound} />
          </Switch>
        </BrowserRouter>
      </MeetupContext.Provider>
    )
  }
}

export default App