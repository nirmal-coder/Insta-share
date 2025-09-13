import {Route, Switch} from 'react-router-dom'

import Navbar from '../Navbar'

import Home from '../Home'
import UserDetails from '../UserDetails'

const Layout = () => (
  <>
    <Navbar />
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/user/:userId" component={UserDetails} />
      <Route exact path="/my-profile" component={UserDetails} />
    </Switch>
  </>
)

export default Layout
