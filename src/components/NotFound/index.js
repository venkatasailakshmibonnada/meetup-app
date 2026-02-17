import React from 'react'
import styled from 'styled-components'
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
  padding: 64px 16px;
`

const NotFoundImage = styled.img`
  max-width: 380px;
  width: 100%;
  margin-bottom: 24px;
`

const Heading = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #334155;
  margin-bottom: 10px;
  text-align: center;
`

const SubText = styled.p`
  font-size: 16px;
  color: #7b8794;
  text-align: center;
`

const NotFound = () => (
  <PageContainer>
    <Header />
    <ContentContainer>
      <NotFoundImage
        src="https://assets.ccbp.in/frontend/react-js/meetup/not-found-img.png"
        alt="not found"
      />
      <Heading>Page Not Found</Heading>
      <SubText>We are sorry, the page you requested could not be found.</SubText>
    </ContentContainer>
  </PageContainer>
)

export default NotFound