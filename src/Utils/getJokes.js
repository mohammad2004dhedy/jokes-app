const getJokes = async ({ amount, Category, search, Type }) => {
  const response = await fetch(
    `https://v2.jokeapi.dev/joke/${Category}?amount=${amount}&type=${Type}${
      search !== "" ? `&contains=${search}` : ""
    }`
  );

  const data = await response.json();
  return data;
};

export { getJokes };
