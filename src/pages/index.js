import React from 'react'

import '../assets/css/main.css'

import Header from '../components/Header'
import About from '../components/about'
import Resume from '../components/Resume'
import Portfolio from '../components/portfolio'
import Footer from '../components/footer'
import SiteHead from '../layouts'

const IndexPage = () => (
  <div>
    <Header />
    <About />
    <Resume />
    <Portfolio />
    <Footer />
  </div>
)

export const Head = () => <SiteHead />

export default IndexPage
