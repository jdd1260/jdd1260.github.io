import React from 'react'

import '../assets/css/main.css'

import ResumeHeader from '../components/resume-header'
import Resume from '../components/Resume'
import SiteHead from '../layouts'

const ResumePage = () => (
  <div>
    <ResumeHeader />
    <Resume showAbout={true} />
  </div>
)

export const Head = () => <SiteHead />

export default ResumePage
