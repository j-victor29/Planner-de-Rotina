import styles from './configError.module.css';

/** Tela mostrada quando o app foi publicado sem a configuração necessária. */
export function ConfigError({ message }: { message: string }) {
  return (
    <main className={styles.page}>
      <div className={styles.card} role="alert">
        <h1 className={styles.title}>O Planner de Rotina está fora do ar</h1>
        <p>Estamos ajustando a configuração do site. Tente de novo em alguns minutos.</p>
        <details className={styles.details}>
          <summary>Detalhes para quem administra o site</summary>
          <p>{message}</p>
        </details>
      </div>
    </main>
  );
}
