const syllabus = {
  JSS1: {
    description: "Build your foundations in life, materials, energy and the world around you.",
    subjects: [
      {
        name: "Biology",
        label: "Life science",
        icon: "🌱",
        className: "biology",
        introduction: "Study living things, their basic needs and how they relate to their surroundings.",
        topics: ["Living and non-living things", "Classification of plants and animals", "Parts and functions of plants", "The human body and personal hygiene", "Habitats and simple food chains"]
      },
      {
        name: "Chemistry",
        label: "Matter and materials",
        icon: "⚗️",
        className: "chemistry",
        introduction: "Explore everyday materials and the changes they undergo.",
        topics: ["Matter and its properties", "Solids, liquids and gases", "Changes of state", "Pure and impure substances", "Separation of mixtures"]
      },
      {
        name: "Physics",
        label: "Energy and forces",
        icon: "⚡",
        className: "physics",
        introduction: "Meet the forces, energy and simple machines we see in everyday life.",
        topics: ["Measurement and common units", "Force and simple motion", "Work, energy and power", "Simple machines: levers, pulleys and inclined planes", "Light, shadows and sound"]
      }
    ]
  },
  JSS2: {
    description: "Extend your understanding of organisms, substances, forces and energy.",
    subjects: [
      {
        name: "Biology",
        label: "Life science",
        icon: "🌿",
        className: "biology",
        introduction: "Learn how organisms function, reproduce and interact in their environment.",
        topics: ["Cells as the basic units of life", "Nutrition in plants and animals", "Digestive system and healthy eating", "Reproduction and growth in plants", "Adaptation, ecosystems and conservation"]
      },
      {
        name: "Chemistry",
        label: "Matter and materials",
        icon: "⚗️",
        className: "chemistry",
        introduction: "Investigate the particles and reactions behind familiar substances.",
        topics: ["Elements, compounds and mixtures", "Atoms and simple molecules", "Physical and chemical changes", "Air and water", "Acids, bases and indicators"]
      },
      {
        name: "Physics",
        label: "Energy and forces",
        icon: "⚡",
        className: "physics",
        introduction: "Explore how heat, light, electricity and forces affect the world around you.",
        topics: ["Density and flotation", "Heat transfer and temperature", "Reflection of light and mirrors", "Magnets and magnetic materials", "Electric circuits and safety"]
      }
    ]
  }
};

const subjectGrid = document.querySelector("#subject-grid");
const classDescription = document.querySelector("#class-description");

function renderSyllabus(className) {
  const classSyllabus = syllabus[className];
  classDescription.textContent = classSyllabus.description;
  subjectGrid.replaceChildren();

  classSyllabus.subjects.forEach((subject) => {
    const article = document.createElement("article");
    article.className = `subject-card ${subject.className}`;

    const icon = document.createElement("div");
    icon.className = "subject-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = subject.icon;

    const label = document.createElement("p");
    label.className = "subject-label";
    label.textContent = subject.label;

    const heading = document.createElement("h3");
    heading.textContent = subject.name;

    const introduction = document.createElement("p");
    introduction.textContent = subject.introduction;

    const topicHeading = document.createElement("h4");
    topicHeading.className = "topics-heading";
    topicHeading.textContent = `${className} topics`;

    const topics = document.createElement("ul");
    subject.topics.forEach((topic) => {
      const item = document.createElement("li");
      item.textContent = topic;
      topics.append(item);
    });

    article.append(icon, label, heading, introduction, topicHeading, topics);
    subjectGrid.append(article);
  });
}

document.querySelectorAll(".class-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".class-tab").forEach((classTab) => {
      const isActive = classTab === tab;
      classTab.classList.toggle("is-active", isActive);
      classTab.setAttribute("aria-pressed", String(isActive));
    });
    renderSyllabus(tab.dataset.class);
  });
});

renderSyllabus("JSS1");

