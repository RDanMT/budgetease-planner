# Paradise Nursery - Event Planner & Plant Shop

Paradise Nursery es una aplicación web interactiva desarrollada con **React** y **Redux Toolkit**, diseñada para gestionar la selección y compra de plantas para eventos corporativos y del hogar.

## 🌿 Misión de la Empresa
Nuestra misión es conectar a las personas con la naturaleza ofreciendo una selección curada de plantas de alta calidad que embellecen los espacios y mejoran el bienestar emocional. "Donde lo verde se encuentra con la serenidad."

## 🚀 Requisitos del Proyecto (Estructura de Redux)
El proyecto implementa una gestión de estado global robusta cumpliendo con los siguientes criterios:
* **CartSlice**: Contiene la lógica central con las funciones reductoras `addItem()`, `removeItem()` y `updateQuantity()`.
* **ProductList**: Una interfaz dinámica que agrupa las plantas en categorías como "Purificadoras de Aire", "Bajo Mantenimiento" y "Exóticas".
* **CartItem**: Un resumen detallado del carrito que calcula el costo total y permite ajustar cantidades en tiempo real.

## 🛠️ Tecnologías Utilizadas
* **React**: Biblioteca principal para la interfaz de usuario.
* **Redux Toolkit**: Gestión eficiente del estado global del carrito.
* **Vite**: Herramienta de construcción para un desarrollo rápido.
* **CSS3**: Estilos personalizados que incluyen imágenes de fondo dinámicas y diseño responsivo.

## 📦 Instalación y Uso
1. Clonar el repositorio: `git clone https://github.com/RDanMT/budgetease-planner.git`
2. Instalar dependencias: `npm install`
3. Iniciar servidor de desarrollo: `npm run dev`