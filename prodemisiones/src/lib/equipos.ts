export interface InfoEquipo {
  sigla: string;
  escudo: string | null;
}

const CATALOGO_EQUIPOS: Record<string, InfoEquipo> = {
  // Fútbol Argentino (nombres, variantes y siglas)
  "ALD": { sigla: "ALD", escudo: "/escudos/aldosivi.png" },
  "ALDOSIVI": { sigla: "ALD", escudo: "/escudos/aldosivi.png" },

  "ARG": { sigla: "ARG", escudo: "/escudos/argentinos juniors.png" },
  "ARGENTINOS": { sigla: "ARG", escudo: "/escudos/argentinos juniors.png" },
  "ARGENTINOS JUNIORS": { sigla: "ARG", escudo: "/escudos/argentinos juniors.png" },

  "ATU": { sigla: "ATU", escudo: "/escudos/atletico tucuman.png" },
  "ATLETICO TUCUMAN": { sigla: "ATU", escudo: "/escudos/atletico tucuman.png" },
  "ATL TUCUMAN": { sigla: "ATU", escudo: "/escudos/atletico tucuman.png" },

  "BAN": { sigla: "BAN", escudo: "/escudos/banfield.png" },
  "BANFIELD": { sigla: "BAN", escudo: "/escudos/banfield.png" },

  "BAR": { sigla: "BAR", escudo: "/escudos/barracas central.png" },
  "BARRACAS": { sigla: "BAR", escudo: "/escudos/barracas central.png" },
  "BARRACAS CENTRAL": { sigla: "BAR", escudo: "/escudos/barracas central.png" },

  "BEL": { sigla: "BEL", escudo: "/escudos/belgrano.png" },
  "BELGRANO": { sigla: "BEL", escudo: "/escudos/belgrano.png" },
  "BELGRANO DE CORDOBA": { sigla: "BEL", escudo: "/escudos/belgrano.png" },

  "BOC": { sigla: "BOC", escudo: "/escudos/boca juniors.png" },
  "BOCA": { sigla: "BOC", escudo: "/escudos/boca juniors.png" },
  "BOCA JUNIORS": { sigla: "BOC", escudo: "/escudos/boca juniors.png" },

  "CCO": { sigla: "CCO", escudo: "/escudos/central cordoba.png" },
  "CENTRAL CORDOBA": { sigla: "CCO", escudo: "/escudos/central cordoba.png" },

  "DYJ": { sigla: "DYJ", escudo: "/escudos/defenza y justicia.png" },
  "DEF": { sigla: "DYJ", escudo: "/escudos/defenza y justicia.png" },
  "DEFENSA": { sigla: "DYJ", escudo: "/escudos/defenza y justicia.png" },
  "DEFENSA Y JUSTICIA": { sigla: "DYJ", escudo: "/escudos/defenza y justicia.png" },
  "DEFENZA Y JUSTICIA": { sigla: "DYJ", escudo: "/escudos/defenza y justicia.png" },

  "EST": { sigla: "EST", escudo: "/escudos/estudiante de la plata.png" },
  "ESTUDIANTES": { sigla: "EST", escudo: "/escudos/estudiante de la plata.png" },
  "ESTUDIANTES LP": { sigla: "EST", escudo: "/escudos/estudiante de la plata.png" },
  "ESTUDIANTES DE LA PLATA": { sigla: "EST", escudo: "/escudos/estudiante de la plata.png" },
  "ESTUDIANTE DE LA PLATA": { sigla: "EST", escudo: "/escudos/estudiante de la plata.png" },

  "ERC": { sigla: "ERC", escudo: "/escudos/estudiantes de rio cuarto.png" },
  "ESTUDIANTES RC": { sigla: "ERC", escudo: "/escudos/estudiantes de rio cuarto.png" },
  "ESTUDIANTES RIO CUARTO": { sigla: "ERC", escudo: "/escudos/estudiantes de rio cuarto.png" },
  "ESTUDIANTES DE RIO CUARTO": { sigla: "ERC", escudo: "/escudos/estudiantes de rio cuarto.png" },

  "GELP": { sigla: "GELP", escudo: "/escudos/gimnasia de la plata.png" },
  "GIM": { sigla: "GELP", escudo: "/escudos/gimnasia de la plata.png" },
  "GIMNASIA": { sigla: "GELP", escudo: "/escudos/gimnasia de la plata.png" },
  "GIMNASIA LP": { sigla: "GELP", escudo: "/escudos/gimnasia de la plata.png" },
  "GIMNASIA DE LA PLATA": { sigla: "GELP", escudo: "/escudos/gimnasia de la plata.png" },

  "GCO": { sigla: "GCO", escudo: "/escudos/gimnasia de cordoba.png" },
  "GIMNASIA CORDOBA": { sigla: "GCO", escudo: "/escudos/gimnasia de cordoba.png" },
  "GIMNASIA DE CORDOBA": { sigla: "GCO", escudo: "/escudos/gimnasia de cordoba.png" },

  "HUR": { sigla: "HUR", escudo: "/escudos/huracan.png" },
  "HURACAN": { sigla: "HUR", escudo: "/escudos/huracan.png" },

  "IND": { sigla: "IND", escudo: "/escudos/independiente.png" },
  "INDEPENDIENTE": { sigla: "IND", escudo: "/escudos/independiente.png" },

  "IRV": { sigla: "IRV", escudo: "/escudos/independiente rivadavia.png" },
  "IND RIVADAVIA": { sigla: "IRV", escudo: "/escudos/independiente rivadavia.png" },
  "INDEPENDIENTE RIVADAVIA": { sigla: "IRV", escudo: "/escudos/independiente rivadavia.png" },

  "INS": { sigla: "INS", escudo: "/escudos/instituto.png" },
  "INSTITUTO": { sigla: "INS", escudo: "/escudos/instituto.png" },
  "INSTITUTO DE CORDOBA": { sigla: "INS", escudo: "/escudos/instituto.png" },

  "LAN": { sigla: "LAN", escudo: "/escudos/lanus.png" },
  "LANUS": { sigla: "LAN", escudo: "/escudos/lanus.png" },

  "NOB": { sigla: "NOB", escudo: "/escudos/newlls.png" },
  "NEW": { sigla: "NOB", escudo: "/escudos/newlls.png" },
  "NEWELLS": { sigla: "NOB", escudo: "/escudos/newlls.png" },
  "NEWELL'S": { sigla: "NOB", escudo: "/escudos/newlls.png" },
  "NEWELLS OLD BOYS": { sigla: "NOB", escudo: "/escudos/newlls.png" },

  "PLA": { sigla: "PLA", escudo: "/escudos/platense.png" },
  "PLATENSE": { sigla: "PLA", escudo: "/escudos/platense.png" },

  "RAC": { sigla: "RAC", escudo: "/escudos/racing.png" },
  "RACING": { sigla: "RAC", escudo: "/escudos/racing.png" },
  "RACING CLUB": { sigla: "RAC", escudo: "/escudos/racing.png" },

  "RIE": { sigla: "RIE", escudo: "/escudos/riestra.png" },
  "RIESTRA": { sigla: "RIE", escudo: "/escudos/riestra.png" },
  "DEPORTIVO RIESTRA": { sigla: "RIE", escudo: "/escudos/riestra.png" },

  "RIV": { sigla: "RIV", escudo: "/escudos/river plate.png" },
  "RIVER": { sigla: "RIV", escudo: "/escudos/river plate.png" },
  "RIVER PLATE": { sigla: "RIV", escudo: "/escudos/river plate.png" },

  "CEN": { sigla: "CEN", escudo: "/escudos/rosario central.png" },
  "ROS": { sigla: "CEN", escudo: "/escudos/rosario central.png" },
  "CENTRAL": { sigla: "CEN", escudo: "/escudos/rosario central.png" },
  "ROSARIO CENTRAL": { sigla: "CEN", escudo: "/escudos/rosario central.png" },

  "SLO": { sigla: "SLO", escudo: "/escudos/san lorenzo.png" },
  "SAN LORENZO": { sigla: "SLO", escudo: "/escudos/san lorenzo.png" },

  "SAR": { sigla: "SAR", escudo: "/escudos/sarmiento.png" },
  "SARMIENTO": { sigla: "SAR", escudo: "/escudos/sarmiento.png" },

  "TAL": { sigla: "TAL", escudo: "/escudos/talleres de cordoba.png" },
  "TALLERES": { sigla: "TAL", escudo: "/escudos/talleres de cordoba.png" },
  "TALLERES DE CORDOBA": { sigla: "TAL", escudo: "/escudos/talleres de cordoba.png" },

  "TIG": { sigla: "TIG", escudo: "/escudos/tigre.png" },
  "TIGRE": { sigla: "TIG", escudo: "/escudos/tigre.png" },

  "UNI": { sigla: "UNI", escudo: "/escudos/union santa fe.png" },
  "UNION": { sigla: "UNI", escudo: "/escudos/union santa fe.png" },
  "UNION SANTA FE": { sigla: "UNI", escudo: "/escudos/union santa fe.png" },
  "UNION DE SANTA FE": { sigla: "UNI", escudo: "/escudos/union santa fe.png" },

  "VEL": { sigla: "VEL", escudo: "/escudos/velez.png" },
  "VELEZ": { sigla: "VEL", escudo: "/escudos/velez.png" },
  "VELEZ SARSFIELD": { sigla: "VEL", escudo: "/escudos/velez.png" },

  // Internacionales (nombres, variantes y siglas)
  "ARS": { sigla: "ARS", escudo: "/escudos/arsenal.png" },
  "ARSENAL": { sigla: "ARS", escudo: "/escudos/arsenal.png" },

  "ATL": { sigla: "ATL", escudo: "/escudos/athletic club.png" },
  "ATH": { sigla: "ATL", escudo: "/escudos/athletic club.png" },
  "ATHLETIC CLUB": { sigla: "ATL", escudo: "/escudos/athletic club.png" },
  "ATHLETIC BILBAO": { sigla: "ATL", escudo: "/escudos/athletic club.png" },

  "FCB": { sigla: "FCB", escudo: "/escudos/barcelona.png" },
  "BARCELONA": { sigla: "FCB", escudo: "/escudos/barcelona.png" },
  "FC BARCELONA": { sigla: "FCB", escudo: "/escudos/barcelona.png" },

  "BVB": { sigla: "BVB", escudo: "/escudos/borussia dortmund.png" },
  "DOR": { sigla: "BVB", escudo: "/escudos/borussia dortmund.png" },
  "DORTMUND": { sigla: "BVB", escudo: "/escudos/borussia dortmund.png" },
  "BORUSSIA DORTMUND": { sigla: "BVB", escudo: "/escudos/borussia dortmund.png" },

  "CHE": { sigla: "CHE", escudo: "/escudos/chelsea.png" },
  "CHELSEA": { sigla: "CHE", escudo: "/escudos/chelsea.png" },

  "FCA": { sigla: "FCA", escudo: "/escudos/fc augsburg.png" },
  "AUG": { sigla: "FCA", escudo: "/escudos/fc augsburg.png" },
  "AUGSBURG": { sigla: "FCA", escudo: "/escudos/fc augsburg.png" },
  "FC AUGSBURG": { sigla: "FCA", escudo: "/escudos/fc augsburg.png" },

  "LEE": { sigla: "LEE", escudo: "/escudos/leeds united.png" },
  "LUFC": { sigla: "LEE", escudo: "/escudos/leeds united.png" },
  "LEEDS": { sigla: "LEE", escudo: "/escudos/leeds united.png" },
  "LEEDS UNITED": { sigla: "LEE", escudo: "/escudos/leeds united.png" },

  "LIV": { sigla: "LIV", escudo: "/escudos/liverpool.png" },
  "LIVERPOOL": { sigla: "LIV", escudo: "/escudos/liverpool.png" },

  "MAL": { sigla: "MAL", escudo: "/escudos/malaga.png" },
  "MCF": { sigla: "MAL", escudo: "/escudos/malaga.png" },
  "MALAGA": { sigla: "MAL", escudo: "/escudos/malaga.png" },
  "MALAGA CF": { sigla: "MAL", escudo: "/escudos/malaga.png" },

  "MCI": { sigla: "MCI", escudo: "/escudos/manchester city.png" },
  "MCY": { sigla: "MCI", escudo: "/escudos/manchester city.png" },
  "MAN CITY": { sigla: "MCI", escudo: "/escudos/manchester city.png" },
  "MANCHESTER CITY": { sigla: "MCI", escudo: "/escudos/manchester city.png" },

  "REM": { sigla: "REM", escudo: "/escudos/real madrid.png" },
  "RMA": { sigla: "REM", escudo: "/escudos/real madrid.png" },
  "REAL MADRID": { sigla: "REM", escudo: "/escudos/real madrid.png" },

  "TOT": { sigla: "TOT", escudo: "/escudos/tottenhan.png" },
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
  "BARCELONA",
  "BARRACAS CENTRAL",
  "BELGRANO",
  "BOCA JUNIORS",
  "BORUSSIA DORTMUND",
  "CENTRAL CORDOBA",
  "CHELSEA",
  "DEFENSA Y JUSTICIA",
  "DEPORTIVO RIESTRA",
  "ESTUDIANTES DE LA PLATA",
  "ESTUDIANTES DE RIO CUARTO",
  "FC AUGSBURG",
  "GIMNASIA DE CORDOBA",
  "GIMNASIA DE LA PLATA",
  "HURACAN",
  "INDEPENDIENTE",
  "INDEPENDIENTE RIVADAVIA",
  "INSTITUTO",
  "LANUS",
  "LEEDS UNITED",
  "LIVERPOOL",
  "MALAGA",
  "MANCHESTER CITY",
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