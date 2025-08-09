import react from 'react';
import { useNavigate } from 'react-router-dom';

function Users() {
    const navigate =  useNavigate()
    return (
        <div>
            Users
              <button onClick={()=> navigate('/About')}>Users</button>
        </div>
    );
}
export default Users