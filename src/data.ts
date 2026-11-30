import { img } from "./assets";

export const ROUTES = [
  { to: "/", label: "Home" },
  { to: "/robot", label: "DBIT-01" },
  { to: "/research", label: "Research" },
  { to: "/company", label: "Company" },
];

/* Target specifications of the DBIT-01 development platform */
export const BUBBLES = [
  { value: 172, unit: "cm", label: "tall, the height doors and counters were built for", size: 270, tone: "ink" },
  { value: 54, unit: "kg", label: "with battery", size: 190, tone: "line" },
  { value: 62, unit: "DoF", label: "30 in the body, 16 in each hand", size: 230, tone: "cloud" },
  { value: 20, unit: "kg", label: "sustained carry", size: 170, tone: "graphite" },
  { value: 7, unit: "h", label: "per charge, swap in 90 s", size: 250, tone: "line" },
  { value: 2, unit: "g", label: "fingertip touch", size: 160, tone: "ink" },
  { value: 1.5, unit: "m/s", label: "walking pace", size: 200, tone: "cloud", decimals: 1 },
  { value: 8, unit: "cams", label: "plus one in each palm", size: 175, tone: "graphite" },
];

export const PARTS = [
  {
    id: "head",
    name: "Head",
    img: img.head,
    pos: "50% 28%",
    zoom: 1.05,
    title: "It sees the room the way you do.",
    text: "Eight cameras around the head and shoulders, plus one in each palm, give a 190° view without turning. A dark visor shows intent: a soft light when it is listening, a slow pulse just before it moves.",
    specs: ["8 cameras", "190° view", "4-mic array"],
  },
  {
    id: "hands",
    name: "Hands",
    img: img.hand,
    pos: "62% 50%",
    zoom: 1.1,
    title: "Fingers that know a cup from a sponge.",
    text: "Sixteen degrees of freedom per hand, pulled by tendons that run back to the forearm. Fingertip pads feel pressure down to 2 grams, so a glass of water and a wet dishcloth are both fine.",
    specs: ["16 DoF per hand", "2 g touch", "Tendon driven"],
  },
  {
    id: "joints",
    name: "Actuators",
    img: img.joint,
    pos: "50% 50%",
    zoom: 1.05,
    title: "Joints you can push, and that push back politely.",
    text: "Every actuator is wound, assembled and tested in our own lab. Low gear ratios keep the arm back-drivable: if a person nudges it, it gives instead of fighting.",
    specs: ["Back-drivable", "Built in-house", "Torque-limited"],
  },
  {
    id: "body",
    name: "Torso",
    img: img.hero,
    pos: "50% 30%",
    zoom: 1.7,
    title: "A shell that is meant to be touched.",
    text: "Composite panels over a light aluminium frame, with the battery low in the torso for balance. A washable fabric layer covers every pinch point, so fingers stay safe and the surface stays clean.",
    specs: ["54 kg total", "172 cm", "Washable soft-goods"],
  },
  {
    id: "legs",
    name: "Legs",
    img: img.hero,
    pos: "50% 92%",
    zoom: 1.9,
    title: "Built for thresholds, carpets and stairs.",
    text: "A bipedal gait that adapts to the floor under it. DBIT-01 walks at 1.5 m/s, climbs stairs with a load in its arms, and recovers if someone bumps it in a hallway.",
    specs: ["1.5 m/s", "Stairs", "Push recovery"],
  },
];

export const DAY = [
  {
    time: "06:30",
    h: 6.5,
    title: "Breakfast, set.",
    text: "It lays the table, brings out the cups and wipes the counter, then steps aside before the first person walks in.",
    img: img.hand,
  },
  {
    time: "09:00",
    h: 9,
    title: "Laundry, folded.",
    text: "Sorts a basket by person, folds what's dry, and puts it in the right drawers. Towels first, shirts after.",
    img: img.home,
  },
  {
    time: "12:30",
    h: 12.5,
    title: "Shelves, restocked.",
    text: "In a shop or a pantry it reads labels, checks dates and fills the gaps, working around people instead of asking them to move.",
    img: img.retail,
  },
  {
    time: "16:00",
    h: 16,
    title: "A glass of water, on time.",
    text: "Notices when someone hasn't had a drink, hands it over, and calls family if somebody falls and doesn't get up.",
    img: img.care,
  },
  {
    time: "20:00",
    h: 20,
    title: "Dishes, done quietly.",
    text: "Loads the dishwasher the way you would, wipes down and takes the bins out. Lights stay low after sunset.",
    img: img.joint,
  },
  {
    time: "23:00",
    h: 23,
    title: "Steps onto the dock.",
    text: "Walks to the charging stand, steps on and charges wirelessly through its feet. Updates install while the house sleeps.",
    img: img.head,
  },
];

