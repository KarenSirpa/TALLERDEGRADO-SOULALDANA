-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               5.7.33 - MySQL Community Server (GPL)
-- Server OS:                    Win64
-- HeidiSQL Version:             11.2.0.6213
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for agencia_modelos
CREATE DATABASE IF NOT EXISTS `agencia_modelos` /*!40100 DEFAULT CHARACTER SET utf8mb4 */;
USE `agencia_modelos`;

-- Dumping structure for table agencia_modelos.clientes
CREATE TABLE IF NOT EXISTS `clientes` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `nombres` varchar(128) NOT NULL,
  `apellidos` varchar(128) NOT NULL,
  `telefono` varchar(128) DEFAULT NULL,
  `correo` varchar(128) DEFAULT NULL,
  `direccion` varchar(128) DEFAULT NULL,
  `empresa` varchar(128) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.clientes: ~0 rows (approximately)
/*!40000 ALTER TABLE `clientes` DISABLE KEYS */;
INSERT INTO `clientes` (`id`, `nombres`, `apellidos`, `telefono`, `correo`, `direccion`, `empresa`) VALUES
	(2, 'jorge', 'banegas', '3546298', 'jorge@gmail.com', 'km6', 'PIL');
/*!40000 ALTER TABLE `clientes` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.contacto_modelo
CREATE TABLE IF NOT EXISTS `contacto_modelo` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `modelo_id` int(11) NOT NULL,
  `celular` varchar(20) DEFAULT NULL,
  `email_contacto` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_contacto_modelo` (`modelo_id`),
  CONSTRAINT `contacto_modelo_ibfk_1` FOREIGN KEY (`modelo_id`) REFERENCES `modelos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.contacto_modelo: ~2 rows (approximately)
/*!40000 ALTER TABLE `contacto_modelo` DISABLE KEYS */;
INSERT INTO `contacto_modelo` (`id`, `modelo_id`, `celular`, `email_contacto`) VALUES
	(15, 30, '77078147', 'elia@gmail.com'),
	(16, 31, '69085412', 'caro@gmail.com'),
	(17, 32, '65420003', 'sofia@gmail.com'),
	(18, 33, '36974120', 'nano.fer777@gmail.com'),
	(19, 34, '79685222', 'maria@gmail.com');
/*!40000 ALTER TABLE `contacto_modelo` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.contratos
CREATE TABLE IF NOT EXISTS `contratos` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `fecha` date DEFAULT NULL,
  `fecha_inicio` date DEFAULT NULL,
  `fecha_fin` date DEFAULT NULL,
  `cliente_id` bigint(20) unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_contratos_clientes` (`cliente_id`),
  CONSTRAINT `FK_contratos_clientes` FOREIGN KEY (`cliente_id`) REFERENCES `clientes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.contratos: ~0 rows (approximately)
/*!40000 ALTER TABLE `contratos` DISABLE KEYS */;
INSERT INTO `contratos` (`id`, `fecha`, `fecha_inicio`, `fecha_fin`, `cliente_id`) VALUES
	(11, '2025-10-28', '2025-10-28', '2025-12-25', 2);
/*!40000 ALTER TABLE `contratos` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.contrato_modelo
CREATE TABLE IF NOT EXISTS `contrato_modelo` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `contrato_id` bigint(20) unsigned DEFAULT NULL,
  `modelo_id` int(11) NOT NULL,
  `estado` enum('activo','inactivo') DEFAULT 'activo',
  `fecha_inicio` date DEFAULT NULL,
  `fecha_fin` date DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_contrato_modelo_contratos` (`contrato_id`),
  KEY `FK_contrato_modelo_clientes` (`modelo_id`) USING BTREE,
  CONSTRAINT `FK_contrato_modelo_contratos` FOREIGN KEY (`contrato_id`) REFERENCES `contratos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `FK_contrato_modelo_modelos` FOREIGN KEY (`modelo_id`) REFERENCES `modelos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.contrato_modelo: ~0 rows (approximately)
/*!40000 ALTER TABLE `contrato_modelo` DISABLE KEYS */;
INSERT INTO `contrato_modelo` (`id`, `contrato_id`, `modelo_id`, `estado`, `fecha_inicio`, `fecha_fin`) VALUES
	(10, 11, 30, 'activo', '2025-10-28', '2025-12-25');
