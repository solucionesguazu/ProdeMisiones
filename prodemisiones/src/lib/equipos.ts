export interface InfoEquipo {
  sigla: string;
  escudo: string | null;
}

const CATALOGO_EQUIPOS: Record<string, InfoEquipo> = {
  // Fútbol Argentino
  "ALDOSIVI": { sigla: "ALD", escudo: "/escudos/aldosivi.png" },
  "ARGENTINOS": { sigla: "ARG", escudo: "/escudos/argentinos juniors.png" },
  "ARGENTINOS JUNIORS": { sigla: "ARG", escudo: "/escudos/argentinos juniors.png" },
  "ATLETICO TUCUMAN": { sigla: "ATU", escudo: "/escudos/atletico tucuman.png" },
  "ATL TUCUMAN": { sigla: "ATU", escudo: "/escudos/atletico tucuman.png" },
  "BANFIELD": { sigla: "BAN", escudo: "/escudos/banfield.png" },
  "BARRACAS": { sigla: "BAR", escudo: "/escudos/barracas central.png" },
  "BARRACAS CENTRAL": { sigla: "BAR", escudo: "/escudos/barracas central.png" },
  "BELGRANO": { sigla: "BEL", escudo: "/escudos/belgrano.png" },
  "BELGRANO DE CORDOBA": { sigla: "BEL", escudo: "/escudos/belgrano.png" },
  "BOCA": { sigla: "BOC", escudo: "/escudos/boca juniors.png" },
  "BOCA JUNIORS": { sigla: "BOC", escudo: "/escudos/boca juniors.png" },
  "CENTRAL CORDOBA": { sigla: "CCO", escudo: "/escudos/central cordoba.png" },
  "DEFENSA": { sigla: "DYJ", escudo: "/escudos/defenza y justicia.png" },
  "DEFENSA Y JUSTICIA": { sigla: "DYJ", escudo: "/escudos/defenza y justicia.png" },
  "DEFENZA Y JUSTICIA": { sigla: "DYJ", escudo: "/escudos/defenza y justicia.png" },
  "ESTUDIANTES": { sigla: "EST", escudo: "/escudos/estudiante de la plata.png" },
  "ESTUDIANTES LP": { sigla: "EST", escudo: "/escudos/estudiante de la plata.png" },
  "ESTUDIANTES DE LA PLATA": { sigla: "EST", escudo: "/escudos/estudiante de la plata.png" },
  "ESTUDIANTE DE LA PLATA": { sigla: "EST", escudo: "/escudos/estudiante de la plata.png" },
  "ESTUDIANTES RC": { sigla: "ERC", escudo: "/escudos/estudiantes de rio cuarto.png" },
  "ESTUDIANTES RIO CUARTO": { sigla: "ERC", escudo: "/escudos/estudiantes de rio cuarto.png" },
  "ESTUDIANTES DE RIO CUARTO": { sigla: "ERC", escudo: "/escudos/estudiantes de rio cuarto.png" },
  "GIMNASIA": { sigla: "GELP", escudo: "/escudos/gimnasia de la plata.png" },
  "GIMNASIA LP": { sigla: "GELP", escudo: "/escudos/gimnasia de la plata.png" },
  "GIMNASIA DE LA PLATA": { sigla: "GELP", escudo: "/escudos/gimnasia de la plata.png" },
  "GIMNASIA DE CORDOBA": { sigla: "GCO", escudo: "/escudos/gimnasia de cordoba.png" },
  "GIMNASIA CORDOBA": { sigla: "GCO", escudo: "/escudos/gimnasia de cordoba.png" },
  "HURACAN": { sigla: "HUR", escudo: "/escudos/huracan.png" },
  "INDEPENDIENTE": { sigla: "IND", escudo: "/escudos/independiente.png" },
  "INDEPENDIENTE RIVADAVIA": { sigla: "IRV", escudo: "/escudos/independiente rivadavia.png" },
  "IND RIVADAVIA": { sigla: "IRV", escudo: "/escudos/independiente rivadavia.png" },
  "INSTITUTO": { sigla: "INS", escudo: "/escudos/instituto.png" },
  "INSTITUTO DE CORDOBA": { sigla: "INS", escudo: "/escudos/instituto.png" },
  "LANUS": { sigla: "LAN", escudo: "/escudos/lanus.png" },
  "NEWELLS": { sigla: "NOB", escudo: "/escudos/newlls.png" },
  "NEWELL'S": { sigla: "NOB", escudo: "/escudos/newlls.png" },
  "NEWELLS OLD BOYS": { sigla: "NOB", escudo: "/escudos/newlls.png" },
  "PLATENSE": { sigla: "PLA", escudo: "/escudos/platense.png" },
  "RACING": { sigla: "RAC", escudo: "/escudos/racing.png" },
  "RACING CLUB": { sigla: "RAC", escudo: "/escudos/racing.png" },
  "RIESTRA": { sigla: "RIE", escudo: "/escudos/riestra.png" },
  "DEPORTIVO RIESTRA": { sigla: "RIE", escudo: "/escudos/riestra.png" },
  "RIVER": { sigla: "RIV", escudo: "/escudos/river plate.png" },
  "RIVER PLATE": { sigla: "RIV", escudo: "/escudos/river plate.png" },
  "ROSARIO CENTRAL": { sigla: "CEN", escudo: "/escudos/rosario central.png" },
  "CENTRAL": { sigla: "CEN", escudo: "/escudos/rosario central.png" },
  "SAN LORENZO": { sigla: "SLO", escudo: "/escudos/san lorenzo.png" },
  "SARMIENTO": { sigla: "SAR", escudo: "/escudos/sarmiento.png" },
  "TALLERES": { sigla: "TAL", escudo: "/escudos/talleres de cordoba.png" },
  "TALLERES DE CORDOBA": { sigla: "TAL", escudo: "/escudos/talleres de cordoba.png" },
  "TIGRE": { sigla: "TIG", escudo: "/escudos/tigre.png" },
  "UNION": { sigla: "UNI", escudo: "/escudos/union santa fe.png" },
  "UNION SANTA FE": { sigla: "UNI", escudo: "/escudos/union santa fe.png" },
  "UNION DE SANTA FE": { sigla: "UNI", escudo: "/escudos/union santa fe.png" },
  "VELEZ": { sigla: "VEL", escudo: "/escudos/velez.png" },
  "VELEZ SARSFIELD": { sigla: "VEL", escudo: "/escudos/velez.png" },

  // Internacionales cargados en tu carpeta
  "ARSENAL": { sigla: "ARS", escudo: "/escudos/arsenal.png" },
  "ATHLETIC CLUB": { sigla: "ATH", escudo: "/escudos/athletic club.png" },
  "ATHLETIC BILBAO": { sigla: "ATH", escudo: "/escudos/athletic club.png" },
  "CHELSEA": { sigla: "CHE", escudo: "/escudos/chelsea.png" },
  "LIVERPOOL": { sigla: "LIV", escudo: "/escudos/liverpool.png" },
  "REAL MADRID": { sigla: "RMA", escudo: "/escudos/real madrid.png" },
  "TOTTENHAM": { sigla: "TOT", escudo: "/escudos/tottenhan.png" },
  "TOTTENHAN": { sigla: "TOT", escudo: "/escudos/tottenhan.png" },
};

