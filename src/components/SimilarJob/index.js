import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const SimilarJob = props => {
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = props
  return (
    <li className="similar-item-container">
      <div className="similar-item-top-section">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          className="job-details-company-logo"
        />
        <div>
          <h1 className="job-role">{title}</h1>
          <p className="job-rating">
            <FaStar className="star-icon" />
            {rating}
          </p>
        </div>
      </div>
      <h1 className="job-desc-head">Description</h1>
      <p className="job-description">{jobDescription}</p>
      <div className="job-item-middle-section">
        <div className="job-item-info">
          <MdLocationOn className="job-item-icon" />
          <p className="info">{location}</p>
        </div>
        <div className="job-item-info">
          <BsBriefcaseFill className="job-item-icon" />
          <p className="info">{employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJob
