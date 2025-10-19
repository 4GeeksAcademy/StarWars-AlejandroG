import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const Card = ({
  id,
  title,
  director,
  producer,
  release,
  img,
  originalTitle,
  addToFavorite,
  isFavorite,
  removeFromFavorite
}) => {

  const [favorite, setfavorite] = useState(false);

  const handleOnClickToAdd = (id) => {
    addToFavorite(id);
    setfavorite(true);
  };

  const handleOnClickToRemove = (id) => {
    removeFromFavorite(id);
    setfavorite(false);
  };

  useEffect(() => {
    if (isFavorite) setfavorite(isFavorite);
  }, [isFavorite]);

  return (
    <div className="card cardBase" style={{ flex: "0 0 auto" }}>
      <Link to={`/MovieDetails/${id}`}>
        <img src={img} className="card-img-top" alt="cover" />
      </Link>

      <div className="card-body">
        <h5 className="card-title">{title}</h5>

        <p className="card-text">
          <strong>Alias: {originalTitle}</strong>
        </p>
        <p className="card-text">Tech Lead: {director}</p>
        <p className="card-text">Sponsor: {producer}</p>

        <div className="d-flex justify-content-between pt-3">
          <Link to={`/MovieDetails/${id}`}>
            <span className="btn btn-primary">Ver detalles</span>
          </Link>

          {!favorite && addToFavorite ? (
            <button className="btn btn-secondary" onClick={() => handleOnClickToAdd(id)}>
              <i className="fa-solid fa-star text-black"></i>
              <strong> Guardar</strong>
            </button>
          ) : (
            <button className="btn btn-secondary" onClick={() => handleOnClickToRemove(id)}>
              <i className="fa-solid fa-star text-warning"></i>
              <strong> Guardado</strong>
            </button>
          )}
        </div>
      </div>

      <div className="card-footer text-body-secondary">
        Release: {release}
      </div>
    </div>
  );
};
