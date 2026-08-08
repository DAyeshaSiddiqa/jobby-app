import {Component} from 'react'
import Cookies from 'js-cookie'

import {FaStar, FaExternalLinkAlt} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import Oops from '../Oops'
import SimilarJob from '../SimilarJob'
import './index.css'

class JobItemDetails extends Component {
  state = {
    isLoading: true,
    jobDetails: {},
    similarJobs: [],
    jobsFailure: false,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const token = Cookies.get('jwt_token')

    try {
      this.setState({isLoading: true, jobsFailure: false})
      const apiUrl = `https://apis.ccbp.in/jobs/${id}`
      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }

      const response = await fetch(apiUrl, options)
      if (!response.ok) {
        this.setState({jobsFailure: true, isLoading: false})
        return
      }
      const data = await response.json()

      const jobDetailsFormatted = {
        companyLogoUrl: data.job_details.company_logo_url,
        title: data.job_details.title,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        id: data.job_details.id,
        jobDescription: data.job_details.job_description,
        skills: data.job_details.skills,
        description: data.job_details.life_at_company.description,
        companyImage: data.job_details.life_at_company.image_url,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
      }

      const similarFormattedData = data.similar_jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        id: each.id,
        jobDescription: each.job_description,
        location: each.location,
        rating: each.rating,
        title: each.title,
      }))

      this.setState({
        jobDetails: jobDetailsFormatted,
        similarJobs: similarFormattedData,
        isLoading: false,
        jobsFailure: false,
      })
    } catch (err) {
      console.log(err)
      this.setState({jobsFailure: true, isLoading: false})
    }
  }

  renderJobItemDetails = () => {
    const {jobDetails, similarJobs} = this.state
    const {
      companyLogoUrl,
      title,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      skills,
      description,
      companyImage,
      location,
      packagePerAnnum,
      rating,
    } = jobDetails
    const skillsFormatted = (skills || []).map(each => ({
      imageUrl: each.image_url,
      name: each.name,
    }))
    return (
      <>
        <div className="job-item-details-container">
          <div className="job-item-details-top-section">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="job-details-company-logo"
            />
            <div>
              <h1 className="job-details-role">{title}</h1>
              <p className="job-details-rating">
                <FaStar className="star-icon" />
                {rating}
              </p>
            </div>
          </div>
          <div className="job-item-details-middle-section">
            <div className="job-item-info">
              <MdLocationOn className="job-item-icon" />
              <p className="info">{location}</p>
            </div>
            <div className="job-item-details-info">
              <BsBriefcaseFill className="job-item-icon" />
              <p className="info">{employmentType}</p>
            </div>
            <p className="job-package">{packagePerAnnum}</p>
          </div>
          <hr className="job-item-line" />
          <div className="job-item-details-nav-sec">
            <h1 className="job-desc-head">Description</h1>
            <a
              href={companyWebsiteUrl}
              className="visit"
              target="_blank"
              rel="noreferrer"
            >
              Visit <FaExternalLinkAlt className="job-item-icon visit" />
            </a>
          </div>
          <p className="job-description">{jobDescription}</p>
          <h1 className="skill-heading">Skills</h1>
          <ul className="skills-container">
            {skillsFormatted.map(each => (
              <li className="skill-item-container" key={each.name}>
                <img
                  src={each.imageUrl}
                  alt={each.name}
                  className="skill-icon"
                />
                <p className="skill-name">{each.name}</p>
              </li>
            ))}
          </ul>
          <div className="life-at-company-container">
            <div className="life-content-container">
              <h1 className="life-at-company-heading">Life at Company</h1>
              <p className="life-at-company-desc">{description}</p>
            </div>
            <img
              src={companyImage}
              alt="life at company"
              className="company-image"
            />
          </div>
        </div>
        <h1 className="similar-heading">Similar Jobs</h1>
        <ul className="similar-jobs-container">
          {similarJobs.map(each => (
            <SimilarJob {...each} key={each.id} />
          ))}
        </ul>
      </>
    )
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="60" width="60" />
    </div>
  )

  render() {
    const {isLoading, jobsFailure} = this.state
    return (
      <>
        <Header />
        <div className="job-item-details-main-container">
          {isLoading && this.renderLoader()}
          {!isLoading && !jobsFailure && this.renderJobItemDetails()}
          {!isLoading && jobsFailure && <Oops func={this.getJobDetails} />}
        </div>
      </>
    )
  }
}

export default JobItemDetails
