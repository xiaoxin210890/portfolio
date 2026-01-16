import React from "react";
import NavBar from "../components/common/navBar";
import "./style/homepage.css";

const Homepage = () => {
    return (
        <div className="page-content">
            <NavBar active="home" />
            <div className="content-wrapper">
                <div className="homepage-logo-container">
                    <h1>test</h1>
                </div>
            </div>
        </div>
    );
};

export default Homepage;
