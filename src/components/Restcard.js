const Restcard = (props) => {
  const {pic,name,cusines,rating,time}=props?.resdata;
  return (
    <div className="rest-card">
      <div className="res-img-container" >
        <img className="res-img" src={pic}></img>
      </div>
      <div className="res-text">
        <h3 style={{margin:0}}>{name}</h3>
        <h4 style={{margin:0}}>{cusines}</h4>
        <h4 style={{margin:0}}>{rating} stars</h4>
        <h4 style={{margin:0}}>{time}</h4>
      </div>
    </div>
  );
};

export default Restcard;