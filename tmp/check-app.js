
const ROUTINE = {
  dias: [
    {
      id:'dia1', label:'Potencia y tren inferior', color:'d1',
      bloques: [
        { id:'b1', nombre:'Bloque 1', icon:'ti-bolt', ejercicios: [
          { id:'e1', nombre:'Hang Power Clean técnico', schema:'4×4', sets:4 },
          { id:'e2', nombre:'Decoaptación hombro (círculos goma atrás)', schema:'4×12', sets:4 },
          { id:'e3', nombre:'Rot tórax + rot ext resistida', schema:'4×8', sets:4 },
        ]},
        { id:'b2', nombre:'Bloque 2', icon:'ti-flame', ejercicios: [
          { id:'e4', nombre:'Landmine Squat to Press', schema:'4×6', sets:4 },
          { id:'e5', nombre:'Landmine Clean to Rotational Press', schema:'4×6 lado', sets:4 },
          { id:'e6', nombre:'Landmine Split Jerk Switch', schema:'4×6 lado', sets:4 },
        ]},
        { id:'b3', nombre:'Bloque 3', icon:'ti-bounce-right', ejercicios: [
          { id:'e7', nombre:'Saltos con mancuernas', schema:'4×4', sets:4 },
          { id:'e8', nombre:'Broad jumps', schema:'4×5', sets:4 },
        ]},
        { id:'b4', nombre:'Bloque 4', icon:'ti-trophy', ejercicios: [
          { id:'e9', nombre:'Sentadilla a cajón', schema:'3×6', sets:3 },
          { id:'e10', nombre:'Peso muerto rumano', schema:'3×8', sets:3 },
          { id:'e11', nombre:'Plancha + rotación', schema:'3×30"', sets:3 },
        ]},
      ]
    },
    {
      id:'dia2', label:'Empuje y tirón', color:'d2',
      bloques: [
        { id:'b5', nombre:'Bloque 1', icon:'ti-bolt', ejercicios: [
          { id:'e12', nombre:'Push Press', schema:'4×4', sets:4 },
          { id:'e13', nombre:'90°/90° rot tronco', schema:'4×6 lado', sets:4 },
          { id:'e14', nombre:'Bracing dinámico', schema:'4×6 lado', sets:4 },
        ]},
        { id:'b6', nombre:'Bloque 2', icon:'ti-flame', ejercicios: [
          { id:'e15', nombre:'Flexiones explosivas', schema:'4×5', sets:4 },
          { id:'e16', nombre:'Multipower lanzamiento barra pecho', schema:'4×6', sets:4 },
          { id:'e17', nombre:'Chop + paso', schema:'4×6 lado', sets:4 },
        ]},
        { id:'b7', nombre:'Bloque 3', icon:'ti-arrows-up-down', ejercicios: [
          { id:'e18', nombre:'Landmine press unilateral', schema:'4×6 lado', sets:4 },
          { id:'e19', nombre:'Dominadas', schema:'4×8', sets:4 },
          { id:'e20', nombre:'Press pallof', schema:'4×8 lado', sets:4 },
        ]},
        { id:'b8', nombre:'Bloque 4', icon:'ti-trophy', ejercicios: [
          { id:'e21', nombre:'Press banca', schema:'3×6/8', sets:3 },
          { id:'e22', nombre:'Remo barra', schema:'3×8', sets:3 },
          { id:'e23', nombre:'Twist ruso', schema:'3×20', sets:3 },
        ]},
      ]
    },
    {
      id:'dia3', label:'Arrancada y explosividad', color:'d3',
      bloques: [
        { id:'b9', nombre:'Bloque 1', icon:'ti-bolt', ejercicios: [
          { id:'e24', nombre:'Hang Snatch', schema:'4×4', sets:4 },
          { id:'e25', nombre:'Rot ext iso a over head', schema:'4×10', sets:4 },
          { id:'e26', nombre:'X-ray', schema:'4×6 lado', sets:4 },
        ]},
        { id:'b10', nombre:'Bloque 2', icon:'ti-flame', ejercicios: [
          { id:'e27', nombre:'Landmine rotation', schema:'4×6 lado', sets:4 },
          { id:'e28', nombre:'Thruster con disco (wall ball)', schema:'4×8', sets:4 },
          { id:'e29', nombre:'Clean unilateral con jerk', schema:'4×8 lado', sets:4 },
        ]},
        { id:'b11', nombre:'Bloque 3', icon:'ti-bounce-right', ejercicios: [
          { id:'e30', nombre:'Saltos laterales', schema:'3×8 lado', sets:3 },
          { id:'e31', nombre:'Skater jumps', schema:'3×10', sets:3 },
          { id:'e32', nombre:'Landmine Single Lunge to Explosive Knee Drive', schema:'3×6 lado', sets:3 },
        ]},
        { id:'b12', nombre:'Bloque 4', icon:'ti-trophy', ejercicios: [
          { id:'e33', nombre:'Press inclinado', schema:'4×6/8', sets:4 },
          { id:'e34', nombre:'Face pull', schema:'4×8', sets:4 },
          { id:'e35', nombre:'Press pallof', schema:'4×8 lado', sets:4 },
        ]},
      ]
    },
    {
      id:'dia4', label:'Integración total', color:'d4',
      bloques: [
        { id:'b13', nombre:'Bloque 1', icon:'ti-bolt', ejercicios: [
          { id:'e36', nombre:'Hang Power Clean + Push Press', schema:'4×4', sets:4 },
          { id:'e37', nombre:'KTB Press Breath Rot', schema:'4×6 lado', sets:4 },
          { id:'e38', nombre:'Remo en cuadrupedia', schema:'4×6 lado', sets:4 },
        ]},
        { id:'b14', nombre:'Bloque 2', icon:'ti-flame', ejercicios: [
          { id:'e39', nombre:'Landmine squat to press', schema:'3×6 lado', sets:3 },
          { id:'e40', nombre:'Landmine rotation (controlada)', schema:'3×6', sets:3 },
          { id:'e41', nombre:'Leñador de pie en polea', schema:'3×8', sets:3 },
        ]},
        { id:'b15', nombre:'Bloque 3', icon:'ti-bounce-right', ejercicios: [
          { id:'e42', nombre:'Death jumps', schema:'3×4', sets:3 },
          { id:'e43', nombre:'CMJ salto', schema:'3×5', sets:3 },
          { id:'e44', nombre:'Liberar trapecios hombro', schema:'3×8 lado', sets:3 },
        ]},
        { id:'b16', nombre:'Bloque 4', icon:'ti-arrows-up-down', ejercicios: [
          { id:'e45', nombre:'Sentadilla frontal', schema:'3×6', sets:3 },
          { id:'e46', nombre:'Dominadas', schema:'3×8', sets:3 },
          { id:'e47', nombre:'Pallof Press', schema:'3×8 lado', sets:3 },
        ]},
        { id:'b17', nombre:'Bloque 5', icon:'ti-trophy', ejercicios: [
          { id:'e48', nombre:'Press banca', schema:'3×6', sets:3 },
          { id:'e49', nombre:'Peso muerto rumano', schema:'3×8', sets:3 },
          { id:'e50', nombre:'Hanging leg raises', schema:'3×8', sets:3 },
        ]},
      ]
    }
  ]
};

