import classes from "./joke.module.css";
const Joke = ({ joke }) => {
  const isSingle = joke.type === "single";
  console.log("joke item")
  console.log(joke)
  return (
    <div className={classes.joke}>
      {isSingle ? (
        <p className={classes.setup}>{joke.joke} 😂</p>
      ) : (
        <>
          <p className={classes.setup}>{joke.setup}</p>
          <p className={classes.delivery}>{joke.delivery} 😂</p>
        </>
      )}
    </div>
  );
};
export default Joke;
