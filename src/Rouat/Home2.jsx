import react from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
    const Navigate = useNavigate()
    return (
        <div>
            Home
              <button onClick={()=> Navigate('/Users')}>Home</button>
        </div>
    );
}
export default Home