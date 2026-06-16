const express = require('express');
const mysql   = require('mysql2/promise');
const path    = require('path');
const fs      = require('fs');

const app  = express();
const PORT = 3000;

// ── Middlewares ────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Pool de conexiones MySQL ───────────────────────────────────────────────
// El hostname 'mysql' coincide con el nombre del servicio en docker-compose
const pool = mysql.createPool({
  host     : process.env.DB_HOST     || 'mysql',
  port     : process.env.DB_PORT     || 3306,
  user     : process.env.DB_USER     || 'appuser',
  password : process.env.DB_PASSWORD || 'poli123+',
  database : process.env.DB_NAME     || 'empresa_db',
  waitForConnections: true,
  connectionLimit   : 10,
});

// Utilidad para leer vistas HTML
const view = (name) =>
  fs.readFileSync(path.join(__dirname, 'views', name), 'utf8');

// ── Rutas ──────────────────────────────────────────────────────────────────

// GET / → formulario de ingreso
app.get('/', (req, res) => {
  res.send(view('index.html'));
});

// POST /empleados → guardar en la base de datos
app.post('/empleados', async (req, res) => {
  const {
    nombres, apellidos, fechaNacimiento, activo, genero, salario, idSucursal,
    // campos adicionales opcionales del formulario extendido
    email, phone, position, city, country,
    years_experience, education_level, emergency_contact, notes
  } = req.body;

  try {
    console.log('SQL params:', JSON.stringify(req.body)); // shows undefined as missing keys
    await pool.execute(
      `INSERT INTO Empleados
         (IdSucursal, Nombres, Apellidos, FechaNacimiento, Activo, Genero, Salario)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [idSucursal, nombres, apellidos, fechaNacimiento, activo ? 1 : 0, genero, salario]
    );
    // Redirige a la vista de listado tras guardar
    res.redirect('/empleados');
  } catch (err) {
    console.error(err);
    res.status(500).send(`<h2>Error al Guardar: ${err.message}</h2>`);
  }
});

// GET /empleados → listar empleados
app.get('/empleados', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT
        e.IdEmpleado AS Id,
        e.Nombres,
        e.Apellidos,
        e.FechaNacimiento,
        e.Activo,
        e.Genero,
        e.Salario,
        s.Nombre     AS Sucursal,
        s.Ciudad     AS Ciudad_Sucursal,
        s.Codigo     AS Codigo_Sucursal
      FROM Empleados e
      JOIN Sucursales s ON e.IdSucursal = s.IdSucursal
      ORDER BY e.IdEmpleado DESC
    `);

    // Genera las filas de la tabla dinámicamente
    const rows_html = rows.map(r => `
      <tr>
        <td>${r.Id}</td>
        <td>${r.Nombres}</td>
        <td>${r.Apellidos}</td>
        <td>${new Date(r.FechaNacimiento).toLocaleDateString('es-CO')}</td>
        <td>${r.Activo ? '✅ Activo' : '❌ Inactivo'}</td>
        <td>${r.Genero === 'M' ? '♂ M' : r.Genero === 'F' ? '♀ F' : '⚧ X'}</td>
        <td>$${Number(r.Salario).toLocaleString('es-CO')}</td>
        <td><span class="badge">${r.Sucursal}</span></td>
        <td>${r.Ciudad_Sucursal}</td>
        <td><code>${r.Codigo_Sucursal}</code></td>
      </tr>`).join('');

    let html = view('empleados.html');
    html = html
      .replace('{{ROWS}}', rows_html)
      .replace('{{COUNT}}', rows.length);

    res.send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send(`<h2>Error: ${err.message}</h2>`);
  }
});

// GET /Sucursales → listar sucursales
app.get('/sucursales', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM Sucursales ORDER BY IdSucursal'
    );
    const rows_html = rows.map(r => `
      <tr>
        <td>${r.IdSucursal}</td>
        <td>${r.Nombre}</td>
        <td>${r.Ciudad}</td>
        <td>${new Date(r.FechaApertura).toLocaleDateString('es-CO')}</td>
        <td>${r.Activo ? '✅' : '❌'}</td>
        <td><code>${r.Codigo}</code></td>
        <td>$${Number(r.Presupuesto).toLocaleString('es-CO')}</td>
      </tr>`).join('');

    res.send(view('sucursales.html').replace('${rows_html}', rows_html));
  } catch (err) {
    res.status(500).send(`<h2>Error: ${err.message}</h2>`);
  }
});

// ── Inicio del servidor ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  Servidor corriendo en http://localhost:${PORT}`);
});