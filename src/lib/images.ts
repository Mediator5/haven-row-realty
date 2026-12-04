/**
 * Unsplash photo library for Haven Row Realty.
 * Every ID below was checked to load from images.unsplash.com.
 * `u()` builds a cropped, compressed URL; next/image then resizes it per device.
 */
export function u(id: string, w = 1600, h?: number) {
  const size = h ? `&w=${w}&h=${h}` : `&w=${w}`;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop${size}&q=80`;
}

export const photos = {
  // People — Black American families & couples
  couplePorch: "1709787627975-9cb37bbeca60",
  familyKitchenCooking: "1761839258568-fd466a93f68b",
  familyCouch: "1737649073335-6d0d683fae81",
  familyBoardGames: "1577896849786-738ed6c78bd3",
  familyTableBaby: "1578496781307-30c2b531c05a",
  familyDining: "1606788075819-9574a6edfab3",
  coupleNewRoom: "1457367756802-2c6127b8ad11",
  coupleEmbrace: "1606787503066-794bb59c64bc",
  familyKitchenBoys: "1577896850715-ed0b7e3ece57",
  welcomeHome: "1782332315880-0cbd785b1104",
  keysHandover: "1782332315764-2f010d2a4974",

  // People — white American families & couples
  coupleBoxes: "1758523670991-ee93bc48d81d",
  coupleTablet: "1758523671165-967ec4af0d76",
  coupleUnpacking: "1758523671893-0ba21cf4260f",
  coupleModelHouse: "1758523671637-5a39ea2c129b",
  coupleFloorBoxes: "1758523671819-06a0f1941520",
  familyOfThree: "1758687125973-ec9932a4245b",
  familyOfThreeCouch: "1758687126864-96b61e1b3af0",
  dadAndGirls: "1740679953679-23433eaf3156",
  keysClose: "1782332315032-263393e5d7ea",

  // Agents & testimonials (portraits)
  agentDanielle: "1563132337-f159f484226c",
  agentMarcus: "1616805765352-beedbad46b2a",
  agentEmily: "1760543998147-117ae5649c5c",
  agentJake: "1705645930353-0e335311ef20",
  agentKeisha: "1573497161161-c3e73707e25c",
  agentAndre: "1580411415491-a672219c801b",
  portraitAfro: "1649705334412-b51e97c38248",
  portraitRed: "1494790108377-be9c29b29330",
  portraitManPolo: "1614890085618-0e1054da74f8",
  portraitManStreet: "1495603889488-42d1d66e5523",

  // Showings
  showingLivingRoom: "1714647212071-9d4158f01450",
  showingGroup: "1714647212045-aaa5cf0b8811",
  woodenFamily: "1758227365187-016878604d94",

  // Exteriors
  twoStoryPorch: "1772313952254-dae19b91854b",
  whitePorchHouse: "1631458325834-8f678e48912c",
  craftsman: "1625602812206-5ec545ca1231",
  modernTwoStory: "1777106322601-578dc9213ace",
  tudor: "1751050743813-03d46859896c",
  blueShutters: "1768768736208-b8f0e498e174",
  ranch: "1720065609938-ec0e33ffd9ad",
  greyPorch: "1783197677947-12060a1405fe",
  manicured: "1777428762767-e3a797da389a",
  orangeHouse: "1781188156068-c9b0e646fcaf",
  greySpruce: "1792630862705-dfdae23f3570",
  suburbanGarage: "1768941124460-6fa7161715ff",
  modernWhite: "1771366260867-7e07094579d7",
  carFront: "1565829262357-bf9669de2295",

  // Interiors
  chaiseWindow: "1564078516393-cf04bd966897",
  livingLargeWindow: "1724582586529-62622e50c0b3",
  livingWhite: "1705326701287-346fc37a2c86",
  livingWindows: "1680007889201-114ac772447d",
  livingFireplace: "1649083048269-8bfb755e7b87",
  kitchenIsland: "1649083048428-3d8ed23a3ce0",
  kitchenWhite: "1653427603178-9a5d1bc21086",
  kitchenGreen: "1669103148197-539672dbdeff",
  kitchenDining: "1645500178047-873ba6551adf",
  bedroomSunlit: "1616486029423-aaa4789e8c9a",
  bedroomWindow: "1703783010857-9bd7a7b97c50",
  bedroomCozy: "1743867840110-ee532b7c6fb9",

  // Neighborhoods
  treeStreet: "1778578192080-10898061ed89",
  greenStreet: "1781974179634-ce0b58065174",
  aerialSuburb: "1780279147506-f0a35221a95a",
  brickStreet: "1794529380947-719df39e923d",
  parkedStreet: "1764979218741-e7bb87ec7af4",
  sunlitPark: "1780871766056-cfdd17cde0ec",
  courtPlayground: "1760268081196-759526024e05",
  picnic: "1783080992067-ae277aaf1c14",
  mainStreet: "1696699651613-b81a429a0fec",
  storefront: "1605542202587-5849be5054a4",
  twoHousesStreet: "1789352050947-c87040ebe0cb",
} as const;
