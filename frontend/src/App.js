import { useEffect, useState } from 'react';

function App() {
  const [cv, setCv] = useState(null);

  useEffect(() => {
    fetch('http://localhost:4000/cv')
      .then((res) => res.json())
      .then((data) => setCv(data));
  }, []);

  if (!cv) {
    return <h1>Cargando...</h1>;
  }

  return (
    <div style={{
      maxWidth: '800px',
      margin: '40px auto',
      background: 'white',
      padding: '30px',
      borderRadius: '10px'
    }}>
      <h1>CV Personal</h1>

      <img
        src={cv.persona.foto}
        alt="Foto"
        width="200"
        style={{ borderRadius: '10px' }}
      />

      <h2>{cv.persona.nombre} {cv.persona.apellido}</h2>

      <p>
        <strong>Ciudad:</strong> {cv.persona.ciudad}
      </p>

      <h3>Formación Académica</h3>

      <ul>
        {cv.formacion.map((item) => (
          <li key={item.id}>
            <strong>{item.titulo}</strong> - {item.institucion} ({item.anio})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;