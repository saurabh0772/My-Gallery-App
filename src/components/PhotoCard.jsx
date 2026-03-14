const PhotoCard = ({ photo, favourites, dispatch }) => {

  const isFavourite = favourites.some(f => f.id === photo.id);

  return (
    <div className="bg-white rounded-lg shadow">

      <img
        src={photo.download_url}
        alt={photo.author}
        loading="lazy"
        className="w-full h-60 object-cover rounded-t-lg"
      />

      <div className="flex justify-between items-center p-3">

        <p>{photo.author}</p>

        <button
          onClick={() =>
            dispatch({ type: "TOGGLE", payload: photo })
          }
          className="text-2xl"
        >
          {isFavourite ? "❤️" : "🤍"}
        </button>

      </div>
    </div>
  );
}

export default PhotoCard;