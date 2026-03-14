import { useMemo } from "react"
import useFetchPhotos from "../hooks/useFetchPhotos"
import PhotoCard from "./PhotoCard"
import { useReducer, useEffect } from "react";
import favouritesReducer, { initialState } from "../reducers/favouritesReducer";

const Gallery = ({ search }) => {

    const { photos, loading, error } = useFetchPhotos()
    const [favourites, dispatch] = useReducer(favouritesReducer, initialState);

    const filteredPhotos = useMemo(() => {
        return photos.filter(photo =>
            photo.author.toLowerCase().includes(search.toLowerCase())
        )
    }, [photos, search])



    useEffect(() => {
        localStorage.setItem("favourites", JSON.stringify(favourites));
    }, [favourites]);

    if (loading) return <p className="text-center mt-10">Loading...</p>
    if (error) return <p className="text-center">{error}</p>

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 px-10 pb-10">
            {filteredPhotos.map(photo => (
                <PhotoCard
                    key={photo.id}
                    photo={photo}
                    favourites={favourites}
                    dispatch={dispatch}
                />
            ))}
        </div>
    )
}

export default Gallery;