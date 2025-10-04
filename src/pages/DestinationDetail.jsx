import React from 'react';
import { useParams } from 'react-router-dom';
import destinations from '../data/destinations';

const DestinationDetail = () => {
  const { name } = useParams();
  const destination = destinations.find((d) => d.name === name);

  if (!destination) return <p>Destination not found.</p>;

  return (
    <div>
      <h2>{destination.name}</h2>
      <img src={destination.image} alt={destination.name} width="400" />
      <p>{destination.description}</p>
    </div>
  );
};

export default DestinationDetail;