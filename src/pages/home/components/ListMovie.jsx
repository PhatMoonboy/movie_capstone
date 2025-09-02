import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setListMovieAction } from "../../../stores/movies";
import { movieService } from "../../../service/movieService";
import { Card, Empty, Spin } from "antd";
import { useNavigate } from "react-router-dom";
const { Meta } = Card;

const ListMovie = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const listMovie = useSelector((state) => state.movieSlice.listMovie);
  const [loading, setLoading] = useState(false);

  const fetchListMovies = async () => {
    try {
      setLoading(true);
      const responseListMovies = await movieService.getListMovies();
      dispatch(setListMovieAction(responseListMovies.data.content || []));
    } catch (error) {
      console.log(error);
      dispatch(setListMovieAction([]));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListMovies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRedirectMovieDetailPage = (movieId) => {
    navigate(`/detail/${movieId}`);
  };

  return (
    <section className="px-4 md:px-6">
      {loading ? (
        <div className="py-16 flex justify-center">
          <Spin tip="Loading movies…" />
        </div>
      ) : listMovie?.length === 0 ? (
        <div className="py-16">
          <Empty
            description="No movies available"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-6">
          {listMovie.map((movie) => (
            <Card
              key={movie.maPhim}
              hoverable
              className="rounded-2xl overflow-hidden shadow-sm"
              cover={
                <img
                  className="h-[260px] w-full object-cover"
                  alt={movie.tenPhim}
                  src={movie.hinhAnh}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://via.placeholder.com/600x400?text=No+Image";
                  }}
                />
              }
              onClick={() => handleRedirectMovieDetailPage(movie.maPhim)}
            >
              <Meta
                title={
                  <h3 className="font-semibold text-base text-zinc-900 line-clamp-2 text-center">
                    {movie.tenPhim}
                  </h3>
                }
                description={
                  <div className="mt-2 text-xs text-zinc-500 text-center">
                    Tap to view details
                  </div>
                }
              />
            </Card>
          ))}
        </div>
      )}
    </section>
  );
};

export default ListMovie;