const questions = [
  {
    subject: "Biology",
    question: "Which part of a cell contains most of its genetic material?",
    options: ["The nucleus", "The cell membrane", "The cytoplasm", "The cell wall"],
    answer: 0
  },
  {
    question: "Which process do green plants use to make glucose from light energy?",
    options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
    answer: 1
  },
  {
    question: "Which blood cells help defend the body against pathogens?",
    options: ["Red blood cells", "White blood cells", "Platelets", "Nerve cells"],
    answer: 1
  },
  {
    question: "In a food chain, what is the main role of a producer?",
    options: ["To hunt other organisms", "To break down rocks", "To make its own food, usually using sunlight", "To recycle plastic"],
    answer: 2
  },
  {
    question: "Which part of a plant usually absorbs water from the soil?",
    options: ["Flower", "Root", "Fruit", "Leaf"],
    answer: 1
  },
  {
    question: "Which structure forms a boundary around an animal cell?",
    options: ["Cell membrane", "Root hair", "Petal", "Seed coat"],
    answer: 0
  },
  {
    question: "An organism's natural home is called its:",
    options: ["Population", "Habitat", "Skeleton", "Climate"],
    answer: 1
  },
  {
    question: "Which sense organ is mainly used for hearing?",
    options: ["Eye", "Skin", "Ear", "Tongue"],
    answer: 2
  },
  {
    question: "Which of these is a characteristic of living things?",
    options: ["They all have wheels", "They can grow", "They are all made of metal", "They never need energy"],
    answer: 1
  },
  {
    question: "What does a seed need, among other suitable conditions, to begin germinating?",
    options: ["Water", "Cooking oil", "Paint", "Salt crystals"],
    answer: 0
  },
  {
    subject: "Chemistry",
    question: "What is the smallest particle of an element that still has the properties of that element?",
    options: ["A molecule", "An atom", "A cell", "A mixture"],
    answer: 1
  },
  {
    question: "A substance with a pH of 3 is best described as:",
    options: ["Acidic", "Neutral", "Alkaline", "A pure metal"],
    answer: 0
  },
  {
    question: "What is the chemical symbol for oxygen?",
    options: ["Ox", "O", "Og", "Oy"],
    answer: 1
  },
  {
    question: "In which state of matter do particles usually move freely past one another while staying close together?",
    options: ["Solid", "Liquid", "Gas only", "Vacuum"],
    answer: 1
  },
  {
    question: "When ice melts into liquid water, this is a:",
    options: ["Physical change", "Chemical reaction", "Combustion", "Rusting process"],
    answer: 0
  },
  {
    question: "Water (H₂O) is an example of a:",
    options: ["Compound", "Element", "Metal", "Single atom"],
    answer: 0
  },
  {
    question: "Which method can separate insoluble sand from water?",
    options: ["Filtration", "Magnetising", "Freezing the sand", "Using a thermometer"],
    answer: 0
  },
  {
    question: "Air is best described as:",
    options: ["A mixture of gases", "A single element", "A liquid metal", "Pure oxygen only"],
    answer: 0
  },
  {
    question: "Which change is a chemical change?",
    options: ["Cutting paper", "Melting ice", "Rusting iron", "Dissolving sugar"],
    answer: 2
  },
  {
    question: "A solution with a pH greater than 7 is usually:",
    options: ["Alkaline", "Acidic", "Frozen", "A metal"],
    answer: 0
  },
  {
    subject: "Physics",
    question: "What is the SI unit of force?",
    options: ["Joule", "Watt", "Newton", "Volt"],
    answer: 2
  },
  {
    question: "Which kind of energy is stored in a stretched elastic band?",
    options: ["Thermal energy", "Chemical energy", "Elastic potential energy", "Sound energy"],
    answer: 2
  },
  {
    question: "What is the SI unit of length?",
    options: ["Kilogram", "Metre", "Second", "Litre"],
    answer: 1
  },
  {
    question: "A pulley is an example of a:",
    options: ["Simple machine", "Chemical substance", "Living organism", "Sound wave"],
    answer: 0
  },
  {
    question: "How does light usually travel through a uniform transparent material?",
    options: ["In straight lines", "In circles", "Only downhill", "It does not travel"],
    answer: 0
  },
  {
    question: "A clear shadow is most likely formed when light is blocked by a:",
    options: ["Transparent object", "Opaque object", "Beam of light", "Sound wave"],
    answer: 1
  },
  {
    question: "Which material is a good conductor of heat?",
    options: ["Copper", "Wool", "Plastic foam", "Dry wood"],
    answer: 0
  },
  {
    question: "What must usually happen for a simple electric circuit to work?",
    options: ["The circuit must be complete", "The battery must be removed", "The wire must be cut", "The switch must stay open"],
    answer: 0
  },
  {
    question: "Which force pulls objects toward Earth?",
    options: ["Friction", "Gravity", "Magnetism only", "Air resistance"],
    answer: 1
  },
  {
    question: "Which object is most likely to be attracted to a magnet?",
    options: ["Iron nail", "Rubber band", "Paper cup", "Wooden ruler"],
    answer: 0
  }
];

