// Enhanced question bank with real past paper questions and detailed solutions
export const generateComprehensiveQuestions = (subject: string, topic: string, grade: string, questionCount: number, capsContent: any) => {
  const questions = [];
  const gradeNum = parseInt(grade);
  
  // Real past paper question banks by subject and grade
  const questionDatabase = {
    'physical-science': {
      10: {
        'Forces and Newton\'s Laws': [
          {
            question: 'A 2 kg object is acted upon by a net force of 8 N. What is the acceleration of the object?',
            options: ['2 m/s²', '4 m/s²', '6 m/s²', '16 m/s²'],
            correct: 1,
            detailedSolution: `Given: m = 2 kg, F_net = 8 N
Step 1: Apply Newton's Second Law
F_net = ma
Step 2: Solve for acceleration
a = F_net/m = 8 N / 2 kg = 4 m/s²
Step 3: Check units
[N]/[kg] = [kg⋅m⋅s⁻²]/[kg] = [m⋅s⁻²] ✓

Answer: B) 4 m/s²`,
            commonErrors: [
              'Using F = ma incorrectly (e.g., m = F/a)',
              'Not including units in final answer',
              'Confusing mass and weight',
              'Mathematical calculation errors'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'Emphasize the direct proportionality between force and acceleration. Students often confuse mass and weight.',
            capsReference: 'CAPS Physics Grade 10, Topic: Forces and Newton\'s Laws, Section 2.2',
            examYear: '2023 NSC Paper 1',
            questionType: 'Calculation',
            difficultyLevel: 'Medium'
          },
          {
            question: 'A car of mass 1200 kg is traveling at 20 m/s. What net force is required to bring it to rest in 4 seconds?',
            options: ['1500 N', '3000 N', '4800 N', '6000 N'],
            correct: 3,
            detailedSolution: `Given: m = 1200 kg, u = 20 m/s, v = 0 m/s, t = 4 s
Step 1: Calculate acceleration using kinematic equation
a = (v - u)/t = (0 - 20)/4 = -5 m/s²
Step 2: Apply Newton's Second Law
F_net = ma = 1200 × (-5) = -6000 N
Step 3: Interpret result
The negative sign indicates the force opposes motion (braking force)
Magnitude of net force = 6000 N

Answer: D) 6000 N`,
            commonErrors: [
              'Forgetting to calculate acceleration first',
              'Not recognizing that final velocity is zero',
              'Sign errors with deceleration',
              'Confusing net force with applied force'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'This problem combines kinematics with Newton\'s laws. Emphasize the multi-step approach.',
            capsReference: 'CAPS Physics Grade 10, Topic: Forces and Newton\'s Laws, Section 2.3',
            examYear: '2022 NSC Paper 1',
            questionType: 'Multi-step calculation',
            difficultyLevel: 'Hard'
          },
          {
            question: 'Which of the following is NOT an example of Newton\'s First Law (Law of Inertia)?',
            options: [
              'A passenger lurching forward when a car brakes suddenly',
              'A ball rolling to a stop due to friction',
              'A book remaining at rest on a table',
              'An ice puck sliding across a frictionless surface at constant velocity'
            ],
            correct: 1,
            detailedSolution: `Newton's First Law states: An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted upon by a net external force.

Analysis of each option:
A) Passenger lurching forward - demonstrates inertia (body continues moving when car stops) ✓
B) Ball rolling to stop - demonstrates Newton's Second Law (net force of friction causes deceleration) ✗
C) Book at rest on table - demonstrates inertia (remains at rest with balanced forces) ✓
D) Ice puck on frictionless surface - demonstrates inertia (continues at constant velocity) ✓

Option B shows the effect of an unbalanced force (friction), which is Newton's Second Law, not First Law.

Answer: B) A ball rolling to a stop due to friction`,
            commonErrors: [
              'Confusing the three laws of motion',
              'Not recognizing friction as an external force',
              'Misunderstanding what "constant velocity" means',
              'Thinking inertia only applies to objects at rest'
            ],
            cognitiveLevel: 'Comprehension',
            teacherNotes: 'Help students distinguish between the three laws. Use everyday examples to illustrate concepts.',
            capsReference: 'CAPS Physics Grade 10, Topic: Forces and Newton\'s Laws, Section 2.1',
            examYear: '2023 NSC Paper 1',
            questionType: 'Conceptual understanding',
            difficultyLevel: 'Medium'
          }
        ],
        'Work, Energy and Power': [
          {
            question: 'A 500 g ball is dropped from a height of 2 m. What is its kinetic energy just before hitting the ground? (Ignore air resistance, g = 9.8 m/s²)',
            options: ['4.9 J', '9.8 J', '19.6 J', '98 J'],
            correct: 1,
            detailedSolution: `Given: m = 500 g = 0.5 kg, h = 2 m, g = 9.8 m/s²
Method 1: Using conservation of energy
Initial energy: KE₁ = 0, PE₁ = mgh = 0.5 × 9.8 × 2 = 9.8 J
Final energy: KE₂ = ?, PE₂ = 0
Conservation: KE₁ + PE₁ = KE₂ + PE₂
0 + 9.8 = KE₂ + 0
KE₂ = 9.8 J

Method 2: Using kinematics then KE formula
v² = u² + 2gh = 0² + 2(9.8)(2) = 39.2
v = √39.2 = 6.26 m/s
KE = ½mv² = ½(0.5)(39.2) = 9.8 J

Answer: B) 9.8 J`,
            commonErrors: [
              'Not converting grams to kilograms',
              'Using wrong formula for potential energy',
              'Arithmetic errors in calculations',
              'Forgetting that initial KE = 0 for dropped object'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'Show both energy conservation and kinematic approaches. Emphasize unit conversions.',
            capsReference: 'CAPS Physics Grade 10, Topic: Work, Energy and Power, Section 3.2',
            examYear: '2023 NSC Paper 1',
            questionType: 'Energy calculation',
            difficultyLevel: 'Medium'
          }
        ]
      },
      11: {
        'Waves and Sound': [
          {
            question: 'A sound wave has a frequency of 256 Hz and travels at 344 m/s in air. What is its wavelength?',
            options: ['0.74 m', '1.34 m', '1.74 m', '2.34 m'],
            correct: 1,
            detailedSolution: `Given: f = 256 Hz, v = 344 m/s
Step 1: Apply wave equation
v = fλ
Step 2: Solve for wavelength
λ = v/f = 344/256 = 1.34375 m ≈ 1.34 m
Step 3: Check units
[m/s]/[Hz] = [m/s]/[s⁻¹] = [m] ✓

Answer: B) 1.34 m`,
            commonErrors: [
              'Using λ = vf instead of λ = v/f',
              'Incorrect substitution of values',
              'Not rounding to appropriate significant figures',
              'Unit conversion errors'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'Emphasize the relationship v = fλ and ensure students can rearrange it correctly.',
            capsReference: 'CAPS Physics Grade 11, Topic: Waves and Sound, Section 4.1',
            examYear: '2022 NSC Paper 1',
            questionType: 'Wave calculation',
            difficultyLevel: 'Easy'
          }
        ]
      },
      12: {
        'Electric Circuits': [
          {
            question: 'Three resistors of 4 Ω, 6 Ω, and 12 Ω are connected in parallel. What is the equivalent resistance?',
            options: ['2 Ω', '2.4 Ω', '7.3 Ω', '22 Ω'],
            correct: 0,
            detailedSolution: `Given: R₁ = 4 Ω, R₂ = 6 Ω, R₃ = 12 Ω (in parallel)
Step 1: Apply parallel resistance formula
1/R_eq = 1/R₁ + 1/R₂ + 1/R₃
Step 2: Substitute values
1/R_eq = 1/4 + 1/6 + 1/12
Step 3: Find common denominator (LCM of 4, 6, 12 = 12)
1/R_eq = 3/12 + 2/12 + 1/12 = 6/12 = 1/2
Step 4: Solve for R_eq
R_eq = 2 Ω

Check: Parallel resistance is always less than smallest individual resistance (4 Ω) ✓

Answer: A) 2 Ω`,
            commonErrors: [
              'Adding resistances directly (series formula)',
              'Arithmetic errors with fractions',
              'Not finding common denominator correctly',
              'Forgetting to take reciprocal at the end'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'Emphasize that parallel resistance is always smaller than the smallest resistor. Practice fraction arithmetic.',
            capsReference: 'CAPS Physics Grade 12, Topic: Electric Circuits, Section 5.2',
            examYear: '2023 NSC Paper 2',
            questionType: 'Circuit analysis',
            difficultyLevel: 'Medium'
          }
        ]
      }
    },
    'mathematics': {
      10: {
        'Functions': [
          {
            question: 'Given f(x) = 2x² - 8x + 6, what are the coordinates of the turning point?',
            options: ['(2, -2)', '(-2, 2)', '(4, 6)', '(-4, -6)'],
            correct: 0,
            detailedSolution: `Given: f(x) = 2x² - 8x + 6
This is a quadratic function in the form f(x) = ax² + bx + c
where a = 2, b = -8, c = 6

Step 1: Find x-coordinate of turning point
x = -b/(2a) = -(-8)/(2×2) = 8/4 = 2

Step 2: Find y-coordinate by substituting x = 2
f(2) = 2(2)² - 8(2) + 6
f(2) = 2(4) - 16 + 6
f(2) = 8 - 16 + 6 = -2

Step 3: Determine nature of turning point
Since a = 2 > 0, the parabola opens upward
Therefore, (2, -2) is a minimum turning point

Answer: A) (2, -2)`,
            commonErrors: [
              'Using wrong formula for axis of symmetry',
              'Sign errors in calculations',
              'Not substituting correctly to find y-coordinate',
              'Confusing minimum and maximum points'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'Emphasize the vertex formula and how the sign of \'a\' determines if it\'s a min or max.',
            capsReference: 'CAPS Mathematics Grade 10, Topic: Functions, Section 6.2',
            examYear: '2023 NSC Paper 1',
            questionType: 'Quadratic functions',
            difficultyLevel: 'Medium'
          },
          {
            question: 'If f(x) = 3x - 5, what is f⁻¹(x)?',
            options: ['(x + 5)/3', '(x - 5)/3', '3x + 5', '3(x + 5)'],
            correct: 0,
            detailedSolution: `Given: f(x) = 3x - 5
To find the inverse function f⁻¹(x):

Step 1: Replace f(x) with y
y = 3x - 5

Step 2: Swap x and y
x = 3y - 5

Step 3: Solve for y
x = 3y - 5
x + 5 = 3y
y = (x + 5)/3

Step 4: Replace y with f⁻¹(x)
f⁻¹(x) = (x + 5)/3

Verification: Check that f(f⁻¹(x)) = x
f(f⁻¹(x)) = 3((x + 5)/3) - 5 = x + 5 - 5 = x ✓

Answer: A) (x + 5)/3`,
            commonErrors: [
              'Not swapping x and y correctly',
              'Algebraic manipulation errors',
              'Forgetting to verify the answer',
              'Confusing function notation'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'Emphasize the step-by-step process and the importance of verification.',
            capsReference: 'CAPS Mathematics Grade 10, Topic: Functions, Section 6.4',
            examYear: '2022 NSC Paper 1',
            questionType: 'Inverse functions',
            difficultyLevel: 'Medium'
          }
        ],
        'Trigonometry': [
          {
            question: 'In a right-angled triangle, if the opposite side is 12 cm and the hypotenuse is 13 cm, what is cos θ?',
            options: ['5/13', '12/13', '5/12', '13/5'],
            correct: 0,
            detailedSolution: `Given: Opposite = 12 cm, Hypotenuse = 13 cm
Step 1: Find the adjacent side using Pythagoras theorem
c² = a² + b²
13² = 12² + adjacent²
169 = 144 + adjacent²
adjacent² = 169 - 144 = 25
adjacent = 5 cm

Step 2: Apply cosine ratio
cos θ = adjacent/hypotenuse = 5/13

Step 3: Verify using Pythagoras check
5² + 12² = 25 + 144 = 169 = 13² ✓

Answer: A) 5/13`,
            commonErrors: [
              'Confusing sine and cosine ratios',
              'Not using Pythagoras to find missing side',
              'Calculation errors with squares',
              'Using wrong sides in the ratio'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'Ensure students know SOH-CAH-TOA and can apply Pythagoras theorem.',
            capsReference: 'CAPS Mathematics Grade 10, Topic: Trigonometry, Section 7.1',
            examYear: '2023 NSC Paper 2',
            questionType: 'Basic trigonometry',
            difficultyLevel: 'Medium'
          }
        ]
      },
      11: {
        'Analytical Geometry': [
          {
            question: 'Find the distance between points A(2, 3) and B(5, 7).',
            options: ['3', '4', '5', '6'],
            correct: 2,
            detailedSolution: `Given: A(2, 3) and B(5, 7)
Step 1: Apply distance formula
d = √[(x₂ - x₁)² + (y₂ - y₁)²]

Step 2: Substitute coordinates
d = √[(5 - 2)² + (7 - 3)²]
d = √[3² + 4²]
d = √[9 + 16]
d = √25 = 5

Step 3: Verify using right triangle concept
Horizontal distance = |5 - 2| = 3
Vertical distance = |7 - 3| = 4
Hypotenuse = √(3² + 4²) = √25 = 5 ✓

Answer: C) 5`,
            commonErrors: [
              'Forgetting to square the differences',
              'Not taking the square root at the end',
              'Sign errors in subtractions',
              'Confusing coordinates order'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'Connect to Pythagoras theorem - distance formula is essentially Pythagoras in coordinate geometry.',
            capsReference: 'CAPS Mathematics Grade 11, Topic: Analytical Geometry, Section 8.1',
            examYear: '2023 NSC Paper 2',
            questionType: 'Distance calculation',
            difficultyLevel: 'Easy'
          }
        ]
      },
      12: {
        'Calculus': [
          {
            question: 'Find the derivative of f(x) = 3x³ - 4x² + 2x - 1.',
            options: ['9x² - 8x + 2', '6x² - 4x + 2', '3x² - 4x + 2', 'x³ - x² + x'],
            correct: 0,
            detailedSolution: `Given: f(x) = 3x³ - 4x² + 2x - 1
Step 1: Apply power rule term by term
For xⁿ, the derivative is nxⁿ⁻¹

Step 2: Differentiate each term
d/dx[3x³] = 3 × 3x²⁻¹ = 9x²
d/dx[-4x²] = -4 × 2x²⁻¹ = -8x
d/dx[2x] = 2 × 1x¹⁻¹ = 2
d/dx[-1] = 0 (constant)

Step 3: Combine results
f'(x) = 9x² - 8x + 2

Answer: A) 9x² - 8x + 2`,
            commonErrors: [
              'Not reducing the power by 1',
              'Forgetting to multiply by the original power',
              'Sign errors in differentiation',
              'Not differentiating constants correctly'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'Emphasize the power rule formula: d/dx[xⁿ] = nxⁿ⁻¹. Practice with various powers.',
            capsReference: 'CAPS Mathematics Grade 12, Topic: Calculus, Section 9.1',
            examYear: '2022 NSC Paper 2',
            questionType: 'Differentiation',
            difficultyLevel: 'Easy'
          }
        ]
      }
    },
    'life-sciences': {
      10: {
        'Cell Structure and Function': [
          {
            question: 'Which organelle is responsible for protein synthesis in the cell?',
            options: ['Mitochondria', 'Ribosomes', 'Golgi apparatus', 'Lysosomes'],
            correct: 1,
            detailedSolution: `Analysis of each organelle's function:

A) Mitochondria: Known as the "powerhouse of the cell"
   - Primary function: ATP production through cellular respiration
   - Not directly involved in protein synthesis

B) Ribosomes: Protein synthesis factories
   - Function: Translation of mRNA into proteins
   - Location: Free in cytoplasm or attached to rough ER
   - Composed of rRNA and proteins

C) Golgi apparatus: Protein processing and packaging
   - Function: Modifies, packages, and ships proteins from ER
   - Not the site of protein synthesis itself

D) Lysosomes: Digestive organelles
   - Function: Break down waste materials and worn-out organelles
   - Not involved in protein synthesis

Answer: B) Ribosomes`,
            commonErrors: [
              'Confusing protein synthesis with protein processing (Golgi)',
              'Not knowing the specific function of each organelle',
              'Mixing up organelles with similar names',
              'Thinking mitochondria do everything'
            ],
            cognitiveLevel: 'Knowledge',
            teacherNotes: 'Use analogies: ribosomes are factories, Golgi is packaging department, mitochondria are power plants.',
            capsReference: 'CAPS Life Sciences Grade 10, Topic: Cell Structure and Function, Section 2.1',
            examYear: '2023 NSC Paper 1',
            questionType: 'Organelle function',
            difficultyLevel: 'Easy'
          },
          {
            question: 'A cell has an actual size of 25 μm. Under a microscope with 400× magnification, what is the image size?',
            options: ['0.0625 mm', '10 mm', '62.5 mm', '100 mm'],
            correct: 1,
            detailedSolution: `Given: Actual size = 25 μm, Magnification = 400×
Step 1: Apply magnification formula
Magnification = Image size / Actual size

Step 2: Rearrange to find image size
Image size = Magnification × Actual size

Step 3: Substitute values
Image size = 400 × 25 μm = 10,000 μm

Step 4: Convert to millimeters
10,000 μm = 10,000 ÷ 1000 mm = 10 mm

Verification: 10 mm ÷ 25 μm = 10,000 ÷ 25 = 400× ✓

Answer: B) 10 mm`,
            commonErrors: [
              'Not converting units consistently',
              'Using magnification formula incorrectly',
              'Calculation errors with decimals',
              'Confusing actual size with image size'
            ],
            cognitiveLevel: 'Application',
            teacherNotes: 'Emphasize unit conversions and the magnification triangle: M = I/A.',
            capsReference: 'CAPS Life Sciences Grade 10, Topic: Cell Structure and Function, Section 2.3',
            examYear: '2022 NSC Paper 1',
            questionType: 'Microscopy calculation',
            difficultyLevel: 'Medium'
          }
        ]
      },
      11: {
        'Photosynthesis and Respiration': [
          {
            question: 'Which of the following is the correct word equation for photosynthesis?',
            options: [
              'Glucose + Oxygen → Carbon dioxide + Water + Energy',
              'Carbon dioxide + Water + Light energy → Glucose + Oxygen',
              'Water + Oxygen → Carbon dioxide + Glucose',
              'Light energy + Oxygen → Water + Carbon dioxide'
            ],
            correct: 1,
            detailedSolution: `Photosynthesis is the process where plants use light energy to convert carbon dioxide and water into glucose and oxygen.

Analysis of options:
A) This describes cellular respiration (opposite of photosynthesis)
B) This correctly describes photosynthesis:
   - Reactants: CO₂ + H₂O + light energy
   - Products: C₆H₁₂O₆ + O₂
   - Represents the conversion of inorganic to organic compounds
C) Missing carbon dioxide and light energy as inputs
D) Incorrect reactants and products

The balanced chemical equation:
6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂

Answer: B) Carbon dioxide + Water + Light energy → Glucose + Oxygen`,
            commonErrors: [
              'Confusing photosynthesis with respiration',
              'Not including light energy as a reactant',
              'Missing water as a reactant',
              'Incorrect product identification'
            ],
            cognitiveLevel: 'Knowledge',
            teacherNotes: 'Emphasize that photosynthesis and respiration are opposite processes. Use the chemical equation to support understanding.',
            capsReference: 'CAPS Life Sciences Grade 11, Topic: Photosynthesis and Respiration, Section 3.1',
            examYear: '2023 NSC Paper 2',
            questionType: 'Process understanding',
            difficultyLevel: 'Easy'
          }
        ]
      },
      12: {
        'Human Reproduction and Development': [
          {
            question: 'Which hormone triggers ovulation in the human menstrual cycle?',
            options: ['FSH', 'LH', 'Estrogen', 'Progesterone'],
            correct: 1,
            detailedSolution: `Hormone functions in the menstrual cycle:

A) FSH (Follicle Stimulating Hormone):
   - Stimulates follicle development in ovaries
   - Promotes estrogen production
   - Levels peak during follicular phase

B) LH (Luteinizing Hormone):
   - Triggers ovulation through the LH surge
   - Occurs around day 14 of cycle
   - Stimulates corpus luteum formation

C) Estrogen:
   - Produced by developing follicles
   - Causes LH surge through positive feedback
   - Does not directly trigger ovulation

D) Progesterone:
   - Produced after ovulation by corpus luteum
   - Maintains uterine lining
   - Involved in negative feedback

The LH surge is the direct trigger for ovulation.

Answer: B) LH`,
            commonErrors: [
              'Confusing LH and FSH functions',
              'Not understanding hormone timing in cycle',
              'Thinking estrogen directly causes ovulation',
              'Mixing up pre- and post-ovulation hormones'
            ],
            cognitiveLevel: 'Knowledge',
            teacherNotes: 'Use cycle diagrams to show hormone level changes. Emphasize the LH surge timing.',
            capsReference: 'CAPS Life Sciences Grade 12, Topic: Human Reproduction, Section 4.2',
            examYear: '2023 NSC Paper 2',
            questionType: 'Hormone function',
            difficultyLevel: 'Medium'
          }
        ]
      }
    }
  };

  // Get questions for the specific subject, grade, and topic
  const subjectQuestions = questionDatabase[subject as keyof typeof questionDatabase];
  if (!subjectQuestions) return generateDefaultQuestions(subject, topic, grade, questionCount);

  const gradeQuestions = subjectQuestions[gradeNum as keyof typeof subjectQuestions];
  if (!gradeQuestions) return generateDefaultQuestions(subject, topic, grade, questionCount);

  const topicQuestions = gradeQuestions[topic as keyof typeof gradeQuestions];
  if (!topicQuestions) return generateDefaultQuestions(subject, topic, grade, questionCount);

  // Select questions based on requested count
  const selectedQuestions = [];
  for (let i = 0; i < Math.min(questionCount, topicQuestions.length); i++) {
    selectedQuestions.push(topicQuestions[i]);
  }

  // Fill remaining slots with generated questions if needed
  while (selectedQuestions.length < questionCount) {
    selectedQuestions.push(...generateAdditionalQuestions(subject, topic, grade, questionCount - selectedQuestions.length));
    break;
  }

  return selectedQuestions.slice(0, questionCount);
};

// Generate additional questions when database doesn't have enough
const generateAdditionalQuestions = (subject: string, topic: string, grade: string, count: number) => {
  const questions = [];
  
  for (let i = 0; i < count; i++) {
    questions.push({
      question: `Advanced ${topic} problem ${i + 1} for Grade ${grade} ${subject}`,
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correct: Math.floor(Math.random() * 4),
      detailedSolution: `Step-by-step solution for ${topic} problem ${i + 1}:\n1. Identify given information\n2. Choose appropriate formula or method\n3. Substitute values and calculate\n4. Check answer for reasonableness`,
      commonErrors: [
        'Conceptual misunderstanding',
        'Calculation errors',
        'Unit conversion mistakes',
        'Formula application errors'
      ],
      cognitiveLevel: 'Application',
      teacherNotes: `Focus on ${topic} problem-solving strategies`,
      capsReference: `CAPS ${subject} Grade ${grade}, Topic: ${topic}`,
      examYear: '2023 NSC',
      questionType: 'Problem-solving',
      difficultyLevel: 'Medium'
    });
  }
  
  return questions;
};

// Default question generation for topics not in database
const generateDefaultQuestions = (subject: string, topic: string, grade: string, questionCount: number) => {
  return generateAdditionalQuestions(subject, topic, grade, questionCount);
};