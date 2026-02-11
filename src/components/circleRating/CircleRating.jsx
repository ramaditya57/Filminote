import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

import "./style.scss";

const CircleRating = ({ rating }) => {
    return (
        <div className="circleRating">
            <CircularProgressbar
                value={rating}
                maxValue={10}
                text={rating}
                styles={buildStyles({
                    pathTransitionDuration: 0.5,
                    
                    pathColor:
                        rating < 5 ? "red" : rating < 7 ? "orange" : "green",
                    textColor: "white",
                    trailColor: "transparent",
                    backgroundColor: "var(--black)",
                })}
            />
        </div>
    );
};

export default CircleRating;