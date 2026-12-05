-- Prueba de rendimiento CP-REN-03 (SIM-04, sección 6.5): 100 vehículos en la Empresa A.
-- Carga 100 vehículos ficticios, con patentes RZ0001 a RZ0100: 80 activos, 10 en mantención
-- y 10 inactivos, igual que la prueba automática de rendimiento. No tienen documentos ni turnos,
-- así que no generan avisos por correo.
--
-- Se ejecuta en Supabase > SQL Editor, en la base donde se va a medir. Se puede ejecutar
-- varias veces: si una patente ya existe, la salta.
-- Al terminar la medición, ejecutar prueba-100-vehiculos-borrar.sql.

insert into vehiculo (
  id, empresa_id, patente, tipo, marca, modelo, anio, capacidad_pasajeros,
  numero_interno, color, estado, observaciones, updated_at
)
select
  gen_random_uuid(),
  e.id,
  'RZ' || lpad(n::text, 4, '0'),
  m.tipo::tipo_vehiculo,
  m.marca,
  m.modelo,
  (2012 + n % 13)::smallint,
  m.capacidad::smallint,
  (500 + n)::text,
  (array['Blanco', 'Gris', 'Azul', 'Rojo', 'Amarillo'])[1 + n % 5],
  (case when n <= 80 then 'activo' when n <= 90 then 'en_mantencion' else 'inactivo' end)::estado_vehiculo,
  'Prueba de rendimiento CP-REN-03. Se borra al terminar.',
  now()
from generate_series(1, 100) as n
join (
  values
    (0, 'bus', 'Mercedes-Benz', 'O500', 44),
    (1, 'minibus', 'Yutong', 'ZK6729', 25),
    (2, 'van', 'Mercedes-Benz', 'Sprinter 515', 19),
    (3, 'van', 'Toyota', 'Hiace', 12),
    (4, 'bus', 'Volvo', 'B8R', 46)
) as m (resto, tipo, marca, modelo, capacidad) on m.resto = n % 5
cross join empresa e
where e.id = 'a0000000-0000-4000-8000-000000000001'
on conflict (empresa_id, patente) do nothing;

-- Comprobación: activo 80, en_mantencion 10 e inactivo 10.
select v.estado, count(*) as vehiculos
from vehiculo v
where v.empresa_id = 'a0000000-0000-4000-8000-000000000001'
  and v.patente ~ '^RZ[0-9]{4}$'
  and v.observaciones = 'Prueba de rendimiento CP-REN-03. Se borra al terminar.'
group by v.estado
order by v.estado;
