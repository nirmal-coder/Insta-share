import {useContext} from 'react'
import {Loading, NoSearchResult, FailureView} from '../Utilities'
import useGetApi from '../Hooks/getApi'
import PostCard from '../PostCard'
import {SearchContext} from '../../context'
import './index.css'

const Posts = () => {
  const {searchQuery} = useContext(SearchContext)

  const url = `https://apis.ccbp.in/insta-share/posts?search=${searchQuery}`

  const [data, loading, error, reFetch] = useGetApi(url)

  if (loading) {
    console.log('loading/...')
    return (
      <div className="userDetails_loader">
        <Loading />
      </div>
    )
  }
  if (error) {
    console.log(error.errMsg)
    return <FailureView onClick={reFetch} />
  }

  const post = data?.posts ?? [] // fallback to empty array

  return (
    <div className="post_ul_container">
      {searchQuery !== '' && post.length !== 0 && (
        <p className="searchResult d-none-sm">Search Results</p>
      )}
      <ul>
        {post.length === 0 ? (
          <NoSearchResult />
        ) : (
          post.map(each => <PostCard postData={each} key={each.postId} />)
        )}
      </ul>
    </div>
  )
}

export default Posts