export const LISTA_EQUIPOS_SUGERIDOS = [
  "ALDOSIVI",
  "ARGENTINOS JUNIORS",
  "ARSENAL",
  "ATHLETIC CLUB",
  "ATLETICO TUCUMAN",
  "BANFIELD",
  "BARRACAS CENTRAL",
  "BELGRANO",
  "BOCA JUNIORS",
  "CENTRAL CORDOBA",
  "CHELSEA",
  "DEFENSA Y JUSTICIA",
  "DEPORTIVO RIESTRA",
  "ESTUDIANTES DE LA PLATA",
  "ESTUDIANTES DE RIO CUARTO",
  "GIMNASIA DE CORDOBA",
  "GIMNASIA DE LA PLATA",
  "HURACAN",
  "INDEPENDIENTE",
  "INDEPENDIENTE RIVADAVIA",
  "INSTITUTO",
  "LANUS",
  "LIVERPOOL",
  "NEWELL'S",
  "PLATENSE",
  "RACING CLUB",
  "REAL MADRID",
  "RIVER PLATE",
  "ROSARIO CENTRAL",
  "SAN LORENZO",
  "SARMIENTO",
  "TALLERES DE CORDOBA",
  "TIGRE",
  "TOTTENHAM",
  "UNION SANTA FE",
  "VELEZ SARSFIELD",
];

function normalizarNombre(nombre: string): string {
  return nombre
    .toUpperCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function obtenerInfoEquipo(nombreEquipo: string): InfoEquipo {
  if (!nombreEquipo) {
    return { sigla: "---", escudo: null };
  }

  const normalizado = normalizarNombre(nombreEquipo);
  if (CATALOGO_EQUIPOS[normalizado]) {
    return CATALOGO_EQUIPOS[normalizado];
  }

  const siglaGenerada =
    normalizado.replace(/[^A-Z0-9]/g, "").slice(0, 3) || "EQP";
  return { sigla: siglaGenerada, escudo: null };
}