const contenedor = document.getElementById('contenedor');

async function cargarDatos() {
  const url = 'https://mcdonald-s-products-api.p.rapidapi.com/us/products/200426'; // Nota para mi allan, esta direccion es la del api
  
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'f75e3dac3bmsh46173dbf4d6b5ecp163473jsn7d4a31cad016', //esta es mi clave
      'x-rapidapi-host': 'mcdonald-s-products-api.p.rapidapi.com'  // este el host
    }
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error(`Error: ${response.status}`);

    const data = await response.json();

    // Aquí depende de la estructura de 'data'
    // Supongamos que data.items es un array
    contenedor.innerHTML = ''; // Limpiar contenido previo

    data.items.forEach(item => {
      const card = document.createElement('div');
      card.classList.add('col-md-4', 'card', 'p-3', 'sombra-personalizada');

      card.innerHTML = `
        <h5>${item.title}</h5>
        <p>${item.description}</p>
      `;

      contenedor.appendChild(card);
    });
  } catch (error) {
    contenedor.innerHTML = `<p class="text-danger">Error al cargar datos: ${error.message}</p>`;
  }
}

cargarDatos();
