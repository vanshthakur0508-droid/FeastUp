import Userclass from "./Userclass";
import React from "react";
class About extends React.Component {
  constructor(props) {
    super(props);
    console.log("Hello I am About Class Constructor");
  }

  componentDidMount() {
    console.log("Hello I am About Class Didmount");
  }

  render() {
    console.log("Hello I am parent Class Render");
    return (
      <div>
        <h1>We are delivering Food since 2024</h1>
        <h2>Made with lot's of nights</h2>
        <Userclass />
      </div>
    );
  }
}
export default About;