const ROUTINES = [
  {
    id: 'rutina_mini_verano',
    nombre: 'Rutina mini verano',
    meta: 'Rutina actual · 4 días · bloques por sesión',
    dias: ROUTINE.dias,
    legacyStorage: true,
  },
  {
    id: 'pablo_primera_fase',
    nombre: 'Pablo - Primera fase',
    meta: '4 semanas · 3 días · pliometría, fuerza e hipertrofia',
    dias: [
      {
        id: 'dia1', label: 'Día 1', shortLabel: 'Día 1', color: 'd1',
        bloques: [
          { id: 'pliometria', nombre: 'Pliometría', icon: 'ti-bounce-right', ejercicios: [
            { id: 's1_broad_jumps', nombre: 'S1 · Broad jumps', schema: '2×4 · 3 min', sets: 2 },
            { id: 's2_broad_jumps_continuos', nombre: 'S2 · Broad jumps continuos', schema: '2×4 · 3 min', sets: 2 },
            { id: 's3_broad_jumps_salto_vertical', nombre: 'S3 · Broad jumps + salto vertical', schema: '2×4 · 3 min', sets: 2 },
            { id: 's4_broad_jumps_carga', nombre: 'S4 · Broad jumps con carga', schema: '2×4 · 3 min', sets: 2 },
          ]},
          { id: 'fuerza', nombre: 'Fuerza', icon: 'ti-barbell', ejercicios: [
            { id: 'tiron_barra', nombre: 'Tirón con barra', schema: '4×5 · 2 min', sets: 4 },
            { id: 'sentadilla_cajon', nombre: 'Sentadilla a cajón', schema: '4×6 · 2 min', sets: 4 },
            { id: 'remo_tumbado', nombre: 'Remo tumbado', schema: '4×6 · 2 min', sets: 4 },
          ]},
          { id: 'hipertrofia', nombre: 'Hipertrofia y compensación', icon: 'ti-dumbbell', ejercicios: [
            { id: 'bulgaras', nombre: 'Búlgaras', schema: '3×10/pierna · 1:30 min', sets: 3 },
            { id: 'jalon_supino', nombre: 'Jalón agarre supino', schema: '3×10-12 · 1:30 min', sets: 3 },
            { id: 'chop_paso', nombre: 'Chop con paso', schema: '3×8-10/lado · 1:30 min', sets: 3 },
            { id: 'superman', nombre: 'Superman', schema: '3×12 · 1:30 min', sets: 3 },
          ]},
        ]
      },
      {
        id: 'dia2', label: 'Día 2', shortLabel: 'Día 2', color: 'd2',
        bloques: [
          { id: 'pliometria', nombre: 'Pliometría', icon: 'ti-bounce-right', ejercicios: [
            { id: 's1_flexiones_explosivas', nombre: 'S1 · Flexiones explosivas', schema: '2×4 · 3 min', sets: 2 },
            { id: 's1_lanzamiento_lateral_pie', nombre: 'S1 · Lanzamiento de balón lateral de pie', schema: '2×4/lado · 3 min', sets: 2 },
            { id: 's1_punetazo_rotacional', nombre: 'S1 · Alternativa: puñetazo rotacional en polea/goma', schema: '2×5/lado · 3 min', sets: 2 },
            { id: 's2_lanzamiento_tumbado', nombre: 'S2 · Lanzamiento de balón tumbado/multipower', schema: '2×6 · 3 min', sets: 2 },
            { id: 's2_lanzamiento_pecho_pared', nombre: 'S2 · Lanzamiento de balón desde pecho a pared', schema: '2×5 · 3 min', sets: 2 },
            { id: 's2_empuje_goma', nombre: 'S2 · Alternativa: empuje explosivo con goma frontal', schema: '2×5 · 3 min', sets: 2 },
            { id: 's3_flexiones_palmada', nombre: 'S3 · Flexiones con palmada', schema: '2×5 · 3 min', sets: 2 },
            { id: 's3_lanzamiento_lateral_rodillas', nombre: 'S3 · Lanzamiento de balón lateral de rodillas', schema: '2×4/lado · 3 min', sets: 2 },
            { id: 's4_lanzamiento_tumbado', nombre: 'S4 · Lanzamiento de balón tumbado/multipower', schema: '2×5 · 3 min', sets: 2 },
            { id: 's4_lanzamiento_pecho_rodillas', nombre: 'S4 · Lanzamiento de balón desde pecho a pared de rodillas', schema: '2×5 · 3 min', sets: 2 },
            { id: 's4_empuje_goma_rodillas', nombre: 'S4 · Alternativa: empuje explosivo con goma frontal de rodillas', schema: '2×5 · 3 min', sets: 2 },
          ]},
          { id: 'fuerza', nombre: 'Fuerza', icon: 'ti-barbell', ejercicios: [
            { id: 'push_press', nombre: 'Push press', schema: '4×5 · 2 min', sets: 4 },
            { id: 'dominadas_lastradas', nombre: 'Dominadas lastradas', schema: '4×6 · 2 min', sets: 4 },
            { id: 'peso_muerto_rumano', nombre: 'Peso muerto rumano', schema: '4×6-8 · 2 min', sets: 4 },
          ]},
          { id: 'hipertrofia', nombre: 'Hipertrofia y compensación', icon: 'ti-dumbbell', ejercicios: [
            { id: 'press_inclinado', nombre: 'Press inclinado máquina/mancuernas', schema: '3×10-12 · 1:30 min', sets: 3 },
            { id: 'remo_una_mano_banco', nombre: 'Remo 1 mano apoyado en banco', schema: '3×10-12/brazo · 1:30 min', sets: 3 },
            { id: 'face_pulls', nombre: 'Face pulls', schema: '3×12 · 1:30 min', sets: 3 },
            { id: 'rueda_abdominal', nombre: 'Rueda abdominal', schema: '3×10 · 1:30 min', sets: 3 },
          ]},
        ]
      },
      {
        id: 'dia3', label: 'Día 3', shortLabel: 'Día 3', color: 'd3',
        bloques: [
          { id: 'pliometria', nombre: 'Pliometría', icon: 'ti-bounce-right', ejercicios: [
            { id: 's1_saltos_laterales_pausa', nombre: 'S1 · Saltos laterales con pausa de 2 s', schema: '2×4/lado · 3 min', sets: 2 },
            { id: 's1_skater_pausa', nombre: 'S1 · Skater jumps con pausa de 2 s', schema: '2×4/lado · 3 min', sets: 2 },
            { id: 's2_saltos_laterales', nombre: 'S2 · Saltos laterales sin pausa', schema: '2×4/lado · 3 min', sets: 2 },
            { id: 's2_skater', nombre: 'S2 · Skater jumps sin pausa', schema: '2×4/lado · 3 min', sets: 2 },
            { id: 's3_saltos_laterales_45', nombre: 'S3 · Saltos laterales sin pausa a 45°', schema: '2×4/lado · 3 min', sets: 2 },
            { id: 's3_skater_45', nombre: 'S3 · Skater jumps sin pausa a 45°', schema: '2×4/lado · 3 min', sets: 2 },
            { id: 's4_saltos_laterales_goma', nombre: 'S4 · Saltos laterales con goma', schema: '2×4/lado · 3 min', sets: 2 },
            { id: 's4_skater_goma', nombre: 'S4 · Skater jumps con goma', schema: '2×4/lado · 3 min', sets: 2 },
          ]},
          { id: 'fuerza', nombre: 'Fuerza', icon: 'ti-barbell', ejercicios: [
            { id: 'landmine_squat_press', nombre: 'Landmine squat to press', schema: '4×6 · 2 min', sets: 4 },
            { id: 'landmine_clean_rotational_press', nombre: 'Landmine clean to rotational press', schema: '4×6/lado · 2 min', sets: 4 },
            { id: 'sentadilla_una_pierna', nombre: 'Sentadilla a 1 pierna', schema: '3×6/pierna · 2 min', sets: 3 },
          ]},
          { id: 'hipertrofia', nombre: 'Hipertrofia y compensación', icon: 'ti-dumbbell', ejercicios: [
            { id: 'landmine_rotation', nombre: 'Landmine rotation', schema: '3×10/lado · 1:30 min', sets: 3 },
            { id: 'hanging_leg_raises_banco', nombre: 'Hanging leg raises en banco', schema: '3×10 · 1:30 min', sets: 3 },
            { id: 'curl_martillo', nombre: 'Curl de bíceps martillo', schema: '3×12 · 1:30 min', sets: 3 },
            { id: 'triceps_polea_cruzada', nombre: 'Tríceps en polea cruzada', schema: '3×12 · 1:30 min', sets: 3 },
          ]},
        ]
      },
    ]
  }
];

