import React from 'react'
import styled from 'styled-components'

const NavBar = styled.nav`
  display: flex;
  align-items: center;
  padding: 16px 32px;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`

const LogoImg = styled.img`
  height: 36px;
  width: 36px;
  margin-right: 10px;
`

const LogoText = styled.h1`
  font-family: 'Roboto', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #334155;
  margin: 0;
`

const Header = () => (
  <NavBar>
    <LogoImg
      src="https://assets.ccbp.in/frontend/react-js/meetup/website-logo-img.png"
      alt="website logo"
    />
    <LogoText>Meetup</LogoText>
  </NavBar>
)

export default Header