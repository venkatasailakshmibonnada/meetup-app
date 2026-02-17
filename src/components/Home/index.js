import React from 'react'
import { Link } from 'react-router-dom'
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
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 16px;
`

const WelcomeHeading = styled.h1`
  font-size: 36px;
  font-weight: 700;
  color: #334155;
  margin-bottom: 12px;
  text-align: center;
`

const SubText = styled.p`
  font-size: 18px;
  color: #475569;
  margin-bottom: 28px;
  text-align: center;
`

const RegisterButton = styled(Link)`
  background-color: #3b82f6;
  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
  padding: 12px 28px;
  border-radius: 6px;
  text-decoration: none;
  margin-bottom: 32px;
  &:hover {
    background-color: #2563eb;
  }
`

const MeetupImage = styled.img`
  max-width: 480px;
  width: 100%;
`

const HelloHeading = styled.h1`
  font-size: 36px;
  font-weight: 700;
  color: #3b82f6;
  margin-bottom: 12px;
  text-align: center;
`

const TopicText = styled.p`
  font-size: 20px;
  font-weight: 600;
  color: #334155;
  text-align: center;
  margin-bottom: 32px;
`

const Home = () => (
  <MeetupContext.Consumer>
    {({ name, topic }) => {
      const isRegistered = name !== '' && topic !== ''

      return (
        <PageContainer>
          <Header />
          <ContentContainer>
            {isRegistered ? (
              <>
                <HelloHeading>Hello {name}</HelloHeading>
                <TopicText>Welcome to {topic}</TopicText>
                <MeetupImage
                  src="https://assets.ccbp.in/frontend/react-js/meetup/meetup-img.png"
                  alt="meetup"
                />
              </>
            ) : (
              <>
                <WelcomeHeading>Welcome to Meetup</WelcomeHeading>
                <SubText>Please register for the topic</SubText>
                <RegisterButton to="/register">Register</RegisterButton>
                <MeetupImage
                  src="https://assets.ccbp.in/frontend/react-js/meetup/meetup-img.png"
                  alt="meetup"
                />
              </>
            )}
          </ContentContainer>
        </PageContainer>
      )
    }}
  </MeetupContext.Consumer>
)

export default Home