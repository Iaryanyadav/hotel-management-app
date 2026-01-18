import "../home.css";
import bedroom1 from "../../static/bedroom-1.jpg";
import bedroom2 from "../../static/bedroom-2.jpg";
import bedroom3 from "../../static/bedroom-3.jpg";

const rooms = [
  {
    title: "Classic Comfort Room",
    price: "$150 / night",
    guests: "2 Guests",
    size: "28 m²",
    img: bedroom1
  },
  {
    title: "Deluxe Garden View",
    price: "$250 / night",
    guests: "2 Guests",
    size: "38 m²",
    img: bedroom2
  },
  {
    title: "Executive Suite",
    price: "$450 / night",
    guests: "3 Guests",
    size: "55 m²",
    img: bedroom3
  }
];

export default function Rooms() {
  return (
    <section className="rooms">
      <h2>Our Finest Rooms</h2>
      <p>Each room is a sanctuary of comfort and style.</p>

      <div className="room-grid">
        {rooms.map((room, index) => (
          <div className="room-card" key={index}>
            <img src={room.img} alt="" />
            <div className="room-body">
              <h3>{room.title}</h3>
              <p>{room.guests} • {room.size}</p>
              <div className="room-footer">
                <span>{room.price}</span>
                <button>View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="view-all">View All Rooms →</button>
    </section>
  );
}
