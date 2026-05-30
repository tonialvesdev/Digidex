export function DigiviceCard({ digivice }) {
  return (
    <article className="archive-card digivice-card">
      <div className="digivice-emblem">
        <img src={digivice.image} alt={`Imagem de ${digivice.name}`} loading="lazy" />
      </div>

      <p className="archive-kicker">{digivice.season}</p>
      <h3>{digivice.name}</h3>
      <p>Modelo: {digivice.model}</p>

      <div className="chip-list" aria-label={`Usuários do ${digivice.name}`}>
        {digivice.users.map((user) => (
          <span key={user}>{user}</span>
        ))}
      </div>
    </article>
  );
}
