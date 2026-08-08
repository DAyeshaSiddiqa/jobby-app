import {Link} from 'react-router-dom'

import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const JobItem = props => {
  const {
    companyLogoUrl,
    employmentType,
    id,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = props

  return (
    <Link className="nav-items" to={`/jobs/${id}`}>
      <div className="job-item-container">
        <div className="job-item-top-section">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div>
            <h1 className="job-role">{title}</h1>
            <p className="job-rating">
              <FaStar className="star-icon" />
              {rating}
            </p>
          </div>
        </div>
        <div className="job-item-middle-section">
          <div className="job-item-info">
            <MdLocationOn className="job-item-icon" />
            <p className="info">{location}</p>
          </div>
          <div className="job-item-info">
            <BsBriefcaseFill className="job-item-icon" />
            <p className="info">{employmentType}</p>
          </div>
          <p className="job-package">{packagePerAnnum}</p>
        </div>
        <hr className="job-item-line" />
        <h1 className="job-desc-head">Description</h1>
        <p className="job-description">{jobDescription}</p>
      </div>
    </Link>
  )
}

export default JobItem