/*!40000 ALTER TABLE `contrato_modelo` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.datos_antropometricos
CREATE TABLE IF NOT EXISTS `datos_antropometricos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `modelo_id` int(11) NOT NULL,
  `cintura` varchar(255) DEFAULT NULL,
  `cadera` varchar(255) DEFAULT NULL,
  `busto` varchar(255) DEFAULT NULL,
  `talla_camisa` varchar(255) DEFAULT NULL,
  `talla_general` varchar(255) DEFAULT NULL,
  `talla_zapato` varchar(255) DEFAULT NULL,
  `color_ojos` varchar(255) DEFAULT NULL,
  `tatuajes_marcas` varchar(255) DEFAULT NULL,
  `altura` varchar(255) DEFAULT NULL,
  `peso` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_modelo_id` (`modelo_id`),
  CONSTRAINT `datos_antropometricos_ibfk_1` FOREIGN KEY (`modelo_id`) REFERENCES `modelos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.datos_antropometricos: ~4 rows (approximately)
/*!40000 ALTER TABLE `datos_antropometricos` DISABLE KEYS */;
INSERT INTO `datos_antropometricos` (`id`, `modelo_id`, `cintura`, `cadera`, `busto`, `talla_camisa`, `talla_general`, `talla_zapato`, `color_ojos`, `tatuajes_marcas`, `altura`, `peso`) VALUES
	(23, 30, '90de235b228a1448af3cadd4993214ca', '1bb7771e480aab1bdcf8b2e589f89cfb', '06880a48b52924d8fe1b1ee27ee1bebc', '7208ab63bbbcf1c7159a83a0ab5db87f', '7208ab63bbbcf1c7159a83a0ab5db87f', 'cea7cb66b76907eb18daca8dae9f5ce8', '85a227621e9a029c9f925ba5d1703c98', NULL, '137bdcd5a91c6de031513040bc5eba97', '6c5f450416ab2d870f10ed932069c563'),
	(24, 31, '90de235b228a1448af3cadd4993214ca', '1bb7771e480aab1bdcf8b2e589f89cfb', '9edd23a88c8e8a3c160ddcf944ab61fc', 'a6dc7c6ff6cd582295b555028f5a7f35', 'a6dc7c6ff6cd582295b555028f5a7f35', 'deae12dda781eab8b2be7ad4d8845074', 'e66d3542397bafb73462ed03115808d3', NULL, '42fb2d6c57099d1e7a83d6b2d0441ab7', '96917002a0cf5e9c2b35fd5f9dbddfac'),
	(25, 32, '23ca37744991b93c21fe5f1e9b83ec22', '23ca37744991b93c21fe5f1e9b83ec22', '23ca37744991b93c21fe5f1e9b83ec22', '7159b57d4c9e9f2037d25f0225174eeb', NULL, NULL, '85a227621e9a029c9f925ba5d1703c98', NULL, '6d02e27bf926257a3beebbc9f61a766c', '455d4efc33e6aadde788cadb2d09e302'),
	(26, 33, '23ca37744991b93c21fe5f1e9b83ec22', '23ca37744991b93c21fe5f1e9b83ec22', '23ca37744991b93c21fe5f1e9b83ec22', 'a6dc7c6ff6cd582295b555028f5a7f35', NULL, NULL, '85a227621e9a029c9f925ba5d1703c98', NULL, 'c697b0ad878514336321abdd5b490b8c', '6f71f514ecd808ca33e786a22aed9088'),
	(27, 34, '66e4ed14b528c8a7e072748d45a56e91', '66e4ed14b528c8a7e072748d45a56e91', '4498775fcaead5d0328b28102f89bb2a', 'a6dc7c6ff6cd582295b555028f5a7f35', 'a6dc7c6ff6cd582295b555028f5a7f35', 'cea7cb66b76907eb18daca8dae9f5ce8', '85a227621e9a029c9f925ba5d1703c98', NULL, 'c816e65df093585113fbc52e3d96b252', '1caeb257ca8c9e12e88699a1ab5c3f1a');