questions.forEach((item, index) => {
  if (index < 10) item.subject = "Biology";
  else if (index < 20) item.subject = "Chemistry";
  else item.subject = "Physics";
});

const extraQuestions = [
  ["Biology", "Where does fertilisation normally occur in humans?", ["Ovary", "Fallopian tube", "Uterus", "Vagina"], 1],
  ["Biology", "Which organ produces bile?", ["Pancreas", "Liver", "Stomach", "Kidney"], 1],
  ["Biology", "What is the basic unit of inheritance?", ["Gene", "Tissue", "Organ", "Species"], 0],
  ["Biology", "Which gas is released during respiration?", ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 1],
  ["Biology", "Which blood vessels carry blood away from the heart?", ["Arteries", "Veins", "Capillaries", "Lymph vessels"], 0],
  ["Biology", "What protects the lungs from friction?", ["Pleural fluid", "Blood plasma", "Saliva", "Mucus"], 0],
  ["Biology", "Which enzyme begins starch digestion in the mouth?", ["Amylase", "Lipase", "Pepsin", "Trypsin"], 0],
  ["Biology", "What is the function of stomata?", ["Gas exchange", "Water storage", "Seed dispersal", "Making flowers"], 0],
  ["Biology", "Which plant tissue transports water?", ["Xylem", "Phloem", "Cambium", "Pith"], 0],
  ["Biology", "Which plant tissue transports food?", ["Xylem", "Phloem", "Epidermis", "Cork"], 1],
  ["Biology", "What is a group of similar cells called?", ["Tissue", "Organ", "System", "Population"], 0],
  ["Biology", "Which vitamin helps prevent rickets?", ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], 2],
  ["Biology", "Which vitamin deficiency can cause scurvy?", ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], 2],
  ["Biology", "What is osmosis?", ["Movement of water through a membrane", "Movement of air", "Growth of plants", "Digestion of starch"], 0],
  ["Biology", "Which organ filters urea from the blood?", ["Kidney", "Liver", "Heart", "Lungs"], 0],
  ["Biology", "Which structure joins muscles to bones?", ["Ligament", "Tendon", "Cartilage", "Joint"], 1],
  ["Biology", "Which structure joins bones to bones?", ["Ligament", "Tendon", "Muscle", "Tissue"], 0],
  ["Biology", "What is ecology?", ["Study of organisms and environment", "Study of rocks", "Study of stars", "Study of machines"], 0],
  ["Biology", "Which organism makes food using light?", ["Producer", "Consumer", "Decomposer", "Parasite"], 0],
  ["Biology", "Which organisms recycle nutrients by breaking down dead matter?", ["Decomposers", "Herbivores", "Carnivores", "Pollinators"], 0],
  ["Biology", "Which nutrient is the main source of body energy?", ["Carbohydrate", "Mineral", "Vitamin", "Water"], 0],
  ["Biology", "Which organ is responsible for pumping blood?", ["Heart", "Liver", "Brain", "Kidney"], 0],
  ["Biology", "Which part of the eye controls the amount of light entering?", ["Iris", "Retina", "Lens", "Cornea"], 0],
  ["Biology", "Which part of the ear helps maintain balance?", ["Semicircular canals", "Eardrum", "Ear lobe", "Pinna"], 0],

  ["Chemistry", "What is the formula for a molecule of water?", ["H₂O", "CO₂", "NaCl", "O₂"], 0],
  ["Chemistry", "Which gas is needed for combustion?", ["Oxygen", "Nitrogen", "Hydrogen", "Carbon dioxide"], 0],
  ["Chemistry", "What is the formula for carbon dioxide?", ["CO₂", "CO", "O₂", "H₂O"], 0],
  ["Chemistry", "Which element has the symbol Na?", ["Nitrogen", "Sodium", "Neon", "Nickel"], 1],
  ["Chemistry", "Which element has the symbol Fe?", ["Fluorine", "Iron", "Fermium", "Francium"], 1],
  ["Chemistry", "Which separation method obtains salt from seawater?", ["Evaporation", "Filtration", "Sieving", "Magnetism"], 0],
  ["Chemistry", "Which method separates liquids with different boiling points?", ["Distillation", "Filtration", "Dissolving", "Decanting"], 0],
  ["Chemistry", "What is the pH of a neutral solution?", ["7", "0", "14", "1"], 0],
  ["Chemistry", "Which indicator turns red in acid?", ["Blue litmus", "Red litmus", "Starch", "Water"], 0],
  ["Chemistry", "Which indicator turns blue in alkali?", ["Red litmus", "Blue litmus", "Sugar", "Iodine"], 0],
  ["Chemistry", "What is formed when an acid reacts with an alkali?", ["Salt and water", "Sand and iron", "Air and metal", "Sugar and oil"], 0],
  ["Chemistry", "Which gas turns limewater milky?", ["Carbon dioxide", "Oxygen", "Hydrogen", "Nitrogen"], 0],
  ["Chemistry", "Which gas is used to fill balloons because it is light?", ["Helium", "Nitrogen", "Oxygen", "Carbon dioxide"], 0],
  ["Chemistry", "What happens to particles when a solid melts?", ["They move more freely", "They stop moving", "They become smaller", "They disappear"], 0],
  ["Chemistry", "What is sublimation?", ["Solid changes directly to gas", "Liquid changes to solid", "Gas changes to liquid", "Solid dissolves"], 0],
  ["Chemistry", "Which process changes water vapour to liquid?", ["Condensation", "Evaporation", "Melting", "Sublimation"], 0],
  ["Chemistry", "Which process changes liquid water to vapour?", ["Evaporation", "Condensation", "Freezing", "Deposition"], 0],
  ["Chemistry", "What is an alloy?", ["A mixture of metals", "A pure element", "A living compound", "A single atom"], 0],
  ["Chemistry", "Which alloy contains iron and carbon?", ["Steel", "Bronze", "Brass", "Solder"], 0],
  ["Chemistry", "Which of these is an element?", ["Copper", "Salt", "Air", "Water"], 0],
  ["Chemistry", "Which of these is a compound?", ["Carbon dioxide", "Air", "Sea", "Sand and salt"], 0],
  ["Chemistry", "What does a Bunsen burner produce?", ["A controlled flame", "An electric current", "Magnetic force", "A salt solution"], 0],
  ["Chemistry", "Why should a flame be blue for heating?", ["It is hotter and cleaner", "It is colder", "It has no heat", "It is a solid"], 0],

  ["Physics", "What is the SI unit of mass?", ["Kilogram", "Newton", "Metre", "Second"], 0],
  ["Physics", "What is the SI unit of time?", ["Second", "Minute", "Hour", "Metre"], 0],
  ["Physics", "What is the SI unit of electric current?", ["Ampere", "Volt", "Watt", "Ohm"], 0],
  ["Physics", "What is the SI unit of voltage?", ["Volt", "Ampere", "Watt", "Ohm"], 0],
  ["Physics", "What is the SI unit of power?", ["Watt", "Joule", "Newton", "Pascal"], 0],
  ["Physics", "What is the SI unit of work?", ["Joule", "Newton", "Watt", "Metre"], 0],
  ["Physics", "Which quantity is calculated by force × distance?", ["Work", "Speed", "Density", "Pressure"], 0],
  ["Physics", "What is the formula for speed?", ["Distance ÷ time", "Mass ÷ volume", "Force × area", "Work × time"], 0],
  ["Physics", "What is the formula for density?", ["Mass ÷ volume", "Volume ÷ mass", "Force ÷ area", "Distance ÷ time"], 0],
  ["Physics", "Which instrument measures mass?", ["Balance", "Thermometer", "Voltmeter", "Ammeter"], 0],
  ["Physics", "Which instrument measures temperature?", ["Thermometer", "Barometer", "Ruler", "Microscope"], 0],
  ["Physics", "Which instrument measures electric current?", ["Ammeter", "Voltmeter", "Thermometer", "Barometer"], 0],
  ["Physics", "Which instrument measures potential difference?", ["Voltmeter", "Ammeter", "Compass", "Balance"], 0],
  ["Physics", "What happens to unlike magnetic poles?", ["They attract", "They repel", "They disappear", "They melt"], 0],
  ["Physics", "What happens to like magnetic poles?", ["They repel", "They attract", "They join", "They become light"], 0],
  ["Physics", "What is refraction?", ["Bending of light between materials", "Blocking of light", "Reflection from a mirror", "Production of sound"], 0],
  ["Physics", "What type of image is formed by a plane mirror?", ["Virtual and upright", "Real and upside down", "Larger and real", "Inverted and coloured"], 0],
  ["Physics", "Which lens is thicker in the middle?", ["Convex lens", "Concave lens", "Prism", "Plane mirror"], 0],
  ["Physics", "Which lens is thinner in the middle?", ["Concave lens", "Convex lens", "Magnifying lens", "Plane lens"], 0],
  ["Physics", "What is sound produced by?", ["Vibrations", "Light", "Heat", "Gravity"], 0],
  ["Physics", "Which travels faster, light or sound?", ["Light", "Sound", "They travel equally fast", "Neither travels"], 0],
  ["Physics", "What is a lever?", ["A rigid bar turning on a pivot", "A food substance", "An electrical cell", "A chemical mixture"], 0],
  ["Physics", "What is a load?", ["A force to be moved", "A source of sound", "A type of light", "A magnetic field"], 0]
];

