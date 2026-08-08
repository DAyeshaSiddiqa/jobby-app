import './index.css'

const Oops = props => {
  const {func} = props

  const retryTriggered = () => {
    func()
  }

  return (
    <div className="oops-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        className="failure-img"
        alt="failure view"
      />
      <h1 className="oops-heading">Oops! Something Went Wrong</h1>
      <p className="oops-content">
        We cannot seem to find the page you are looking for
      </p>
      <button type="button" className="retry-btn" onClick={retryTriggered}>
        Retry
      </button>
    </div>
  )
}

export default Oops
