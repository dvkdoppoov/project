import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './fligt.css';

function FlightList() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    axios.get('https://6860333cc55df67558a06794.mockapi.io/api/v1/:endpoint')
      .then((response) => setFlights(response.data))
      .catch((error) => console.error("Қате:", error));
  }, []);

  return (
    <div className="box">
      <h2>🛫 Барлық рейстер тізімі</h2>
      {flights.length === 0 ? (
        <p>Жүктелуде...</p>
      ) : (
        flights.map((flight) =>  (
          <div key={flight.id} className="flight-card">
            <p><strong>{flight.from}</strong> → <strong>{flight.to}</strong></p>
            <p>⏰ {flight.time}</p>
            <p>💰 {flight.price} ₸</p>
            <p>🪑 {flight.seats} орын</p>
            <p>✈️ {flight.airline}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default FlightList;
