/* ==========================================================================
   Base de Conocimiento 29N · Elecciones a Cortes Generales 2026
   Fuentes:
   1. Manual de instrucciones para las personas que integran las Mesas
      electorales (Ministerio del Interior / JEC, 29N 2026, 37 págs.)
   2. Manual para participar en una mesa electoral — Lectura Fácil
      (Plena Inclusión España / CEACOG, 29N 2026, 68 págs.)
   ========================================================================== */

window.GUIA_29N = {
  meta: {
    electionName: 'Elecciones a Cortes Generales 2026',
    dateLabel: 'Domingo 29 de noviembre de 2026 (29N)',
    dietAmount: '75 €'
  },

  constituencies: {
    peninsula: {
      id: 'peninsula',
      label: 'Península',
      shortLabel: 'Península (máx. 3 Senado)',
      senateMax: 3,
      interventorRule: 'Pueden votar en esta Mesa si están censados en cualquier Mesa de la misma provincia.'
    },
    islas_mayores: {
      id: 'islas_mayores',
      label: 'Gran Canaria, Tenerife, Mallorca, Ceuta o Melilla',
      shortLabel: 'GC / TF / Mallorca / Ceuta / Melilla (máx. 2 Senado)',
      senateMax: 2,
      interventorRule: 'En islas (Gran Canaria, Tenerife, Mallorca) deben estar censados en cualquier Mesa de la misma isla. En Ceuta y Melilla, en la propia circunscripción.'
    },
    islas_menores: {
      id: 'islas_menores',
      label: 'Menorca, Ibiza, Formentera, Fuerteventura, La Gomera, El Hierro, Lanzarote o La Palma',
      shortLabel: 'Islas menores (máx. 1 Senado)',
      senateMax: 1,
      interventorRule: 'Deben estar censados en cualquier Mesa de la misma isla. Si no lo están, solo pueden votar por correo.'
    }
  },

  /* ========================================================================
     1. FASES DE LA JORNADA ELECTORAL
     ======================================================================== */
  phases: [
    {
      id: 'constitucion',
      shortTitle: 'Constitución',
      timeRange: '08:00 – 09:00',
      title: 'Reunión, comprobación de material y constitución',
      summary: 'A las 08:00 se reúnen titulares y suplentes. Antes de las 09:00 hay que comprobar todo el material, acreditar a interventores (hasta las 08:30) y firmar el Acta de Constitución.',
      rightsBanner: {
        title: 'Tus derechos como integrante de la Mesa',
        items: [
          'Dieta de 75 € por desempeñar tus funciones.',
          'Permiso retribuido el día de la votación (si es laborable) + reducción de 5 horas en tu jornada laboral del lunes siguiente (cuenta ajena y personal funcionario).',
          'Protección del Sistema de la Seguridad Social frente a contingencias derivadas de tu participación.'
        ]
      },
      checklistId: 'chk_constitucion',
      checklistTitle: 'Checklist de apertura (08:00 – 09:00)',
      checklist: [
        { id: 'c1', label: 'Reunión de 1 Presidencia + 2 Vocalías a las 08:00', note: 'Si falta alguien, entra su suplente. Si falta Presidencia y sus suplentes, asume Vocal 1º.' },
        { id: 'c2', label: 'Anotar a suplentes no incorporados y darles justificante (M.3)', note: 'Sus nombres y apellidos son obligatorios en el Acta de Constitución; su firma es opcional.' },
        { id: 'c3', label: 'Acreditar interventores/as (08:00 a 08:30)', note: 'Numerar credenciales y copias por orden de llegada. Máx. 2 por candidatura.' },
        { id: 'c4', label: '2 Urnas cerradas, precintadas y señalizadas (delante y detrás)', note: 'Sobre BLANCO = Congreso. Sobre SEPIA = Senado.' },
        { id: 'c5', label: 'Cabina próxima + sobres y papeletas de TODAS las candidaturas', note: 'Colocadas por orden de proclamación, en cantidad suficiente.' },
        { id: 'c6', label: 'Exponer visible la Lista del Callejero y rango de apellidos', note: 'Para que cada votante confirme si esta es su Mesa.' },
        { id: 'c7', label: 'Verificar Censo, Apéndices, Lista Numerada y Actas autocopiativas', note: 'Constitución (única), Escrutinio y Sesión (Congreso y Senado), 3 sobres S-5 y recibos M.2.' },
        { id: 'c8', label: 'Comprobar dispositivo móvil verificador QR de MiDNI', note: 'Debe tener cámara y navegador con el verificador oficial de MiDNI operativo.' },
        { id: 'c9', label: 'Comprobar Voto Accesible (Braille) antes de las 09:00', note: 'Si hay listado de DNI Braille, debe haber 1 kit por persona. Si falta alguno, avisar a la JEZ antes de las 09:00.' },
        { id: 'c10', label: 'Rellenar, firmar y entregar copias del Acta de Constitución', note: 'Solo 1 copia por candidatura que la solicite.' }
      ],
      blocks: [
        {
          id: 'const-reunion',
          title: '1. Reunión y gestión de suplentes',
          badge: '08:00',
          badgeType: 'brand',
          steps: [
            'La Mesa se compone siempre de 3 personas: 1 Presidencia y 2 Vocalías. Para cada cargo hay 2 suplentes.',
            'Desde primera hora dispones de apoyo en el local: la persona Representante de la Administración (tiene el teléfono directo de la Junta Electoral de Zona).',
            'Una vez constituida la Mesa con las 3 personas titulares (o sustituciones), las personas suplentes sobrantes pueden marcharse.',
            'Antes de que se marchen: apunta obligatoriamente sus nombres y apellidos en el Acta de Constitución (pueden firmar si lo desean) y entrégales el Certificado de Asistencia (Modelo M.3).'
          ],
          officialText: 'A las 8 de la mañana del día de la votación deben estar presentes en el local electoral las tres personas que integran la Mesa y sus suplentes. Una vez constituida la Mesa, las personas suplentes que no hayan tenido que sustituir a las titulares pueden abandonar el local electoral, no sin antes hacer constar en el acta de constitución de la Mesa sus nombres y apellidos, pudiendo acompañarse de la firma de quienes lo deseen. Asimismo, la Mesa les debe entregar un justificante de asistencia.',
          officialRef: 'Manual Oficial, pág. 3 · Lectura Fácil, págs. 17-18 y 27'
        },
        {
          id: 'const-interventores',
          title: '2. Incorporación de interventores/as',
          badge: '08:00 – 08:30',
          badgeType: 'warn',
          steps: [
            'Recibe a los interventores e interventoras entre las 08:00 y las 08:30. Pídeles su nombramiento y compáralo con las copias de la Mesa.',
            'Numera cada nombramiento (y su copia) según el orden en que se presentan. Solo pueden actuar un máximo de 2 por candidatura (si llegan más, toma posesión quien presentó primero la credencial).',
            'Basta una sola acreditación para actuar en Congreso y Senado si la formación concurre a ambos procesos.',
            'Reconoce su cargo, apunta sus nombres en el Acta de Constitución y devuélveles su nombramiento — EXCEPTO si la Mesa no hubiera recibido las copias: en ese caso quédate los originales para meterlos en el Sobre nº 1 al final del día.'
          ],
          callout: {
            type: 'warn',
            title: '¿Y si llegan después de las 08:30?',
            text: 'Una vez confeccionada el Acta de Constitución, NO se les da posesión del cargo como interventores, pero SÍ podrán votar en la Mesa al final si cumplen los requisitos de circunscripción.'
          },
          officialText: 'Entre las 8 y las 8.30 de la mañana, la Mesa recibe a los interventores e interventoras que se presenten y que deben entregar sus nombramientos a la Mesa para que esta pueda compararlos con las copias de las que esta dispone. Se les devolverán los nombramientos, excepto si no se hubiesen recibido las copias (en este caso se conservarán para el sobre nº 1). Si se duda de la autenticidad o identidad, o no hay copias, la Presidencia deberá darles posesión si así lo exigen y anotarlo en el acta de constitución para esclarecimiento posterior.',
          officialRef: 'Manual Oficial, págs. 4, 6 y 23 · Lectura Fácil, págs. 19 y 27'
        },
        {
          id: 'const-material',
          title: '3. Urnas, colores, censo, MiDNI y Braille',
          badge: 'Material clave',
          badgeType: 'info',
          steps: [
            'Urnas: una para Congreso (pegar sobre BLANCO delante y detrás) y otra para Senado (pegar sobre SEPIA delante y detrás). Deben estar cerradas y precintadas. Si falta urna o precinto roto → avisar a la JEZ y asegurar el cierre con cualquier medio disponible si no llega precinto.',
            'Sobres y papeletas: en la cabina o mesa auxiliar próxima, de TODAS las candidaturas por orden de proclamación. Blanco = Congreso (1 papeleta por partido); Sepia = Senado (papeleta única con todas las candidaturas).',
            'Censo y Apéndices: comprueba si hay apéndices (altas/bajas de última hora o votantes por correo sin "C"). Las listas del censo de la Mesa nunca salen del local y van al Sobre nº 1. Expón el Callejero en sitio visible.',
            'Móvil verificador MiDNI: comprueba que funciona la cámara y el navegador con el verificador QR oficial de MiDNI.',
            'Voto accesible (Braille): revisa si hay listado con DNI y un kit Braille por cada persona. Si falta algún kit, avisa a la JEZ ANTES de las 09:00.'
          ],
          officialText: 'Las listas del censo electoral deben permanecer dentro del local electoral y deben incluirse en el sobre nº 1 al finalizar la jornada. Las representaciones de las candidaturas podrán llevar consigo, una vez finalizada la jornada, las listas del censo de que dispusieran antes de la jornada electoral (Acuerdo JEC 8/06/2015). El dispositivo móvil con cámara y navegador incorpora el verificador QR oficial de la web de MiDNI para leer el código QR temporal generado por Policía Nacional.',
          officialRef: 'Manual Oficial, págs. 4-7 · Lectura Fácil, págs. 21-26'
        },
        {
          id: 'const-acta',
          title: '4. Acta de Constitución de la Mesa',
          badge: 'Antes de 09:00',
          badgeType: 'ok',
          steps: [
            'La Presidencia rellena el Acta de Constitución (documento único y autocopiativo para ambos procesos).',
            'Firman: Presidencia, Vocales e Interventores/as posesionados.',
            'Anota obligatoriamente los nombres y apellidos de los suplentes que acudieron y no entraron en la Mesa.',
            'Entrega copia del acta si la piden representantes, apoderados o interventores: SOLO 1 copia por candidatura.'
          ],
          officialText: 'La Presidencia rellenará el acta de constitución de la Mesa, y la firmará junto con vocales, interventores e interventoras a quienes se haya dado posesión de su cargo. Solo debe entregarse una copia del acta por candidatura. Si la Presidencia rehúsa o demora la entrega, se extenderá protesta por duplicado (un ejemplar al expediente electoral y otro remitido por quien reclama a la Junta Electoral).',
          officialRef: 'Manual Oficial, págs. 7 y 23 · Lectura Fácil, págs. 28 y 65'
        }
      ]
    },
    {
      id: 'votacion',
      shortTitle: 'Votación',
      timeRange: '09:00 – 20:00',
      title: 'Desarrollo de la votación',
      summary: 'A las 09:00 anuncia "Empieza la votación". Siempre debe haber al menos 2 miembros en la Mesa. Vigila identificación original, letra "C" de correo y abastecimiento de papeletas.',
      calloutBanner: {
        type: 'brand',
        title: 'Frase oficial a las 09:00',
        text: 'Una vez constituida la Mesa, la Presidencia anuncia en voz alta: «Empieza la votación».'
      },
      blocks: [
        {
          id: 'vot-pasos',
          title: 'Secuencia estándar con cada votante (5 pasos)',
          badge: 'Rutina',
          badgeType: 'ok',
          steps: [
            '1. Identificación: el votante dice su nombre y muestra documento ORIGINAL: DNI, App MiDNI (QR generado en directo), Pasaporte con foto o Carné de conducir con foto. ✅ Valen caducados. ❌ Nunca fotocopias.',
            '2. Comprobación en Censo (y Apéndices): los vocales (y si quieren, interventores) comprueban que figura inscrito y NO tiene letra "C" ni copia de interventor en otra Mesa.',
            '3. Entrega a Presidencia: el votante entrega el/los sobre(s) cerrado(s) a la Presidencia.',
            '4. Anuncio e introducción: sin ocultar nunca el sobre a la vista del público, dices en voz alta su nombre y añades «vota», devolviéndole el sobre para que lo introduzca en la urna correspondiente.',
            '5. Lista numerada de votantes: se anota nombre, apellidos y su número de orden en el censo (o que aporta certificación de alta / sentencia). Si solo vota en una elección, marca una "X" en la columna de la elección en que se abstiene.'
          ],
          callout: {
            type: 'warn',
            title: 'Solo se vota una vez',
            text: 'No es obligatorio votar en Congreso y Senado, pero quien vota solo en una elección NO puede volver más tarde a votar en la otra. El votante tiene derecho a verificar que su nombre está bien anotado.'
          },
          officialText: 'Durante toda la jornada electoral la Mesa ha de contar con la presencia, al menos, de dos de sus componentes. El acto de votar tiene carácter personal e intransferible, por lo que nadie puede ser representado por otra persona (salvo asistencia por persona de confianza si no sabe leer o por discapacidad).',
          officialRef: 'Manual Oficial, págs. 8-9 · Lectura Fácil, págs. 28-31'
        },
        {
          id: 'vot-midni',
          title: 'Cómo validar el DNI digital con la App MiDNI',
          badge: 'Novedad 2026',
          badgeType: 'info',
          steps: [
            'La persona debe abrir la aplicación oficial MiDNI delante de la Mesa en ese instante.',
            'La app genera un código QR temporal certificado por la Policía Nacional. ❌ NO valen capturas de pantalla ni códigos QR guardados de antes.',
            'Un miembro de la Mesa escanea ese código QR con el dispositivo móvil de la Mesa (que lleva el verificador QR oficial de MiDNI) para confirmar la identidad de forma segura.'
          ],
          officialText: 'En el caso de que alguna persona, en el momento de votar, desee identificarse mediante la aplicación MiDNI con su teléfono móvil, únicamente podrá hacerlo abriendo delante de la Mesa la aplicación y obteniendo en ese momento el código QR temporal generado por Policía Nacional, que certifica la autenticidad de los datos.',
          officialRef: 'Manual Oficial, págs. 7 y 8 · Lectura Fácil, págs. 29-30'
        },
        {
          id: 'vot-excepciones',
          title: 'Excepciones del censo: quién SÍ y quién NO vota',
          badge: 'Atención',
          badgeType: 'danger',
          steps: [
            '❌ NO pueden votar aunque estén en el censo: personas con "C" delante del nombre (o en el apéndice de voto por correo) e interventores acreditados en OTRA Mesa (tendrás copia de su nombramiento). Votar dos veces es delito electoral.',
            '❌ NO vale la Tarjeta Censal que llega a casa: es solo informativa. Si no figura en el censo, no puede votar con ella.',
            '✅ SÍ pueden votar sin estar en la lista: quienes presenten Certificación Censal Específica de ALTA (original o fax enviado por el Ayuntamiento) o Sentencia Judicial favorable. Quédate el documento para el Sobre nº 1 y súmalo en el Acta de Escrutinio y Acta de Sesión.',
            'ℹ️ Certificación Censal de Corrección de Errores (apellido, dirección): permite identificar a alguien que ya está en el censo. NO suma un elector nuevo: anótala en el Acta de Sesión (epígrafe 3), pero NO cambia el Total de Electores.'
          ],
          officialText: 'Ninguna persona podrá votar en la Mesa si no está incluida en las listas del censo. Excepciones únicas: certificación censal específica de alta (original o fax vía Ayuntamiento), sentencia judicial que reconozca el derecho a votar en la Mesa, e interventores acreditados ante la Mesa (al cierre, en "Voto de la Mesa"). La certificación censal NO ES la tarjeta censal ni el certificado de inscripción del voto por correo.',
          officialRef: 'Manual Oficial, págs. 8-9 y 24-25 · Lectura Fácil, págs. 31-33 y 66'
        },
        {
          id: 'vot-papeletas',
          title: 'Vigilancia de papeletas y prórroga por interrupción',
          badge: 'Orden jornada',
          badgeType: 'warn',
          steps: [
            'Comprueba periódicamente que en la cabina o mesa auxiliar no faltan papeletas de ninguna candidatura.',
            'Si faltan papeletas de un partido y su representante no puede reponerlas al instante: INTERRUMPE la votación y llama inmediatamente a la Junta Electoral de Zona.',
            'Anota la hora exacta de inicio y fin de la interrupción (usa la Calculadora de Prórroga en Asistentes). La votación se prorroga después de las 20:00 exactamente el tiempo que estuvo parada (máximo 1 hora).',
            'Si la interrupción supera 1 hora o es imposible continuar: consulta a la Mesa (y a la JEZ si es posible) para valorar la SUSPENSIÓN (ver sección S.O.S.).'
          ],
          officialText: 'La votación debe INTERRUMPIRSE cuando la Mesa advierta la ausencia de papeletas de alguna candidatura y no pueda suplirla mediante papeletas suministradas por quien represente a la correspondiente candidatura. La interrupción no puede durar más de una hora y la votación se prorrogará tanto tiempo como hubiera estado interrumpida.',
          officialRef: 'Manual Oficial, págs. 5 y 23-24 · Lectura Fácil, págs. 33-35'
        }
      ]
    },
    {
      id: 'escrutinio',
      shortTitle: 'Cierre y Escrutinio',
      timeRange: '20:00+',
      title: 'Cierre, voto por correo, voto de la Mesa y escrutinio',
      summary: 'Sigue el orden estricto sin saltarte ningún paso: 1) Cierre, 2) Voto por correo, 3) Voto de Mesa e interventores, 4) Firma lista numerada, 5) Escrutinio (1º Congreso → 2º Senado), 6) Actas.',
      checklistId: 'chk_escrutinio',
      checklistTitle: 'Secuencia obligatoria a partir de las 20:00',
      checklist: [
        { id: 'e1', label: '1. Anunciar cierre a las 20:00 (o al terminar prórroga)', note: 'Dejar votar a quienes ya estén dentro del local o en el acceso; después nadie más.' },
        { id: 'e2', label: '2. Introducir Voto por Correo (sin abrir sobres de votación)', note: 'Comprobar certificado de inscripción + censo + anotar en lista numerada.' },
        { id: 'e3', label: '3. Voto de la Mesa e interventores acreditados con derecho', note: 'Anotar Sección y Mesa de origen si el interventor no está censado aquí.' },
        { id: 'e4', label: '4. Firmar la Lista Numerada de Votantes', note: 'Vocales e interventores firman al margen de cada hoja y bajo el último nombre.' },
        { id: 'e5', label: '5. Escrutinio 1º CONGRESO (sobres blancos) y conservar sobres', note: 'Comprobar cuadre: nº sobres = nº votantes. Firmar y apartar nulas/reclamadas.' },
        { id: 'e6', label: '6. Escrutinio 2º SENADO (sobres sepia) con plantilla auxiliar', note: 'Comprobar límite de candidatos por circunscripción. Firmar y apartar nulas/reclamadas.' },
        { id: 'e7', label: '7. Preguntar por protestas y destruir papeletas válidas', note: 'Delante del público. NUNCA destruir papeletas nulas ni reclamadas.' },
        { id: 'e8', label: '8. Anunciar en voz alta los 6 datos de resultados', note: 'Censo, altas/sentencias, votantes, nulos, blancos y votos por candidatura/candidato.' },
        { id: 'e9', label: '9. Cumplimentar y firmar Actas de Escrutinio (Congreso y Senado)', note: 'Original en entrada del local; 1ª copia al Representante Adm.; luego 1/candidatura.' },
        { id: 'e10', label: '10. Cumplimentar y firmar Actas de Sesión (Congreso y Senado)', note: 'Incluir incidencias, reclamaciones, votos particulares y unir papeletas nulas/reclamadas.' }
      ],
      blocks: [
        {
          id: 'esc-correo',
          title: 'Paso A · Voto por correo (reglas críticas)',
          badge: 'No abrir sobre voto',
          badgeType: 'danger',
          steps: [
            '1º Abre UNO A UNO los sobres grandes remitidos a la Presidencia. ⚠️ EL SOBRE DE VOTACIÓN INTERIOR NO SE ABRE.',
            '2º Comprueba que dentro viene el Certificado de Inscripción en el Censo y el/los sobre(s) de votación.',
            'Si FALTA el certificado de inscripción: DESTRUYE el sobre y toda su documentación. No se mete en la urna ni cuenta como válido, blanco o nulo.',
            'Si viene del extranjero con una «Solicitud de reintegro de gastos»: guárdala aparte para incluirla en el Sobre nº 1.',
            '3º Comprueba que la persona figura en el censo de la Mesa → 4º Introduce los sobres en sus urnas → 5º Anota al votante en la Lista Numerada.'
          ],
          officialText: 'Si falta el certificado de inscripción en el censo, debe destruirse el sobre y toda la documentación que contiene, ya que no puede considerarse ni como voto válido ni como voto nulo. Si en el sobre remitido desde el extranjero encuentra una "solicitud de reintegro de gastos", deberá introducirla en el sobre nº 1.',
          officialRef: 'Manual Oficial, pág. 10 · Lectura Fácil, págs. 36-37'
        },
        {
          id: 'esc-mesavoto',
          title: 'Paso B · Voto de la Mesa, interventores y firma de lista',
          badge: 'JEC 1/2019',
          badgeType: 'info',
          steps: [
            'Votan Presidencia, Vocalías e Interventores/as acreditados ante esta Mesa que tengan derecho.',
            'Regla de circunscripción para interventores: en la Península deben estar censados en cualquier Mesa de la misma PROVINCIA; en las Islas (Gran Canaria, Tenerife, Fuerteventura, La Gomera, El Hierro, Lanzarote, La Palma, Mallorca, Menorca, Ibiza y Formentera) deben estar censados en la misma ISLA. Si no, solo podían votar por correo.',
            'Si un interventor no está censado en esta Mesa, anota en la Lista Numerada la Sección y Mesa que figura en su nombramiento.',
            'Terminado el voto de la Mesa, Vocales e Interventores firman la Lista Numerada al margen de cada hoja y justo debajo del último nombre escrito.'
          ],
          officialText: 'Instrucción 1/2019 de la Junta Electoral Central, de 23 de enero: "El voto de los interventores deberá hacerse en la Mesa ante la que estén acreditados cuando dicha Mesa forme parte de la circunscripción electoral en la que le corresponda votar en todos los procesos electorales convocados, debiendo en cambio hacerlo por correspondencia en todos ellos si en alguno de dichos procesos no se da esa circunstancia."',
          officialRef: 'Manual Oficial, págs. 10-11 y 20 · Lectura Fácil, pág. 37'
        },
        {
          id: 'esc-recuento',
          title: 'Paso C · Recuento, protestas y destrucción de papeletas',
          badge: '1º Congreso · 2º Senado',
          badgeType: 'brand',
          steps: [
            'El escrutinio es PÚBLICO y NO puede suspenderse hasta contar todos los votos. Orden obligatorio: 1º Congreso de los Diputados → 2º Senado.',
            'La Presidencia saca los sobres uno a uno, abre, lee la papeleta en voz alta y la muestra a vocales, interventores y apoderados.',
            'Conserva todos los sobres abiertos para comprobar al acabar que el número de sobres coincide exactamente con la Lista Numerada de Votantes.',
            'Pregunta si hay protestas o reclamaciones: la Mesa resuelve por MAYORÍA de sus 3 miembros (Presidencia y 2 Vocalías). El público asistente NO puede reclamar.',
            'Destruye las papeletas válidas delante del público. ⚠️ NO DESTRUYAS las papeletas NULAS ni las RECLAMADAS: cada integrante de la Mesa las firma, se unen al Acta de Sesión y se meten en el Sobre nº 1.'
          ],
          officialText: 'Los votantes son quienes efectivamente han entregado su voto. Su número no puede ser mayor que el de personas incluidas en la lista del censo, sumando a estas, si ese ha sido el caso, interventores no censados que hayan votado en la Mesa y personas que hayan acudido con certificación censal de alta o sentencia judicial.',
          officialRef: 'Manual Oficial, págs. 11-13 y 26 · Lectura Fácil, págs. 37-43'
        },
        {
          id: 'esc-actas',
          title: 'Paso D · Anuncio, Acta de Escrutinio y Acta de Sesión',
          badge: 'Reparto copias',
          badgeType: 'ok',
          steps: [
            'Anuncia en voz alta los 6 datos: 1) Electores del censo, 2) Altas/sentencias, 3) Total votantes, 4) Votos nulos, 5) Votos en blanco, 6) Votos de cada candidatura (Congreso) o cada candidato/a (Senado).',
            'Acta de Escrutinio (una de Congreso y otra de Senado): firman Mesa e interventores. Coloca el ORIGINAL en la entrada del local. Entrega la 1ª copia al Representante de la Administración (¡primero siempre!). Después entrega copias a partidos/interventores/apoderados/candidatos (solo 1 copia por candidatura).',
            'Acta de Sesión (una de Congreso y otra de Senado): recoge resultados, reclamaciones/resoluciones, votos particulares e incidentes (con nombre y apellidos de causantes). Firman Mesa e interventores y se entregan copias a quienes las pidan.'
          ],
          officialText: 'Entrega de copias del Acta de Escrutinio por orden: 1) En primer lugar, a la persona designada como representante de la Administración, para facilitar información provisional. 2) Después, a representantes de candidatura, interventores, apoderados y candidatos que lo soliciten (solo 1 copia por candidatura).',
          officialRef: 'Manual Oficial, págs. 13-14 · Lectura Fácil, págs. 43-45'
        }
      ]
    },
    {
      id: 'sobres',
      shortTitle: 'Sobres 1, 2 y 3',
      timeRange: 'Fin jornada',
      title: 'Preparación, firma y entrega de la documentación',
      summary: 'Numera los 3 sobres (S-5), reparte originales y copias con precisión, ciérralos con las firmas cruzando la solapa y recoge los recibos firmados (M.2).',
      checklistId: 'chk_sobres',
      checklistTitle: 'Checklist final de sobres y entregas',
      checklist: [
        { id: 's1', label: 'Numerar los 3 sobres (SOBRE 1, SOBRE 2 y SOBRE 3)', note: 'Rellenar en el exterior circunscripción, municipio, distrito, sección y mesa.' },
        { id: 's2', label: 'SOBRE 1: Original del Acta de Constitución (único)', note: 'Es la primera hoja autocopiativa.' },
        { id: 's3', label: 'SOBRE 1: Originales de las Actas de Sesión (Congreso y Senado)', note: 'Con papeletas nulas/reclamadas firmadas y unidas.' },
        { id: 's4', label: 'SOBRE 1: Lista Numerada de Votantes + Listas del Censo utilizadas', note: 'Incluye apéndices del censo.' },
        { id: 's5', label: 'SOBRE 1: Certificaciones censales, sentencias, credenciales interventores y reintegro gastos', note: 'Copias de nombramientos de interventores (u originales si no hubo copias) y solicitudes de reintegro del extranjero si las hubiera.' },
        { id: 's6', label: 'SOBRE 2: Copia Acta Constitución + Copias Actas Sesión (Congreso y Senado)', note: 'Solo copias autocopiativas.' },
        { id: 's7', label: 'SOBRE 3: Copia Acta Constitución + Copias Actas Sesión (Congreso y Senado)', note: 'Solo copias autocopiativas.' },
        { id: 's8', label: 'Cerrar los 3 sobres y FIRMAR CRUZANDO LAS SOLAPAS', note: 'Firman Presidencia, Vocales e Interventores.' },
        { id: 's9', label: 'Entregar Sobres 1 y 2 al Juez/a y guardar Recibo firmado (M.2)', note: 'Acude Presidencia (+ vocal/interventores opcionales + Fuerza Pública) al Tribunal de Instancia / Oficina de Justicia.' },
        { id: 's10', label: 'Vocal entrega Sobre 3 a Correos y guarda Recibo firmado (M.2)', note: 'Al menos 1 vocal espera en el local hasta que llegue el empleado/a de Correos.' }
      ],
      envelopes: [
        {
          number: 'SOBRE Nº 1',
          dest: 'Tribunal de Instancia / Oficina de Justicia (Juez/a)',
          who: 'Entrega Presidencia (+ vocal e interventores si desean + Fuerza Pública)',
          items: [
            'Original del Acta de Constitución de la Mesa (documento único).',
            'Originales de las Actas de Sesión (Congreso y Senado).',
            'Lista numerada de votantes (firmada en todas sus hojas).',
            'Papeletas nulas y papeletas objeto de reclamación (firmadas por toda la Mesa).',
            'Listas del censo electoral utilizadas (+ apéndices).',
            'Certificaciones censales y/o sentencias judiciales aportadas.',
            'Copias de nombramientos de interventores/as (o los originales si no se recibieron copias).',
            'Solicitudes de reintegro de gastos del voto por correo (si las hubiera).'
          ]
        },
        {
          number: 'SOBRE Nº 2',
          dest: 'Tribunal de Instancia / Oficina de Justicia (Juez/a)',
          who: 'Se entrega junto con el Sobre nº 1 · El Juez/a firma Recibo M.2 (sobres 1 y 2)',
          items: [
            'Copia del Acta de Constitución de la Mesa.',
            'Copia de las Actas de Sesión (Congreso y Senado).'
          ]
        },
        {
          number: 'SOBRE Nº 3',
          dest: 'Empleado o empleada del Servicio de Correos',
          who: 'Al menos 1 vocal espera en el local electoral · Correos firma Recibo M.2 (sobre 3)',
          items: [
            'Copia del Acta de Constitución de la Mesa.',
            'Copia de las Actas de Sesión (Congreso y Senado).'
          ]
        }
      ],
      blocks: [
        {
          id: 'sob-cierre',
          title: 'Cierre, firmas y fin de funciones',
          badge: 'Recibos M.2',
          badgeType: 'ok',
          steps: [
            'Presidencia, vocales e interventores firman los 3 sobres de forma que sus firmas crucen las solapas (garantía de que nadie los abre después).',
            'La Fuerza Pública (Policía o Guardia Civil) acompañará y, si hace falta, facilitará el desplazamiento de Presidencia al Tribunal de Instancia o a la Oficina de Justicia en el municipio (antes Juzgado de Paz).',
            'Al recibir el recibo firmado por el Juez/a (Sobres 1 y 2), finalizan las funciones de quienes acudieron. Al recibir el recibo firmado por Correos (Sobre 3), finalizan las funciones de quien quedó en el local.'
          ],
          officialText: 'La Presidencia debe entregar los sobres 1 y 2 en el Tribunal de Instancia o la Oficina de Justicia en el municipio que asista al juez o la jueza de paz dentro de cuya demarcación esté situada la Mesa. El Juez o Jueza firmará el correspondiente recibo (Modelo M.2). Uno o una de los vocales, al menos, debe permanecer en el local electoral hasta que se efectúe la entrega del sobre número 3 al empleado o empleada del servicio de correos, que firmará el correspondiente recibo.',
          officialRef: 'Manual Oficial, págs. 14-16 y 31 · Lectura Fácil, págs. 46-48'
        }
      ]
    }
  ],

  /* ========================================================================
     2. ÁRBOL DE DECISIÓN: "¿PUEDE VOTAR ESTA PERSONA?"
     ======================================================================== */
  voterDecision: {
    start: {
      question: 'Paso 1 · ¿Qué documento de identidad presenta?',
      hint: 'Los documentos originales con foto valen aunque estén caducados. Nunca valen fotocopias.',
      options: [
        {
          label: 'DNI, Pasaporte o Carné de conducir ORIGINAL (con foto)',
          sub: 'Incluso si está caducado.',
          next: 'censo'
        },
        {
          label: 'App oficial MiDNI en su móvil (código QR en directo)',
          sub: 'Abre la app delante de la Mesa y el móvil de la Mesa valida el QR.',
          next: 'censo'
        },
        {
          label: 'Fotocopia del DNI, foto en el móvil o captura de QR MiDNI',
          sub: 'No trae documento físico original ni genera QR en directo.',
          verdict: {
            status: 'danger',
            title: 'NO PUEDE VOTAR todavía',
            summary: 'Las fotocopias, fotos del DNI y capturas guardadas de MiDNI NO son válidas.',
            actions: [
              'Indícale con amabilidad que debe presentar el DNI, Pasaporte o Carné de conducir original (aunque esté caducado), o abrir la app MiDNI en directo.',
              'Si no puede acreditarse y exige justificante, puedes emitir Certificado (M.3) indicando motivo: "no identificarse correctamente".'
            ],
            ref: 'Manual Oficial, págs. 7-8 y 30'
          }
        }
      ]
    },
    censo: {
      question: 'Paso 2 · ¿Cómo aparece en la Lista del Censo (y Apéndices)?',
      hint: 'Comprueba siempre tanto la lista principal como los posibles apéndices de última hora.',
      options: [
        {
          label: 'Aparece en el censo SIN marca "C" y NO es interventor en otra Mesa',
          sub: 'Caso normal.',
          verdict: {
            status: 'ok',
            title: 'SÍ PUEDE VOTAR',
            summary: 'Cumple todos los requisitos para votar normalmente.',
            actions: [
              'Recoge el sobre cerrado, di su nombre en voz alta y añade «vota», devuélvelo para que lo meta en la urna.',
              'Apunta nombre, apellidos y su número en el censo en la Lista Numerada de Votantes.',
              'Si se abstiene en una de las dos elecciones, marca "X" en esa columna (no podrá volver más tarde).'
            ],
            ref: 'Manual Oficial, págs. 8-9'
          }
        },
        {
          label: 'Tiene una "C" delante del nombre (o está en apéndice de voto por correo)',
          sub: 'Solicitó el voto por correo.',
          verdict: {
            status: 'danger',
            title: 'NO PUEDE VOTAR presencialmente',
            summary: 'Quien ha solicitado el voto por correo NO puede votar en la Mesa en ningún caso (aunque diga que no llegó a enviarlo).',
            actions: [
              'Explícale que la ley prohíbe el voto presencial una vez solicitado el voto por correo para evitar el doble voto.',
              'Si lo solicita, entrégale un Certificado (M.3) indicando el motivo.'
            ],
            ref: 'Manual Oficial, págs. 5, 9 y 25 · Lectura Fácil, págs. 22 y 66'
          }
        },
        {
          label: 'Aparece en el censo, pero tenemos copia de su nombramiento como INTERVENTOR en OTRA Mesa',
          sub: 'Consta entre la documentación electoral de la Mesa.',
          verdict: {
            status: 'danger',
            title: 'NO PUEDE VOTAR en esta Mesa',
            summary: 'Debe votar en la Mesa donde está acreditado como interventor (o por correo si corresponde).',
            actions: [
              'Muéstrale que consta la copia de su acreditación en otra Mesa.',
              'Recuerda: votar dos veces en la misma elección constituye delito electoral.'
            ],
            ref: 'Manual Oficial, págs. 6 y 25 · Lectura Fácil, pág. 66'
          }
        },
        {
          label: 'NO aparece en el censo (o hay un error en sus apellidos/datos)',
          sub: 'Comprobar si aporta un documento oficial adicional.',
          next: 'no_censo'
        }
      ]
    },
    no_censo: {
      question: 'Paso 3 · ¿Qué documento adicional trae la persona?',
      hint: 'Distingue con mucho cuidado entre Tarjeta Censal y Certificación Censal Específica.',
      options: [
        {
          label: 'Certificación Censal Específica de ALTA (original o fax vía Ayuntamiento)',
          sub: 'Expedida por la Oficina del Censo Electoral (OCE) para esta Mesa.',
          verdict: {
            status: 'ok',
            title: 'SÍ PUEDE VOTAR (Alta excepcional)',
            summary: 'Documento válido para votar aunque no figure en la lista del censo.',
            actions: [
              'Anótale en la Lista Numerada indicando que aporta "Certificación censal de alta".',
              'QUÉDATE el documento para guardarlo en el SOBRE Nº 1.',
              'Súmalo al contador de "Certificaciones de alta" en el Acta de Escrutinio y Acta de Sesión (aumenta el Total Electores).'
            ],
            ref: 'Manual Oficial, págs. 8, 24-25 y 32 · Lectura Fácil, págs. 32-33'
          }
        },
        {
          label: 'Sentencia Judicial que reconoce su derecho a votar en esta Mesa',
          sub: 'Resolución dictada por un Juez o Jueza.',
          verdict: {
            status: 'ok',
            title: 'SÍ PUEDE VOTAR (Sentencia judicial)',
            summary: 'Debe permitírsele votar de inmediato.',
            actions: [
              'Anótale en la Lista Numerada indicando que aporta "Sentencia judicial".',
              'QUÉDATE la sentencia para guardarla en el SOBRE Nº 1.',
              'Contabilízala en el Acta de Escrutinio y Acta de Sesión (aumenta el Total Electores).'
            ],
            ref: 'Manual Oficial, págs. 9 y 24-25 · Lectura Fácil, págs. 31 y 33'
          }
        },
        {
          label: 'Certificación Censal de CORRECCIÓN DE ERRORES',
          sub: 'Corrige apellido, DNI o dirección de alguien que ya figura en el censo.',
          verdict: {
            status: 'ok',
            title: 'SÍ PUEDE VOTAR (Corrección de datos)',
            summary: 'Permite identificarle en la lista del censo sin añadir un elector nuevo.',
            actions: [
              'Localízale en la lista del censo y procede a su votación normal.',
              'Guarda la certificación en el SOBRE Nº 1.',
              'Anótala únicamente en el epígrafe "De corrección de errores materiales" del Acta de Sesión (NO altera el Total de Electores).'
            ],
            ref: 'Manual Oficial, págs. 25 y 32'
          }
        },
        {
          label: 'Solo trae la Tarjeta Censal (la postal informativa que llega a casa) o nada',
          sub: 'O trae un Certificado de Inscripción que solo sirve para voto por correo.',
          verdict: {
            status: 'danger',
            title: 'NO PUEDE VOTAR en esta Mesa',
            summary: 'La Tarjeta Censal NO sustituye a la lista del censo ni a la Certificación de Alta.',
            actions: [
              'Revisa primero el Callejero por si le corresponde otra Mesa del mismo colegio.',
              'Explícale que la tarjeta censal es meramente informativa y que solo puede votar aquí si figura en el censo o trae Certificación de Alta de la OCE / Sentencia Judicial.',
              'Si lo pide, entrégale Certificado (M.3) marcando "no se le permitió votar por no estar inscrito en el censo electoral".'
            ],
            ref: 'Manual Oficial, págs. 8, 25 y 32 · Lectura Fácil, pág. 32'
          }
        },
        {
          label: 'Es INTERVENTOR/A acreditado ante ESTA Mesa (pero censado en otra)',
          sub: 'Acreditado en esta Mesa (incluso si llegó después de las 08:30).',
          verdict: {
            status: 'warn',
            title: 'VOTA A LAS 20:00 (en "Voto de la Mesa")',
            summary: 'Solo si está censado en la misma provincia (Península) o misma isla (archipiélagos).',
            actions: [
              'No vota durante el día, sino al cierre tras el voto por correo, junto con la Mesa.',
              'Comprueba en su nombramiento que su censo pertenece a la misma circunscripción en ambos procesos (Instrucción JEC 1/2019).',
              'Al anotarle en la Lista Numerada, indica su Sección y Mesa de origen (dato en su nombramiento) y contabilízalo en el apartado B) Interventores no censados.'
            ],
            ref: 'Manual Oficial, págs. 10-11 y 24'
          }
        }
      ]
    }
  },

  /* ========================================================================
     3. CLASIFICADOR DE VOTOS (VÁLIDO / BLANCO / NULO)
     ======================================================================== */
  voteCases: [
    {
      id: 'vc1',
      chamber: 'ambas',
      verdict: 'blanco',
      title: 'Sobre oficial vacío (sin papeleta dentro)',
      explanation: 'Se cuenta como VOTO EN BLANCO en el acta.',
      keepBallot: false,
      ref: 'Manual Oficial, pág. 12'
    },
    {
      id: 'vc2',
      chamber: 'ambas',
      verdict: 'blanco',
      title: 'Papeleta de una candidatura legalmente retirada',
      explanation: 'Se cuenta como VOTO EN BLANCO.',
      keepBallot: false,
      ref: 'Manual Oficial, pág. 12'
    },
    {
      id: 'vc3',
      chamber: 'senado',
      verdict: 'blanco',
      title: 'Papeleta sepia del Senado SIN ningún candidato marcado',
      explanation: 'Si no tiene ninguna X ni señal en ningún candidato, es VOTO EN BLANCO.',
      keepBallot: false,
      ref: 'Manual Oficial, pág. 12 · Lectura Fácil, pág. 39'
    },
    {
      id: 'vc4',
      chamber: 'congreso',
      verdict: 'valido',
      title: 'Sobre con 2 o más papeletas del MISMO partido',
      explanation: 'Es VÁLIDO y cuenta como UN SOLO voto para esa candidatura.',
      keepBallot: false,
      ref: 'Manual Oficial, pág. 12 · Lectura Fácil, pág. 39'
    },
    {
      id: 'vc5',
      chamber: 'congreso',
      verdict: 'nulo',
      title: 'Sobre con papeletas de DISTINTAS candidaturas',
      explanation: 'Es VOTO NULO. No destruir: firmar toda la Mesa y guardar para el Sobre nº 1.',
      keepBallot: true,
      ref: 'Manual Oficial, pág. 12 · Lectura Fácil, pág. 39'
    },
    {
      id: 'vc6',
      chamber: 'ambas',
      verdict: 'valido',
      title: 'Pequeña señal, cruz o aspa al lado de un candidato/a',
      explanation: 'Es VÁLIDO si no altera la configuración de la papeleta ni expresa reproche o crítica hacia candidatos o partido.',
      keepBallot: false,
      ref: 'Manual Oficial, págs. 12-13 · Lectura Fácil, pág. 41'
    },
    {
      id: 'vc7',
      chamber: 'ambas',
      verdict: 'nulo',
      title: 'Nombres tachados, añadidos, orden cambiado, frases o dibujos',
      explanation: 'Cualquier alteración voluntaria o expresión/leyenda en la papeleta o en el sobre hace el voto NULO. Firmar y guardar para Sobre nº 1.',
      keepBallot: true,
      ref: 'Manual Oficial, pág. 12 · Lectura Fácil, págs. 40-41'
    },
    {
      id: 'vc8',
      chamber: 'ambas',
      verdict: 'nulo',
      title: 'Papeleta sin sobre o en sobre/papeleta no oficial',
      explanation: 'Es VOTO NULO. Firmar toda la Mesa y guardar para Sobre nº 1.',
      keepBallot: true,
      ref: 'Manual Oficial, pág. 12'
    },
    {
      id: 'vc9',
      chamber: 'senado',
      verdict: 'nulo',
      dynamicSenateLimit: true,
      title: 'Papeleta del Senado con más candidatos marcados de los permitidos',
      explanation: 'Superar el límite de la circunscripción anula toda la papeleta. Firmar y guardar para Sobre nº 1.',
      keepBallot: true,
      ref: 'Manual Oficial, pág. 12 · Lectura Fácil, págs. 13-14 y 40'
    },
    {
      id: 'vc10',
      chamber: 'senado',
      verdict: 'valido',
      dynamicSenateValid: true,
      title: 'Candidatos marcados de distintos partidos (dentro del límite)',
      explanation: 'Es totalmente VÁLIDO marcar candidatos de un mismo partido o de partidos diferentes sin superar el máximo permitido.',
      keepBallot: false,
      ref: 'Lectura Fácil, págs. 13-14'
    }
  ],

  /* ========================================================================
     4. INCIDENCIAS S.O.S. (PARTE II DEL MANUAL)
     ======================================================================== */
  incidents: [
    {
      id: 'inc-falta-miembros',
      stage: 'antes',
      stageLabel: 'Antes de las 09:00',
      urgency: 'alta',
      title: 'Faltan Presidencia, Vocales o suplentes a las 08:00',
      quickAction: 'Si falta Presidencia y sus suplentes → asume 1º Vocal (su puesto pasa a su suplente). Si aún faltan personas para llegar a 3 → avisar inmediatamente a la Junta Electoral de Zona.',
      steps: [
        'Orden de sustitución: cada titular es sustituido por su 1º o 2º suplente. Si falta Presidencia y sus dos suplentes, asume Vocal 1º (y la vocalía pasa al suplente de Vocal 1º).',
        'Si no se reúnen 3 miembros: las personas presentes (o la Autoridad Gubernativa) comunican lo ocurrido a la JEZ y envían declaración escrita por correo certificado.',
        'La JEZ designará a quienes formen la Mesa, pudiendo ordenar que la integre cualquier votante presente en el local (18-70 años, que sepa leer y escribir).',
        'Límite 10:00h: si a las 10:00 no se ha podido constituir, se comunica a la JEZ, que convocará nueva votación en los 2 días siguientes (lunes o martes) fijando aviso en la puerta.'
      ],
      officialRef: 'Manual Oficial, pág. 22 · Lectura Fácil, págs. 18 y 63-64'
    },
    {
      id: 'inc-material',
      stage: 'antes',
      stageLabel: 'Antes de las 09:00',
      urgency: 'media',
      title: 'Falta material, urna deteriorada, precinto roto o faltan kits Braille',
      quickAction: 'Llama inmediatamente a la Junta Electoral de Zona (teléfono facilitado por la Representante de la Administración).',
      steps: [
        'Comunica cualquier falta o defecto de material en el acto a la JEZ para suministro o sustitución.',
        'Urna con precinto roto: si no se obtiene precinto nuevo, la Presidencia debe asegurar el cierre de la urna con cualquier medio a su alcance.',
        'Kits en Braille: si falta algún kit del listado de personas ciegas/discapacidad visual, comunícalo a la JEZ ANTES de las 09:00.'
      ],
      officialRef: 'Manual Oficial, págs. 4, 7 y 22 · Lectura Fácil, págs. 21, 24 y 64'
    },
    {
      id: 'inc-interventores',
      stage: 'antes',
      stageLabel: 'Antes de las 09:00',
      urgency: 'media',
      title: 'Problemas con interventores (sin copias, dudas de identidad o llegan tarde)',
      quickAction: 'Si faltan copias o hay dudas y lo exigen: dales posesión y anótalo en el Acta de Constitución. Si llegan después de las 08:30: NO posesión, SÍ votan al cierre si corresponde.',
      steps: [
        'Falta de copias / dudas de autenticidad o identidad: da posesión del cargo si así lo exigen, anota la incidencia en el Acta de Constitución para esclarecimiento posterior y conserva sus nombramientos originales para el Sobre nº 1 si faltaban copias.',
        'Más de 2 interventores de una misma candidatura: solo se da posesión a los 2 primeros que presentaron credenciales.',
        'Llegada posterior a las 08:30 (acta ya confeccionada): NO se les da posesión, pero sí pueden votar en la Mesa a las 20:00 si cumplen requisitos de circunscripción.',
        'Protesta por demora en copia del Acta de Constitución: se extiende por duplicado firmada por quien reclama (1 ejemplar al expediente electoral y 1 para remitir a la Junta Electoral).'
      ],
      officialRef: 'Manual Oficial, pág. 23 · Lectura Fácil, págs. 64-65'
    },
    {
      id: 'inc-papeletas',
      stage: 'durante',
      stageLabel: 'Durante la votación',
      urgency: 'critica',
      title: 'Se agotan las papeletas de una candidatura (Interrupción / Suspensión)',
      quickAction: 'INTERRUMPE la votación al instante y llama a la JEZ. Máximo 1 hora → prorroga el cierre el tiempo exacto. Más de 1 hora → posible SUSPENSIÓN y destrucción de urnas.',
      steps: [
        'Primero comprueba si un representante/interventor/apoderado de esa candidatura puede suministrar papeletas en el acto.',
        'Si no es posible: INTERRUMPE la votación inmediatamente y avisa por teléfono a la JEZ para suministro urgente. Registra la hora en la Calculadora de Prórroga.',
        'Si se reanuda en ≤ 1 hora: el cierre de esta Mesa (solo esta Mesa) se prorroga exactamente el tiempo interrumpido (ej.: 30 min parada → cierre a las 20:30).',
        'Si supera 1 hora o hay causa que impide continuar: puedes SUSPENDER la votación tras recabar el parecer de toda la Mesa y, si es posible, consultar a la JEZ.',
        'En caso de SUSPENSIÓN: redacta escrito razonado → ordena DESTRUIR todas las papeletas depositadas en las urnas → envía copia del escrito inmediatamente a la Junta Electoral Provincial (en mano o correo certificado) → la JEZ convocará nueva votación en los 2 días siguientes.'
      ],
      officialRef: 'Manual Oficial, págs. 23-24 · Lectura Fácil, págs. 33-35 y 65-66'
    },
    {
      id: 'inc-voto-no-libre',
      stage: 'durante',
      stageLabel: 'Durante la votación',
      urgency: 'alta',
      title: 'Sospecha de que una persona con discapacidad no vota de forma libre',
      quickAction: 'NUNCA impidas que deposite su voto en la urna. Hazlo constar en el Acta de Sesión indicando ÚNICAMENTE su número de DNI (nunca su nombre).',
      steps: [
        'Las personas con discapacidad son autónomas y ninguna discapacidad impide ejercer el derecho al voto. Pueden ir acompañadas por una persona de su confianza.',
        'Si algún miembro de la Mesa, interventor o apoderado considera que el voto no se ejerce de forma consciente, libre y voluntaria: NO se puede impedir que meta el sobre en la urna.',
        'Se hace constar dicha manifestación en el Acta de Sesión.',
        '⚠️ Protección de datos (Instrucción JEC 7/2019): identifica al elector ÚNICAMENTE por su número de DNI o documento identificativo aportado, nunca por su nombre y apellidos.'
      ],
      officialRef: 'Manual Oficial, págs. 17-18 (Instrucción JEC 7/2019) · Lectura Fácil, págs. 34 y 59'
    },
    {
      id: 'inc-doble-voto',
      stage: 'durante',
      stageLabel: 'Durante la votación',
      urgency: 'alta',
      title: 'Votante por correo ("C") o interventor de otra Mesa intenta votar aquí',
      quickAction: 'Prohibido votar presencialmente. Votar dos veces es delito electoral.',
      steps: [
        'Persona con "C" en el censo o en el apéndice de voto por correo: NO puede votar presencialmente en la Mesa, aunque diga que no envió el sobre.',
        'Persona con copia de nombramiento como interventor en otra Mesa: NO puede votar aquí, debe votar en la Mesa donde ejerce la intervención.',
        'Si insiste o crea incidente, hazlo constar en el Acta de Sesión con su nombre y apellidos y, si fuera necesario, recaba auxilio de los Agentes de la Autoridad.'
      ],
      officialRef: 'Manual Oficial, págs. 5-6 y 25 · Lectura Fácil, pág. 66'
    },
    {
      id: 'inc-reclamacion',
      stage: 'durante',
      stageLabel: 'Durante la votación',
      urgency: 'media',
      title: 'Alguien discute, formula consultas improcedentes o altera el orden público',
      quickAction: 'El electorado solo puede reclamar sobre identidad o negativa a votar. Invita a deponer actitud; si insiste, requiere a los Agentes de la Autoridad.',
      steps: [
        'La Presidencia tiene autoridad EXCLUSIVA de orden público dentro del local electoral (y alrededores).',
        'No admitas consultas ajenas al ejercicio personal del voto ni de personas que no sean interventores/apoderados (el electorado puede dirigir consultas a la JEZ).',
        'Las reclamaciones válidas se resuelven por mayoría de los miembros de la Mesa y se recogen en el Acta de Sesión.',
        'Si alguien insiste, entorpece el acceso, hace propaganda o altera el orden: invítale primero a deponer su actitud; si continúa, requiere a los Agentes de la Autoridad para que abandone el local y anota el incidente con su nombre y apellidos en el Acta de Sesión.'
      ],
      officialRef: 'Manual Oficial, págs. 20-21 y 25-26 · Lectura Fácil, págs. 60 y 67'
    },
    {
      id: 'inc-escrutinio',
      stage: 'escrutinio',
      stageLabel: 'Durante el escrutinio',
      urgency: 'alta',
      title: 'Protestas del público, dudas sobre papeletas o perturbación del recuento',
      quickAction: 'El público NO puede reclamar ni protestar: ordena expulsión inmediata si entorpece. Notarios, candidatos y representantes SÍ pueden pedir ver una papeleta.',
      steps: [
        'El escrutinio es público y no puede suspenderse hasta contar todos los votos.',
        'Quienes asisten como público NO pueden formular reclamación ni protesta. Si alguien perturba o entorpece, la Presidencia ordenará su expulsión inmediata (con apoyo policial si hace falta).',
        'Si un notario/a, candidato/a o representante de candidatura tiene dudas sobre el contenido de una papeleta, SÍ puede pedirla para examinarla ante la Mesa.',
        'Cualquier protesta formal de interventores/apoderados al final del recuento se resuelve por mayoría de la Mesa; si una papeleta es objeto de reclamación, NO se destruye (se firma por los 3 miembros y va al Sobre nº 1).'
      ],
      officialRef: 'Manual Oficial, págs. 13 y 26 · Lectura Fácil, págs. 42 y 68'
    }
  ],

  /* ========================================================================
     5. ACCESIBILIDAD Y ORDEN PÚBLICO
     ======================================================================== */
  accessibility: {
    generalRules: [
      'Trata a la persona con respeto y naturalidad (como a cualquier otra persona).',
      'No presupongas que necesita ayuda: pregunta siempre antes de prestar apoyo.',
      'Dirígete SIEMPRE a la persona con discapacidad, nunca solo a su acompañante o intérprete.',
      'Respeta su autonomía, sus decisiones y el secreto del voto.',
      'Puede ir acompañada de una persona de su elección si lo desea (por ejemplo si no sabe leer o necesita ayuda física para elegir/entregar el sobre).',
      'Ninguna discapacidad puede ser motivo para impedir el derecho al voto.'
    ],
    profiles: [
      {
        id: 'acc-visual',
        title: 'Persona ciega o con discapacidad visual (+ Kit Braille)',
        tips: [
          'Dirígete directamente a ella. No la agarres ni la empujes; pregúntale antes y, si pide acompañamiento, ofrécele tu brazo.',
          'Si lleva perro guía o perro de asistencia, debe permanecer junto a ella en todo momento.',
          'Protocolo Voto Accesible (Braille): 1) Comprueba su DNI en el listado Braille de la Mesa; 2) Entrégale su kit; 3) Facilítale el acceso al espacio habilitado (mesa y silla); 4) Cuando tenga el voto listo, vuelve a la Mesa y vota como el resto.',
          'Puede llevarse el kit fuera del local y volver más tarde, o ser asistida por alguien de su confianza. Tras votar, es recomendable que se lleve el resto de documentación del kit para garantizar el secreto.'
        ]
      },
      {
        id: 'acc-sorda-signos',
        title: 'Persona sorda usuaria de lengua de signos',
        tips: [
          'Llama su atención antes de hablar (p. ej., moviendo la mano). Sitúate frente a ella con contacto visual.',
          'Si acude con intérprete de lengua de signos, habla siempre mirando a la persona sorda, no al intérprete.',
          'Usa frases breves y claras; muestra visualmente los pasos (señala la urna) o usa notas escritas / transcripción móvil si es necesario.',
          'Comprueba que ha identificado correctamente su Mesa, su turno y cómo introducir el sobre.'
        ]
      },
      {
        id: 'acc-sorda-oral',
        title: 'Persona sorda que se comunica en lengua oral',
        tips: [
          'Habla de frente y vocaliza con normalidad. NO grites ni hables exageradamente despacio.',
          'No te tapes la boca ni gires la cabeza mientras hablas para facilitar la lectura labial.',
          'Si no ha entendido algo, repítelo con palabras más sencillas o escríbelo si hace falta.'
        ]
      },
      {
        id: 'acc-sordociega',
        title: 'Persona sordociega',
        tips: [
          'Pregunta cómo prefiere comunicarse o recibir apoyo. Puede ir con una persona guía-intérprete.',
          'Dirígete siempre a la persona sordociega.',
          'Facilita los apoyos para orientarse y asegúrate de que localiza la Mesa, el espacio para preparar el voto y la urna.',
          'Dale todo el tiempo necesario sin prisas.'
        ]
      },
      {
        id: 'acc-intelectual',
        title: 'Persona con discapacidad intelectual o dificultades de comprensión',
        tips: [
          'Dirígete directamente a ella. Trátala como a una persona adulta, nunca la infantilices ni hables solo con su acompañante.',
          'Usa frases cortas y sencillas. Explica los pasos uno a uno: 1) documento, 2) preparar voto, 3) entregar sobre, 4) introducir en urna.',
          'Da tiempo suficiente para procesar y responder, y comprueba que ha comprendido. Respeta siempre su decisión.'
        ]
      },
      {
        id: 'acc-fisica',
        title: 'Persona con discapacidad física o movilidad reducida',
        tips: [
          'Pregunta si necesita ayuda antes de intervenir.',
          'Asegúrate de que no haya obstáculos (sillas, cables) en el acceso a la Mesa y las urnas.',
          'NO toques ni manipules su silla de ruedas, muletas o productos de apoyo sin su permiso.',
          'Facilita los ajustes necesarios para que pueda identificarse, preparar el voto e introducir el sobre con autonomía.'
        ]
      }
    ]
  },

  publicOrder: {
    allowedEntries: [
      'Votantes y personas que deban prestarles asistencia si lo necesitan.',
      'Representantes de las candidaturas.',
      'Candidatos y candidatas.',
      'Interventores e interventoras, apoderados y apoderadas.',
      'Notarios y notarias.',
      'Agentes de la Autoridad requeridos por la Presidencia.',
      'Personas integrantes de las Juntas Electorales.',
      'Jueces y Juezas de Instrucción (y personas que actúen por delegación).',
      'Representantes de la Administración.'
    ],
    rules: [
      'Cualquier otra persona necesita autorización expresa de la Presidencia para permanecer en el local.',
      'La entrada debe estar siempre libre y accesible; no permitir grupos que entorpezcan el paso ni coacciones en las inmediaciones.',
      'Nadie puede entrar con armas o instrumentos que puedan usarse como tales (salvo fuerzas de seguridad requeridas por Presidencia).',
      'Prohibida toda propaganda electoral dentro del local y en sus inmediaciones (Art. 93 LOREG).',
      'Medios de comunicación acreditados: pueden hacer tomas generales (sin enfocar de forma no accesoria a votantes particulares, salvo cargos públicos). Entrevistas SIEMPRE FUERA del colegio electoral.'
    ],
    rolesComparison: [
      { aspect: 'Dónde actúan', interventor: 'Solo en la Mesa concreta donde están acreditados (máx. 2 por candidatura).', apoderado: 'Libre acceso a todos los locales y Mesas electorales.' },
      { aspect: 'Participación en la Mesa', interventor: 'Asisten a la Mesa con voz pero sin voto. Pueden sustituirse entre los 2 de su partido.', apoderado: 'Examinan votación/escrutinio. Si no hay interventor de su partido, actúan como tales (voz sin voto).' },
      { aspect: 'Voto en esta Mesa', interventor: 'SÍ votan al cierre (20:00) si están censados en la misma provincia (o misma isla).', apoderado: 'NO votan en la Mesa salvo que figuren en el censo de esta Mesa.' },
      { aspect: 'Acreditación', interventor: 'Credencial comparada con copias de la Mesa entre 08:00 y 08:30.', apoderado: 'Exhiben credencial y Documento de Identidad.' },
      { aspect: 'Vestimenta y emblemas', interventor: 'Emblema/pegatina discreta SÍ. Uniformes o ropa con símbolos partidistas NO (Acuerdos JEC 2016/2017).', apoderado: 'Igual: identificación discreta SÍ; uniformes o indumentaria partidista NO.' }
    ]
  },

  /* ========================================================================
     6. GUÍA VISUAL DE DOCUMENTOS CONFUSOS Y GLOSARIO LECTURA FÁCIL
     ======================================================================== */
  documentsGuide: [
    {
      id: 'doc-tarjeta',
      name: 'Tarjeta Censal (INE)',
      verdict: 'NO permite votar por sí sola',
      tone: 'danger',
      whatIsIt: 'Postal informativa que reciben todos los electores en su domicilio indicando local y Mesa.',
      action: 'Si la persona NO está en la Lista del Censo de la Mesa, esta tarjeta NO le da derecho a votar. No confundir con la Certificación de Alta.'
    },
    {
      id: 'doc-alta',
      name: 'Certificación Censal Específica de ALTA (CCE A-1)',
      verdict: 'SÍ permite votar · Suma en Actas · Va al Sobre 1',
      tone: 'ok',
      whatIsIt: 'Documento expedido por la Delegación Provincial de la Oficina del Censo Electoral (vale original o fax recibido vía Ayuntamiento) para alguien omitido indebidamente del censo.',
      action: 'Deja votar, anótalo en Lista Numerada, quédate el documento para el Sobre nº 1 y súmalo en el epígrafe 2 ("De alta en el censo electoral") del Acta de Escrutinio y Acta de Sesión.'
    },
    {
      id: 'doc-correccion',
      name: 'Certificación Censal de CORRECCIÓN DE ERRORES',
      verdict: 'SÍ identifica al votante · NO suma elector · Va al Sobre 1',
      tone: 'info',
      whatIsIt: 'Corrige apellido, DNI o dirección errónea de una persona que ya figura en el censo.',
      action: 'Permite votar identificándola en el censo, se guarda en Sobre nº 1 y se anota en el epígrafe 3 ("De corrección de errores materiales") del Acta de Sesión. NO modifica el Total Electores.'
    },
    {
      id: 'doc-inscripcion',
      name: 'Certificado de Inscripción en el Censo (Mod. 6.2-1)',
      verdict: 'SOLO válido dentro del sobre de Voto por Correo',
      tone: 'warn',
      whatIsIt: 'Certificado que acompaña a cada voto por correo dentro del sobre grande enviado a la Presidencia.',
      action: 'NO sirve para votar presencialmente (quien pidió voto por correo no vota en persona). A las 20:00, si falta este certificado dentro de un sobre de correo, el sobre entero se destruye.'
    },
    {
      id: 'doc-certificado-m3',
      name: 'Certificado de Votación y Asistencia (Modelo M.3)',
      verdict: 'Para entregar a quien lo solicite',
      tone: 'info',
      whatIsIt: 'Impreso con 4 casillas (acudió a votar / no se permitió votar por motivo / formó parte de la Mesa / acudió como suplente sin incorporarse).',
      action: 'Marca con X la casilla que proceda, tacha lo que no proceda y firma como Presidencia o Vocalía. Obligatorio darlo a suplentes que se marchan.'
    },
    {
      id: 'doc-recibos-m2',
      name: 'Recibos de Entrega de Sobres (Modelo M.2)',
      verdict: 'Justificante final de fin de funciones',
      tone: 'ok',
      whatIsIt: 'Impreso doble: parte superior para entrega de Sobres 1 y 2 al Juez/a; parte inferior para entrega del Sobre 3 al empleado/a de Correos.',
      action: 'Tacha con una raya el recibo que no uses en cada ejemplar y asegúrate de que firme el Juez/a o el empleado/a de Correos.'
    }
  ],

  glossary: [
    { term: 'Acta de constitución de la mesa', def: 'Documento único (autocopiativo) que firman por la mañana Presidencia, Vocales e Interventores para formalizar la Mesa. Incluye obligatoriamente los nombres de los suplentes que no entraron.' },
    { term: 'Acta de escrutinio', def: 'Documento (uno para Congreso y otro para Senado) donde se escriben los resultados de la Mesa. El original se cuelga en la entrada del colegio y la 1ª copia se da al Representante de la Administración.' },
    { term: 'Acta de sesión', def: 'Documento (uno para Congreso y otro para Senado) que recoge los resultados de votos, las reclamaciones y resoluciones, los votos particulares y todos los incidentes del día.' },
    { term: 'Acreditación / Credencial', def: 'Documento oficial del partido o Junta Electoral que identifica a un interventor/a o apoderado/a y la formación política a la que representa.' },
    { term: 'Apéndices del censo', def: 'Hojas adicionales junto a la lista del censo con cambios de última hora: altas, bajas o votantes por correo que no llevan la "C" en la lista principal.' },
    { term: 'Aplicación MiDNI', def: 'Aplicación oficial de Policía Nacional para llevar el DNI en el móvil. Para votar, el elector debe abrirla delante de la Mesa y mostrar el código QR temporal en directo para leerlo con el móvil verificador de la Mesa.' },
    { term: 'Apoderados o apoderadas', def: 'Representantes de un partido político con acceso libre a todos los colegios y Mesas para vigilar la votación y el escrutinio. No votan en la Mesa si no están en su censo.' },
    { term: 'Cabina de votación', def: 'Espacio privado cerca de la Mesa donde cualquier votante puede preparar su sobre con papeletas de todos los partidos.' },
    { term: 'Certificado de alta en el censo', def: 'Documento oficial de la Oficina del Censo Electoral (original o fax vía Ayuntamiento) que permite votar a alguien no incluido en la lista del censo. Va al Sobre 1 y suma en actas.' },
    { term: 'Certificado de inscripción en el censo', def: 'Documento que viene dentro del sobre grande de cada voto por correo. No es lo mismo que el certificado de alta y solo sirve para el voto por correo.' },
    { term: 'Interventores o interventoras', def: 'Representantes de un partido acreditados ante una Mesa concreta (máx. 2 por partido). Participan con voz pero sin voto, firman actas y votan al cierre en esta Mesa si están censados en la misma provincia (o misma isla).' },
    { term: 'Junta Electoral de Zona (JEZ)', def: 'Autoridad electoral que supervisa el correcto funcionamiento de los colegios de la zona y resuelve incidencias urgentes (falta de miembros, papeletas, material o kits Braille).' },
    { term: 'Lista del callejero', def: 'Listado de calles y rango alfabético del primer apellido que corresponde a la Mesa. Debe exponerse a la vista del público.' },
    { term: 'Lista numerada de votantes', def: 'Impreso oficial (M-1a / M-1b) donde se apunta por orden el nombre, apellidos y número de censo de cada persona que vota. Se firma al margen de cada hoja y al final.' },
    { term: 'Oficina de Justicia en el municipio', def: 'Oficina en pueblos sin Tribunal de Instancia donde trabaja el juez o jueza de paz (antes llamada Juzgado de Paz). Recibe los Sobres 1 y 2.' },
    { term: 'Orden público', def: 'Conjunto de normas dentro y en los alrededores del colegio electoral para garantizar la libertad de voto. La autoridad exclusiva dentro del local corresponde a la Presidencia.' },
    { term: 'Plantilla auxiliar', def: 'Documento impreso que facilita el recuento de marcas de candidatos en las papeletas sepia del Senado.' },
    { term: 'Representante de la Administración', def: 'Persona presente en el colegio desde primera hora que ayuda a la Mesa, facilita el teléfono de la JEZ y recoge la 1ª copia del Acta de Escrutinio para difundir los resultados provisionales.' },
    { term: 'Sentencia judicial', def: 'Resolución de un juez o jueza que reconoce el derecho de una persona a votar en la Mesa aunque no aparezca en el censo. Va al Sobre 1 y suma en actas.' },
    { term: 'Suplente', def: 'Persona elegida por sorteo que acude a las 08:00 por si falta algún titular. Si no es necesaria, consta en el Acta de Constitución, recibe justificante M.3 y puede marcharse.' },
    { term: 'Tarjeta censal', def: 'Tarjeta informativa enviada por correo a cada elector indicando su colegio y Mesa. NO da derecho a votar si no figura en el censo.' },
    { term: 'Tribunal de Instancia', def: 'Sede judicial donde trabajan los jueces y juezas (antes llamado Juzgado). Allí entrega Presidencia los Sobres 1 y 2 al finalizar la jornada.' },
    { term: 'Voto accesible (Braille)', def: 'Sistema oficial para personas ciegas o con discapacidad visual grave que solicitaron kit en Braille. Se recoge en la Mesa si figuran en el listado de DNI.' }
  ]
};
