const MovieStats = ({ total, watched }) => {
  return (
    <div className="text-sm text-center mt-4">
      <p>Total Movies: {total}</p>
      <p>Watched Movies: {watched}</p>
    </div>
  );
};

export default MovieStats;
