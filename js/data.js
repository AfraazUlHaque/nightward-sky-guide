// Static content: star catalogue, constellation lines, cities, events, quiz and deep sky objects.
// name, RA hours, Dec degrees, magnitude
export const STARS={
Sirius:[6.752,-16.72,-1.46],Canopus:[6.399,-52.70,-.74],"Alpha Centauri":[14.660,-60.83,-.27],Arcturus:[14.261,19.18,-.05],Vega:[18.615,38.78,.03],Capella:[5.278,46.00,.08],Rigel:[5.242,-8.20,.13],Procyon:[7.655,5.22,.34],Achernar:[1.629,-57.24,.46],Betelgeuse:[5.919,7.41,.5],Hadar:[14.064,-60.37,.61],Altair:[19.846,8.87,.76],Acrux:[12.443,-63.10,.76],Aldebaran:[4.599,16.51,.86],Antares:[16.490,-26.43,1.06],Spica:[13.420,-11.16,.97],Pollux:[7.755,28.03,1.14],Fomalhaut:[22.961,-29.62,1.16],Deneb:[20.690,45.28,1.25],Mimosa:[12.795,-59.69,1.25],Regulus:[10.139,11.97,1.35],Adhara:[6.977,-28.97,1.5],Castor:[7.577,31.89,1.58],Shaula:[17.560,-37.10,1.62],Gacrux:[12.519,-57.11,1.63],Bellatrix:[5.419,6.35,1.64],Elnath:[5.438,28.61,1.65],Alnilam:[5.604,-1.20,1.69],Alnitak:[5.679,-1.94,1.77],Mintaka:[5.533,-.30,2.23],Saiph:[5.796,-9.67,2.09],
Dubhe:[11.062,61.75,1.79],Merak:[11.031,56.38,2.37],Phecda:[11.897,53.69,2.44],Megrez:[12.257,57.03,3.31],Alioth:[12.900,55.96,1.77],Mizar:[13.399,54.93,2.27],Alkaid:[13.792,49.31,1.86],
Polaris:[2.530,89.26,1.98],Kochab:[14.845,74.16,2.08],
Caph:[.153,59.15,2.27],Schedar:[.675,56.54,2.24],"Gamma Cas":[.945,60.72,2.47],Ruchbah:[1.430,60.24,2.68],Segin:[1.907,63.67,3.37],
Sadr:[20.370,40.26,2.2],Albireo:[19.512,27.96,3.1],Gienah:[20.770,33.97,2.5],"Delta Cyg":[19.750,45.13,2.9],
Dschubba:[16.005,-22.62,2.3],Acrab:[16.091,-19.81,2.6],Sargas:[17.622,-43.00,1.86],"Epsilon Sco":[16.836,-34.29,2.3],
Denebola:[11.818,14.57,2.1],Algieba:[10.333,19.84,2.0],Zosma:[11.235,20.52,2.6],
Alpheratz:[.140,29.09,2.06],Mirach:[1.162,35.62,2.06],Scheat:[23.063,28.08,2.4],Markab:[23.079,15.21,2.5],Algenib:[.220,15.18,2.8],
Alphard:[9.460,-8.66,2.0],Hamal:[2.120,23.46,2.0],Algol:[3.136,40.96,2.1],Mirfak:[3.405,49.86,1.8],Alhena:[6.629,16.40,1.9],Mirzam:[6.378,-17.96,2.0],Wezen:[7.140,-26.39,1.8],"Kaus Australis":[18.403,-34.38,1.85],Nunki:[18.921,-26.30,2.05],Alnair:[22.137,-46.96,1.74],Peacock:[20.427,-56.74,1.94],Atria:[16.811,-69.03,1.9],Miaplacidus:[9.220,-69.72,1.7],Avior:[8.375,-59.51,1.86]};
export const LINES=["Betelgeuse Bellatrix Mintaka Alnilam Alnitak Betelgeuse","Mintaka Rigel Saiph Alnitak","Dubhe Merak Phecda Megrez Alioth Mizar Alkaid","Megrez Dubhe","Caph Schedar Gamma_Cas Ruchbah Segin","Deneb Sadr Albireo","Delta_Cyg Sadr Gienah","Acrab Dschubba Antares Epsilon_Sco Sargas Shaula","Regulus Algieba Zosma Denebola Regulus","Alpheratz Scheat Markab Algenib Alpheratz Mirach","Castor Pollux","Acrux Gacrux","Sirius Mirzam","Sirius Wezen Adhara","Vega Deneb Altair Vega"];
export const CITIES=[["Delhi",28.6,77.2,"Asia/Kolkata"],["Mumbai",19.1,72.9,"Asia/Kolkata"],["Bengaluru",13,77.6,"Asia/Kolkata"],["Dubai",25.2,55.3,"Asia/Dubai"],["London",51.5,-.1,"Europe/London"],["Cairo",30,31.2,"Africa/Cairo"],["Cape Town",-33.9,18.4,"Africa/Johannesburg"],["Tokyo",35.7,139.7,"Asia/Tokyo"],["Singapore",1.35,103.8,"Asia/Singapore"],["Sydney",-33.9,151.2,"Australia/Sydney"],["New York",40.7,-74,"America/New_York"],["Los Angeles",34,-118.2,"America/Los_Angeles"],["São Paulo",-23.6,-46.6,"America/Sao_Paulo"]];
export const EVENTS=[
['01-03','Meteors','Quadrantids','Short, sharp peak of up to about 100 an hour under ideal dark skies. Favours the north.'],
['02-06','Eclipses','Annular solar eclipse','Ring of fire over parts of South America and West Africa.'],
['02-11','Planets','Jupiter at opposition','Up all night and at its brightest. Binoculars show the four big moons.'],
['02-19','Planets','Mars at opposition','An orange point rising at sunset.'],
['02-20','Eclipses','Penumbral lunar eclipse','A faint, subtle shading of the Moon.'],
['04-22','Meteors','Lyrids','Around 18 an hour in dark skies.'],
['05-06','Meteors','Eta Aquariids','Debris from Halley’s Comet, best before dawn and from southern latitudes.'],
['08-02','Eclipses','Total solar eclipse','Southern Spain, North Africa, Saudi Arabia and Yemen. More than 6 minutes of totality near Luxor.'],
['08-12','Meteors','Perseids','A summer favourite, up to about 100 an hour in ideal conditions.'],
['10-18','Planets','Saturn at opposition','A small telescope shows the rings.'],
['12-14','Meteors','Geminids','Often the richest shower of the year, with slow bright meteors.']];
// question, then options with the correct one first
export const QUIZ=[['Which star marks north?','Polaris','Sirius','Vega'],['Which is the brightest star in the night sky?','Sirius','Polaris','Betelgeuse'],['Which planet is largest?','Jupiter','Saturn','Neptune'],['What colour are the hottest stars?','Blue','Red','Yellow'],['What does a light year measure?','Distance','Time','Brightness'],['Who was first in space?','Yuri Gagarin','Neil Armstrong','Buzz Aldrin'],['Which is brighter?','Magnitude 1','Magnitude 5','They are equal'],['What will the Sun leave behind?','A white dwarf','A black hole','A neutron star']];
// name, RA hours, Dec degrees
export const DEEP=[['Pleiades (M45)',3.79,24.12],['Orion Nebula (M42)',5.588,-5.39],['Andromeda Galaxy (M31)',.712,41.27],['Beehive Cluster (M44)',8.67,19.67],['Whirlpool Galaxy (M51)',13.498,47.2],['Omega Centauri',13.447,-47.48],['Jewel Box (NGC 4755)',12.894,-60.36],['Hercules Cluster (M13)',16.695,36.46],['Lagoon Nebula (M8)',18.06,-24.38],['Ring Nebula (M57)',18.893,33.03]];

