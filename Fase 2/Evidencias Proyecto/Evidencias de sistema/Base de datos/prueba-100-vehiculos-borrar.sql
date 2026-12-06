-- Borra los 100 vehículos de la prueba de rendimiento CP-REN-03 (prueba-100-vehiculos.sql).
-- Solo toca los vehículos de la Empresa A con patente RZ0001 a RZ0100 y la observación que
-- les puso ese script. Si durante la prueba se les agregó un documento o un turno, también
-- se borran, porque son datos de la prueba.
--
-- Se ejecuta en Supabase > SQL Editor, en la misma base donde se cargaron.

begin;

create temporary table vehiculos_prueba on commit drop as
select v.id
from vehiculo v
where v.empresa_id = 'a0000000-0000-4000-8000-000000000001'
  and v.patente ~ '^RZ[0-9]{4}$'
  and v.observaciones = 'Prueba de rendimiento CP-REN-03. Se borra al terminar.';

delete from aviso_enviado
where documento_id in (
  select d.id from documento d where d.vehiculo_id in (select id from vehiculos_prueba)
);
delete from documento where vehiculo_id in (select id from vehiculos_prueba);
delete from turno where vehiculo_id in (select id from vehiculos_prueba);
delete from vehiculo where id in (select id from vehiculos_prueba);

commit;

-- Comprobación: debe dar 0.
select count(*) as vehiculos_de_prueba_que_quedan
from vehiculo v
where v.empresa_id = 'a0000000-0000-4000-8000-000000000001'
  and v.patente ~ '^RZ[0-9]{4}$';
