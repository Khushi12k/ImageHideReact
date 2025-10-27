import React, { useState } from 'react';

const Box = (props) => {
    const [state, setstatus] = useState(true);

    function toggle() {
        if (state) setstatus(false);
        else setstatus(true);
    }

    return (
        <>
            <div className="box">
                <h2 onClick={toggle}>{props.heading}</h2>
                <div className="image" style={state ? { display: "block" } : { display: "none" }}>
                <img src={props.photo} alt="" />
                </div>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero veritatis iste quia itaque culpa.</p>
            </div>

        </>
    )
}


export default Box