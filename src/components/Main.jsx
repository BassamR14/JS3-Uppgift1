function Main() {
  let favMovies = [
    "The Matrix",
    "Blade Runner 2049",
    "V for Vendetta",
    "The Batman",
    "Payback",
  ];

  return (
    <main>
      <ul>
        {favMovies.map((item, index) => (
          //Without key, React just compares old and new lists position-by-position — item 1 vs item 1, item 2 vs item 2, etc. That's fragile. Still not good if the array needs to be filtered for example, then you would need to use ids within the original array
          <li key={index}>{item}</li>
        ))}
      </ul>
    </main>
  );
}

export default Main;
