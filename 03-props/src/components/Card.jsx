

const Card = (props) => {
  return (
    <div className="parent">
        <div className="card">
        <img src={props.img} alt="Broken" />
        <h1>{props.user},{props.age}</h1>
        <p> This is a paragraph.. Lorem ipsum text of eight words</p>
        <button>View Profile</button>
    </div>
    </div>
  )
}

export default Card