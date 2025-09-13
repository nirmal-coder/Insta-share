import {useContext} from 'react'
import UserStories from '../UserStories'
import Posts from '../Posts'
import {SearchContext} from '../../context'
import './index.css'

const Home = () => {
  const {searchQuery} = useContext(SearchContext)
  return (
    <div className="home_container">
      <div className="home">
        {searchQuery === '' && <UserStories />}
        <Posts />
      </div>
    </div>
  )
}

export default Home
