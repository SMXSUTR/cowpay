// Better Auth recibe expiresIn en segundos. Las fechas de JavaScript usan milisegundos.
const dosHoras = 2 * 60 * 60;

// La actividad del usuario no extiende las dos horas de la sesión.
export const duracionSesionCowPay = {
  expiresIn: dosHoras,
  disableSessionRefresh: true,
} as const;

// Better Auth usa un día si la cookie es de sesión. El límite del servidor aplica en los dos modos.
export async function limitarVencimientoSesion(sesion: { createdAt: Date; expiresAt: Date }) {
  // Math.min conserva la fecha más cercana entre el vencimiento calculado y creación + dos horas.
  return {
    data: {
      expiresAt: new Date(Math.min(sesion.expiresAt.getTime(), sesion.createdAt.getTime() + dosHoras * 1000)),
    },
  };
}

export const vencimientoAlCrearSesion = {
  create: { before: limitarVencimientoSesion },
};
