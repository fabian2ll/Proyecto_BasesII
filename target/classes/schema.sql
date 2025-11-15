create table Especie(
    id_especie int primary key not null,
    nombre_cientifico varchar2(150) not null,
    nombre_comun varchar2(150),
    tipo varchar2(100) not null
);

create table Ubicacion(
    id_ubicacion int primary key not null,
    nombre_ubicacion varchar2(150) not null,
    region varchar2(150),
    clima varchar2(100)
);

create table Impacto(
    id_impacto int primary key not null,
    descripcion varchar2(255) not null,
    categoria varchar2(100)
);

create table MetodoControl(
    id_metodo int primary key not null,
    nombre_metodo varchar2(150) not null,
    descripcion varchar2(255)
);

create table Especie_Ubicacion(
    id_especie int not null,
    id_ubicacion int not null,
    fecha_registro date,
    abundancia varchar2(50),
    primary key(id_especie, id_ubicacion),
    foreign key(id_especie) references Especie(id_especie),
    foreign key(id_ubicacion) references Ubicacion(id_ubicacion)
);

create table Especie_Impacto(
    id_especie int not null,
    id_impacto int not null,
    severidad varchar2(50),
    primary key(id_especie, id_impacto),
    foreign key(id_especie) references Especie(id_especie),
    foreign key(id_impacto) references Impacto(id_impacto)
);

create table Especie_MetodoControl(
    id_especie int not null,
    id_metodo int not null,
    efectividad varchar2(50),
    primary key(id_especie, id_metodo),
    foreign key(id_especie) references Especie(id_especie),
    foreign key(id_metodo) references MetodoControl(id_metodo)
);