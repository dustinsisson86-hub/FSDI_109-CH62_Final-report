import {Link} from 'react-router-dom'
import './NotFound.css'
function NotFound( ){
    return(
        <main className='notfound'>
            <h1>404 Not Found</h1>
            <p>Oops! This page doesnt exist</p>

        <Link to="/">Go Home</Link>
       </main> 
        
    )
}

export default NotFound;