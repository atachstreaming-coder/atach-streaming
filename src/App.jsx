function App() {
  const services = [
    { name: 'Netflix', price: 'S/15.00' },
    { name: 'Disney Premium', price: 'S/15.00' },
    { name: 'Prime Video', price: 'S/7.00' },
    { name: 'HBO Max', price: 'S/6.00' },
    { name: 'Crunchyroll', price: 'S/5.00' },
    { name: 'Spotify Premium', price: 'S/10.00' },
  ];

  return (
    <div
      style={{
        backgroundColor: '#000',
        color: 'white',
        minHeight: '100vh',
        fontFamily: 'Arial',
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '20px 40px',
          backgroundColor: '#0a0a0a',
          borderBottom: '1px solid #222',
        }}
      >
        <h1
          style={{
            color: '#ff0000',
            fontSize: '32px',
            fontWeight: 'bold',
          }}
        >
          ATACH
        </h1>

        <div style={{ display: 'flex', gap: '20px' }}>
          <span>Inicio</span>
          <span>Planes</span>
          <span>Premium</span>
        </div>
      </nav>

      {/* HERO */}
      <section
        style={{
          padding: '100px 40px',
          textAlign: 'center',
          background:
            'linear-gradient(to bottom, rgba(80,0,0,0.8), rgba(0,0,0,1))',
        }}
      >
        <h1
          style={{
            fontSize: '80px',
            color: '#ff1a1a',
            marginBottom: '20px',
          }}
        >
          ATACH STREAMING
        </h1>

        <p
          style={{
            fontSize: '24px',
            color: '#ccc',
            maxWidth: '700px',
            margin: '0 auto',
          }}
        >
          Las mejores plataformas premium al mejor precio 🔥
        </p>

        <button
          style={{
            marginTop: '40px',
            padding: '18px 40px',
            backgroundColor: '#ff0000',
            border: 'none',
            borderRadius: '12px',
            color: 'white',
            fontSize: '20px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          VER PLANES
        </button>
      </section>

      {/* CARDS */}
      <section
        style={{
          padding: '60px 40px',
        }}
      >
        <h2
          style={{
            fontSize: '40px',
            marginBottom: '40px',
          }}
        >
          PLANES DISPONIBLES
        </h2>

        <div
          style={{
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap',
          }}
        >
          {services.map((service) => (
            <div
              key={service.name}
              style={{
                width: '250px',
                backgroundColor: '#111',
                border: '1px solid #ff0000',
                borderRadius: '20px',
                padding: '30px',
              }}
            >
              <h3
                style={{
                  fontSize: '28px',
                }}
              >
                {service.name}
              </h3>

              <p
                style={{
                  color: '#ff1a1a',
                  fontSize: '40px',
                  fontWeight: 'bold',
                }}
              >
                {service.price}
              </p>

              <button
                style={{
                  marginTop: '20px',
                  width: '100%',
                  padding: '14px',
                  backgroundColor: '#ff0000',
                  border: 'none',
                  borderRadius: '10px',
                  color: 'white',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                COMPRAR
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;