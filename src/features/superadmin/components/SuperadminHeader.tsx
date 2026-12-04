import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authSuperAdmin } from "../../../server/auth/superadmin";
import { SuperadminNav } from "./SuperadminNav";
import styles from "../styles/SuperadminHeader.module.css";

type SuperadminHeaderProps = {
  nombre: string;
  correo: string;
};

// La acción pasa las cabeceras del navegador a Better Auth para cerrar la sesión de superadmin.
async function cerrarSesion() {
  "use server";

  await authSuperAdmin.api.signOut({ headers: await headers() });
  redirect("/superadmin/login");
}

export function SuperadminHeader({ nombre, correo }: SuperadminHeaderProps) {
  // La navegación recibe la identidad desde el layout y ejecuta `cerrarSesion` mediante su formulario de salida.
  return (
    <aside className={styles.sidebar}>
      <Link href="/superadmin" className={styles.brand} aria-label="CowPay, inicio">
        <Image
          src="/media/compartido/logo-cowpay-removebg.png"
          alt="CowPay"
          width={120}
          height={33}
          priority
        />
      </Link>
      <SuperadminNav nombre={nombre} correo={correo} cerrarSesion={cerrarSesion} />
    </aside>
  );
}
