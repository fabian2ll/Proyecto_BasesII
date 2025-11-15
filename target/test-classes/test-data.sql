-- Test data for especies-invasoras-api (H2 / generic SQL)

INSERT INTO Especie(id_especie, nombre_cientifico, nombre_comun, tipo) VALUES (1, 'Acer platanoides', 'Arce Plateado', 'Planta');
INSERT INTO Especie(id_especie, nombre_cientifico, nombre_comun, tipo) VALUES (2, 'Rattus norvegicus', 'Rata Noruega', 'Mamífero');

INSERT INTO Ubicacion(id_ubicacion, nombre_ubicacion, region, clima) VALUES (1, 'Parque Central', 'Cundinamarca', 'Templado');
INSERT INTO Ubicacion(id_ubicacion, nombre_ubicacion, region, clima) VALUES (2, 'Laguna Norte', 'Antioquia', 'Tropical');

INSERT INTO Impacto(id_impacto, descripcion, categoria) VALUES (10, 'Competencia por recursos', 'Ecológico');
INSERT INTO Impacto(id_impacto, descripcion, categoria) VALUES (11, 'Transmisión de enfermedades', 'Sanitario');

INSERT INTO MetodoControl(id_metodo, nombre_metodo, descripcion) VALUES (100, 'Control biológico', 'Introducción de enemigos naturales');
INSERT INTO MetodoControl(id_metodo, nombre_metodo, descripcion) VALUES (101, 'Poda mecánica', 'Eliminación manual o mecánica de ejemplares');

-- Relaciones
INSERT INTO Especie_Ubicacion(id_especie, id_ubicacion, fecha_registro, abundancia) VALUES (1, 1, DATE '2024-05-10', 'Media');
INSERT INTO Especie_Ubicacion(id_especie, id_ubicacion, fecha_registro, abundancia) VALUES (2, 2, DATE '2023-11-02', 'Alta');

INSERT INTO Especie_Impacto(id_especie, id_impacto, severidad) VALUES (1, 10, 'Moderada');
INSERT INTO Especie_Impacto(id_especie, id_impacto, severidad) VALUES (2, 11, 'Alta');

INSERT INTO Especie_MetodoControl(id_especie, id_metodo, efectividad) VALUES (1, 100, 'Alta');
INSERT INTO Especie_MetodoControl(id_especie, id_metodo, efectividad) VALUES (2, 101, 'Baja');

COMMIT;