import Slider from 'react-slick'
import {GrFormNext, GrFormPrevious} from 'react-icons/gr'
import {Loading, FailureView} from '../Utilities'
import useGetApi from '../Hooks/getApi'
import './index.css'

const UserStories = () => {
  const url = 'https://apis.ccbp.in/insta-share/stories'
  const [data, loading, error, reFetch] = useGetApi(url)

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 8,
    slidesToScroll: 1,
    nextArrow: <GrFormNext className="prev-next-icons" />,
    prevArrow: <GrFormPrevious className="prev-next-icons" />,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 8,
          slidesToScroll: 1,
        },
      },

      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
    ],
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <FailureView onClick={reFetch} />
  }

  const stories = data?.usersStories ?? []

  return (
    <div className="slick-container">
      <Slider {...settings}>
        {stories.map(each => {
          const {userId, storyUrl, userName} = each
          return (
            <div className="slick-item" key={userId}>
              <img className="logo-image" src={storyUrl} alt="user story" />
              <p>{userName}</p>
            </div>
          )
        })}
      </Slider>
    </div>
  )
}

export default UserStories