extraQuestions.forEach(([subject, question, options, answer]) => {
  questions.push({ subject, question, options, answer });
});

const biologyFacts = [
  ["plant photosynthesis", "it makes glucose using light", "it makes nitrogen", "it produces only carbon dioxide", "it breaks soil into sand"],
  ["an animal cell", "the nucleus controls cell activities", "the cell wall provides chlorophyll", "the root absorbs oxygen", "the petals store blood"],
  ["digestion", "it breaks food into smaller molecules", "it stops water from entering", "it turns light into heat", "it removes all minerals"],
  ["circulation", "blood transports substances", "roots transport sunlight", "bones transport air", "skin transports seeds"],
  ["respiration", "cells release energy", "cells create iron", "cells store music", "cells make sand"],
  ["plant roots", "they absorb water and minerals", "they produce visible light", "they conduct electricity", "they create soil"],
  ["plant leaves", "they carry out most photosynthesis", "they pump blood", "they digest starch", "they build bones"],
  ["the kidney", "it removes urea and controls water", "it pumps blood", "it produces bile", "it digests protein"],
  ["the liver", "it processes substances and produces bile", "it carries oxygen", "it sees objects", "it stores nerve impulses"],
  ["the heart", "it pumps blood", "it filters urine", "it digests starch", "it exchanges gases"],
  ["the lungs", "they exchange oxygen and carbon dioxide", "they pump blood", "they make glucose", "they form bones"],
  ["the skin", "it protects the body and senses stimuli", "it pumps blood", "it digests food", "it produces red blood cells"],
  ["a habitat", "it is the natural home of an organism", "it is a type of machine", "it is a chemical symbol", "it is a unit of force"],
  ["a population", "it is organisms of one species in an area", "it is a collection of metals", "it is a weather forecast", "it is a single tissue"],
  ["a producer", "it makes its own food", "it eats only meat", "it destroys every living thing", "it has no habitat"],
  ["a decomposer", "it breaks down dead organisms", "it makes sunlight", "it carries blood", "it produces a seed"],
  ["red blood cells", "they transport oxygen", "they digest starch", "they control balance", "they store light"],
  ["white blood cells", "they defend against disease", "they transport oxygen only", "they form xylem", "they make glucose"],
  ["a gene", "it is a unit of inheritance", "it is a unit of force", "it is a mineral", "it is a state of matter"],
  ["reproduction", "it produces offspring", "it melts ice", "it reflects light", "it rusts iron"],
  ["adaptation", "it helps an organism survive in its environment", "it breaks a magnet", "it measures current", "it separates mixtures"],
  ["conservation", "it protects living resources and habitats", "it burns fossil fuels", "it increases pollution", "it dissolves all solids"]
];

