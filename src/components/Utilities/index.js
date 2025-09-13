import Loader from 'react-loader-spinner'
import {BiCamera} from 'react-icons/bi'
import './index.css'

export const Loading = () => (
  <div className="loader-container" testid="loader">
    <Loader type="TailSpin" color="#4094EF" height={50} width={50} />
  </div>
)

export const NoPost = () => (
  <div className="no-post-con">
    <div className="no-post">
      <BiCamera />
    </div>
    <h2>No Posts</h2>
  </div>
)

export const NoSearchResult = () => (
  <div className="fallBack-ui">
    <div>
      <img
        src="https://res.cloudinary.com/doov17zaw/image/upload/v1757220799/Insta%20Share%20React-mini-project/no-search-result-sm_ou6xgx.png"
        alt="search not found"
      />
      <h1>Search Not Found</h1>
      <p>Try different keyword or search again</p>
    </div>
  </div>
)
export const FailureView = ({onClick}) => (
  <div className="fallBack-ui">
    <div>
      <img
        src="https://res.cloudinary.com/doov17zaw/image/upload/v1757230020/Insta%20Share%20React-mini-project/alert-triangle_em147p.png"
        alt="failure view"
      />
      <p>Something went wrong. Please try again</p>
      <div>
        <button type="button" onClick={onClick}>
          Try again
        </button>
      </div>
    </div>
  </div>
)

export const SomeThingWentWrong = ({onClick}) => (
  <div className="fallBack-ui">
    <div>
      <picture>
        {/* For screens >= 768px */}
        <source
          media="(min-width: 768px)"
          alt="failure view"
          srcSet="https://res.cloudinary.com/doov17zaw/image/upload/v1757228116/Insta%20Share%20React-mini-project/somethingWrong-404-lg_fc48a4.png"
        />

        {/* For screens < 768px */}
        <img
          src="https://res.cloudinary.com/doov17zaw/image/upload/v1757228115/Insta%20Share%20React-mini-project/somethingWrong-404-sm_tkypod.png"
          alt="failure view"
        />
      </picture>
      <p>Something went wrong. Please try again</p>
      <div>
        <button onClick={onClick} type="button">
          Try again
        </button>
      </div>
    </div>
  </div>
)

function toCamelCase(str) {
  return str.replace(/_([a-z])/g, (_, char) => char.toUpperCase())
}

export function keysToCamel(obj) {
  if (Array.isArray(obj)) {
    return obj.map(v => keysToCamel(v))
  }
  if (obj !== null && obj.constructor === Object) {
    return Object.keys(obj).reduce((acc, key) => {
      const camelKey = toCamelCase(key)
      acc[camelKey] = keysToCamel(obj[key])
      return acc
    }, {})
  }
  return obj
}