export const ORBITS = [
  {
    id: "sense",
    name: "Sense",
    text: "Cameras, palm cameras, fingertip touch, joint torque and a four-microphone array feed one shared picture of the room.",
    nodes: ["Vision", "Touch", "Sound"],
  },
  {
    id: "plan",
    name: "Plan",
    text: "Manas turns a spoken request into steps, checks each against a safety envelope, and remembers where things live in your home.",
    nodes: ["Task graph", "Safety check", "Memory"],
  },
  {
    id: "act",
    name: "Act",
    text: "A whole-body controller turns plans into balanced motion at 200 Hz. Hands, arms and legs move together, not one after another.",
    nodes: ["Walk", "Grasp", "Hand over"],
  },
];

/* Public figures gathered from manufacturer sheets and industry reports (2026).
   null = not published. DBIT-01 values are design targets. */
export type Rival = {
  name: string;
  maker: string;
  weight: number | null;
  payload: number | null;
  runtime: number | null;
  dof: number | null;
  me?: boolean;
};
export const RIVALS: Rival[] = [
  { name: "DBIT-01", maker: "DBIT · DYPOL LABS", weight: 54, payload: 20, runtime: 7, dof: 62, me: true },
  { name: "Figure 03", maker: "Figure AI", weight: 61, payload: 20, runtime: 5, dof: null },
  { name: "Optimus", maker: "Tesla", weight: 57, payload: 20, runtime: 8, dof: 50 },
  { name: "Atlas", maker: "Boston Dynamics", weight: 90, payload: 30, runtime: 4, dof: 56 },
  { name: "Digit", maker: "Agility Robotics", weight: 64, payload: 16, runtime: 4, dof: 28 },
  { name: "NEO", maker: "1X", weight: 30, payload: 25, runtime: 4, dof: null },
  { name: "Apollo", maker: "Apptronik", weight: 73, payload: 25, runtime: 4, dof: 71 },
  { name: "H1", maker: "Unitree", weight: 47, payload: 30, runtime: 2, dof: 26 },
];
export const METRICS = [
  { key: "weight", label: "Weight", unit: "kg", note: "Lower is lighter on a floor and on a hand." },
  { key: "payload", label: "Payload", unit: "kg", note: "Sustained carry where published; Atlas shown at 30 kg sustained." },
  { key: "runtime", label: "Runtime", unit: "h", note: "Per charge, light-to-moderate work." },
  { key: "dof", label: "Joints", unit: "DoF", note: "Total degrees of freedom, body plus hands." },
] as const;

export const STAGES = [
  {
    n: 1,
    name: "Sketch",
    title: "Draw it, then break it in simulation.",
    text: "Every joint starts as a model that falls over ten thousand times a night. Only designs that survive reach metal.",
    tags: ["Physics sims", "Industrial design", "Cost model"],
    img: img.joint,
  },
  {
    n: 2,
    name: "Bench",
    title: "Wind it, weld it, test it to failure.",
    text: "Actuators, hands and boards are built in the lab and run on benches until something gives. Then we fix what gave.",
    tags: ["Actuators", "Hands", "Power boards"],
    img: img.stockTech,
  },
  {
    n: 3,
    name: "Field",
    title: "Put it in a real room, with real people.",
    text: "Homes, clinics and shops teach us what a lab can't: pets, rugs, loud kettles and children who are curious about everything.",
    tags: ["Home trials", "Clinic trials", "Retail trials"],
    img: img.home,
  },
  {
    n: 4,
    name: "Line",
    title: "Build it again, the same way, every time.",
    text: "A repeatable line, modular parts and a service plan so a hand or a battery can be replaced in minutes, not weeks.",
    tags: ["Modular parts", "Field service", "Quality gates"],
    img: img.lab,
  },
];

export const APPS = [
  {
    name: "Home",
    img: img.home,
    text: "Laundry, dishes, tidying and carrying shopping up the stairs. The jobs that eat the evening.",
    tasks: ["Fold laundry", "Load dishwasher", "Carry groceries"],
  },
  {
    name: "Care",
    img: img.care,
    text: "A second pair of hands for families and carers: fetch, hand over, remind, and raise the alarm when it matters.",
    tasks: ["Hand over water", "Reminders", "Fall alert"],
  },
  {
    name: "Retail",
    img: img.retail,
    text: "Restocking, facing shelves and moving cartons between the back room and the aisle, during opening hours.",
    tasks: ["Restock shelves", "Move cartons", "Read labels"],
  },
  {
    name: "Workshops",
    img: img.stockArm,
    text: "Light assembly and machine tending in places that were built for people, with no cages or retooling.",
    tasks: ["Machine tending", "Kitting", "Inspection"],
  },
];

