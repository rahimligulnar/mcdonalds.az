function MenuLoading() {
  return (
    <div className="card MenuItem">
      <img
        className="card-img-top"
        src="https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png"
        alt=""
      />
      <div className="card-body">
        <h5 className="card-title placeholder-glow">
          <span className="placeholder col-6" />
        </h5>
        <p className="card-text placeholder-glow">
          <span className="placeholder col-3" />{" "}
          <span className="placeholder col-4" />{" "}
          <span className="placeholder col-2" />{" "}
          <span className="placeholder col-4" />
        </p>
        <span
          className="btn btn-warning disabled placeholder col-3"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default MenuLoading;