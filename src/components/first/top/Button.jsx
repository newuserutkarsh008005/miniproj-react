import React from 'react'

const Button = (props) => {
  return (
    <div>
        

<button
  className={`border px-12 py-2 rounded-2xl ${props.color} text-amber-50 hover:bg-blue-600 cursor-pointer size-1.0`}
>
  {props.text}
</button>
    </div>
  )
}

export default Button