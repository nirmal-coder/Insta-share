import {useState} from 'react'
import {BsHeart} from 'react-icons/bs'
import {FcLike} from 'react-icons/fc'
import {FaRegComment} from 'react-icons/fa'
import {BiShareAlt} from 'react-icons/bi'
import Cookies from 'js-cookie'
import {Link, withRouter} from 'react-router-dom'

import './index.css'

const PostCard = props => {
  const [isLiked, setIsLiked] = useState(false)
  const {postData} = props

  const {
    userId,
    userName,
    profilePic,
    postDetails,
    createdAt,
    postId,
    comments,
    likesCount,
  } = postData

  const [likeCount, setLikeCount] = useState(likesCount)

  const likeFunction = async newStatus => {
    const url = `https://apis.ccbp.in/insta-share/posts/${postId}/like`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({like_status: newStatus}),
    }
    await fetch(url, options)
  }

  const handleLike = () => {
    const newStatus = !isLiked
    setIsLiked(newStatus)
    setLikeCount(prev => (newStatus ? prev + 1 : prev - 1))
    likeFunction(newStatus) // send the correct new status
  }

  return (
    <li className="post_container">
      <div className="post_header">
        <div className="profilePic_container">
          <img src={profilePic} alt="post author profile" />
        </div>
        <Link to={`/user/${userId}`}>
          <p>{userName}</p>
        </Link>
      </div>
      <img src={postDetails.imageUrl} alt="post" className="posted_image" />
      <div className="post_buttons_container" key={postId}>
        {isLiked ? (
          <FcLike
            className="likeIcon"
            testid="unLikeIcon"
            onClick={handleLike}
          />
        ) : (
          <BsHeart
            className="likeIcon"
            testid="likeIcon"
            onClick={handleLike}
          />
        )}

        <button type="button">
          <FaRegComment />
        </button>
        <button type="button">
          <BiShareAlt />
        </button>
      </div>
      <div className="description_container">
        <p className="likesCount">{likeCount} likes</p>
        <p>{postDetails.caption}</p>
        {comments.map(each => (
          <div key={each.userName}>
            <span>{each.userName}</span>
            <p>{each.comment}</p>
          </div>
        ))}
        <p className="createdAt">{createdAt}</p>
      </div>
    </li>
  )
}

export default withRouter(PostCard)
