import './App.css';
import { useState } from "react";


// function Plane() {
//   const [flight, setFlight] = useState({
//     from: "",
//     to: "",
//     time: "",
//     price: "",
//     seats: "",
//     airline: "",
//   });

//   const handleChange = (e) => {
//     setFlight({ ...flight, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Flight added:", flight);
//     alert("Flight added successfully!");
//     setFlight({
//       from: "",
//       to: "",
//       time: "",
//       price: "",
//       seats: "",
//       airline: "",
//     });
//   };

//   return (
//     <div style={{ textAlign: "center", paddingTop: "40px" }}>
//       <h2>✈️ Flight Manager</h2>
//       <div style={{ marginBottom: "20px" }}>
//         <button style={{ marginRight: "10px" }}>Add Flight</button>
//         <button>Flight List</button>
//       </div>
//       <form onSubmit={handleSubmit} style={{ maxWidth: "300px", margin: "auto" }}>
//         <input name="from" value={flight.from} onChange={handleChange} placeholder="From" required /><br /><br />
//         <input name="to" value={flight.to} onChange={handleChange} placeholder="To" required /><br /><br />
//         <input name="time" value={flight.time} onChange={handleChange} placeholder="Time" required /><br /><br />
//         <input name="price" value={flight.price} onChange={handleChange} placeholder="Price" required /><br /><br />
//         <input name="seats" value={flight.seats} onChange={handleChange} placeholder="Seats" required /><br /><br />
//         <input name="airline" value={flight.airline} onChange={handleChange} placeholder="Airline" required /><br /><br />
//         <button type="submit" style={{ backgroundColor: "green", color: "white", padding: "10px 20px" }}>Add Flight</button>
//       </form>
//     </div>
//   );
// }



// export default Plane;