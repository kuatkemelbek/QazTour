import react from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

function About() {
    const Navigate = useNavigate()
    return (
        <div>
            About
            <button onClick={()=> Navigate('/Home')}>About</button>
        </div>
    );
}
export default About