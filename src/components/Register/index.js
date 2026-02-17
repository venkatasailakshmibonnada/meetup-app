import React, { Component } from 'react'
import { Redirect } from 'react-router-dom'
import styled from 'styled-components'
import { MeetupContext } from '../../App'
import Header from '../Header'

const PageContainer = styled.div`
  min-height: 100vh;
  background-color: #ffffff;
  font-family: 'Roboto', sans-serif;
`

const ContentContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 48px 32px;
  gap: 48px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const RegisterImage = styled.img`
  max-width: 380px;
  width: 100%;
`

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 400px;
  width: 100%;
`

const FormHeading = styled.h1`
  font-size: 30px;
  font-weight: 700;
  color: #334155;
  margin-bottom: 24px;
`

const Label = styled.label`
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
`

const Input = styled.input`
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 10px 14px;
  font-size: 15px;
  color: #334155;
  margin-bottom: 6px;
  outline: none;
  &:focus {
    border-color: #3b82f6;
  }
`

const Select = styled.select`
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 10px 14px;
  font-size: 15px;
  color: #334155;
  margin-bottom: 6px;
  outline: none;
  background-color: #ffffff;
  &:focus {
    border-color: #3b82f6;
  }
`

const ErrorMsg = styled.p`
  font-size: 13px;
  color: #ff0b37;
  margin-bottom: 12px;
  margin-top: 0;
`

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
`

const RegisterButton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
  padding: 12px 28px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 8px;
  width: fit-content;
  &:hover {
    background-color: #2563eb;
  }
`

class Register extends Component {
  state = {
    nameInput: '',
    selectedTopic: '',
    showError: false,
    isSubmitted: false,
  }

  onChangeName = e => {
    this.setState({ nameInput: e.target.value })
  }

  onChangeTopic = e => {
    this.setState({ selectedTopic: e.target.value })
  }

  onSubmit = (topicsList, updateUserDetails) => {
    const { nameInput, selectedTopic } = this.state
    const topic = selectedTopic || topicsList[0].displayText

    if (nameInput.trim() === '') {
      this.setState({ showError: true })
      return
    }

    updateUserDetails(nameInput, topic)
    this.setState({ isSubmitted: true, showError: false })
  }

  render() {
    const { nameInput, selectedTopic, showError, isSubmitted } = this.state

    if (isSubmitted) {
      return <Redirect to="/" />
    }

    return (
      <MeetupContext.Consumer>
        {({ topicsList, updateUserDetails }) => {
          const topicValue = selectedTopic || topicsList[0].displayText

          return (
            <PageContainer>
              <Header />
              <ContentContainer>
                <RegisterImage
                  src="https://assets.ccbp.in/frontend/react-js/meetup/website-register-img.png"
                  alt="website register"
                />
                <FormContainer>
                  <FormHeading>Let us join</FormHeading>

                  <FieldGroup>
                    <Label htmlFor="name">NAME</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={nameInput}
                      onChange={this.onChangeName}
                    />
                    {showError && (
                      <ErrorMsg>Please enter your name</ErrorMsg>
                    )}
                  </FieldGroup>

                  <FieldGroup>
                    <Label htmlFor="topic">TOPICS</Label>
                    <Select
                      id="topic"
                      value={topicValue}
                      onChange={this.onChangeTopic}
                    >
                      {topicsList.map(each => (
                        <option key={each.id} value={each.displayText}>
                          {each.displayText}
                        </option>
                      ))}
                    </Select>
                  </FieldGroup>

                  <RegisterButton
                    type="button"
                    onClick={() => this.onSubmit(topicsList, updateUserDetails)}
                  >
                    Register Now
                  </RegisterButton>
                </FormContainer>
              </ContentContainer>
            </PageContainer>
          )
        }}
      </MeetupContext.Consumer>
    )
  }
}

export default Register