// Catálogo fijo de ejemplo para el inicio de comensal. Incluye distancias, calificaciones, horarios y favoritos de muestra.
// Cada tarjeta recibe su propia imagen, distancia y calificaciones. El horario y la marca de favorito son campos opcionales.
type RestauranteDemo = {
  nombre: string;
  cocina: string;
  plato: string;
  imagen: string;
  distancia: string;
  google: string;
  cowpay: string;
  horario?: string;
  cierre?: boolean;
  favorito?: boolean;
};

// RestaurantesCercanos filtra esta lista. InicioComensalPage usa la primera entrada para la visita de ejemplo y la marca favorito para su actividad.
export const restaurantesDemo: RestauranteDemo[] = [
  { nombre: "Don Pepe Burger", cocina: "Hamburguesas", plato: "Hamburguesa clásica", imagen: "/media/publico/inicio1.png", distancia: "450 m", google: "4.4", cowpay: "4.7", favorito: true },
  { nombre: "La Esquina Pizza", cocina: "Italiana", plato: "Pizza margarita", imagen: "/media/publico/pararestaurantes1.png", distancia: "1,2 km", google: "4.2", cowpay: "4.5", horario: "Abierto" },
  { nombre: "Tacos del Norte", cocina: "Mexicana", plato: "Tacos al pastor", imagen: "/media/publico/pararestaurantes3.png", distancia: "1,8 km", google: "4.6", cowpay: "4.8", horario: "Cierra 8 pm", cierre: true, favorito: true },
  { nombre: "Sushi Kai", cocina: "Japonesa", plato: "Roll de salmón", imagen: "/media/publico/pararestaurantes.png", distancia: "2,1 km", google: "4.5", cowpay: "4.6", horario: "Abierto" },
  { nombre: "Arepas El Paisa", cocina: "Colombiana", plato: "Arepa reina pepiada", imagen: "/media/admin/arepa-reina-pepiada.jpeg", distancia: "700 m", google: "4.1", cowpay: "4.3" },
  { nombre: "Green Bowl", cocina: "Saludable", plato: "Ensalada de quinoa", imagen: "/media/mesero/login-mesero.png", distancia: "1,5 km", google: "4.7", cowpay: "4.9", horario: "Cierra 7 pm", cierre: true },
];
