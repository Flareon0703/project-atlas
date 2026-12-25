/** Data for the Atlas study tools: formula library, element explorer, UK timeline. */

export interface FormulaItem {
  name: string;
  expr: string;
  variables: string;
  group: string;
}

export const FORMULAS: FormulaItem[] = [
  { group: 'Algebra', name: 'Quadratic formula', expr: 'x = (−b ± √(b² − 4ac)) / 2a', variables: 'For ax² + bx + c = 0 with a ≠ 0.' },
  { group: 'Algebra', name: 'Difference of two squares', expr: 'a² − b² = (a + b)(a − b)', variables: 'Factorising identity.' },
  { group: 'Algebra', name: 'Straight line', expr: 'y = mx + c', variables: 'm = gradient, c = y-intercept.' },
  { group: 'Number', name: 'Compound interest', expr: 'A = P(1 + r/100)ⁿ', variables: 'P = principal, r = annual rate %, n = number of periods.' },
  { group: 'Number', name: 'Percentage change', expr: 'change % = (change ÷ original) × 100', variables: 'Original is the value before the change.' },
  { group: 'Geometry', name: 'Pythagoras’ theorem', expr: 'a² + b² = c²', variables: 'Right-angled triangle; c is the hypotenuse.' },
  { group: 'Geometry', name: 'Area of a circle', expr: 'A = πr²', variables: 'r = radius.' },
  { group: 'Geometry', name: 'Circumference of a circle', expr: 'C = 2πr', variables: 'r = radius, π ≈ 3.14159.' },
  { group: 'Geometry', name: 'Area of a triangle', expr: 'A = ½ × base × height', variables: 'Height is perpendicular to the base.' },
  { group: 'Geometry', name: 'Area of a trapezium', expr: 'A = ½(a + b)h', variables: 'a and b are parallel sides, h is the perpendicular height.' },
  { group: 'Geometry', name: 'Volume of a cuboid', expr: 'V = l × w × h', variables: 'length, width, height.' },
  { group: 'Geometry', name: 'Trigonometry (right-angled)', expr: 'sin θ = opp / hyp, cos θ = adj / hyp, tan θ = opp / adj', variables: 'opp = opposite, adj = adjacent, hyp = hypotenuse.' },
  { group: 'Data', name: 'Mean', expr: 'mean = Σx ÷ n', variables: 'Add all values, divide by how many there are.' },
  { group: 'Data', name: 'Probability of independent events', expr: 'P(A and B) = P(A) × P(B)', variables: 'Events that do not affect each other.' },
  { group: 'Data', name: 'Relative frequency', expr: 'relative frequency = frequency ÷ total trials', variables: 'An estimate of probability from experiments.' },
  { group: 'Physics', name: 'Speed', expr: 'speed = distance ÷ time', variables: 'm/s when distance is in metres and time in seconds.' },
  { group: 'Physics', name: 'Newton’s second law', expr: 'F = m a', variables: 'force (N) = mass (kg) × acceleration (m/s²).' },
  { group: 'Physics', name: 'Weight', expr: 'W = m g', variables: 'g ≈ 9.8 N/kg on Earth (10 N/kg is often used at GCSE).' },
  { group: 'Physics', name: 'Kinetic energy', expr: 'Eₖ = ½ m v²', variables: 'energy (J), mass (kg), speed (m/s).' },
  { group: 'Physics', name: 'Gravitational potential energy', expr: 'Eₚ = m g h', variables: 'height h in metres.' },
  { group: 'Physics', name: 'Wave equation', expr: 'v = f λ', variables: 'wave speed = frequency × wavelength.' },
  { group: 'Physics', name: 'Charge', expr: 'Q = I t', variables: 'charge (C) = current (A) × time (s).' },
  { group: 'Physics', name: 'Ohm’s law', expr: 'V = I R', variables: 'voltage (V) = current (A) × resistance (Ω).' },
  { group: 'Physics', name: 'Electrical power', expr: 'P = I V', variables: 'power (W) = current (A) × voltage (V).' },
  { group: 'Physics', name: 'Energy transferred', expr: 'E = P t', variables: 'energy (J) = power (W) × time (s).' },
  { group: 'Chemistry', name: 'Amount of substance', expr: 'n = m ÷ Mr', variables: 'moles n, mass m (g), relative formula mass Mr.' },
  { group: 'Chemistry', name: 'Concentration', expr: 'c = n ÷ V', variables: 'mol/dm³ when amount is in moles and volume in dm³.' },
  { group: 'Chemistry', name: 'Percentage yield', expr: 'yield % = (actual ÷ theoretical) × 100', variables: 'Both masses in the same unit.' },
];

export const FORMULA_GROUPS = ['Algebra', 'Number', 'Geometry', 'Data', 'Physics', 'Chemistry'];

export interface ElementInfo {
  z: number;
  symbol: string;
  name: string;
  group: number;
  period: number;
  mass: string;
  shells: number[];
  neutrons: number;
  fact: string;
}

