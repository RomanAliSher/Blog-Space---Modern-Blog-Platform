import React from 'react'

function Logo({width}) {
  return (
    <div><img src="./public/Logo.png" alt="" className={`${width} h-auto`} /></div>
  )
}

export default Logo