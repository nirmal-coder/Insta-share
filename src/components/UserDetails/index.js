import {BsGrid3X3} from 'react-icons/bs'
import {Loading, NoPost, FailureView} from '../Utilities'
import useGetApi from '../Hooks/getApi'

import './index.css'

const UserDetails = props => {
  const {match} = props
  const {params, path} = match

  console.log('match check : ', match)

  const isMyProfilePath = path === '/my-profile'

  const url = isMyProfilePath
    ? 'https://apis.ccbp.in/insta-share/my-profile'
    : `https://apis.ccbp.in/insta-share/users/${params.userId}`

  const key = path === '/my-profile' ? 'profile' : 'userDetails'
  const [data, loading, error, reFetch] = useGetApi(url)

  console.log('data : ', data)

  if (loading) {
    console.log('loading/...')
    return <Loading />
  }
  if (error) {
    console.log(error.errMsg)
    return <FailureView onClick={reFetch} />
  }

  const {
    followersCount,
    followingCount,
    posts,
    postsCount,
    profilePic,
    stories,
    userBio,
    userId,
    userName,
  } = data[key]

  return (
    <div className="userDetails_container">
      <header>
        <h1 className="userDetails_userName d-none-lg">{userName}</h1>
        <div className="userDetails_header">
          <img
            src={profilePic}
            alt={`${isMyProfilePath ? 'my profile' : 'user profile'}`}
          />

          <div>
            <p className="userDetails_userName d-none-sm">{userName}</p>
            <div className="userDetails_header--counts">
              <div>
                <p>{postsCount}</p>
                <p>posts</p>
              </div>
              <div>
                <p>{followersCount}</p>
                <p>followers</p>
              </div>
              <div>
                <p>{followingCount}</p>
                <p>following</p>
              </div>
            </div>{' '}
            <div className="userDetails_bio">
              <p>{userId}</p>
              <p>{userBio}</p>{' '}
            </div>
          </div>
        </div>
        <ul className="userDetails_stories">
          {stories.map(each => (
            <li key={each.id}>
              <img
                src={each.image}
                alt={`${isMyProfilePath ? 'my story' : 'user story'}`}
              />
            </li>
          ))}
        </ul>
      </header>

      <section className="userDetails_posts">
        <header>
          <BsGrid3X3 />
          <h1>Posts</h1>
        </header>

        {posts.length === 0 ? (
          <NoPost />
        ) : (
          <ul className="userDetails_posts--grid">
            {posts.map(each => (
              <li key={each.id}>
                <img
                  src={each.image}
                  alt={`${isMyProfilePath ? 'my post' : 'user post'}`}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default UserDetails