/*!40000 ALTER TABLE `datos_antropometricos` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.experiencias
CREATE TABLE IF NOT EXISTS `experiencias` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `modelo_id` int(11) NOT NULL,
  `titulo` varchar(255) NOT NULL,
  `descripcion` text,
  `fecha_evento` date DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_experiencias_modelo` (`modelo_id`),
  CONSTRAINT `experiencias_ibfk_1` FOREIGN KEY (`modelo_id`) REFERENCES `modelos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.experiencias: ~2 rows (approximately)
/*!40000 ALTER TABLE `experiencias` DISABLE KEYS */;
INSERT INTO `experiencias` (`id`, `modelo_id`, `titulo`, `descripcion`, `fecha_evento`) VALUES
	(17, 30, 'Modelo Pasarela', 'Modelo Pasarela', '2025-10-27'),
	(18, 31, 'Modelo Pasarela', 'Modelo Pasarela', '2025-10-27'),
	(19, 32, 'Modelo Pasarela', 'Modelo Pasarela', '2025-10-07'),
	(20, 33, 'modelo', 'modelo', '2025-10-28'),
	(21, 34, 'modelo', 'modelo', '2025-10-31');
/*!40000 ALTER TABLE `experiencias` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.fotos_modelo
CREATE TABLE IF NOT EXISTS `fotos_modelo` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `modelo_id` int(11) NOT NULL,
  `url_foto` varchar(255) NOT NULL,
  `descripcion` text,
  PRIMARY KEY (`id`),
  KEY `idx_fotos_modelo` (`modelo_id`),
  CONSTRAINT `fotos_modelo_ibfk_1` FOREIGN KEY (`modelo_id`) REFERENCES `modelos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.fotos_modelo: ~6 rows (approximately)
/*!40000 ALTER TABLE `fotos_modelo` DISABLE KEYS */;
INSERT INTO `fotos_modelo` (`id`, `modelo_id`, `url_foto`, `descripcion`) VALUES
	(15, 30, '/uploads/1761584840699-jpeg-optimizer_elegante-mujer-pelirroja-jugando-con-pelos-y-posando-en-vestido-de-gravamen-rosa-con-mangas-en-rosa.jpg', 'Foto del book'),
	(16, 30, '/uploads/1761584840723-jpeg-optimizer_retrato-de-mujer-bonita-en-gafas-de-sol-y-sombrero-sobre-pared-colorida-azul.jpg', 'Foto del book'),
	(17, 31, '/uploads/1761585030538-jpeg-optimizer_gafas-de-sol-de-mujer-de-retrato-de-estilo-de-vida-de-moda-en-pared-gris.jpg', 'Foto del book'),
	(18, 31, '/uploads/1761585030573-jpeg-optimizer_camiseta-de-manga-larga-gris-brezo-en-una-mujer-joven-en-pantalones-cortos-y-gorra-aislada-con-espacio-de-copia-maqueta.jpg', 'Foto del book'),
	(19, 32, '/uploads/1761585142059-mujer-joven-y-sexy-coqueteando.jpg', 'Foto del book'),
	(20, 32, '/uploads/1761585142070-jpeg-optimizer_le-gusta-llevar-ropa-comoda.jpg', 'Foto del book'),
	(21, 33, '/uploads/1761673023745-jpeg-optimizer_le-gusta-llevar-ropa-comoda.jpg', 'Foto del book'),
	(22, 34, '/uploads/1761940983215-png-transparent-woman-female-fashion-model-shoot-woman-people-fashion-woman.png', 'Foto del book');
/*!40000 ALTER TABLE `fotos_modelo` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.modelos
CREATE TABLE IF NOT EXISTS `modelos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `apellido_paterno` varchar(255) NOT NULL,
  `apellido_materno` varchar(255) DEFAULT NULL,
  `nombres` varchar(255) NOT NULL,
  `fecha_nacimiento` date DEFAULT NULL,
  `sexo` varchar(10) DEFAULT NULL,
  `estado` enum('Disponible','Ocupado','Pendiente') DEFAULT NULL,
  `creado_en` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.modelos: ~2 rows (approximately)
/*!40000 ALTER TABLE `modelos` DISABLE KEYS */;
INSERT INTO `modelos` (`id`, `apellido_paterno`, `apellido_materno`, `nombres`, `fecha_nacimiento`, `sexo`, `estado`, `creado_en`) VALUES
	(30, 'Paz', 'Souza', 'Elianne', '2002-10-24', 'Femenino', 'Ocupado', '2025-10-27 13:07:20'),
	(31, 'Moreno', 'Perez', 'Carolina', '2005-08-12', 'Femenino', 'Disponible', '2025-10-27 13:10:30'),
	(32, 'Banegas', 'Muller', 'Sofia', '2003-12-30', 'Femenino', 'Disponible', '2025-10-27 13:12:22'),
	(33, 'Cruz', 'Banegas', 'Fernando', '1992-03-03', 'Masculino', 'Disponible', '2025-10-28 13:37:03'),
	(34, 'chavez', 'coca', 'maria', '1999-12-30', 'Femenino', 'Disponible', '2025-10-31 16:03:03');
