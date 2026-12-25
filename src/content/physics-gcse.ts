import { course, eg, fc, fill, key, match, mcq, multi, num, p, pg, REVIEW_DATE, table, tf, tip, visual, written } from './builders';
import type { Course } from './types';

const SPECS = ['aqa-gcse-physics', 'edexcel-gcse-physics', 'ocr-gcse-physics'];
const SPEC_REFS = (aqa: string, edexcel: string, ocr: string) => ({ 'aqa-gcse-physics': aqa, 'edexcel-gcse-physics': edexcel, 'ocr-gcse-physics': ocr });

export const engKs4Physics: Course = course({
  id: 'eng-ks4-physics',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'physics',
  title: 'GCSE Physics',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Energy stores, conservation and efficiency for GCSE, mapped to AQA, Pearson Edexcel and OCR Gateway specifications.',
  tutorId: 'volt',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-physics-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'gcse-energy',
      title: 'Energy',
      strand: 'Physics — energy',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on energy stores and transfers, conservation of energy, efficiency and power.',
      objectives: [
        'Describe energy stores and the pathways by which energy is transferred.',
        'Apply the principle of conservation of energy to examples and calculations.',
        'Calculate efficiency and power, and describe ways to reduce unwanted energy transfers.',
      ],
      skills: ['Using equations', 'Rearranging formulae', 'Explaining energy transfers'],
      specRefs: SPEC_REFS('Energy (4.1)', 'Conservation of energy (Topic 3)', 'Energy (P4/P5 energetics)'),
      lessons: [
        {
          id: 'gcse-energy-stores',
          title: 'Energy stores and systems',
          subtitle: 'Where energy is held',
          objective: 'Describe energy stores and transfer pathways, and apply conservation of energy to changes in a system.',
          minutes: 10,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'System', meaning: 'An object or group of objects being studied.' },
            { term: 'Energy store', meaning: 'One of the ways energy is held: kinetic, gravitational potential, elastic potential, chemical, thermal, magnetic, electrostatic or nuclear.' },
            { term: 'Conservation of energy', meaning: 'Energy cannot be created or destroyed; the total energy of a closed system stays the same.' },
          ],
          flashcards: [fc('Name the eight energy stores.', 'Kinetic, gravitational potential, elastic potential, chemical, thermal, magnetic, electrostatic and nuclear.'), fc('Name the four energy transfer pathways.', 'Mechanically (by forces), electrically (by current), by heating and by radiation.'), fc('What is the principle of conservation of energy?', 'Energy cannot be created or destroyed. In a closed system, the total energy before and after a change is the same.')],
          pages: [
            pg('ph1-p1', 'teach', 'Systems, stores and pathways', {
              tutorLine: 'Hello, I’m Volt. In physics we track energy carefully: first name the store, then describe how the energy moves.',
              blocks: [
                p('A **system** is an object or a group of objects. When a system changes, energy is transferred between **stores** along **pathways**.'),
                table(['Energy store', 'Description'], [['Kinetic', 'Energy of a moving object: E_k = ½ m v²'], ['Gravitational potential', 'Energy stored when an object is raised: E_p = m g h'], ['Elastic potential', 'Energy stored when an object is stretched or squashed'], ['Chemical', 'Energy stored in fuels, food and batteries'], ['Thermal (internal)', 'Energy stored in the random motion of particles: increases with temperature'], ['Magnetic', 'Energy stored between magnets'], ['Electrostatic', 'Energy stored between electric charges'], ['Nuclear', 'Energy stored in atomic nuclei']]),
                p('Energy is transferred **mechanically** when a force moves an object, **electrically** when a current flows, **by heating** because of a temperature difference, and **by radiation** (for example light and sound).'),
                key('Energy cannot be created or destroyed. In a closed system, the total energy before a change equals the total energy after it.', 'Conservation of energy'),
              ],
            }),
            pg('ph1-p2', 'example', 'Tracing the energy', {
              blocks: [
                eg('A ball dropped from a height', ['At the top: energy is stored in the gravitational potential store.', 'As it falls: energy is transferred mechanically from the gravitational store to the kinetic store.', 'Just before impact: the kinetic store is at its maximum.', 'On impact: energy is transferred by sound and by heating to the surroundings.'], 'The total energy stays the same.'),
                eg('A kettle', ['The mains supply transfers energy electrically to the kettle’s heating element.', 'Energy is transferred by heating to the thermal store of the water.', 'Some energy is transferred by heating to the surroundings.'], 'Useful: water’s thermal store. Wasted: surroundings.'),
                eg('Using gravitational potential energy', ['A 2 kg object is lifted 5 m. Gravitational field strength g = 10 N/kg.', 'E_p = m g h = 2 × 10 × 5 = 100 J.', 'So 100 J is transferred to the gravitational potential store.'], 'E_p = m g h'),
                tip('Useful equation: kinetic energy E_k = ½ m v² (mass in kg, speed in m/s, energy in joules).', 'Equation reminder'),
              ],
            }),
            pg('ph1-p3', 'practice', 'Your turn', {
              questions: [
                match('ph1-p1q', 'Match each object or situation to its main energy store.', ['A moving cyclist', 'A stretched spring', 'A raised weight', 'A charged balloon near hair'], ['Electrostatic store', 'Kinetic store', 'Gravitational potential store', 'Elastic potential store'], [1, 3, 2, 0], 'Moving cyclist — kinetic; stretched spring — elastic; raised weight — gravitational potential; charged balloon — electrostatic.'),
                multi('ph1-p2q', 'Select ALL the energy transfer pathways.', ['Mechanically', 'Electrically', 'By heating', 'By mass'], [0, 1, 2], 'The four pathways are mechanically, electrically, by heating and by radiation. Mass is not a pathway.'),
                mcq('ph1-p3q', 'A moving car brakes and slows down. Describe the main energy transfer.', ['Kinetic store → thermal stores of the brakes and surroundings (by heating)', 'Chemical store → gravitational store', 'Elastic store → nuclear store', 'Thermal store → kinetic store'], 0, 'Friction between the brakes and wheels transfers energy from the car’s kinetic store to thermal stores of the brakes and surroundings.'),
              ],
            }),
            pg('ph1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ph1-q1', 'Energy can be destroyed when it is transferred to the surroundings.', false, 'Energy is never destroyed. It is transferred to other stores, often the thermal store of the surroundings.'),
                num('ph1-q2', 'A 3 kg object is lifted by 2 m. Use g = 10 N/kg. How much energy is transferred to its gravitational potential store?', 60, 'E_p = m g h = 3 × 10 × 2 = 60 J.', { unit: 'J', hint: 'E_p = m × g × h' }),
              ],
              blocks: [key('Name the store where energy starts and the store where it ends, then name the pathway. Energy in a closed system is conserved.', 'Remember')],
            }),
          ],
        },
        {
          id: 'gcse-efficiency-power',
          title: 'Conservation, efficiency and power',
          subtitle: 'Useful energy and wasted energy',
          objective: 'Calculate efficiency and power, and describe ways to reduce unwanted energy transfers.',
          minutes: 10,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Useful energy', meaning: 'Energy transferred to the store the device is designed for.' },
            { term: 'Wasted energy', meaning: 'Energy that is not usefully transferred and is dissipated, usually to the thermal store of the surroundings.' },
            { term: 'Efficiency', meaning: 'The proportion of energy transferred usefully: useful output ÷ total input (× 100%).' },
            { term: 'Power', meaning: 'The rate of energy transfer: energy transferred ÷ time taken, measured in watts (W).' },
          ],
          flashcards: [fc('Write the efficiency equation.', 'Efficiency = useful output energy ÷ total input energy (× 100%).'), fc('Write the power equation.', 'Power = energy transferred ÷ time taken (P = E ÷ t).'), fc('What happens to wasted energy?', 'It is dissipated to the surroundings, usually by heating, raising the temperature of the surroundings slightly.')],
          pages: [
            pg('ph2-p1', 'teach', 'Useful, wasted and efficiency', {
              tutorLine: 'No device is perfect. Some energy always spreads out and becomes difficult to use. Efficiency tells us how much is useful.',
              blocks: [
                p('A device transfers energy from an input store. The energy that goes to the intended store is **useful**. The rest is **wasted**: it is dissipated to the surroundings, usually by heating.'),
                p('Wasted energy is not destroyed. It spreads out into the thermal store of the surroundings, raising the temperature slightly. Once energy is spread out like this, it is harder to use again.'),
                eg('An electric motor', ['Input energy (electrical): 200 J.', 'Useful output energy (kinetic): 150 J.', 'Wasted energy: 200 − 150 = 50 J (transferred to surroundings by heating and sound).', 'Efficiency = 150 ÷ 200 = 0.75 = 75%.'], 'Efficiency = 75%'),
                key('Efficiency = useful output energy ÷ total input energy. Multiply by 100 to write it as a percentage. Efficiency can never be greater than 1 (or 100%).', 'Efficiency'),
              ],
            }),
            pg('ph2-p2', 'teach', 'Power and reducing waste', {
              blocks: [
                p('**Power** is the rate at which energy is transferred: power = energy transferred ÷ time taken. One watt equals one joule per second (1 W = 1 J/s).'),
                eg('A lamp transfers 3000 J in 60 s', ['P = E ÷ t = 3000 ÷ 60 = 50 W.'], 'The lamp’s power is 50 W.'),
                eg('A 2000 W kettle runs for 30 s', ['E = P × t = 2000 × 30 = 60 000 J = 60 kJ.'], 'Energy transferred = 60 000 J.'),
                p('We can reduce unwanted energy transfers by **lubrication** (reducing friction), **streamlining** (reducing air resistance) and **thermal insulation** (reducing energy transfer by heating).'),
                tip('Check units: energy in joules (J), time in seconds (s), power in watts (W). If time is in minutes, multiply by 60 first.', 'Exam tip'),
              ],
            }),
            pg('ph2-p3', 'practice', 'Your turn', {
              questions: [
                num('ph2-p1q', 'A motor is supplied with 200 J of energy and transfers 150 J usefully. What is its efficiency as a percentage?', 75, 'Efficiency = useful ÷ total = 150 ÷ 200 = 0.75 = 75%.', { unit: '%', hint: 'Useful ÷ total × 100.' }),
                num('ph2-p2q', 'A device transfers 600 J of energy in 20 s. What is its power?', 30, 'P = E ÷ t = 600 ÷ 20 = 30 W.', { unit: 'W', hint: 'P = E ÷ t' }),
                fill('ph2-p3q', 'Wasted energy is dissipated to the surroundings, usually by [[1]].', [['heating', 'heat']], 'Most wasted energy is transferred by heating to the thermal store of the surroundings.'),
                mcq('ph2-p4q', 'Which change reduces unwanted energy transfer in a machine with moving parts?', ['Adding lubricant to reduce friction', 'Making the moving parts heavier', 'Removing insulation', 'Increasing the speed of every part'], 0, 'Lubrication reduces friction, so less energy is wasted as thermal energy.'),
              ],
            }),
            pg('ph2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ph2-q1', 'Efficiency can never be greater than 100%.', true, 'Useful output can never exceed the total energy input, because energy is conserved.'),
                num('ph2-q2', 'A machine has an efficiency of 0.8 and is supplied with 500 J. How much useful energy does it transfer?', 400, 'Useful energy = 0.8 × 500 = 400 J.', { unit: 'J', hint: 'Multiply input by efficiency.' }),
                mcq('ph2-q3', 'What happens to wasted energy from a machine?', ['It spreads to the surroundings, usually raising their temperature slightly', 'It is destroyed', 'It is stored in the machine forever', 'It becomes mass'], 0, 'Wasted energy is dissipated, usually by heating, to the surroundings.'),
              ],
              blocks: [key('Efficiency = useful ÷ total. Power = energy ÷ time. Wasted energy spreads to the surroundings, usually by heating.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Energy checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('pbcp-1', 'Which energy store increases when a moving car speeds up?', ['Kinetic store', 'Chemical store', 'Nuclear store', 'Elastic store'], 0, 'Kinetic energy depends on speed. As the car speeds up, its kinetic store increases.'),
          fill('pbcp-2', 'Energy cannot be created or destroyed. This is the principle of [[1]] of energy.', [['conservation']], 'The principle of conservation of energy.'),
          num('pbcp-3', 'A 2 kg object is lifted by 3 m (g = 10 N/kg). How much energy is transferred to its gravitational potential store?', 60, 'E_p = m g h = 2 × 10 × 3 = 60 J.', { unit: 'J', hint: 'E_p = m × g × h' }),
          num('pbcp-4', 'A motor is supplied with 400 J and transfers 300 J usefully. What is its efficiency as a percentage?', 75, 'Efficiency = 300 ÷ 400 = 0.75 = 75%.', { unit: '%', hint: 'Useful ÷ total × 100.' }),
          num('pbcp-5', 'A heater transfers 9000 J of energy in 30 s. What is its power?', 300, 'P = E ÷ t = 9000 ÷ 30 = 300 W.', { unit: 'W', hint: 'P = E ÷ t' }),
          mcq('pbcp-6', 'A ball rolls up a slope and slows down. Which store is increasing as it rises?', ['Gravitational potential store', 'Kinetic store', 'Thermal store', 'Elastic store'], 0, 'As the ball rises, energy is transferred from its kinetic store to its gravitational potential store.'),
          multi('pbcp-7', 'Select ALL the ways to reduce unwanted energy transfers.', ['Lubricating moving parts', 'Adding thermal insulation', 'Streamlining a vehicle', 'Increasing friction in the bearings'], [0, 1, 2], 'Lubrication reduces friction, insulation reduces heating losses and streamlining reduces air resistance. Increasing friction increases unwanted transfer.'),
          mcq('pbcp-8', 'Which statement about wasted energy is correct?', ['It is dissipated to the surroundings, usually by heating', 'It is destroyed by the machine', 'It stays in the machine as useful energy', 'It changes into mass'], 0, 'Wasted energy spreads to the thermal store of the surroundings, raising the temperature slightly.'),
          written('pbcp-9', 'A filament lamp transfers 60 J of electrical energy and produces 12 J of useful light energy. Calculate its efficiency and explain what happens to the rest of the energy.', 3, [
            { text: 'Efficiency = useful ÷ total = 12 ÷ 60 = 0.2 = 20%.', accepted: ['20%', '20 %', '0.2', '12 ÷ 60', '12/60', '20'] },
            { text: 'The remaining 48 J is wasted energy.', accepted: ['48', '48 j'] },
            { text: 'It is transferred to the surroundings by heating (the lamp gets hot).', accepted: ['heating', 'thermal', 'heat', 'gets hot', 'hot', 'surroundings'] },
          ], 'Efficiency = useful ÷ total = 12 ÷ 60 = 0.2, which is 20%. The other 48 J is wasted energy, transferred by heating to the thermal store of the lamp and the surroundings, so the lamp gets hot.', 'Calculate the efficiency, find the wasted energy and say where it goes.', { hint: 'Useful ÷ total × 100, then subtract from the input.' }),
        ],
      },
      booster: [
        mcq('pbb-1', 'Which store is energy in a stretched rubber band?', ['Elastic store', 'Kinetic store', 'Chemical store', 'Nuclear store'], 0, 'Stretching stores energy elastically.'),
        fill('pbb-2', 'Energy is transferred from a hot object to a cold object by [[1]].', [['heating', 'heat']], 'Heating transfers energy from hotter to colder objects.'),
        num('pbb-3', 'A device uses 100 J and transfers 60 J usefully. What is its efficiency as a percentage?', 60, '60 ÷ 100 = 0.6 = 60%.', { unit: '%' }),
        num('pbb-4', 'A 100 W bulb is switched on for 10 s. How much energy does it transfer?', 1000, 'E = P × t = 100 × 10 = 1000 J.', { unit: 'J', hint: 'E = P × t' }),
      ],
    },
    {
      id: 'gcse-electricity',
      title: 'Electricity',
      strand: 'Physics — electricity',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Charge, current, potential difference and resistance in series and parallel circuits, with practice using the key equations.',
      objectives: [
        'Use circuit symbols and describe series and parallel circuits.',
        'Apply equations for current, potential difference, resistance and power.',
      ],
      skills: ['Describing circuit rules', 'Using V = I R', 'Calculating charge and power'],
      specRefs: SPEC_REFS('Electricity (4.2)', 'Electricity and circuits; static electricity (Topics 10–11)', 'Electricity and magnetism (P3)'),
      lessons: [
        {
          id: 'phys-electricity-circuits',
          title: 'Charge, current and circuits',
          subtitle: 'How electricity flows',
          objective: 'Describe charge, current, potential difference and resistance, and use the equations Q = I t, V = I R and P = V I.',
          minutes: 10,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Electric current', meaning: 'The rate of flow of electric charge, measured in amperes (A).' },
            { term: 'Potential difference', meaning: 'The energy transferred per coulomb of charge, measured in volts (V).' },
            { term: 'Resistance', meaning: 'The opposition to the flow of current, measured in ohms (Ω).' },
          ],
          flashcards: [
            fc('Write the equation linking charge, current and time.', 'Charge = current × time (Q = I t).'),
            fc('Write the equation linking potential difference, current and resistance.', 'Potential difference = current × resistance (V = I R).'),
            fc('How does current behave in a series circuit?', 'The current is the same at every point in the circuit.'),
          ],
          pages: [
            pg('phys-elec-p1', 'teach', 'Current, charge and potential difference', {
              tutorLine: 'Let’s switch on some physics. Current is a flow of charge, and potential difference is what pushes that charge around the circuit.',
              blocks: [
                p('**Electric current** is the rate of flow of electric charge: current = charge ÷ time, or **I = Q ÷ t**. Current is measured in amperes (A), and charge in coulombs (C).'),
                p('**Potential difference (p.d.)** is the energy transferred per coulomb of charge: **V = E ÷ Q**. It is measured in volts (V). One volt is one joule per coulomb.'),
                p('**Resistance** is the opposition to the flow of current: **V = I × R**. Resistance is measured in ohms (Ω).'),
                table(['Circuit', 'Current', 'Potential difference'], [['Series', 'The same at every point', 'Shared between the components'], ['Parallel', 'Splits between the branches', 'The same across each branch']]),
                key('In a series circuit, adding components increases the total resistance and reduces the current. In a parallel circuit, the p.d. across each branch equals the supply p.d.', 'Series and parallel'),
              ],
            }),
            pg('phys-elec-p2', 'example', 'Using the equations', {
              blocks: [
                eg('Charge from current and time', ['A current of 2 A flows for 30 s.', 'Q = I × t = 2 × 30 = 60 C.'], '60 C of charge passes.'),
                eg('Resistance', ['A current of 0.5 A flows when the p.d. across a resistor is 6 V.', 'R = V ÷ I = 6 ÷ 0.5 = 12 Ω.'], 'The resistance is 12 Ω.'),
                eg('Power', ['An LED has a p.d. of 3 V across it and a current of 0.02 A.', 'P = V × I = 3 × 0.02 = 0.06 W.'], 'The LED transfers 0.06 J of energy every second.'),
                tip('Energy transferred: E = P × t or E = V × I × t. Always use seconds for time.', 'Exam tip'),
              ],
            }),
            pg('phys-elec-p3', 'practice', 'Your turn', {
              questions: [
                mcq('phys-elec-pq1', 'Two lamps are connected so that switching off one lamp turns the other off too. How are they connected?', ['In series', 'In parallel', 'In both series and parallel', 'Neither series nor parallel'], 0, 'In a series circuit there is only one path, so breaking the circuit switches everything off.'),
                num('phys-elec-pq2', 'A current of 3 A flows through a wire for 20 s. How much charge passes through the wire?', 60, 'Q = I × t = 3 × 20 = 60 C.', { unit: 'C', hint: 'Q = I × t' }),
                fill('phys-elec-pq3', 'In a parallel circuit, the potential difference across each branch is the [[1]] as the supply.', [['same']], 'In a parallel circuit each branch is connected directly across the supply, so each branch gets the full p.d.'),
                multi('phys-elec-pq4', 'Select ALL the statements that are true for a series circuit.', ['The current is the same at every point', 'The total resistance is the sum of the resistances', 'The potential difference is shared between the components', 'Each component has its own separate path'], [0, 1, 2], 'In series there is one path, the current is the same everywhere, resistances add up and the p.d. is shared. Separate paths happen only in parallel circuits.'),
              ],
            }),
            pg('phys-elec-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('phys-elec-qq1', 'Adding a second lamp in series makes the total resistance lower.', false, 'Adding a component in series increases the total resistance, so the current falls.'),
                num('phys-elec-qq2', 'A resistor of 20 Ω carries a current of 0.3 A. What is the potential difference across it?', 6, 'V = I × R = 0.3 × 20 = 6 V.', { unit: 'V', hint: 'V = I × R' }),
                mcq('phys-elec-qq3', 'A 12 V supply is connected to two identical lamps in series. What is the potential difference across each lamp?', ['6 V', '12 V', '24 V', '0 V'], 0, 'In series the supply p.d. is shared. With identical lamps each gets 12 ÷ 2 = 6 V.'),
              ],
              blocks: [key('Q = I t, V = I R and P = V I. Series: same current, shared p.d. Parallel: same p.d., shared current.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Electricity checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('phys-elec-cp1', 'Which quantity is measured in coulombs?', ['Charge', 'Current', 'Potential difference', 'Resistance'], 0, 'Charge is measured in coulombs (C). Current is in amperes, p.d. in volts and resistance in ohms.'),
          num('phys-elec-cp2', 'A current of 0.2 A flows for 50 s. What charge is transferred?', 10, 'Q = I × t = 0.2 × 50 = 10 C.', { unit: 'C', hint: 'Q = I × t' }),
          num('phys-elec-cp3', 'The potential difference across a 4 Ω resistor is 12 V. What is the current through it?', 3, 'I = V ÷ R = 12 ÷ 4 = 3 A.', { unit: 'A', hint: 'Rearrange V = I R.' }),
          fill('phys-elec-cp4', 'Power is the product of potential difference and [[1]].', [['current']], 'P = V × I.'),
          mcq('phys-elec-cp5', 'Two 8 Ω resistors are connected in series. What is their total resistance?', ['16 Ω', '4 Ω', '8 Ω', '0.25 Ω'], 0, 'In series the resistances add up: 8 + 8 = 16 Ω.'),
        ],
      },
      booster: [
        mcq('phys-elec-b1', 'What is the unit of resistance?', ['Ohm (Ω)', 'Volt (V)', 'Ampere (A)', 'Coulomb (C)'], 0, 'Resistance is measured in ohms (Ω).'),
        fill('phys-elec-b2', 'Current is the rate of flow of electric [[1]].', [['charge']], 'Current is the rate of flow of electric charge.'),
        num('phys-elec-b3', 'A lamp has a potential difference of 230 V across it and a current of 0.1 A. What is its power?', 23, 'P = V × I = 230 × 0.1 = 23 W.', { unit: 'W', hint: 'P = V × I' }),
      ],
    },
    {
      id: 'gcse-particle-model',
      title: 'Particle model of matter',
      strand: 'Physics — particle model',
      yearHint: 'Year 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Density, the three states of matter, internal energy, specific heat capacity and latent heat, explained with the particle model.',
      objectives: [
        'Describe density, states of matter and internal energy.',
        'Explain specific heat capacity and latent heat.',
      ],
      skills: ['Using the density equation', 'Using E = m c Δθ', 'Explaining changes of state'],
      specRefs: SPEC_REFS('Particle model of matter (4.3)', 'Particle model (Topic 14)', 'Matter (P1)'),
      lessons: [
        {
          id: 'phys-particles-states',
          title: 'Density, states and internal energy',
          subtitle: 'Particles in motion',
          objective: 'Describe density, the three states of matter and internal energy, and use the equations for density, specific heat capacity and latent heat.',
          minutes: 11,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Density', meaning: 'Mass per unit volume: density = mass ÷ volume.' },
            { term: 'Internal energy', meaning: 'The total kinetic and potential energy stored in the particles of a system.' },
            { term: 'Specific heat capacity', meaning: 'The energy needed to raise the temperature of 1 kg of a substance by 1 °C.' },
            { term: 'Specific latent heat', meaning: 'The energy needed to change the state of 1 kg of a substance without changing its temperature.' },
          ],
          flashcards: [
            fc('Write the equation for density.', 'Density = mass ÷ volume (ρ = m ÷ V).'),
            fc('What is internal energy?', 'The total kinetic and potential energy stored in the particles of a system.'),
            fc('What happens to the temperature of a substance while it changes state?', 'It stays constant. The energy transferred is used to break the forces between particles, not to raise the temperature.'),
          ],
          pages: [
            pg('phys-part-p1', 'teach', 'Particles, density and internal energy', {
              tutorLine: 'Everything around you is made of tiny moving particles. Today we use the particle model to explain solids, liquids and gases.',
              blocks: [
                p('**Density** tells us how much mass is packed into each unit of volume: **density = mass ÷ volume**. It can be measured in kg/m³ or g/cm³.'),
                table(['State', 'Arrangement of particles', 'How they move', 'Shape and volume'], [['Solid', 'Close together in a regular pattern', 'Vibrate about fixed positions', 'Fixed shape and fixed volume'], ['Liquid', 'Close together but irregular', 'Slide past each other', 'Takes the shape of the container; fixed volume'], ['Gas', 'Far apart and random', 'Move quickly and randomly', 'No fixed shape or volume; fills the container']]),
                visual({ widget: 'particles', initial: 'solid', interactive: true }, 'Compare how the particles are arranged in a solid, a liquid and a gas.'),
                p('The **internal energy** of a system is the total kinetic and potential energy stored in its particles. Heating increases the internal energy: the particles move faster (temperature rises) or the forces between them are broken (change of state).'),
                key('Density = mass ÷ volume. Energy to heat a substance: ΔE = m c Δθ. Energy to change state: E = m L.', 'Equations'),
              ],
            }),
            pg('phys-part-p2', 'example', 'Heating and changes of state', {
              blocks: [
                eg('Finding a density', ['A block has a mass of 540 g and a volume of 200 cm³.', 'Density = 540 ÷ 200 = 2.7 g/cm³.'], '2.7 g/cm³'),
                eg('Specific heat capacity', ['Heat 2 kg of water (c = 4200 J/kg°C) by 10 °C.', 'ΔE = m c Δθ = 2 × 4200 × 10 = 84 000 J.'], '84 000 J (84 kJ)'),
                eg('Latent heat', ['Melt 0.5 kg of ice (specific latent heat of fusion = 334 000 J/kg).', 'E = m L = 0.5 × 334 000 = 167 000 J.'], '167 000 J (167 kJ)'),
                tip('While a substance is melting or boiling, the energy transferred breaks the forces between particles. The temperature does not change until the change of state is complete.', 'Exam tip'),
              ],
            }),
            pg('phys-part-p3', 'practice', 'Your turn', {
              questions: [
                mcq('phys-part-pq1', 'In which state are the particles closest together in a regular pattern?', ['Solid', 'Liquid', 'Gas', 'In no state'], 0, 'In a solid the particles are held close together in a regular arrangement and only vibrate.'),
                num('phys-part-pq2', 'A stone has a mass of 300 g and a volume of 120 cm³. What is its density in g/cm³?', 2.5, 'Density = mass ÷ volume = 300 ÷ 120 = 2.5 g/cm³.', { unit: 'g/cm³', hint: 'Density = mass ÷ volume' }),
                fill('phys-part-pq3', 'The energy needed to raise the temperature of 1 kg of a substance by 1 °C is its specific [[1]] capacity.', [['heat']], 'That is the definition of specific heat capacity.'),
                mcq('phys-part-pq4', 'What happens to the temperature of ice as it melts at 0 °C?', ['It stays constant until all the ice has melted', 'It rises steadily', 'It falls below 0 °C', 'It doubles'], 0, 'During melting the energy transferred breaks the forces between particles, so the temperature stays at 0 °C until the change of state is complete.'),
              ],
            }),
            pg('phys-part-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('phys-part-qq1', 'The particles in a gas move randomly and are far apart.', true, 'In a gas the particles are far apart and move quickly in random directions.'),
                mcq('phys-part-qq2', 'Which equation gives the energy needed to change the state of a substance without changing its temperature?', ['E = m × L', 'E = m × c × Δθ', 'E = m × g × h', 'E = m × a'], 0, 'E = m × L is the equation for latent heat. E = m c Δθ heats a substance without changing its state.'),
                num('phys-part-qq3', 'How much energy is needed to heat 3 kg of water by 5 °C? Use c = 4200 J/kg°C.', 63000, 'ΔE = m c Δθ = 3 × 4200 × 5 = 63 000 J.', { unit: 'J', hint: 'ΔE = m × c × Δθ' }),
              ],
              blocks: [key('Density = mass ÷ volume. ΔE = m c Δθ is used for a temperature rise; E = m L is used for a change of state at constant temperature.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Particle model checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('phys-part-cp1', 'Which unit could be used for density?', ['kg/m³', 'kg', 'm³', 'N/kg'], 0, 'Density is a mass divided by a volume, so kg/m³ (or g/cm³) is correct.'),
          num('phys-part-cp2', 'A liquid has a mass of 250 g and a volume of 200 cm³. What is its density in g/cm³?', 1.25, 'Density = 250 ÷ 200 = 1.25 g/cm³.', { unit: 'g/cm³', hint: 'Density = mass ÷ volume' }),
          fill('phys-part-cp3', 'The total kinetic and potential energy stored in the particles of a system is its internal [[1]].', [['energy']], 'Internal energy is the total energy stored in the particles.'),
          mcq('phys-part-cp4', 'Why does the temperature stay constant during boiling?', ['Energy is used to overcome the forces between particles, not to increase their kinetic energy', 'No energy is transferred during boiling', 'The particles stop moving', 'The mass of the substance disappears'], 0, 'During boiling the energy transferred does work against the forces holding particles together, so the temperature does not rise.'),
          num('phys-part-cp5', 'How much energy is needed to vaporise 0.2 kg of water? The specific latent heat of vaporisation is 2 260 000 J/kg.', 452000, 'E = m L = 0.2 × 2 260 000 = 452 000 J.', { unit: 'J', hint: 'E = m × L' }),
        ],
      },
      booster: [
        mcq('phys-part-b1', 'Which state of matter has no fixed shape and no fixed volume?', ['Gas', 'Solid', 'Liquid', 'Crystal'], 0, 'A gas spreads out to fill any container it is in.'),
        fill('phys-part-b2', 'Density = mass ÷ [[1]].', [['volume']], 'Density is mass divided by volume.'),
        num('phys-part-b3', 'A metal block has a density of 8 g/cm³ and a volume of 10 cm³. What is its mass?', 80, 'Mass = density × volume = 8 × 10 = 80 g.', { unit: 'g', hint: 'Rearrange density = mass ÷ volume.' }),
      ],
    },
    {
      id: 'gcse-atomic-physics',
      title: 'Atomic structure (physics)',
      strand: 'Physics — atomic structure',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How the model of the atom developed, the three types of nuclear radiation, nuclear equations and half-life calculations.',
      objectives: [
        'Describe the development of the model of the atom.',
        'Explain radioactive decay, half-life and nuclear radiation.',
      ],
      skills: ['Comparing types of radiation', 'Writing nuclear equations', 'Calculating half-life'],
      specRefs: SPEC_REFS('Atomic structure (4.4)', 'Radioactivity (Topic 6)', 'Radiation and waves (P6)'),
      lessons: [
        {
          id: 'phys-atoms-radiation',
          title: 'Atoms, radiation and half-life',
          subtitle: 'Inside the nucleus',
          objective: 'Describe the nuclear model of the atom, compare alpha, beta and gamma radiation, and use the idea of half-life.',
          minutes: 12,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Isotope', meaning: 'Atoms of the same element with the same number of protons but different numbers of neutrons.' },
            { term: 'Radioactive decay', meaning: 'The random process in which an unstable nucleus gives out radiation to become more stable.' },
            { term: 'Half-life', meaning: 'The time taken for half of the radioactive nuclei in a sample to decay, or for the count rate to halve.' },
            { term: 'Activity', meaning: 'The number of nuclear decays per second, measured in becquerels (Bq).' },
          ],
          flashcards: [
            fc('What is an alpha particle?', 'Two protons and two neutrons: a helium nucleus.'),
            fc('Rank alpha, beta and gamma radiation by penetrating power.', 'Alpha is least penetrating (stopped by paper). Beta is stopped by a few millimetres of aluminium. Gamma is most penetrating (reduced by thick lead).'),
            fc('Define half-life.', 'The time taken for half of the radioactive nuclei in a sample to decay (or for the count rate to halve).'),
            fc('How did Rutherford’s alpha scattering experiment change the model of the atom?', 'Most alpha particles passed straight through and a few bounced back, so the mass and positive charge must be concentrated in a tiny nucleus.'),
          ],
          pages: [
            pg('phys-atom-p1', 'teach', 'The atom and its history', {
              tutorLine: 'I’m Volt. Step inside the atom: a tiny nucleus surrounded by electrons, with a story of discovery that took many experiments.',
              blocks: [
                p('An atom has a tiny, dense, positively charged **nucleus** made of **protons** (charge +1) and **neutrons** (charge 0). **Electrons** (charge −1) move around the nucleus in energy levels. Almost all of the atom’s mass is in the nucleus, but most of the atom is empty space.'),
                table(['Model', 'Scientist', 'Main idea'], [['Plum pudding', 'J. J. Thomson (1904)', 'A ball of positive charge with electrons embedded in it'], ['Nuclear model', 'Ernest Rutherford (1909–1911)', 'Alpha particles fired at thin gold foil: most passed straight through, some were deflected and a few bounced back, so the positive charge is in a tiny nucleus'], ['Electron shells', 'Niels Bohr (1913)', 'Electrons orbit the nucleus in fixed energy levels'], ['Neutron discovered', 'James Chadwick (1932)', 'The nucleus also contains neutral particles called neutrons']]),
                p('**Isotopes** are atoms of the same element with the same number of protons but different numbers of neutrons. Some isotopes are unstable and give out **nuclear radiation**.'),
                table(['Radiation', 'What it is', 'Penetrating power', 'Ionising power'], [['Alpha (α)', 'Two protons and two neutrons (a helium nucleus)', 'Stopped by paper; travels a few cm in air', 'Strongly ionising'], ['Beta (β)', 'A fast-moving electron emitted from the nucleus', 'Stopped by a few mm of aluminium', 'Moderately ionising'], ['Gamma (γ)', 'An electromagnetic wave', 'Reduced by thick lead or concrete', 'Weakly ionising']]),
                key('Alpha decay: mass number falls by 4, atomic number falls by 2. Beta decay: a neutron turns into a proton and an electron, so the mass number stays the same and the atomic number rises by 1.', 'Changes in the nucleus'),
              ],
            }),
            pg('phys-atom-p2', 'example', 'Nuclear equations and half-life', {
              blocks: [
                eg('Alpha decay', ['Radon-222 has mass number 222 and atomic number 86.', 'It emits an alpha particle: mass number 4, atomic number 2.', 'New mass number = 222 − 4 = 218. New atomic number = 86 − 2 = 84.', 'The new nucleus is polonium-218.'], '²²²₈₆Rn → ²¹⁸₈₄Po + ⁴₂α'),
                eg('Beta decay', ['Carbon-14 has mass number 14 and atomic number 6.', 'A neutron changes into a proton and an electron. The electron is emitted as a beta particle.', 'The mass number stays 14 and the atomic number rises to 7.', 'The new nucleus is nitrogen-14.'], '¹⁴₆C → ¹⁴₇N + ⁰₋₁β'),
                eg('Half-life', ['A sample has an activity of 800 Bq.', 'After 1 half-life: 400 Bq. After 2 half-lives: 200 Bq. After 3 half-lives: 100 Bq.', 'So 3 half-lives are needed for the activity to fall from 800 Bq to 100 Bq.'], 'Each half-life halves the activity.'),
                tip('Radioactive decay is random: we cannot predict when a particular nucleus will decay, but half-life is fixed for each isotope.', 'Exam tip'),
              ],
            }),
            pg('phys-atom-p3', 'practice', 'Your turn', {
              questions: [
                mcq('phys-atom-pq1', 'Which particle was discovered by Chadwick in 1932?', ['Neutron', 'Electron', 'Proton', 'Alpha particle'], 0, 'Chadwick discovered the neutron in 1932.'),
                mcq('phys-atom-pq2', 'Which type of radiation is stopped by a sheet of paper?', ['Alpha', 'Beta', 'Gamma', 'X-rays'], 0, 'Alpha radiation is the least penetrating and is stopped by paper.'),
                fill('phys-atom-pq3', 'During alpha decay, the mass number decreases by [[1]].', [['4', 'four']], 'An alpha particle contains 4 nucleons (2 protons and 2 neutrons).'),
                num('phys-atom-pq4', 'A radioactive sample has a count rate of 600 counts per minute. Its half-life is 5 hours. What is the count rate after 15 hours?', 75, '15 hours is 3 half-lives: 600 → 300 → 150 → 75 counts per minute.', { unit: 'counts per minute', hint: 'How many half-lives are in 15 hours?' }),
              ],
            }),
            pg('phys-atom-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('phys-atom-qq1', 'Gamma radiation is the most ionising of the three types of nuclear radiation.', false, 'Alpha radiation is the most ionising. Gamma is the least ionising but the most penetrating.'),
                mcq('phys-atom-qq2', 'In beta decay, what happens to the atomic number?', ['It increases by 1', 'It decreases by 2', 'It stays the same', 'It decreases by 4'], 0, 'A neutron changes into a proton, so the atomic number increases by 1 while the mass number stays the same.'),
                mcq('phys-atom-qq3', 'A sample’s activity falls from 200 Bq to 50 Bq in 8 days. What is its half-life?', ['4 days', '2 days', '8 days', '16 days'], 0, '200 Bq → 100 Bq → 50 Bq is 2 half-lives. 8 days ÷ 2 = 4 days.'),
              ],
              blocks: [key('Alpha: mass −4, charge −2. Beta: mass 0, charge +1. Each half-life halves the count rate.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Atomic structure checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('phys-atom-cp1', 'What is the relative charge of a proton?', ['+1', '−1', '0', '+2'], 0, 'A proton has a relative charge of +1; a neutron is 0 and an electron is −1.'),
          fill('phys-atom-cp2', 'Alpha particles are nuclei of [[1]] atoms.', [['helium']], 'An alpha particle is a helium nucleus: two protons and two neutrons.'),
          mcq('phys-atom-cp3', 'What did Rutherford’s alpha scattering experiment show?', ['The positive charge and most of the mass are concentrated in a tiny nucleus', 'Electrons are spread throughout the atom', 'Atoms cannot be split', 'The nucleus contains only neutrons'], 0, 'Most alpha particles passed straight through the empty space, while a few were repelled back by the dense positive nucleus.'),
          num('phys-atom-cp4', 'The half-life of an isotope is 3 years. A sample starts with 40 g. What mass remains after 9 years?', 5, '9 years is 3 half-lives: 40 g → 20 g → 10 g → 5 g.', { unit: 'g', hint: 'Count the half-lives in 9 years.' }),
          mcq('phys-atom-cp5', 'Which piece of equipment best reduces the dose from a gamma source?', ['Thick lead shield', 'A sheet of paper', 'A few millimetres of aluminium', 'A pair of gloves'], 0, 'Gamma radiation is very penetrating. Thick lead (or concrete) absorbs most of it.'),
        ],
      },
      booster: [
        fill('phys-atom-b1', 'A beta particle is a fast-moving [[1]].', [['electron']], 'Beta radiation is a fast-moving electron emitted from the nucleus.'),
        mcq('phys-atom-b2', 'What is the name of the process in which an unstable nucleus gives out radiation?', ['Radioactive decay', 'Distillation', 'Ionisation', 'Filtration'], 0, 'Unstable nuclei give out radiation in a random process called radioactive decay.'),
        num('phys-atom-b3', 'A source has a count rate of 160 Bq. After 2 half-lives, what is the count rate?', 40, '160 → 80 → 40 Bq.', { unit: 'Bq' }),
      ],
    },
    {
      id: 'gcse-forces',
      title: 'Forces',
      strand: 'Physics — forces',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Resultant forces, Newton’s laws, terminal velocity, stopping distances and momentum, with worked calculations.',
      objectives: [
        'Describe forces, motion and Newton’s laws.',
        'Use equations of motion and momentum.',
      ],
      skills: ['Drawing free body diagrams', 'Using F = m a', 'Calculating momentum'],
      specRefs: SPEC_REFS('Forces (4.5)', 'Motion and forces; forces and their effects (Topics 2, 9)', 'Forces (P2)'),
      lessons: [
        {
          id: 'phys-forces-motion',
          title: 'Forces, motion and momentum',
          subtitle: 'Why things speed up, slow down or stay still',
          objective: 'Describe resultant forces and Newton’s laws, explain terminal velocity, and use F = m a and p = m v.',
          minutes: 12,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Resultant force', meaning: 'The single force that has the same effect as all the forces acting on an object combined.' },
            { term: 'Newton’s second law', meaning: 'Resultant force = mass × acceleration (F = m a).' },
            { term: 'Terminal velocity', meaning: 'The constant velocity reached by a falling object when the drag force equals its weight and the resultant force is zero.' },
            { term: 'Momentum', meaning: 'A property of a moving object equal to mass × velocity (p = m v), measured in kg m/s.' },
          ],
          flashcards: [
            fc('State Newton’s first law.', 'An object stays at rest or moves at constant velocity unless a resultant force acts on it.'),
            fc('Write the equation for Newton’s second law.', 'Resultant force = mass × acceleration (F = m a).'),
            fc('What is terminal velocity?', 'The constant speed reached when the drag force equals the weight, so the resultant force is zero.'),
            fc('State the law of conservation of momentum.', 'In a closed system, the total momentum before an event equals the total momentum after it.'),
          ],
          pages: [
            pg('phys-forc-p1', 'teach', 'Forces and Newton’s laws', {
              tutorLine: 'I’m Volt. Forces explain almost every movement you see, from a bus braking to a skydiver falling at a steady speed.',
              blocks: [
                p('A **scalar** has size only (mass, speed, distance, time). A **vector** has size and direction (force, velocity, displacement, acceleration, momentum). Forces are pushes or pulls measured in newtons (N). They can act at a distance (gravity, magnetism) or when objects touch (friction, air resistance, tension, normal contact force).'),
                p('**Newton’s first law:** an object stays at rest, or moves at constant velocity, unless a **resultant force** acts on it.'),
                p('**Newton’s second law:** resultant force = mass × acceleration (**F = m a**). Acceleration is the rate of change of velocity: a = Δv ÷ t.'),
                p('**Newton’s third law:** for every action force there is an equal and opposite reaction force on a different object.'),
                p('The **weight** of an object is the force of gravity on it: **W = m g**, where g is about 10 N/kg on Earth. Inside an object, the mass stays the same everywhere, but the weight changes with g.'),
                p('A falling object starts with weight greater than drag, so the resultant force is downwards and it accelerates. As speed rises, drag increases. When drag equals weight, the resultant force is zero and the object falls at a steady **terminal velocity**.'),
                key('F = m a. W = m g. Momentum p = m v. In a closed system, total momentum is conserved.', 'Equations'),
              ],
            }),
            pg('phys-forc-p2', 'example', 'Calculating with forces', {
              blocks: [
                eg('Resultant force', ['A 1200 kg car accelerates at 2 m/s².', 'F = m a = 1200 × 2 = 2400 N.'], '2400 N'),
                eg('Weight', ['A student has a mass of 60 kg. Use g = 10 N/kg.', 'W = m g = 60 × 10 = 600 N.'], '600 N'),
                eg('Momentum', ['A 0.5 kg ball moves at 4 m/s.', 'p = m v = 0.5 × 4 = 2 kg m/s.'], '2 kg m/s'),
                eg('Stopping distance', ['Thinking distance is how far the car travels while the driver reacts. Braking distance is how far it travels while braking.', 'Stopping distance = thinking distance + braking distance.', 'Higher speed, tiredness, alcohol or distractions increase thinking distance. Wet or icy roads and worn brakes increase braking distance.'], 'Stopping distance = thinking distance + braking distance'),
                tip('If the resultant force is zero, the object either stays at rest or moves at constant velocity. It does not have to be still.', 'Exam tip'),
              ],
            }),
            pg('phys-forc-p3', 'practice', 'Your turn', {
              questions: [
                mcq('phys-forc-pq1', 'Which of these is a vector quantity?', ['Velocity', 'Speed', 'Mass', 'Distance'], 0, 'Velocity has both size and direction, so it is a vector. Speed, mass and distance are scalars.'),
                num('phys-forc-pq2', 'A resultant force of 20 N acts on a 5 kg mass. What is its acceleration?', 4, 'a = F ÷ m = 20 ÷ 5 = 4 m/s².', { unit: 'm/s²', hint: 'Rearrange F = m a.' }),
                fill('phys-forc-pq3', 'When the drag force on a falling object equals its weight, the resultant force is [[1]].', [['zero', '0']], 'Equal and opposite forces cancel, so the resultant force is zero.'),
                multi('phys-forc-pq4', 'Select ALL the scalar quantities.', ['Speed', 'Mass', 'Distance', 'Force'], [0, 1, 2], 'Speed, mass and distance have size only, so they are scalars. Force is a vector.'),
              ],
            }),
            pg('phys-forc-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('phys-forc-qq1', 'Newton’s third law says that for every action force there is an equal and opposite reaction force.', true, 'The reaction force is equal in size, opposite in direction and acts on a different object.'),
                num('phys-forc-qq2', 'A 800 kg car accelerates at 3 m/s². What is the resultant force on it?', 2400, 'F = m a = 800 × 3 = 2400 N.', { unit: 'N', hint: 'F = m a' }),
                mcq('phys-forc-qq3', 'What is the momentum of a 3 kg object moving at 4 m/s?', ['12 kg m/s', '0.75 kg m/s', '7 kg m/s', '48 kg m/s'], 0, 'p = m v = 3 × 4 = 12 kg m/s.'),
              ],
              blocks: [key('Resultant force = mass × acceleration. Terminal velocity happens when the resultant force is zero. Momentum = mass × velocity.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Forces checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('phys-forc-cp1', 'Which quantity is the rate of change of velocity?', ['Acceleration', 'Speed', 'Momentum', 'Force'], 0, 'Acceleration is the change in velocity divided by the time taken.'),
          fill('phys-forc-cp2', 'Force = mass × [[1]].', [['acceleration']], 'This is Newton’s second law: F = m a.'),
          num('phys-forc-cp3', 'A 4 kg object speeds up from 2 m/s to 6 m/s in 2 s. What resultant force is needed?', 8, 'a = (6 − 2) ÷ 2 = 2 m/s². F = m a = 4 × 2 = 8 N.', { unit: 'N', hint: 'First find the acceleration, then use F = m a.' }),
          num('phys-forc-cp4', 'A skydiver of mass 70 kg has reached terminal velocity. Use g = 10 N/kg. What is the skydiver’s weight?', 700, 'W = m g = 70 × 10 = 700 N.', { unit: 'N', hint: 'W = m g' }),
          mcq('phys-forc-cp5', 'Two skaters push against each other and move apart. Which principle explains their motion?', ['Conservation of momentum', 'Hooke’s law', 'Terminal velocity', 'Refraction'], 0, 'The total momentum before they push is zero, so their momenta afterwards are equal and opposite.'),
        ],
      },
      booster: [
        mcq('phys-forc-b1', 'What is the unit of force?', ['Newton (N)', 'Joule (J)', 'Watt (W)', 'Pascal (Pa)'], 0, 'Force is measured in newtons (N).'),
        fill('phys-forc-b2', 'A scalar has size only. A vector has size and [[1]].', [['direction']], 'Vectors have both magnitude (size) and direction.'),
        num('phys-forc-b3', 'What is the momentum of a 2 kg ball moving at 3 m/s?', 6, 'p = m v = 2 × 3 = 6 kg m/s.', { unit: 'kg m/s' }),
      ],
    },
    {
      id: 'gcse-waves',
      title: 'Waves',
      strand: 'Physics — waves',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Transverse and longitudinal waves, the wave equation, reflection, refraction and the electromagnetic spectrum.',
      objectives: [
        'Describe transverse and longitudinal waves and the wave equation.',
        'Explain reflection, refraction and the electromagnetic spectrum.',
      ],
      skills: ['Using v = f λ', 'Describing wave behaviour', 'Linking EM waves to uses and hazards'],
      specRefs: SPEC_REFS('Waves (4.6)', 'Waves; light and the electromagnetic spectrum (Topics 4–5)', 'Radiation and waves (P5–P6)'),
      lessons: [
        {
          id: 'phys-waves-properties',
          title: 'Waves, sound and the EM spectrum',
          subtitle: 'Energy on the move',
          objective: 'Describe transverse and longitudinal waves, use the wave equation, and explain reflection, refraction and the electromagnetic spectrum.',
          minutes: 11,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Amplitude', meaning: 'The maximum displacement of a wave from its rest position.' },
            { term: 'Wavelength', meaning: 'The distance between two matching points on a wave, such as two consecutive crests.' },
            { term: 'Frequency', meaning: 'The number of waves that pass a point each second, measured in hertz (Hz).' },
            { term: 'Refraction', meaning: 'The change in speed (and usually direction) of a wave when it enters a different medium.' },
          ],
          flashcards: [
            fc('What is the difference between a transverse and a longitudinal wave?', 'In a transverse wave the vibrations are perpendicular to the direction the wave travels. In a longitudinal wave the vibrations are parallel to the direction of travel.'),
            fc('Write the wave equation.', 'Wave speed = frequency × wavelength (v = f λ).'),
            fc('List the electromagnetic spectrum in order of increasing frequency.', 'Radio, microwave, infrared, visible light, ultraviolet, X-rays, gamma rays.'),
            fc('What happens to light when it passes from air into glass?', 'It slows down and bends towards the normal. This is refraction.'),
          ],
          pages: [
            pg('phys-wave-p1', 'teach', 'Describing waves', {
              tutorLine: 'I’m Volt. Waves carry energy without carrying matter. Let’s find out how to describe them and how they behave.',
              blocks: [
                p('A wave transfers energy from one place to another without transferring matter. In a **transverse** wave the vibrations are **perpendicular** to the direction of travel (light, waves on a string, water surface waves). In a **longitudinal** wave the vibrations are **parallel** to the direction of travel (sound, ultrasound).'),
                p('The **amplitude** is the maximum displacement from the rest position. The **wavelength (λ)** is the distance between two matching points, such as two crests. The **frequency (f)** is the number of waves per second, measured in hertz (Hz). The **period** is the time for one wave: period = 1 ÷ frequency.'),
                key('Wave speed = frequency × wavelength, or v = f λ. Speed in m/s, frequency in Hz, wavelength in m.', 'The wave equation'),
                p('**Reflection** happens when a wave bounces off a surface. The angle of incidence equals the angle of reflection, both measured from the **normal** (a line at 90° to the surface). **Refraction** happens when a wave enters a new medium at an angle: the wave changes speed, so it changes direction. Going from air into glass, light slows down and bends **towards** the normal.'),
                p('Sound is a longitudinal wave that needs a **medium**: it cannot travel through a vacuum. Humans hear frequencies from about 20 Hz to 20 000 Hz. **Ultrasound** has a frequency above 20 000 Hz.'),
                table(['EM wave', 'Typical uses', 'Hazard'], [['Radio', 'TV and radio broadcasts', 'Low risk at normal levels'], ['Microwave', 'Satellite communications, cooking, mobile phones', 'Heating of body tissue at high intensity'], ['Infrared', 'Heating, thermal imaging, remote controls', 'Skin burns'], ['Visible light', 'Sight, photography, fibre optics', 'Bright light can damage the eyes'], ['Ultraviolet', 'Sun tanning, sterilising water', 'Skin cancer, sunburn, eye damage'], ['X-rays', 'Medical images of bones', 'Ionising: cell damage and cancer'], ['Gamma rays', 'Sterilising medical equipment, cancer treatment', 'Ionising: cell damage and cancer']]),
              ],
            }),
            pg('phys-wave-p2', 'example', 'Using the wave equation', {
              blocks: [
                eg('Wave speed', ['A wave has a frequency of 50 Hz and a wavelength of 4 m.', 'v = f λ = 50 × 4 = 200 m/s.'], '200 m/s'),
                eg('Frequency from period', ['A wave has a period of 0.02 s.', 'f = 1 ÷ T = 1 ÷ 0.02 = 50 Hz.'], '50 Hz'),
                eg('Wavelength', ['A sound wave travels at 340 m/s and has a frequency of 170 Hz.', 'λ = v ÷ f = 340 ÷ 170 = 2 m.'], '2 m'),
                eg('Reflection and refraction', ['A ray of light hits a mirror at 30° to the normal. It reflects at 30° to the normal.', 'Light going from air into glass slows down and bends towards the normal. Leaving glass and entering air, it speeds up and bends away from the normal.'], 'Angle of incidence = angle of reflection'),
                tip('All electromagnetic waves travel at the same speed in a vacuum: 3 × 10⁸ m/s.', 'Exam tip'),
              ],
            }),
            pg('phys-wave-p3', 'practice', 'Your turn', {
              questions: [
                mcq('phys-wave-pq1', 'Which of these is a longitudinal wave?', ['Sound', 'Light', 'A wave on a string', 'A water surface wave'], 0, 'Sound waves are longitudinal: the particles vibrate in the same direction as the wave travels.'),
                num('phys-wave-pq2', 'A wave has a frequency of 20 Hz and a wavelength of 3 m. What is its speed?', 60, 'v = f λ = 20 × 3 = 60 m/s.', { unit: 'm/s', hint: 'v = f λ' }),
                fill('phys-wave-pq3', 'The angle of incidence equals the angle of [[1]].', [['reflection']], 'This is the law of reflection.'),
                multi('phys-wave-pq4', 'Select ALL the transverse waves.', ['Light', 'Waves on a string', 'Water surface waves', 'Sound'], [0, 1, 2], 'Light, waves on a string and water surface waves are transverse. Sound is longitudinal.'),
              ],
            }),
            pg('phys-wave-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('phys-wave-qq1', 'Sound can travel through a vacuum.', false, 'Sound needs a medium to travel through, so it cannot travel through a vacuum.'),
                num('phys-wave-qq2', 'A wave travels at 340 m/s with a frequency of 170 Hz. What is its wavelength?', 2, 'λ = v ÷ f = 340 ÷ 170 = 2 m.', { unit: 'm', hint: 'Rearrange v = f λ.' }),
                mcq('phys-wave-qq3', 'Which list shows the electromagnetic spectrum in order of increasing frequency?', ['Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma', 'Gamma, X-ray, ultraviolet, visible, infrared, microwave, radio', 'Radio, infrared, microwave, visible, X-ray, ultraviolet, gamma', 'Visible, radio, gamma, microwave, X-ray, infrared, ultraviolet'], 0, 'From lowest to highest frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.'),
              ],
              blocks: [key('v = f λ. Reflection: angle of incidence = angle of reflection. Refraction: a change of speed at a boundary. All EM waves are transverse and travel at 3 × 10⁸ m/s in a vacuum.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Waves checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('phys-wave-cp1', 'Which part of the electromagnetic spectrum has the longest wavelength?', ['Radio waves', 'Gamma rays', 'X-rays', 'Visible light'], 0, 'Radio waves have the lowest frequency and the longest wavelength.'),
          fill('phys-wave-cp2', 'The number of waves that pass a point each second is the [[1]].', [['frequency']], 'Frequency is measured in hertz (Hz).'),
          num('phys-wave-cp3', 'A wave has a speed of 12 m/s and a wavelength of 0.5 m. What is its frequency?', 24, 'f = v ÷ λ = 12 ÷ 0.5 = 24 Hz.', { unit: 'Hz', hint: 'Rearrange v = f λ.' }),
          mcq('phys-wave-cp4', 'Why does a ray of light bend when it enters glass from air?', ['Its speed changes', 'It is absorbed completely', 'Its frequency becomes zero', 'It turns into a sound wave'], 0, 'Light slows down when it enters glass, so it changes direction (refracts).'),
          mcq('phys-wave-cp5', 'Which electromagnetic waves are ionising and can damage living cells?', ['Ultraviolet, X-rays and gamma rays', 'Radio and microwaves only', 'Infrared and visible light only', 'Sound waves'], 0, 'Ultraviolet, X-rays and gamma rays carry enough energy to ionise atoms and damage cells.'),
        ],
      },
      booster: [
        fill('phys-wave-b1', 'In a transverse wave, the vibrations are [[1]] to the direction of travel.', [['perpendicular', 'at right angles']], 'Transverse vibrations are perpendicular (at right angles) to the direction of travel.'),
        mcq('phys-wave-b2', 'What is the unit of frequency?', ['Hertz (Hz)', 'Metre (m)', 'Second (s)', 'Newton (N)'], 0, 'Frequency is measured in hertz (Hz), waves per second.'),
        num('phys-wave-b3', 'A wave has a frequency of 100 Hz and a wavelength of 2 m. What is its speed?', 200, 'v = f λ = 100 × 2 = 200 m/s.', { unit: 'm/s' }),
      ],
    },
    {
      id: 'gcse-magnetism',
      title: 'Magnetism and electromagnetism',
      strand: 'Physics — magnetism',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Magnetic fields, electromagnets, the motor effect, electromagnetic induction and transformers.',
      objectives: [
        'Describe magnetic fields, electromagnets and the motor effect.',
        'Explain electromagnetic induction and transformers.',
      ],
      skills: ['Describing magnetic fields', 'Using F = B I L', 'Using the transformer equation'],
      specRefs: SPEC_REFS('Magnetism and electromagnetism (4.7)', 'Magnetism and the motor effect; electromagnetic induction (Topics 12–13)', 'Electricity and magnetism (P3)'),
      lessons: [
        {
          id: 'phys-magnetism-electromagnets',
          title: 'Magnetic fields, motors and transformers',
          subtitle: 'From compasses to the National Grid',
          objective: 'Describe magnetic fields and electromagnets, explain the motor effect and electromagnetic induction, and use the transformer equation.',
          minutes: 12,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Magnetic field', meaning: 'The region around a magnet or a current where another magnet or a current-carrying wire feels a force.' },
            { term: 'Electromagnet', meaning: 'A coil of wire carrying a current, often with an iron core, that acts as a magnet which can be switched on and off.' },
            { term: 'Motor effect', meaning: 'The force on a current-carrying conductor placed at right angles to a magnetic field.' },
            { term: 'Electromagnetic induction', meaning: 'The creation of a potential difference in a conductor when the magnetic field linking it changes.' },
          ],
          flashcards: [
            fc('What is the motor effect?', 'The force on a current-carrying conductor in a magnetic field when the current is at right angles to the field.'),
            fc('How can you make an electromagnet stronger?', 'Increase the current, increase the number of turns on the coil, or add an iron core.'),
            fc('What is electromagnetic induction?', 'A potential difference is induced in a conductor when there is a change in the magnetic field linking it, for example when a magnet moves in or out of a coil.'),
            fc('Write the transformer equation.', 'Primary p.d. ÷ secondary p.d. = turns on primary ÷ turns on secondary.'),
          ],
          pages: [
            pg('phys-mag-p1', 'teach', 'Magnets and electromagnets', {
              tutorLine: 'I’m Volt. Magnetism and electricity are two sides of the same force. Let’s see how a current can make a magnet, and a magnet can make a current.',
              blocks: [
                p('Like magnetic poles **repel** and unlike poles **attract**. A magnetic field is shown by field lines with arrows pointing from **north to south** outside the magnet. Closely spaced lines show a strong field. The field between two opposite poles is uniform: lines are parallel and evenly spaced. We can plot a field with a small plotting compass.'),
                p('A current flowing through a wire creates a magnetic field around it. A coil of wire (a **solenoid**) strengthens the field. Adding an **iron core** makes a strong **electromagnet**, which can be switched on and off. Electromagnets are used in cranes, relays, speakers and door locks.'),
                eg('Making an electromagnet stronger', ['Increase the current through the coil.', 'Increase the number of turns of wire.', 'Add an iron core.'], 'More current, more turns, iron core'),
                key('Magnetic field lines point from north to south outside a magnet. An electromagnet can be switched on and off, unlike a permanent magnet.', 'Remember'),
              ],
            }),
            pg('phys-mag-p2', 'teach', 'The motor effect, induction and transformers', {
              blocks: [
                p('When a wire carrying a current is at right angles to a magnetic field, it feels a force. This is the **motor effect**. The force is increased by a larger current, a stronger magnetic field, or a longer length of wire in the field: **F = B I L**. Use **Fleming’s left-hand rule**: thumb = force (motion), first finger = field, second finger = current.'),
                p('A simple electric motor uses the motor effect. A **split-ring commutator** reverses the current in the coil every half turn, so the force keeps pushing the coil in the same direction of rotation.'),
                p('If a conductor experiences a **changing** magnetic field (for example, a magnet moved in or out of a coil), a potential difference is **induced** across its ends. This is **electromagnetic induction**, and it is how generators produce electricity. Moving the magnet faster, using a stronger magnet, or using more turns increases the induced p.d.'),
                p('A **transformer** changes the size of an alternating p.d. It only works with **alternating current**, because the magnetic field in the iron core must keep changing. A **step-up** transformer has more turns on the secondary coil and raises the p.d.; a **step-down** transformer has fewer turns on the secondary coil and lowers the p.d.'),
                key('Transformer equation: Vp ÷ Vs = Np ÷ Ns. If Ns is greater than Np, the transformer is step-up.', 'Transformer equation'),
                p('The National Grid uses step-up transformers to transmit electricity at very high p.d. and low current. A smaller current means less energy is lost by heating in the transmission cables.'),
              ],
            }),
            pg('phys-mag-p3', 'example', 'Calculations', {
              blocks: [
                eg('Force on a wire', ['A 0.2 m length of wire carries a current of 2 A at right angles to a magnetic field of flux density 0.5 T.', 'F = B I L = 0.5 × 2 × 0.2 = 0.2 N.'], '0.2 N'),
                eg('Step-up transformer', ['A transformer has 100 turns on the primary and 500 turns on the secondary. The primary p.d. is 12 V.', 'Vs = Vp × Ns ÷ Np = 12 × 500 ÷ 100 = 60 V.', 'Ns is greater than Np, so it is a step-up transformer.'], '60 V'),
                eg('Induction', ['A magnet is pushed quickly into a coil and then slowly into the same coil.', 'The quicker push changes the magnetic field faster, so it induces a larger p.d.'], 'Faster movement gives a larger induced p.d.'),
                tip('Use your left hand for the motor effect (force). Remember: first finger = field, second finger = current, thumb = motion.', 'Exam tip'),
              ],
            }),
            pg('phys-mag-p4', 'practice', 'Your turn', {
              questions: [
                mcq('phys-mag-pq1', 'Two bar magnets are brought together with their north poles facing each other. What happens?', ['They repel each other', 'They attract each other', 'Nothing happens at all', 'They both turn into south poles'], 0, 'Like poles repel. North repels north.'),
                fill('phys-mag-pq2', 'A transformer only works with [[1]] current because the magnetic field must keep changing.', [['alternating', 'a.c.', 'ac']], 'Transformers need a changing magnetic field, so they only work with alternating current.'),
                num('phys-mag-pq3', 'A transformer has 200 turns on the primary and 50 turns on the secondary. The primary p.d. is 240 V. What is the secondary p.d.?', 60, 'Vs = Vp × Ns ÷ Np = 240 × 50 ÷ 200 = 60 V.', { unit: 'V', hint: 'Vs = Vp × Ns ÷ Np' }),
                multi('phys-mag-pq4', 'Select ALL the ways to increase the strength of an electromagnet.', ['Increase the current', 'Add more turns of wire', 'Place an iron core inside the coil', 'Use a plastic core instead of iron'], [0, 1, 2], 'More current gives a stronger field, more turns strengthen the field, and an iron core concentrates it. A plastic core is not magnetic.'),
              ],
            }),
            pg('phys-mag-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('phys-mag-qq1', 'Outside a magnet, magnetic field lines point from the south pole to the north pole.', false, 'Outside a magnet, field lines point from the north pole to the south pole.'),
                num('phys-mag-qq2', 'A 0.5 m wire carrying a current of 4 A sits at right angles to a magnetic field of flux density 0.2 T. What is the force on the wire?', 0.4, 'F = B I L = 0.2 × 4 × 0.5 = 0.4 N.', { unit: 'N', hint: 'F = B I L' }),
                mcq('phys-mag-qq3', 'Why is the potential difference stepped up before transmission in the National Grid?', ['To reduce the current, so less energy is lost as heat in the cables', 'To increase the current and heat the cables', 'To make the cables lighter', 'To change the frequency of the supply to 50 Hz'], 0, 'For the same power, a higher p.d. means a lower current. Lower current means less heating in the cables.'),
              ],
              blocks: [key('Field lines: north to south outside a magnet. Motor effect: F = B I L (Fleming’s left hand). Transformer: Vp ÷ Vs = Np ÷ Ns, alternating current only.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Magnetism checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('phys-mag-cp1', 'What happens to a wire carrying a current when it is placed at right angles to a magnetic field?', ['It experiences a force', 'It melts immediately', 'It becomes non-magnetic', 'It loses its charge'], 0, 'This is the motor effect. The wire feels a force.'),
          fill('phys-mag-cp2', 'Electromagnetic [[1]] is the production of a potential difference when a magnetic field changes near a conductor.', [['induction']], 'Changing magnetic fields induce a potential difference: electromagnetic induction.'),
          mcq('phys-mag-cp3', 'Which part of a simple electric motor reverses the current in the coil every half turn?', ['Split-ring commutator', 'Slip rings', 'Iron core', 'The battery'], 0, 'The split-ring commutator reverses the current every half turn so that the coil keeps rotating in the same direction.'),
          num('phys-mag-cp4', 'A step-down transformer has 400 turns on the primary and 100 turns on the secondary. The primary p.d. is 230 V. What is the secondary p.d.?', 57.5, 'Vs = Vp × Ns ÷ Np = 230 × 100 ÷ 400 = 57.5 V.', { unit: 'V', hint: 'Vs = Vp × Ns ÷ Np' }),
          mcq('phys-mag-cp5', 'What is an advantage of an electromagnet over a permanent magnet?', ['It can be switched on and off', 'It never needs a current', 'It always repels iron', 'It has no magnetic field'], 0, 'An electromagnet only works while a current flows, so it can be switched on and off.'),
        ],
      },
      booster: [
        mcq('phys-mag-b1', 'Which pole do magnetic field lines point away from outside a magnet?', ['North pole', 'South pole', 'The centre', 'Both poles'], 0, 'Outside a magnet, field lines point away from the north pole and towards the south pole.'),
        fill('phys-mag-b2', 'A step-up transformer has more turns on the [[1]] coil.', [['secondary']], 'In a step-up transformer the secondary coil has more turns, so the secondary p.d. is higher.'),
        mcq('phys-mag-b3', 'Which rule helps you find the direction of the force on a current-carrying wire in a magnetic field?', ['Fleming’s left-hand rule', 'The wave equation', 'Hooke’s law', 'The transformer equation'], 0, 'Fleming’s left-hand rule: thumb = force, first finger = field, second finger = current.'),
      ],
    },
  ],
});
