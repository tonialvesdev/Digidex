export function ErrorMessage({ message, onRetry }) {
  return (
    <section className="feedback feedback-error" role="alert">
      <h2>Falha na conexão</h2>
      <p>{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          Tentar novamente
        </button>
      )}
    </section>
  );
}
