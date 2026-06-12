import React from 'react'


const Button = (props) => {
    return (
        <div>
            
            <div onKeyDown={props.onKeyDown} onClick={props.onClickSave} className={`w-full btn bg-[#16a34a] text-white flex items-center gap-2 px-4 scale-${props.scale} py-2 rounded-xl text-center hover:cursor-pointer hover:scale-105 transition-all`}>
                {props.icon}
                {props.text}</div>
        </div>
    )
}

export default Button