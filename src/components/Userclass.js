import React from "react";

class Userclass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 1,
    };

    console.log("Hello I am child Class Constructor");
  }
  componentDidMount() {
    console.log("Hello I am Child Class Didmount");
  }

  render() {
    const { name, location, contact } = this.props;
    const { count } = this.state;
    console.log("Hello I am Child Class Render", name);
    return (
      <div className="user-container">
        <div className="user-card">
          <img
            src="https://wallpapers.com/images/hd/cool-men-man-adjusting-suit-tie-8u19msqhd9668kyj.jpg"
            alt={name}
          />
          <div className="Count-con">
            <h1 style={{ color: "white" }}>Count :{count}</h1>
            <div className="btn-con">
              <button
                onClick={() => {
                  this.setState({
                    count: this.state.count + 1,
                  });
                }}
              >
                ˄
              </button>
              <button
                onClick={() => {
                  this.setState({
                    count: this.state.count - 1,
                  });
                }}
              >
                ˅
              </button>
            </div>
          </div>
          <h2>{name}</h2>
          <p>📍{location}</p>
          <p>✉️ {contact}</p>
        </div>
      </div>
    );
  }
}

export default Userclass;
