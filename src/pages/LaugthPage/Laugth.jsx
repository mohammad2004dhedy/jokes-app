import Filters from "../../Components/Filters/Filters";
import classes from "./Laugth.module.css";
import JokesContainer from "../../Components/JokesContainer/JokesContainer";
import { useState } from "react";
const Laugth = () => {
const [jokes,setJokes]=useState([]);
console.log(jokes)
  return (
    <div>
      <h2 className={classes.title}>
        Get yourself a <span>LAUGTH</span> 🥴😁
      </h2>
      <Filters setJokes={setJokes} />
      <JokesContainer jokes={jokes}/>
    </div>
  );
};
export default Laugth;