const chemistryFacts = [
  ["an element", "it contains only one type of atom", "it contains cells", "it is always a liquid", "it is a simple machine"],
  ["a compound", "it contains two or more elements chemically joined", "it is one living organism", "it is always a mixture", "it has no formula"],
  ["a mixture", "its substances are not chemically joined", "it is one element only", "it is a living tissue", "it is a sound wave"],
  ["an atom", "it is the smallest unit of an element", "it is a cell", "it is a habitat", "it is a force"],
  ["a molecule", "it is two or more atoms joined", "it is a blood vessel", "it is a planet", "it is a type of heat"],
  ["acid", "it has a pH below 7", "it has a pH above 14", "it is always neutral", "it contains no hydrogen"],
  ["alkali", "it has a pH above 7", "it has a pH below 0", "it is always neutral", "it has no hydroxide ions"],
  ["neutralisation", "acid reacts with alkali to form salt and water", "metal reacts to form a magnet", "water freezes into oxygen", "light bends in a prism"],
  ["filtration", "it separates an insoluble solid from a liquid", "it separates gases by taste", "it joins two elements", "it produces light"],
  ["distillation", "it separates liquids with different boiling points", "it measures density", "it grows crystals", "it creates electricity"],
  ["evaporation", "it changes liquid to vapour", "it changes gas to solid", "it joins atoms", "it creates a shadow"],
  ["condensation", "it changes gas to liquid", "it changes liquid to solid", "it breaks nuclei", "it produces friction"],
  ["melting", "it changes solid to liquid", "it changes liquid to gas", "it changes gas to solid", "it stops motion"],
  ["freezing", "it changes liquid to solid", "it changes solid to gas", "it makes an acid", "it creates light"],
  ["boiling", "it changes liquid to gas throughout", "it changes gas to liquid", "it changes solid to solid", "it stops heat"],
  ["oxidation", "a substance gains oxygen or reacts with oxygen", "a substance loses water only", "a substance becomes smaller", "a substance becomes cold"],
  ["rusting", "iron reacts slowly with oxygen and water", "iron melts with light", "iron becomes carbon dioxide", "iron becomes glass"],
  ["combustion", "a substance reacts quickly with oxygen and releases heat", "a substance freezes", "a substance becomes a magnet", "a substance dissolves without heat"],
  ["carbon dioxide", "it turns limewater milky", "it turns water blue", "it makes all metals magnetic", "it is a sound"],
  ["oxygen", "it supports combustion", "it makes metals rust instantly", "it turns into water", "it has no effect"],
  ["hydrogen", "it is a light gas that burns", "it is a heavy metal", "it is a salt", "it is always liquid"],
  ["air", "it is a mixture of gases", "it is a pure compound", "it is a single element", "it is a solid"],
  ["water", "it is a compound of hydrogen and oxygen", "it is a pure element", "it is a metal", "it is a mixture of metals"]
];

