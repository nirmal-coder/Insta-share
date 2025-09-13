import {Link} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="NotFound">
    <div>
      <img
        src="https://res.cloudinary.com/doov17zaw/image/upload/v1757222464/Insta%20Share%20React-mini-project/NotFound-sm_ic0ncs.png"
        alt="page not found"
      />

      <h3>PAGE NOT FOUND</h3>
      <p>
        we are sorry, the page you requested could not be found.Please go back
        to the homepage.
      </p>
      <div>
        <Link to="/">
          <button type="button"> Home Page</button>
        </Link>
      </div>
    </div>
  </div>
)

export default NotFound
