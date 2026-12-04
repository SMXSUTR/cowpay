import styles from "../styles/PerfilPage.module.css";

// Pantalla en construcción para los datos del mesero. La solicitud de clave está en /mesero/recuperar.
export function PerfilPage() {
  return (
    <main className={styles.page}>
      {/* MeseroNav abre esta pantalla. El perfil aún no consulta ni guarda datos de la sesión. */}
      <h1>Perfil</h1>
      <p>Responsable: Samuel Correa</p>
      <p>Aquí mostraremos: perfil, foto y cambio de contraseña visual</p>
    </main>
  );
}
