const Restcard = (props) => {
  const { photo, name, cuisines, rating_external, cost_for_two } = props?.resdata;
  return (
    <div className="rest-card">
      <div className="res-img-container" >
        <img className="res-img" src={photo}></img>
      </div>
      <div className="res-text">
        <h3 style={{ margin: 0 }}>{name}</h3>
        <h4 style={{ margin: 0 }}>{cuisines.join(", ")}</h4>
        <h4 style={{ margin: 0 }}>{rating_external.value} stars </h4>
        <h4 style={{ margin: 0 }}>{cost_for_two}</h4>
      </div>
    </div>
  );
};

export default Restcard;