export const PROGRAMS = [
  {
    name: "Dexterous manipulation",
    status: "Field testing",
    text: "Teaching sixteen-joint hands to handle the long tail of household objects: wet, soft, slippery and awkward. We train on teleoperated demonstrations and refine on the bench with force feedback.",
    points: ["Tendon-driven fingers", "Tactile pads, 2 g threshold", "Slip detection in under 20 ms"],
  },
  {
    name: "Whole-body control",
    status: "Prototype",
    text: "One controller for balance, walking and arm motion together, so the robot can lean into a heavy door or catch a falling plate without a separate routine for each.",
    points: ["200 Hz control loop", "Stair climbing with load", "Push recovery"],
  },
  {
    name: "Embodied AI: Manas",
    status: "Field testing",
    text: "A vision-language-action model that runs on the robot itself. It learns new chores from a few demonstrations, explains what it is about to do, and stays inside a hard safety envelope.",
    points: ["On-device inference", "Learns from demonstration", "Explains its plan"],
  },
  {
    name: "Safe contact",
    status: "Prototype",
    text: "Soft-goods covering, torque limiting and back-drivable joints so a stray finger or a hug from a child doesn't turn into an incident.",
    points: ["No exposed pinch points", "Torque-limited joints", "Washable covers"],
  },
  {
    name: "Energy and charging",
    status: "Bench",
    text: "A torso battery that is both power and structure, swappable in 90 seconds, with wireless charging through the feet so the robot docks like a person sits down.",
    points: ["7 h target runtime", "90 s battery swap", "Wireless dock"],
  },
  {
    name: "Reliability and repair",
    status: "Bench",
    text: "Parts that fail gracefully and are replaced in minutes. We log every fault, every drop and every near-miss and feed it back into the next revision.",
    points: ["Modular limbs", "Fault logging", "Tool-free covers"],
  },
];

export const FAQ = [
  {
    q: "Can I buy a DBIT-01 today?",
    a: "Not yet. DBIT-01 is a development platform and we are placing small numbers in pilot homes, clinics and shops. Join the waitlist and tell us what you'd want it to do; that decides who we write to first.",
  },
  {
    q: "Who is behind DBIT?",
    a: "DBIT is a humanoid robotics company that sits under DYPOL LABS. The same group of mechanical, electrical and software engineers designs, researches and builds the robots end to end.",
  },
  {
    q: "Is it safe around children and older people?",
    a: "Safety shaped the body before the software. Joints are back-drivable and torque-limited, pinch points are covered in washable fabric, and Manas can only act inside an envelope that is checked on the robot, not in the cloud.",
  },
  {
    q: "Does it need an internet connection?",
    a: "Daily tasks run on the robot. A connection is used for updates and for optional remote help you can switch off. Cameras don't stream anywhere by default.",
  },
  {
    q: "How is DBIT-01 different from other humanoids?",
    a: "We are building for rooms made for people: soft surfaces, quiet joints, stairs, and a body you can service yourself. Our comparison table uses published numbers from other makers so you can judge for yourself.",
  },
  {
    q: "Are the specifications final?",
    a: "No. The figures on this site are design targets for the development platform and will move as we test. We would rather publish honest targets than polished claims.",
  },
];

export const PHASES = [
  { name: "Foundations", text: "Actuators, tendon hands and the soft-goods body, proven on benches before anything walks." },
  { name: "DBIT-01 platform", text: "The first full-body build: walking, grasping and talking, in the lab and on our own stairs." },
  { name: "Pilots", text: "Small numbers placed with homes, clinics and shops that help us find what actually matters." },
  { name: "Production line", text: "A repeatable build, serviceable parts and a price that a household can think about." },
];

export const PRINCIPLES = [
  { name: "Safe near people", text: "If a design isn't gentle on a child's hand, it doesn't ship." },
  { name: "Useful before impressive", text: "A folded towel beats a backflip, every time." },
  { name: "Repairable", text: "Parts a technician can swap in minutes, with tools in the box." },
  { name: "Private by default", text: "Your home isn't training data unless you say so." },
];

export const TASKS_A = [
  "Fold the laundry",
  "Load the dishwasher",
  "Carry groceries upstairs",
  "Hand over a glass of water",
  "Restock the shelf",
  "Set the table",
  "Water the plants",
  "Take the bins out",
  "Wipe the counter",
  "Open the door",
];
export const TASKS_B = [
  "3 g touch, no crushing",
  "Washable soft-goods",
  "Hot-swap battery",
  "Wireless dock",
  "Back-drivable joints",
  "Stairs with a load",
  "On-device AI",
  "Tool-free repair",
  "Eight cameras",
  "Voice, no app",
];
