import React, { type HtmlHTMLAttributes, type ReactNode } from 'react'

const PropChildren = ({children} : any) => {
  return (
    <div>
      <h2>
        Este é o titulo do container
        {children}
      </h2>
    </div>
  )
}

export default PropChildren