// Curated headlines. Update this list and the date together.
export const NEWS_DATE='30 December 2026';
export const NEWS=[
['NASA','Dec 2026','Webb spots the most distant “Little Red Dot”','Seen as it was 400 to 500 million years after the Big Bang.','https://www.sciencedaily.com/releases/2026/12/261214013820.htm'],
['NASA','Dec 2026','Roman captures 300 million stars in one image','The Nancy Grace Roman Space Telescope, launched in August 2026, shows its wide view.','https://www.sciencedaily.com/releases/2026/12/261212012820.htm'],
['ESA and JAXA','Dec 2026','BepiColombo splits into two Mercury orbiters','After eight years of travel, the European and Japanese spacecraft separated at Mercury.','https://www.sciencedaily.com/releases/2026/12/261210215136.htm'],
['ESA','Dec 2026','Europe studies its own crew transport','Ministers moved €260 million from Gateway-related work, including €100 million for crew transport studies.','https://spacepolicyonline.com/news/esa-makes-historic-decision-for-future-spaceflight/'],
['ISRO','Dec 2026','NavIC navigation service restored','The NVS-03 satellite became operational on 3 December.','https://www.business-standard.com/india-news/isro-space-milestones-2026-navic-gaganyaan-skyroot-126121800530_1.html'],
['ISRO','Dec 2026','Gaganyaan’s first uncrewed flight moves to 2027','The G1 test flight of India’s crew spacecraft is now expected next year.','https://etvbharat.com/en/technology/global-space-recap-2026-from-artemis-ii-to-nancy-grace-roman-space-telescope-and-isro-missions-enn26122902043']];

