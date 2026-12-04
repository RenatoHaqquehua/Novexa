CREATE TABLE AREA_INVESTIGACION (
    id_area INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion VARCHAR(200) NOT NULL
);

CREATE TABLE COORDINADOR (
    id_coordinador INT PRIMARY KEY,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo_institucional VARCHAR(100) NOT NULL UNIQUE,
    cargo VARCHAR(100) NOT NULL,
    unidad_academica VARCHAR(100) NOT NULL
);

CREATE TABLE ESTUDIANTE (
    id_estudiante INT PRIMARY KEY,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo_institucional VARCHAR(100) NOT NULL UNIQUE,
    carrera_profesional VARCHAR(100) NOT NULL,
    ciclo_academico INT NOT NULL
);

CREATE TABLE INVESTIGADOR (
    id_investigador INT PRIMARY KEY,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo_institucional VARCHAR(100) NOT NULL UNIQUE,
    especialidad VARCHAR(100) NOT NULL,
    categoria VARCHAR(100) NOT NULL
);

CREATE TABLE INSTITUCION (
    id_institucion INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    tipo_institucion VARCHAR(100) NOT NULL,
    direccion VARCHAR(200) NOT NULL,
    correo_electronico VARCHAR(100) NOT NULL UNIQUE,
    telefono CHAR(9) NOT NULL
);

CREATE TABLE PROYECTO (
    id_proyecto INT PRIMARY KEY,
    id_area INT NOT NULL,
    id_coordinador INT NOT NULL,
    titulo VARCHAR(100) NOT NULL UNIQUE,
    descripcion VARCHAR(200) NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_finalizacion DATE NOT NULL,
    estado VARCHAR(50) NOT NULL DEFAULT 'Planificado',
    FOREIGN KEY (id_area) REFERENCES AREA_INVESTIGACION(id_area),
    FOREIGN KEY (id_coordinador) REFERENCES COORDINADOR(id_coordinador)
);

CREATE TABLE PARTICIPACION (
    id_participacion INT PRIMARY KEY,
    id_proyecto INT NOT NULL,
    id_estudiante INT NULL,
    id_investigador INT NULL,
    rol VARCHAR(100) NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NULL,
    FOREIGN KEY (id_proyecto) REFERENCES PROYECTO(id_proyecto),
    FOREIGN KEY (id_estudiante) REFERENCES ESTUDIANTE(id_estudiante),
    FOREIGN KEY (id_investigador) REFERENCES INVESTIGADOR(id_investigador)
);

CREATE TABLE AVANCE (
    id_avance INT PRIMARY KEY,
    id_proyecto INT NOT NULL,
    titulo VARCHAR(100) NOT NULL,
    descripcion VARCHAR(200) NOT NULL,
    fecha_registro DATE NOT NULL,
    porcentaje_avance DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    estado VARCHAR(50) NOT NULL DEFAULT 'Pendiente',
    FOREIGN KEY (id_proyecto) REFERENCES PROYECTO(id_proyecto)
);

CREATE TABLE FINANCIAMIENTO (
    id_financiamiento INT PRIMARY KEY,
    id_proyecto INT NOT NULL,
    id_institucion INT NOT NULL,
    monto DECIMAL(10,2) NOT NULL,
    fecha_asignacion DATE NOT NULL,
    tipo VARCHAR(100) NOT NULL,
    estado VARCHAR(50) NOT NULL DEFAULT 'Asignado',
    FOREIGN KEY (id_proyecto) REFERENCES PROYECTO(id_proyecto),
    FOREIGN KEY (id_institucion) REFERENCES INSTITUCION(id_institucion)
);

CREATE TABLE EVALUACION (
    id_evaluacion INT PRIMARY KEY,
    id_proyecto INT NOT NULL,
    fecha_evaluacion DATE NOT NULL,
    calificacion DECIMAL(5,2) NOT NULL,
    resultado VARCHAR(100) NOT NULL,
    observaciones VARCHAR(200) NOT NULL,
    FOREIGN KEY (id_proyecto) REFERENCES PROYECTO(id_proyecto)
);

CREATE TABLE PUBLICACION (
    id_publicacion INT PRIMARY KEY,
    id_proyecto INT NOT NULL,
    titulo VARCHAR(100) NOT NULL,
    tipo_publicacion VARCHAR(100) NOT NULL,
    fecha_publicacion DATE NOT NULL,
    doi VARCHAR(100) NULL UNIQUE,
    medio_publicacion VARCHAR(100) NOT NULL,
    FOREIGN KEY (id_proyecto) REFERENCES PROYECTO(id_proyecto)
);

CREATE TABLE AUTOR_PUBLICACION (
    id_autor_publicacion INT PRIMARY KEY,
    id_publicacion INT NOT NULL,
    id_estudiante INT NULL,
    id_investigador INT NULL,
    orden_autor INT NOT NULL,
    FOREIGN KEY (id_publicacion) REFERENCES PUBLICACION(id_publicacion),
    FOREIGN KEY (id_estudiante) REFERENCES ESTUDIANTE(id_estudiante),
    FOREIGN KEY (id_investigador) REFERENCES INVESTIGADOR(id_investigador)
);