/*!40000 ALTER TABLE `modelos` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.redes_sociales_modelo
CREATE TABLE IF NOT EXISTS `redes_sociales_modelo` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `modelo_id` int(11) NOT NULL,
  `tipo_red` varchar(100) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_redes_modelo` (`modelo_id`),
  CONSTRAINT `redes_sociales_modelo_ibfk_1` FOREIGN KEY (`modelo_id`) REFERENCES `modelos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.redes_sociales_modelo: ~2 rows (approximately)
/*!40000 ALTER TABLE `redes_sociales_modelo` DISABLE KEYS */;
INSERT INTO `redes_sociales_modelo` (`id`, `modelo_id`, `tipo_red`, `url`) VALUES
	(15, 30, 'Instagram', 'https://www.instagram.com/'),
	(16, 31, 'Instagram', 'https://www.instagram.com/'),
	(17, 32, 'Instagram', 'https://www.instagram.com/'),
	(18, 33, 'Facebook', 'https://www.facebook.com/'),
	(19, 34, 'Facebook', 'https://www.facebook.com/');
/*!40000 ALTER TABLE `redes_sociales_modelo` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.roles
CREATE TABLE IF NOT EXISTS `roles` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre_rol` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.roles: ~5 rows (approximately)
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` (`id`, `nombre_rol`) VALUES
	(1, 'Administrador'),
	(2, 'Fotógrafo'),
	(3, 'Agente'),
	(4, 'Modelo'),
	(5, 'Diseñador');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.solicitudes
CREATE TABLE IF NOT EXISTS `solicitudes` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `fecha` date DEFAULT NULL,
  `estado` enum('aceptado','pendiente','rechazado') DEFAULT 'pendiente',
  `modelo_id` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_solicitudes_modelos` (`modelo_id`),
  CONSTRAINT `FK_solicitudes_modelos` FOREIGN KEY (`modelo_id`) REFERENCES `modelos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.solicitudes: ~2 rows (approximately)
/*!40000 ALTER TABLE `solicitudes` DISABLE KEYS */;
INSERT INTO `solicitudes` (`id`, `fecha`, `estado`, `modelo_id`) VALUES
	(4, '2025-10-27', 'aceptado', 32),
	(5, '2025-10-28', 'aceptado', 33);
/*!40000 ALTER TABLE `solicitudes` ENABLE KEYS */;

-- Dumping structure for table agencia_modelos.usuarios
CREATE TABLE IF NOT EXISTS `usuarios` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol_id` int(11) DEFAULT NULL,
  `creado_en` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `rol_id` (`rol_id`),
  CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`rol_id`) REFERENCES `roles` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4;

-- Dumping data for table agencia_modelos.usuarios: ~5 rows (approximately)
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` (`id`, `nombre`, `email`, `password`, `rol_id`, `creado_en`) VALUES
	(1, 'Nathaly Quinteros', 'nathalyquinteros@gmail.com', '$2a$12$/.gqWLZCuAgW8sEvp/7fsexHdpuS2sK4qo2TzsjXQ75k04jh8bWRS', 1, '2025-10-22 15:51:33'),
	(2, 'Laura Gómez', 'laura@agencia.com', '$2b$10$HJebAM4O4nAfkhpoLSL7XezQXqL78gFKMWp8vB9mdI0SgoqyG1Gmy', 2, '2025-10-22 15:51:33'),
	(3, 'Carlos Pérez', 'carlos@agencia.com', '$2b$10$bOVB97MjXJAoY2tvFRMv6ufcCCLiYrK5wnGERG7zJjdPo6J9XKOKO', 3, '2025-10-22 15:51:33'),
	(4, 'Ana Torres', 'ana@agencia.com', '$2b$10$1OpGiY0e3VRcEz/LergJAOo.JV1A1mehvGdD6TijVQnJOQ2WclB32', 4, '2025-10-22 15:51:33'),
	(5, 'David Ruiz', 'david@agencia.com', '$2b$10$usxP536vr8SQwg2qYyGSZeXz9.dwyoq1usFGYR.f3JWVxZxcFd5tG', 5, '2025-10-22 15:51:33');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