const physicsFacts = [
  ["force", "it is a push or pull", "it is a type of atom", "it is a living tissue", "it is a chemical formula"],
  ["gravity", "it attracts masses toward one another", "it produces salt", "it makes acid neutral", "it turns water into oxygen"],
  ["friction", "it opposes motion between surfaces", "it increases the mass of air", "it turns light into sound", "it makes atoms disappear"],
  ["work", "force times distance", "mass divided by volume", "voltage divided by resistance", "speed multiplied by heat"],
  ["power", "it is the rate of doing work", "it is the amount of matter", "it is the path of light", "it is the number of atoms"],
  ["density", "it is mass divided by volume", "it is force divided by area", "it is distance divided by time", "it is work divided by force"],
  ["pressure", "it is force divided by area", "it is mass divided by distance", "it is speed multiplied by energy", "it is voltage divided by heat"],
  ["speed", "it is distance divided by time", "it is mass divided by volume", "it is force divided by area", "it is work divided by voltage"],
  ["acceleration", "it is a change in velocity", "it is a constant colour", "it is a change in substance", "it is a form of rust"],
  ["mass", "it is the amount of matter", "it is the force of gravity", "it is the volume of air", "it is the speed of sound"],
  ["weight", "it is the force of gravity on mass", "it is the amount of matter", "it is a volume", "it is a form of pressure"],
  ["heat", "it transfers because of a temperature difference", "it is the same as temperature", "it is a solid", "it is a type of light"],
  ["temperature", "it measures how hot or cold an object is", "it measures mass", "it measures sound energy", "it measures density"],
  ["conduction", "heat transfers through matter by particle interaction", "heat travels only through vacuum", "light turns into sound", "water becomes a metal"],
  ["convection", "heat transfers by movement of fluids", "heat moves only in a solid line", "sound becomes light", "gravity stops"],
  ["radiation", "heat transfers by electromagnetic waves", "heat needs a solid rod", "heat needs matter to move", "heat becomes mass"],
  ["reflection", "light bounces from a surface", "light stops at the air", "sound bends in water", "heat becomes sound"],
  ["refraction", "light bends as it changes medium", "light stops in a mirror", "sound becomes heat", "gravity becomes force"],
  ["current", "it is the rate of flow of charge", "it is the pressure of air", "it is a type of density", "it is a sound wave"],
  ["voltage", "it is electrical potential difference", "it is electrical resistance", "it is electrical friction", "it is electrical mass"],
  ["resistance", "it opposes electric current", "it pushes voltage forward", "it creates light from heat", "it increases mass"],
  ["a series circuit", "components share one current path", "components have separate mains", "it has no current", "it is a chemical mixture"],
  ["a parallel circuit", "components have separate branches", "it has one branch only", "it has no voltage", "it is a solid"],
  ["sound", "it travels as vibrations", "it travels only through vacuum", "it is a magnetic field", "it is heat from light"]
];

