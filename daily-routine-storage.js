/*
 * Persistencia local de «وردي اليومي». Datos de rutina e historial SEPARADOS de los contenidos religiosos.
 * Estructura versionada y con marcas de tiempo (lista para una futura sincronización entre dispositivos).
 */
(function (W) {
  'use strict';
  var R = W.ZadRoutine = W.ZadRoutine || {};
  var K_DATA = 'zad_routine_v1', K_LOG = 'zad_routine_log_v1', K_UI = 'zad_routine_ui_v1';
  function rd(k) { try { var s = localStorage.getItem(k); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function wr(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  var S = R.Storage = {};

  S.load = function () {
    var d = rd(K_DATA);
    if (!d || d.v !== 1 || !Array.isArray(d.routines) || !d.routines.length) {
      var id = R.uid('r');
      d = { v: 1, active: id, updated: Date.now(), reminders: { sabah: { on: false, h: 6, m: 0 }, masaa: { on: false, h: 17, m: 30 }, lectura: { on: false, h: 20, m: 0 }, nawm: { on: false, h: 22, m: 30 }, custom: {} },
        routines: [{ id: id, name: { ar: R.STR.defaultName[0], es: R.STR.defaultName[1] }, tpl: 'balanced', acts: R.templateActs('balanced'), updated: Date.now() }] };
      wr(K_DATA, d);
    }
    d.reminders = d.reminders || {}; d.reminders.custom = d.reminders.custom || {};
    if (!d.routines.some(function (r) { return r.id === d.active; })) d.active = d.routines[0].id;
    return d;
  };
  S.save = function (d) { d.updated = Date.now(); return wr(K_DATA, d); };
  S.active = function (d) { return d.routines.filter(function (r) { return r.id === d.active; })[0] || d.routines[0]; };

  // Historial: { 'YYYY-MM-DD': { routineId: { n: {actId: count}, t: total, d: hechas, u: ts } } }
  S.log = function () { return rd(K_LOG) || {}; };
  S.saveLog = function (l) { return wr(K_LOG, l); };

  // Estado de interfaz (grupos desplegados) por sesión de uso
  S.ui = function () { return rd(K_UI) || {}; };
  S.saveUi = function (u) { wr(K_UI, u); };
})(window);