// ── State ──
let state = { view: 'rutinas', routineId: null, diaId: null, bloqueId: null };
let data = {};
let saveTimer = null;
try { const s = localStorage.getItem('gym_tracker_v3'); if(s) data = JSON.parse(s); } catch(e){}

function setSyncStatus(type, text, icon){
  const el = document.getElementById('syncStatus');
  if(!el) return;
  el.className = `sync-status ${type || ''}`.trim();
  el.innerHTML = `<i class="ti ${icon}"></i> ${text}`;
}

function save() {
  try { localStorage.setItem('gym_tracker_v3', JSON.stringify(data)); } catch(e){}
  queueCloudSave();
}

function exportData(){
  const backup = {
    app: 'Gym Tracker',
    version: 1,
    exportedAt: new Date().toISOString(),
    data
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `gym-tracker-datos-${new Date().toISOString().slice(0,10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function importData(file){
  if(!file) return;
  const reader = new FileReader();
  reader.onload = event => {
    try {
      const backup = JSON.parse(event.target.result);
      const imported = backup?.data ?? backup;
      if(!imported || typeof imported !== 'object' || Array.isArray(imported)) throw new Error('Formato no válido');
      data = { ...data, ...imported };
      save();
      if(state.view === 'ejercicios') renderEjercicios();
      alert('Datos importados correctamente. Se han conservado también los datos que ya tenías en este dispositivo.');
    } catch(error) {
      alert('No se ha podido importar el archivo. Selecciona una copia de datos de Gym Tracker en formato JSON.');
    }
  };
  reader.readAsText(file);
}

function queueCloudSave(){
  if(!window.gymCloud?.ready) return;
  setSyncStatus('', 'Guardando...', 'ti-cloud-upload');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      await window.gymCloud.save(data);
      setSyncStatus('ready', 'En la nube', 'ti-cloud-check');
    } catch(e) {
      setSyncStatus('error', 'Error nube', 'ti-cloud-x');
      console.error('Error guardando en Firebase', e);
    }
  }, 500);
}

function mergeCloudData(remoteData){
  if(!remoteData || typeof remoteData !== 'object') return false;
  data = { ...remoteData, ...data };
  try { localStorage.setItem('gym_tracker_v3', JSON.stringify(data)); } catch(e){}
  return true;
}

async function loadCloudData(){
  if(!window.gymCloud?.ready) return;
  try {
    setSyncStatus('', 'Sincronizando...', 'ti-cloud-download');
    const remoteData = await window.gymCloud.load();
    const merged = mergeCloudData(remoteData);
    if(merged && state.view === 'ejercicios') renderEjercicios();
    await window.gymCloud.save(data);
    setSyncStatus('ready', 'En la nube', 'ti-cloud-check');
  } catch(e) {
    setSyncStatus('error', 'Error nube', 'ti-cloud-x');
    console.error('Error cargando desde Firebase', e);
  }
}

window.addEventListener('gym-cloud-ready', loadCloudData);
window.addEventListener('gym-cloud-error', e => {
  setSyncStatus('error', 'Error nube', 'ti-cloud-x');
  console.error('Firebase no se ha podido iniciar', e.detail);
});
window.addEventListener('gym-cloud-disabled', () => {
  setSyncStatus('', 'Local', 'ti-database-off');
});

// ── Storage helpers ──
function getRoutine(){ return ROUTINES.find(r=>r.id===state.routineId) || null; }
function storagePrefix(){
  const routine = getRoutine();
  return routine?.legacyStorage ? '' : `${state.routineId}_`;
}
function key(dId,bId,eId,sem,set){ return `${storagePrefix()}${dId}_${bId}_${eId}_s${sem}_r${set}`; }
function noteKey(dId,bId,eId,sem){ return `${storagePrefix()}${dId}_${bId}_${eId}_s${sem}_notes`; }
function weeksKey(dId,bId,eId){ return `${storagePrefix()}${dId}_${bId}_${eId}_weeks`; }
function awKey(dId,bId,eId){ return `${storagePrefix()}${dId}_${bId}_${eId}_aw`; }
function getWeeks(dId,bId,eId){ return data[weeksKey(dId,bId,eId)] || [1]; }
function getAW(dId,bId,eId){ return data[awKey(dId,bId,eId)] || 1; }
function hasData(dId,bId,ej,sem){
  for(let s=1;s<=ej.sets;s++) if(data[key(dId,bId,ej.id,sem,s)]) return true;
  return false;
}

// ── Navigation ──
function showView(name){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+name).classList.add('active');
  const tb = document.getElementById('topBar');
  const sb = document.getElementById('saveBtn');
  tb.style.display = (name==='rutinas') ? 'none' : 'block';
  sb.style.display = (name==='ejercicios') ? 'flex' : 'none';
  window.scrollTo(0,0);
}

function updateBreadcrumb(){
  const routine = getRoutine();
  const dia = routine?.dias.find(d=>d.id===state.diaId);
  const bloque = dia?.bloques.find(b=>b.id===state.bloqueId);
  const bc = document.getElementById('breadcrumb');
  let html = `<span class="crumb" onclick="goToRutinas()">Rutinas</span>`;
  if(routine){
    html += `<span class="sep"><i class="ti ti-chevron-right"></i></span>`;
    if(dia){
      html += `<span class="crumb" onclick="goToDias()">${routine.nombre}</span>`;
    } else {
      html += `<span class="active">${routine.nombre}</span>`;
    }
  }
  if(dia){
    html += `<span class="sep"><i class="ti ti-chevron-right"></i></span>`;
    if(bloque){
      if(dia.bloques.length === 1){
        html += `<span class="active">${dia.label}</span>`;
      } else {
        html += `<span class="crumb" onclick="goToBloques()">${dia.label}</span>`;
        html += `<span class="sep"><i class="ti ti-chevron-right"></i></span>`;
        html += `<span class="active">${bloque.nombre}</span>`;
      }
    } else {
      html += `<span class="active">${dia.label}</span>`;
    }
  }
  bc.innerHTML = html;
}

function goBack(){
  if(state.view==='ejercicios'){
    const dia = getRoutine()?.dias.find(d=>d.id===state.diaId);
    if(dia?.bloques.length === 1) goToDias();
    else goToBloques();
  }
  else if(state.view==='bloques'){ goToDias(); }
  else if(state.view==='dias'){ goToRutinas(); }
}
function goToRutinas(){ state.view='rutinas'; state.routineId=null; state.diaId=null; state.bloqueId=null; showView('rutinas'); }
function goToDias(){ state.view='dias'; state.diaId=null; state.bloqueId=null; renderDias(); showView('dias'); updateBreadcrumb(); }
function goToBloques(){ state.view='bloques'; state.bloqueId=null; renderBloques(); showView('bloques'); updateBreadcrumb(); }

// ── Render rutinas ──
function renderRutinas(){
  const list = document.getElementById('routineList');
  list.innerHTML = ROUTINES.map(r=>`
    <div class="routine-card" onclick="selectRoutine('${r.id}')" role="button" tabindex="0">
      <div class="routine-icon"><i class="ti ti-clipboard-list" aria-hidden="true"></i></div>
      <div class="routine-info">
        <div class="routine-name">${r.nombre}</div>
        <div class="routine-meta">${r.meta} · ${r.dias.length} sesiones</div>
      </div>
      <i class="ti ti-chevron-right block-chevron" aria-hidden="true"></i>
    </div>
  `).join('');
}

function selectRoutine(id){
  state.routineId = id;
  state.view = 'dias';
  renderDias();
  showView('dias');
  updateBreadcrumb();
}

// ── Render días ──
function renderDias(){
  const routine = getRoutine();
  const grid = document.getElementById('dayGrid');
  grid.innerHTML = routine.dias.map((d,i)=>`
    <div class="day-card ${d.color}" onclick="selectDia('${d.id}')" role="button" tabindex="0">
      <div class="day-num">${d.shortLabel || `Día ${i+1}`}</div>
      <div class="day-label">${d.label}</div>
      <div class="day-meta">${d.bloques.length === 1 ? 'Todos los ejercicios' : `${d.bloques.length} bloques`} · ${d.bloques.reduce((a,b)=>a+b.ejercicios.length,0)} ejercicios</div>
    </div>
  `).join('');
}

function selectDia(id){
  state.diaId = id;
  const dia = getRoutine().dias.find(d=>d.id===id);
  if(dia.bloques.length === 1){
    state.bloqueId = dia.bloques[0].id;
    state.view = 'ejercicios';
    renderEjercicios();
    showView('ejercicios');
    updateBreadcrumb();
    return;
  }
  state.view = 'bloques';
  renderBloques();
  showView('bloques');
  updateBreadcrumb();
}

// ── Render bloques ──
function renderBloques(){
  const dia = getRoutine().dias.find(d=>d.id===state.diaId);
  const list = document.getElementById('blockList');
  const icons = ['ti-bolt','ti-flame','ti-bounce-right','ti-arrows-up-down','ti-trophy'];
  list.innerHTML = dia.bloques.map((b,i)=>`
    <div class="block-item" onclick="selectBloque('${b.id}')" role="button" tabindex="0">
      <div class="block-icon"><i class="ti ${icons[i]||'ti-dumbbell'}" aria-hidden="true"></i></div>
      <div class="block-info">
        <div class="block-name">${b.nombre}</div>
        <div class="block-count">${b.ejercicios.length} ejercicios</div>
      </div>
      <i class="ti ti-chevron-right block-chevron" aria-hidden="true"></i>
    </div>
  `).join('');
}

function selectBloque(id){
  state.bloqueId = id;
  state.view = 'ejercicios';
  renderEjercicios();
  showView('ejercicios');
  updateBreadcrumb();
}

// ── Render ejercicios ──
function renderEjercicios(){
  const dia = getRoutine().dias.find(d=>d.id===state.diaId);
  const bloque = dia.bloques.find(b=>b.id===state.bloqueId);
  const container = document.getElementById('ejerciciosContent');

  let html = '';
  bloque.ejercicios.forEach(ej => {
    const weeks = getWeeks(dia.id, bloque.id, ej.id);
    const aw = getAW(dia.id, bloque.id, ej.id);

    const tabsHtml = weeks.map(w=>{
      const isActive = w===aw;
      const hw = hasData(dia.id, bloque.id, ej, w);
      return `<button class="week-tab ${isActive?'active':hw?'has-data':''}"
        onclick="setWeek('${dia.id}','${bloque.id}','${ej.id}',${w})">
        Sem ${w}${hw&&!isActive?' ●':''}
      </button>`;
    }).join('');

    let setsHtml = '';
    for(let s=1;s<=ej.sets;s++){
      const v = data[key(dia.id,bloque.id,ej.id,aw,s)] || '';
      setsHtml += `
        <div class="sets-row">
          <span class="set-num">Serie ${s}</span>
          <input class="set-input" type="number" inputmode="decimal" min="0" step="0.5"
            placeholder="—" value="${v}"
            onchange="saveSet('${dia.id}','${bloque.id}','${ej.id}',${aw},${s},this.value,'ind_${ej.id}')"
            aria-label="Peso serie ${s}">
          <span class="set-unit">kg</span>
        </div>`;
    }

    const nv = data[noteKey(dia.id,bloque.id,ej.id,aw)] || '';
    const nextSem = weeks[weeks.length-1]+1;

    html += `
      <div class="exercise-card">
        <div class="exercise-header">
          <div>
            <div class="exercise-name">${ej.nombre}</div>
            <div class="exercise-schema">${ej.schema}</div>
          </div>
          <span class="schema-badge">${ej.schema}</span>
        </div>
        <div class="week-tabs-wrapper">
          ${tabsHtml}
          <button class="add-week-btn" onclick="addWeek('${dia.id}','${bloque.id}','${ej.id}')">
            <i class="ti ti-plus" style="font-size:12px" aria-hidden="true"></i> Sem ${nextSem}
          </button>
        </div>
        <div class="week-content">
          <div class="sets-label">Semana ${aw}</div>
          ${setsHtml}
          <textarea class="notes-input" rows="2" placeholder="Notas (sensaciones, ajustes...)"
            onchange="saveNotes('${dia.id}','${bloque.id}','${ej.id}',${aw},this.value,'ind_${ej.id}')"
            aria-label="Notas">${nv}</textarea>
          <div class="save-indicator" id="ind_${ej.id}">
            <i class="ti ti-check" style="font-size:14px" aria-hidden="true"></i> Guardado
          </div>
        </div>
      </div>`;
  });

  container.innerHTML = html;
}

// ── Data operations ──
function saveSet(dId,bId,eId,sem,set,val,indId){
  const k = key(dId,bId,eId,sem,set);
  if(val!=='') data[k]=parseFloat(val); else delete data[k];
  save(); flash(indId);
}
function saveNotes(dId,bId,eId,sem,val,indId){
  const k = noteKey(dId,bId,eId,sem);
  if(val.trim()) data[k]=val; else delete data[k];
  save(); flash(indId);
}
function manualSave(){
  // Recorrer todos los inputs y textareas visibles y guardar sus valores actuales
  const container = document.getElementById('ejerciciosContent');
  if(!container) return;
  // Inputs de peso
  container.querySelectorAll('.set-input').forEach(input => {
    const onch = input.getAttribute('onchange');
    if(onch && input.value !== '') {
      // Ejecutar el onchange manualmente para asegurar que el valor está guardado
      const fn = new Function('event', onch);
      fn.call(input, {});
    }
  });
  // Notas
  container.querySelectorAll('.notes-input').forEach(ta => {
    const onch = ta.getAttribute('onchange');
    if(onch) {
      const fn = new Function('event', onch);
      fn.call(ta, {});
    }
  });
  save();
  // Feedback visual en el botón
  const btn = document.getElementById('saveBtn');
  btn.classList.add('saved');
  btn.innerHTML = '<i class="ti ti-check"></i> Guardado';
  setTimeout(()=>{
    btn.classList.remove('saved');
    btn.innerHTML = '<i class="ti ti-device-floppy"></i> Guardar';
  }, 2000);
}
function flash(id){
  const el=document.getElementById(id);
  if(!el) return;
  el.classList.add('show');
  setTimeout(()=>el.classList.remove('show'),1600);
}
function setWeek(dId,bId,eId,sem){
  data[awKey(dId,bId,eId)]=sem;
  save(); renderEjercicios();
}
function addWeek(dId,bId,eId){
  const weeks=getWeeks(dId,bId,eId);
  const nw=weeks[weeks.length-1]+1;
  weeks.push(nw);
  data[weeksKey(dId,bId,eId)]=weeks;
  data[awKey(dId,bId,eId)]=nw;
  save(); renderEjercicios();
}

// Keyboard support for cards
document.addEventListener('keydown', e=>{
  if(e.key==='Enter'||e.key===' '){
    const t=document.activeElement;
    if(t&&t.getAttribute('role')==='button'){ e.preventDefault(); t.click(); }
  }
});

// ── Init ──
renderRutinas();

// ── Service Worker (PWA) ──
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(registration => registration.update())
      .catch(error => console.error('Error actualizando Service Worker', error));
  });
}
