

function Card(props) {

  return (
   <>
   <div className="card">
        <img src="https://plus.unsplash.com/premium_photo-1764687732777-268801deff1f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDI4fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D" alt="" />
        <h1>{props.user}</h1>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.

        </p>
        <button>View Profile</button>
      </div>
   </>
  )
}

export default Card
