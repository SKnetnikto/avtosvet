export const CAR_MAKES = {
  "Lada (ВАЗ)": ["Granta", "Vesta", "Largus", "Kalina", "Priora", "Samara (2108-2115)", "Niva Legend", "Niva Travel", "XRAY"],
  "УАЗ": ["Patriot", "Hunter", "Буханка (452)", "Профи"],
  "ГАЗ": ["Волга (31105)", "Соболь", "Газель Next", "Газель Business"],
  "Kia": ["Rio", "Ceed", "Sportage", "Sorento", "Hyundai-родственные модели", "Picanto", "Stinger"],
  "Hyundai": ["Solaris", "Creta", "Tucson", "Elantra", "i30", "Santa Fe", "Porter"],
  "Toyota": ["Camry", "Corolla", "RAV4", "Land Cruiser 200", "Land Cruiser Prado", "Avalon", "Highlander"],
  "Volkswagen": ["Polo", "Passat", "Tiguan", "Golf", "Jetta", "Touareg", "Caddy"],
  "Skoda": ["Octavia", "Rapid", "Superb", "Kodiaq", "Fabia", "Yeti"],
  "Nissan": ["Almera", "Qashqai", "X-Trail", "Juke", "Terrano", "Murano", "Patrol"],
  "Mitsubishi": ["Lancer", "Outlander", "Pajero", "ASX", "Pajero Sport"],
  "Renault": ["Logan", "Sandero", "Duster", "Captur", "Kangoo", "Megane", "Fluence"],
  "Ford": ["Focus", "Fiesta", "Mondeo", "Kuga", "Explorer", "Transit", "EcoSport"],
  "Chevrolet": ["Niva", "Lacetti", "Cruze", "Aveo", "Cobalt", "Captiva", "Trailblazer"],
  "Daewoo": ["Nexia", "Matiz", "Gentra"],
  "Haval": ["Jolion", "F7", "F7x", "Dargo", "H9"],
  "Geely": ["Coolray", "Atlas", "Atlas Pro", "Emgrand", "Tugella"],
  "Chery": ["Tiggo 4", "Tiggo 7 Pro", "Tiggo 8 Pro", "Arrizo 5"],
  "Suzuki": ["Grand Vitara", "SX4", "Swift", "Jimny"],
  "Mazda": ["3", "6", "CX-5", "CX-9", "CX-30"],
  "Honda": ["Civic", "CR-V", "Accord", "HR-V", "Fit"],
  "Opel": ["Astra", "Vectra", "Mokka", "Zafira", "Insignia", "Antara"],
  "Peugeot": ["206", "308", "408", "3008", "Partner", "Boxer"],
  
  "Другая марка": []
};

export const DEVICE_TYPES = [
  "Фара ближнего/дальнего света",
  "Противотуманная фара (передняя)",
  "Противотуманный фонарь (задний)",
  "Стоп-сигнал",
  "Лампа заднего хода",
  "Указатель поворота (передний)",
  "Указатель поворота (задний)",
  "Боковой повторитель поворота",
  "Габаритные огни (передние)",
  "Габаритные огни (задние)",
  "Подсветка номерного знака",
  "Лампа освещения салона",
  "Лампа освещения багажника",
  "Лампа подкапотного пространства",
  "Дневные ходовые огни (ДХО)"
];

export const CURRENT_YEAR = new Date().getFullYear();

export const YEARS = Array.from({ length: CURRENT_YEAR - 1989 }, (_, i) => CURRENT_YEAR - i);
