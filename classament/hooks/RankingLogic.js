export const getNextRound = (winners) => {
  if (!Array.isArray(winners)) return { nextRound: [], isFinal: false, winner: null };

 // pentru caz final
  if (winners.length === 1) {
    return { nextRound: [], isFinal: true, winner: winners[0] };
  }

  // reia ciclul de alegere
  return { nextRound: winners, isFinal: false, winner: null };
};