import { useState } from "react";
import classes from "./filters.module.css";
import { categories } from "../../Utils/CategoryList";
import { getJokes } from "../../Utils/getJokes";
const Filters = ({ setJokes }) => {
  const [filters, setFilters] = useState({
    Category: "Any",
    amount: 1,
    Type: "single",
    search: "",
  });
  
  const SubmitForm = async (e) => {
    e.preventDefault();
    const data = await getJokes(filters);
    data.jokes ? setJokes(data.jokes) : setJokes([data]);
    console.log(data)
  };
  const setCategory = (e) => {
    setFilters((prev) => ({ ...prev, Category: e.target.value }));
  };
  const setAmount = (e) => {
    setFilters((prev) => ({ ...prev, amount: e.target.value }));
  };
  const setType = (e) => {
    setFilters((prev) => ({ ...prev, Type: e.target.value }));
  };
  return (
    <form className={classes.form} onSubmit={(e) => SubmitForm(e)}>
      <div className={classes.select_wrapper}>
        <select onChange={setCategory} value={filters.Category}>
          {categories.map((c) => {
            return <option key={c} value={c}>{`Category ${c}`}</option>;
          })}
        </select>
      </div>

      <div className={classes.select_wrapper}>
        <select onChange={setAmount} value={filters.amount}>
          {[1, 2, 3, 4, 5].map((a) => (
            <option key={a} value={a}>
              {a + "\tjokes"}
            </option>
          ))}
        </select>
      </div>

      <div className={classes.select_wrapper}>
        <select onChange={setType} value={filters.Type}>
          <option value={"single"}>Joke Type Single</option>
          <option value={"twopart"}>Joke Type TwoPart</option>
        </select>
      </div>
      <input
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, search: e.target.value }))
        }
        type="text"
        value={filters.search}
        placeholder="search with a word"
      />
      <button type="submit">
        <span>laugth</span>
      </button>
    </form>
  );
};
export default Filters;
