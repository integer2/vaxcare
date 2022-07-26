import React from 'react'
import { cleanCookies, getCookies } from '../../utils/cookies'

export const getServerSideProps = async () => {
  return {
    redirect: {
      destination: "/masuk",
      permanent: false
    },
    props: {}
  }
}

const LogoutPage = () => {
  return (
    <div>LogoutPage</div>
  )
}

export default LogoutPage