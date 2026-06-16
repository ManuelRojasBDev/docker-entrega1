-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS empresa_db;
USE empresa_db;

-- =============================================
-- Tabla 1: Sucursales
-- 7 columnas con tipos variados
-- =============================================
CREATE TABLE Sucursales (
    IdSucursal          INT           NOT NULL AUTO_INCREMENT,  -- Entero (PK)
    Nombre              VARCHAR(100)  NOT NULL,                 -- Cadena variable
    Ciudad              VARCHAR(150)  NOT NULL,                 -- Cadena variable
    FechaApertura       DATE          NOT NULL,                 -- Fecha
    Activo              BOOLEAN       NOT NULL DEFAULT TRUE,    -- Booleano
    Codigo              CHAR(5)       NOT NULL UNIQUE,          -- Carácter fijo
    Presupuesto         DECIMAL(15,2) NOT NULL DEFAULT 0.00,    -- Decimal
    PRIMARY KEY (IdSucursal)
);

-- =============================================
-- Tabla 2: Empleados
-- 7 columnas con tipos variados + FK
-- =============================================
CREATE TABLE Empleados (
    IdEmpleado       INT           NOT NULL AUTO_INCREMENT,   -- Entero (PK)
    IdSucursal       INT           NOT NULL,                  -- FK → Sucursales(IdSucursal)
    Nombres          VARCHAR(200)  NOT NULL,                 -- Cadena variable
    Apellidos        VARCHAR(200)  NOT NULL,                  -- Cadena variable
    FechaNacimiento  DATE          NOT NULL,                  -- Fecha
    Activo           BOOLEAN       NOT NULL DEFAULT TRUE,     -- Booleano
    Genero           CHAR(1)       NOT NULL,                  -- Carácter fijo (M/F/X)
    Salario          DECIMAL(10,2) NOT NULL,                  -- Decimal
    PRIMARY KEY (IdEmpleado),
    
    CONSTRAINT fk_empleado_sucursal
        FOREIGN KEY (IdSucursal)
        REFERENCES Sucursales(IdSucursal)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- =============================================
-- Datos de prueba
-- =============================================
INSERT INTO Sucursales (Nombre, Ciudad, FechaApertura, Activo, Codigo, Presupuesto)
VALUES
    ('Sucursal Bogota',   'Bogota',    '2020-01-15', TRUE,  'SUC01', 100000.00),
    ('Sucursal Medellin',    'Medellin',  '2021-03-10', TRUE,  'SUC02', 150000.00),
    ('Sucursal Cali', 'Cali',  '2019-07-22', TRUE,  'SUC03', 200000.00),
    ('Sucursal Barranquilla',     'Barranquilla',    '2018-11-05', FALSE, 'SUC04', 250000.00);