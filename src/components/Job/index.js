import {Component} from 'react'

import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch} from 'react-icons/bs'
import FilterSection from '../FilterSection'

import Oops from '../Oops'
import Header from '../Header'
import JobItem from '../JobItem'

import './index.css'

class Job extends Component {
  state = {
    userProfileData: {},
    jobsData: [],
    isProfileLoading: true,
    isJobsLoading: true,
    userInput: '',
    employmentPreference: [],
    salaryPreference: '',
    jobsNotFound: false,
    profileFailure: false,
    jobsFailure: false,
  }

  componentDidMount() {
    this.getProfileData()
    this.getJobsData()
  }

  getProfileData = async () => {
    this.setState({isProfileLoading: true})
    try {
      const token = Cookies.get('jwt_token')
      const apiUrl = 'https://apis.ccbp.in/profile'
      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
      const response = await fetch(apiUrl, options)
      const data = await response.json()

      const profileData = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        bio: data.profile_details.short_bio,
      }

      this.setState({
        userProfileData: profileData,
        isProfileLoading: false,
        profileFailure: false,
      })
    } catch (err) {
      console.log(err)
      this.setState({profileFailure: true, isProfileLoading: false})
    }
  }

  getJobsData = async () => {
    this.setState({isJobsLoading: true})
    const {userInput, salaryPreference, employmentPreference} = this.state
    const formattedemploymentPreference = employmentPreference.join(',')
    try {
      const token = Cookies.get('jwt_token')
      const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${formattedemploymentPreference}&minimum_package=${salaryPreference}&search=${userInput}`
      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
      const response = await fetch(apiUrl, options)
      const data = await response.json()

      if (response.ok === true) {
        const formattedData = data.jobs.map(each => ({
          companyLogoUrl: each.company_logo_url,
          employmentType: each.employment_type,
          id: each.id,
          jobDescription: each.job_description,
          location: each.location,
          packagePerAnnum: each.package_per_annum,
          rating: each.rating,
          title: each.title,
        }))

        this.setState({
          jobsData: formattedData,
          isJobsLoading: false,
          jobsNotFound: formattedData.length === 0,
          jobsFailure: false,
        })
      } else {
        this.setState({
          jobsNotFound: true,
          isJobsLoading: false,
          jobsFailure: true,
        })
      }
    } catch (err) {
      console.log(err)
      this.setState({
        jobsFailure: true,
        jobsNotFound: true,
        isJobsLoading: false,
      })
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="60" width="60" />
    </div>
  )

  renderFailureProfilePart = () => (
    <div className="profile-failure-container">
      <button type="button" className="retry-btn" onClick={this.getProfileData}>
        Retry
      </button>
    </div>
  )

  renderJobs = () => {
    const {jobsData, jobsNotFound} = this.state
    return (
      <>
        {jobsNotFound ? (
          <div className="no-jobs-main-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
              alt="no jobs"
              className="no-jobs-img"
            />
            <h1 className="no-jobs-heading">No Jobs Found</h1>
            <p className="no-jobs-content">
              We could not find any jobs. Try other filters
            </p>
          </div>
        ) : (
          <ul className="jobs-main-container">
            {jobsData.map(each => (
              <li key={each.id}>
                <JobItem {...each} />
              </li>
            ))}
          </ul>
        )}
      </>
    )
  }

  changeEmploymentPreference = (value, checked) => {
    this.setState(prevState => {
      if (checked) {
        return {
          employmentPreference: [...prevState.employmentPreference, value],
        }
      }
      return {
        employmentPreference: prevState.employmentPreference.filter(
          each => each !== value,
        ),
      }
    }, this.getJobsData)
  }

  changeSalaryPreference = val => {
    this.setState({salaryPreference: val}, this.getJobsData)
  }

  changeInput = event => {
    this.setState({userInput: event.target.value})
  }

  searchClick = () => {
    this.getJobsData()
  }

  renderProfile = () => {
    const {userProfileData} = this.state
    return (
      <div className="profile-section">
        <img
          src={userProfileData.profileImageUrl}
          className="avatar"
          alt="profile"
        />
        <h1 className="profile-heading">{userProfileData.name}</h1>
        <p className="profile-content">{userProfileData.bio}</p>
      </div>
    )
  }

  render() {
    const {
      isJobsLoading,
      isProfileLoading,
      userInput,
      jobsFailure,
      profileFailure,
    } = this.state
    return (
      <>
        <Header />
        <div className="jobs-container">
          <div className="search-container mobile-view">
            <input
              placeholder="Search"
              type="search"
              className="search-input"
              onChange={this.changeInput}
              value={userInput}
            />
            <button
              type="button"
              data-testid="searchButton"
              className="search-btn"
              onClick={this.searchClick}
            >
              <BsSearch className="search-icon" />
            </button>
          </div>
          <div className="jobs-left-side">
            {isProfileLoading && this.renderLoader()}
            {!isProfileLoading && !profileFailure && this.renderProfile()}
            {!isProfileLoading &&
              profileFailure &&
              this.renderFailureProfilePart()}
            <FilterSection
              changeEmploymentPreference={this.changeEmploymentPreference}
              changeSalaryPreference={this.changeSalaryPreference}
            />
          </div>
          <div className="jobs-right-side">
            <div className="search-container desktop-view">
              <input
                placeholder="Search"
                type="search"
                className="search-input"
                onChange={this.changeInput}
                value={userInput}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-btn"
                onClick={this.searchClick}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {isJobsLoading && this.renderLoader()}
            {!isJobsLoading && !jobsFailure && this.renderJobs()}
            {!isJobsLoading && jobsFailure && <Oops func={this.getJobsData} />}
          </div>
        </div>
      </>
    )
  }
}

export default Job
