function Aside() {
  let movieLinks = [
    {
      name: "The Matrix",
      link: "https://www.imdb.com/title/tt0133093/?ref_=fn_t_1",
    },
    {
      name: "Blade Runner 2049",
      link: "https://www.imdb.com/title/tt1856101/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_blade%20runner%2020",
    },
    {
      name: "V for Vendetta",
      link: "https://www.imdb.com/title/tt0434409/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_v%20for%20ven",
    },
    {
      name: "The Batman",
      link: "https://www.imdb.com/title/tt1877830/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_the%20batman",
    },
    {
      name: "Payback",
      link: "https://www.imdb.com/title/tt0120784/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_payback",
    },
  ];

  return (
    <aside>
      <ul>
        {movieLinks.map((movie) => (
          <li key={movie.name}>
            <a href={movie.link}>{movie.name}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Aside;
