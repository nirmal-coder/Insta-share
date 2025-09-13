import {Route, Switch, Redirect} from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './components/LoginPage'
import Layout from './components/Layout'
import NotFound from './components/NotFound'
import ScrollToTop from './components/ScrollToTop'
import SearchProvider from './context'
import './App.css'

const App = () => (
  <SearchProvider>
    <ScrollToTop />
    <Switch>
      <Route exact path="/login" component={LoginPage} />
      <ProtectedRoute exact path="/" component={Layout} />
      <Route exact path="/user/:userId" component={Layout} />
      <Route exact path="/my-profile" component={Layout} />
      <Route exact path="/not-found" component={NotFound} />
      <Redirect to="/not-found" />
    </Switch>
  </SearchProvider>
)

export default App
