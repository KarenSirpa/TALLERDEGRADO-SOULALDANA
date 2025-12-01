ALTER TABLE modelos ADD COLUMN estado ENUM('Disponible', 'Ocupado') DEFAULT 'Disponible' AFTER sexo;

CREATE TABLE contratos (
    id BIGINT(20) UNSIGNED NOT NULL AUTO_INCREMENT,
    fecha DATE NULL DEFAULT NULL,
    fecha_inicio DATE NULL DEFAULT NULL,
    fecha_fin DATE NULL DEFAULT NULL,
    cliente_id BIGINT(20) UNSIGNED NOT NULL,
    PRIMARY KEY (id) USING BTREE,
    INDEX FK_contratos_clientes (cliente_id) USING BTREE,
    CONSTRAINT FK_contratos_clientes FOREIGN KEY (cliente_id) REFERENCES clientes (id) ON UPDATE CASCADE ON DELETE CASCADE
) COLLATE='utf8mb4_general_ci' ENGINE=InnoDB;

CREATE TABLE contrato_modelo (
    id BIGINT(20) UNSIGNED NOT NULL AUTO_INCREMENT,
    contrato_id BIGINT(20) UNSIGNED NOT NULL,
    modelo_id INT(11) NOT NULL,
    fecha_inicio DATE NULL DEFAULT NULL,
    fecha_fin DATE NULL DEFAULT NULL,
    estado ENUM('Activo', 'Inactivo') DEFAULT 'Activo',
    PRIMARY KEY (id) USING BTREE,
    INDEX FK_contrato_modelo_contratos (contrato_id) USING BTREE,
    INDEX FK_contrato_modelo_modelos (modelo_id) USING BTREE,
    CONSTRAINT FK_contrato_modelo_contratos FOREIGN KEY (contrato_id) REFERENCES contratos (id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT FK_contrato_modelo_modelos FOREIGN KEY (modelo_id) REFERENCES modelos (id) ON UPDATE CASCADE ON DELETE CASCADE
) COLLATE='utf8mb4_general_ci' ENGINE=InnoDB;