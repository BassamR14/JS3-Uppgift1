//If you have multiple arguments then add them inside {}, otherwise, use 1 variable then use their properties, ex: props -> props.name, props.education, props.classYear
function Header({ name, education, classYear }) {
  //   let name = "Bassam";
  //   let education = "Frontend Development";
  //   let classYear = "Fend25";
  let welcome = "Welcome to my Site!";

  return (
    <header>
      <h1>{education}</h1>
      <h2>
        {name}, {classYear}
      </h2>
      <p>{welcome}</p>
    </header>
  );
}

export default Header;
