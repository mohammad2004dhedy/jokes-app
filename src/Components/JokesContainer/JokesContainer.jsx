import classes from "./JokesContainer.module.css";
import Joke from "../../Components/joke/Joke";
const JokesContainer = ({ jokes }) => {
  console.log("jokescontainer");
  console.log(jokes);
  return (
    <div className={classes.container}>
      {jokes.map((joke, index) => (
        <Joke joke={joke} key={index} />
      ))}
    </div>
  );
};
export default JokesContainer;
