import React from "react";

class Userclass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      userInfo: {
        username: "dummy",
        location: "dummy",
        company: "dummy@gmail.com",
        avatar_url:"https://dummyimag.webp",
      }
    };
  }
  async componentDidMount() {
    const data = await fetch(
      "https://api.github.com/users/octocat",
    );
    const json = await data.json();
    this.setState({
      userInfo: json,
    });
  }

  render() {
    const { name, location ,company ,avatar_url } = this.state.userInfo;
    // debugger;
    return (
      <div className="user-container">
        <div className="user-card">
          <img
            src={avatar_url}
            alt={name}
          />
          <h2>{name}</h2>
          <p>📍{location}</p>
          <p>✉️ {company}</p>
        </div>
      </div>
    );
  }
}

export default Userclass;
