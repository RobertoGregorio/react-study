import React, { useState } from 'react'

const ConditionalRender = () => {

    const [x] = useState(true);

    return (
        <div>
            {x && <p>Se x for 'true' redenriza!</p>}
            {!x && <p>x é false</p>}
        </div>
    );

};

export default ConditionalRender;
