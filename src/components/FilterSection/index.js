import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const FilterSection = props => {
  const {changeEmploymentPreference, changeSalaryPreference} = props

  const changeEmployment = event => {
    const {value, checked} = event.target
    changeEmploymentPreference(value, checked)
  }

  const changeSalary = event => {
    changeSalaryPreference(event.target.value)
  }

  return (
    <div>
      <hr className="filter-line" />
      <h1 className="filter-heading">Type of Employment</h1>
      <ul className="items-container">
        {employmentTypesList.map(each => (
          <li className="items" key={each.employmentTypeId}>
            <input
              type="checkbox"
              className="input-box"
              id={each.employmentTypeId}
              value={each.employmentTypeId}
              onChange={changeEmployment}
            />
            <label htmlFor={each.employmentTypeId} className="filter-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
      <hr className="filter-line" />
      <h1 className="filter-heading">Salary Range</h1>
      <ul className="items-container">
        {salaryRangesList.map(each => (
          <li className="items" key={each.salaryRangeId}>
            <input
              type="radio"
              className="input-box"
              id={each.salaryRangeId}
              name="salary"
              value={each.salaryRangeId}
              onChange={changeSalary}
            />
            <label htmlFor={each.salaryRangeId} className="filter-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FilterSection