export const ELEMENTS: ElementInfo[] = [
  { z: 1, symbol: 'H', name: 'Hydrogen', group: 1, period: 1, mass: '1', shells: [1], neutrons: 0, fact: 'The lightest element. Most hydrogen atoms have no neutrons.' },
  { z: 2, symbol: 'He', name: 'Helium', group: 0, period: 1, mass: '4', shells: [2], neutrons: 2, fact: 'A noble gas with a full outer shell of 2 electrons.' },
  { z: 3, symbol: 'Li', name: 'Lithium', group: 1, period: 2, mass: '7', shells: [2, 1], neutrons: 4, fact: 'An alkali metal with one outer electron.' },
  { z: 4, symbol: 'Be', name: 'Beryllium', group: 2, period: 2, mass: '9', shells: [2, 2], neutrons: 5, fact: 'An alkaline earth metal in Group 2.' },
  { z: 5, symbol: 'B', name: 'Boron', group: 13, period: 2, mass: '11', shells: [2, 3], neutrons: 6, fact: 'A metalloid used in borosilicate glass.' },
  { z: 6, symbol: 'C', name: 'Carbon', group: 14, period: 2, mass: '12', shells: [2, 4], neutrons: 6, fact: 'Forms millions of compounds; the basis of all life.' },
  { z: 7, symbol: 'N', name: 'Nitrogen', group: 15, period: 2, mass: '14', shells: [2, 5], neutrons: 7, fact: 'About 78% of Earth’s atmosphere.' },
  { z: 8, symbol: 'O', name: 'Oxygen', group: 16, period: 2, mass: '16', shells: [2, 6], neutrons: 8, fact: 'Needed for aerobic respiration and combustion.' },
  { z: 9, symbol: 'F', name: 'Fluorine', group: 17, period: 2, mass: '19', shells: [2, 7], neutrons: 10, fact: 'The most reactive halogen.' },
  { z: 10, symbol: 'Ne', name: 'Neon', group: 0, period: 2, mass: '20', shells: [2, 8], neutrons: 10, fact: 'A noble gas used in glowing signs.' },
  { z: 11, symbol: 'Na', name: 'Sodium', group: 1, period: 3, mass: '23', shells: [2, 8, 1], neutrons: 12, fact: 'An alkali metal that reacts vigorously with water.' },
  { z: 12, symbol: 'Mg', name: 'Magnesium', group: 2, period: 3, mass: '24', shells: [2, 8, 2], neutrons: 12, fact: 'Burns with a bright white flame.' },
  { z: 13, symbol: 'Al', name: 'Aluminium', group: 13, period: 3, mass: '27', shells: [2, 8, 3], neutrons: 14, fact: 'A light, corrosion-resistant metal.' },
  { z: 14, symbol: 'Si', name: 'Silicon', group: 14, period: 3, mass: '28', shells: [2, 8, 4], neutrons: 14, fact: 'A semiconductor used in computer chips.' },
  { z: 15, symbol: 'P', name: 'Phosphorus', group: 15, period: 3, mass: '31', shells: [2, 8, 5], neutrons: 16, fact: 'Essential in DNA and ATP.' },
  { z: 16, symbol: 'S', name: 'Sulfur', group: 16, period: 3, mass: '32', shells: [2, 8, 6], neutrons: 16, fact: 'A yellow solid used to make sulfuric acid.' },
  { z: 17, symbol: 'Cl', name: 'Chlorine', group: 17, period: 3, mass: '35.5', shells: [2, 8, 7], neutrons: 18, fact: 'A halogen used to disinfect water.' },
  { z: 18, symbol: 'Ar', name: 'Argon', group: 0, period: 3, mass: '40', shells: [2, 8, 8], neutrons: 22, fact: 'A noble gas used in welding and light bulbs.' },
  { z: 19, symbol: 'K', name: 'Potassium', group: 1, period: 4, mass: '39', shells: [2, 8, 8, 1], neutrons: 20, fact: 'More reactive than lithium or sodium.' },
  { z: 20, symbol: 'Ca', name: 'Calcium', group: 2, period: 4, mass: '40', shells: [2, 8, 8, 2], neutrons: 20, fact: 'Found in bones and limestone (calcium carbonate).' },
];

export const TIMELINE_EVENTS: { when: string; text: string }[] = [
  { when: '1066', text: 'Battle of Hastings: William of Normandy defeats Harold II and becomes King of England.' },
  { when: '1215', text: 'King John seals Magna Carta at Runnymede, limiting royal power and establishing the idea that everyone, including the monarch, is subject to the law.' },
  { when: '1348', text: 'The Black Death reaches England; it kills a large part of the population of the British Isles.' },
  { when: '1534', text: 'Henry VIII becomes Supreme Head of the Church of England through the Act of Supremacy.' },
  { when: '1603', text: 'Union of the Crowns: James VI of Scotland becomes James I of England and Ireland.' },
  { when: '1707', text: 'Acts of Union create the Kingdom of Great Britain.' },
  { when: '1801', text: 'Act of Union joins Ireland to Great Britain, forming the United Kingdom.' },
  { when: '1833', text: 'Slavery Abolition Act ends slavery in most of the British Empire.' },
  { when: '1914–1918', text: 'First World War: the UK and its allies fight the Central Powers.' },
  { when: '1922', text: 'The Irish Free State is established; Northern Ireland remains part of the United Kingdom.' },
  { when: '1939–1945', text: 'Second World War: the UK fights alongside the Allies against the Axis powers.' },
  { when: '1948', text: 'The National Health Service (NHS) is founded.' },
  { when: '1973', text: 'The UK joins the European Economic Community (EEC).' },
  { when: '1997', text: 'Referendums in Scotland and Wales vote in favour of devolution.' },
  { when: '1998', text: 'The Good Friday Agreement (Belfast Agreement) is reached.' },
  { when: '1999', text: 'The Scottish Parliament and the National Assembly for Wales are established.' },
  { when: '2016', text: 'The UK votes in a referendum to leave the European Union.' },
  { when: '2020', text: 'The UK leaves the European Union.' },
];