function expandFactBank(subject, facts, targetCount) {
  const baseCount = questions.filter((item) => item.subject === subject).length;
  const needed = targetCount - baseCount;
  const variants = [
    (fact) => `Choose the correct statement about ${fact[0]}.`,
    (fact) => `Which description best explains ${fact[0]}?`,
    (fact) => `In science, what is true about ${fact[0]}?`
  ];

  for (let i = 0; i < needed; i += 1) {
    const fact = facts[i % facts.length];
    const distractors = fact.slice(2);
    questions.push({
      subject,
      question: variants[i % variants.length](fact),
      options: [fact[1], distractors[0], distractors[1], distractors[2]],
      answer: 0
    });
  }
}

expandFactBank("Biology", biologyFacts, 100);
expandFactBank("Chemistry", chemistryFacts, 100);
expandFactBank("Physics", physicsFacts, 100);

const questionCount = document.querySelector("#question-count");
const scoreLabel = document.querySelector("#score");
const progressTrack = document.querySelector(".progress-track");
const progressFill = document.querySelector("#progress-fill");
const subjectLabel = document.querySelector("#question-subject");
const questionText = document.querySelector("#question-text");
const answerForm = document.querySelector("#answer-form");
const optionsContainer = document.querySelector("#answer-options");
const feedback = document.querySelector("#feedback");
const submitButton = document.querySelector("#submit-answer");
const nextButton = document.querySelector("#next-question");
const quizComplete = document.querySelector("#quiz-complete");
const finalScore = document.querySelector("#final-score");
const answerKeyContent = document.querySelector("#answer-key-content");
const questionReviewContent = document.querySelector("#question-review-content");