export const FACTS=[
['A day longer than a year','Venus takes about 243 Earth days to spin once, but only 225 to circle the Sun.'],
['Old light','Sunlight takes about 8 minutes 20 seconds to reach you.'],
['Heavy stuff','A teaspoon of neutron star would weigh billions of tonnes.'],
['Lasting footprints','The Moon has no wind or rain, so astronaut footprints can last millions of years.'],
['Giant storm','Jupiter’s Great Red Spot is a storm wider than Earth.'],
['Floating planet','Saturn is less dense than water on average.'],
['Drifting away','The Moon moves about 3.8 cm farther from Earth each year.'],
['Tall mountain','Olympus Mons on Mars is roughly two and a half times the height of Everest.']];

export const AGENCY_HISTORY=[
['NASA',[['1958','NASA is founded.'],['1969','Apollo 11 lands on the Moon.'],['1981','The first Space Shuttle flies.'],['2012','Curiosity lands on Mars.'],['2015','New Horizons flies past Pluto.'],['2022','DART changes an asteroid’s orbit.'],['2026','Artemis II flies astronauts around the Moon.']]],
['ISRO',[['1969','ISRO is founded.'],['1975','Aryabhata, India’s first satellite, is launched.'],['1980','SLV-3 puts a Rohini satellite into orbit from India.'],['2008','Chandrayaan-1 goes to the Moon.'],['2014','Mangalyaan reaches Mars orbit on the first attempt.'],['2017','One PSLV rocket carries 104 satellites.'],['2023','Chandrayaan-3 lands, and Aditya-L1 sets out to study the Sun.'],['2025','SpaDeX docks two spacecraft in orbit.']]]];

export const MORE_FACTS=[
['Sideways planet','Uranus is tipped about 98 degrees, so it rolls around the Sun on its side.'],
['Most of the mass','The Sun holds about 99.8% of the mass of the solar system.'],
['Fast spinner','A day on Jupiter lasts under 10 hours.'],
['Silent space','Sound cannot travel through the vacuum of space.'],
['Sunset on Mars','Sunsets on Mars look blue.'],
['Neighbour star','Proxima Centauri, the closest star after the Sun, is about 4.2 light years away.'],
['Ocean moon','Europa likely hides more liquid water than all of Earth’s oceans.'],
['Thick air','Titan, Saturn’s largest moon, has an atmosphere denser than Earth’s.'],
['Galactic year','The Sun takes roughly 230 million years to orbit the Milky Way once.'],
['Same face','The Moon spins once per orbit, so we always see the same side.']];

export const CHALLENGES=['Find Orion’s belt and name its three stars.','Spot Polaris and work out which way is north.','Sketch tonight’s Moon and note its shape.','Count how many stars you can see in the Pleiades.','Find the brightest star in your sky and look up its colour.','Look for a satellite: a steady point gliding across the sky.','Watch one patch of sky for 15 minutes and count meteors.','Find a planet and compare how it shines with a star.'];
