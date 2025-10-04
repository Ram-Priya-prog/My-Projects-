export default function getRandomDestinations(destinations, count = 3) {
  const shuffled = [...destinations].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}