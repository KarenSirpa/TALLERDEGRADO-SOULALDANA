DROP TABLE IF EXISTS experiencias;
DROP TABLE IF EXISTS fotos_modelo;
DROP TABLE IF EXISTS redes_sociales_modelo;
DROP TABLE IF EXISTS contrato_modelo;
DROP TABLE IF EXISTS datos_antropometricos;
DROP TABLE IF EXISTS modelos;

CREATE TABLE modelos (
    id INT(11) AUTO_INCREMENT PRIMARY KEY,
    apellido_paterno VARCHAR(255) NOT NULL,
    apellido_materno VARCHAR(255),
    nombres VARCHAR(255) NOT NULL,
    fecha_nacimiento DATE,
    sexo VARCHAR(10),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE datos_antropometricos (
    id INT(11) AUTO_INCREMENT PRIMARY KEY,
    modelo_id INT(11) NOT NULL,
    cintura DECIMAL(5,2),
    cadera DECIMAL(5,2),
    busto DECIMAL(5,2),
    talla_camisa VARCHAR(10),
    talla_general VARCHAR(10),
    talla_zapato VARCHAR(10),
    color_ojos VARCHAR(50),
    tatuajes_marcas TEXT,
    altura DECIMAL(5,2),
    peso DECIMAL(5,2),
    FOREIGN KEY (modelo_id) REFERENCES modelos(id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE contrato_modelo (
    id INT(11) AUTO_INCREMENT PRIMARY KEY,
    modelo_id INT(11) NOT NULL,
    celular VARCHAR(20),
    email_contacto VARCHAR(255),
    FOREIGN KEY (modelo_id) REFERENCES modelos(id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE redes_sociales_modelo (
    id INT(11) AUTO_INCREMENT PRIMARY KEY,
    modelo_id INT(11) NOT NULL,
    tipo_red VARCHAR(100),
    url VARCHAR(255),
    FOREIGN KEY (modelo_id) REFERENCES modelos(id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE fotos_modelo (
    id INT(11) AUTO_INCREMENT PRIMARY KEY,
    modelo_id INT(11) NOT NULL,
    url_foto VARCHAR(255) NOT NULL,
    descripcion TEXT,
    FOREIGN KEY (modelo_id) REFERENCES modelos(id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE experiencias (
    id INT(11) AUTO_INCREMENT PRIMARY KEY,
    modelo_id INT(11) NOT NULL,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    fecha_evento DATE,
    FOREIGN KEY (modelo_id) REFERENCES modelos(id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_modelo_id ON datos_antropometricos(modelo_id);
CREATE INDEX idx_contrato_modelo ON contrato_modelo(modelo_id);
CREATE INDEX idx_redes_modelo ON redes_sociales_modelo(modelo_id);
CREATE INDEX idx_fotos_modelo ON fotos_modelo(modelo_id);
CREATE INDEX idx_experiencias_modelo ON experiencias(modelo_id);