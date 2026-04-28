import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const FeaturedCarousel = ({ projects }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    adaptiveHeight: true,
  };

  if (!projects || projects.length === 0) {
    return null;
  }

  return (
    <div className="featured-carousel">
      <Slider {...settings}>
        {projects.map((p) => (
          <div key={p.id} className="carousel-slide">
            <img src={p.img} alt={p.titulo} />
            <div className="carousel-content">
              <h3>{p.titulo}</h3>
              <p>{p.descripcion}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default FeaturedCarousel;