let currentQuestion = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const item = questions[currentQuestion];
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scoreLabel.textContent = `Questions answered: ${currentQuestion}`;
  subjectLabel.textContent = item.subject;
  questionText.textContent = item.question;
  feedback.textContent = "";
  feedback.className = "feedback";
  submitButton.hidden = false;
  nextButton.hidden = true;
  answered = false;
  optionsContainer.replaceChildren(optionsContainer.querySelector("legend"));

  item.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "answer-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = String(index);
    input.required = true;
    const text = document.createElement("span");
    text.textContent = option;
    label.append(input, text);
    optionsContainer.append(label);
  });
}

answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (answered) return;

  const selected = answerForm.querySelector('input[name="answer"]:checked');
  if (!selected) {
    feedback.textContent = "Choose an answer before checking.";
    feedback.className = "feedback feedback-prompt";
    return;
  }

  answered = true;
  const item = questions[currentQuestion];
  const isCorrect = Number(selected.value) === item.answer;
  if (isCorrect) score += 1;
  optionsContainer.querySelectorAll('input[name="answer"]').forEach((input) => {
    input.disabled = true;
  });

  scoreLabel.textContent = `Questions answered: ${currentQuestion + 1}`;
  feedback.textContent = "Answer saved. The separate questions and answers will appear after all 300 questions.";
  feedback.className = "feedback";
  submitButton.hidden = true;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "See my results" : "Next question";
  nextButton.hidden = false;
});

nextButton.addEventListener("click", () => {
  currentQuestion += 1;
  if (currentQuestion >= questions.length) {
    answerForm.hidden = true;
    questionCount.textContent = "All 300 questions answered";
    subjectLabel.hidden = true;
    questionText.hidden = true;
    quizComplete.hidden = false;
    finalScore.textContent = `You scored ${score} out of ${questions.length}. ${score === questions.length ? "Excellent work!" : "Review the answer key and try again!"}`;
    renderAnswerKey();
    progressFill.style.width = "100%";
    progressTrack.setAttribute("aria-valuenow", String(questions.length));
    return;
  }
  updateProgress();
  renderQuestion();
});

function renderAnswerKey() {
  answerKeyContent.replaceChildren();
  questionReviewContent.replaceChildren();
  const subjects = [...new Set(questions.map((item) => item.subject))];

  subjects.forEach((subject) => {
    const questionSubjectHeading = document.createElement("h5");
    questionSubjectHeading.textContent = `${subject} — 100 questions`;
    const questionList = document.createElement("ol");

    const answerSubjectHeading = document.createElement("h5");
    answerSubjectHeading.textContent = `${subject} — 100 answers`;
    const answerList = document.createElement("ol");

    questions.forEach((item) => {
      if (item.subject !== subject) return;

      const questionEntry = document.createElement("li");
      questionEntry.textContent = item.question;
      questionList.append(questionEntry);

      const answerEntry = document.createElement("li");
      answerEntry.textContent = item.options[item.answer];
      answerList.append(answerEntry);
    });

    questionReviewContent.append(questionSubjectHeading, questionList);
    answerKeyContent.append(answerSubjectHeading, answerList);
  });

  document.querySelector("#question-review-panel").hidden = false;
  document.querySelector("#answer-review-panel").hidden = true;
  document.querySelectorAll(".review-tab").forEach((tab) => {
    const isQuestionTab = tab.dataset.review === "questions";
    tab.classList.toggle("is-active", isQuestionTab);
    tab.setAttribute("aria-selected", String(isQuestionTab));
  });
}

document.querySelectorAll(".review-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const showQuestions = tab.dataset.review === "questions";
    document.querySelector("#question-review-panel").hidden = !showQuestions;
    document.querySelector("#answer-review-panel").hidden = showQuestions;

    document.querySelectorAll(".review-tab").forEach((reviewTab) => {
      const isActive = reviewTab === tab;
      reviewTab.classList.toggle("is-active", isActive);
      reviewTab.setAttribute("aria-selected", String(isActive));
    });
  });
});

document.querySelector("#restart-quiz").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  answerForm.hidden = false;
  subjectLabel.hidden = false;
  questionText.hidden = false;
  quizComplete.hidden = true;
  updateProgress();
  renderQuestion();
});

function updateProgress() {
  const completed = currentQuestion;
  progressFill.style.width = `${(completed / questions.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(completed));
}

renderQuestion();