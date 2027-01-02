// Cameras use local metres. The final two values before the caption set the frame.
const config={
 pago:{
 north:0,size:[27,89],label:'Pago del Humo',
 office:['24 m²','40 m²','6 × 4 m test fit for three desks and a WC.','8 × 5 m with a WC, kitchenette and coffee table.'],
 places:[
 ['Pool garden',1,14.2,25,1,25,40,37,33,'Keep the lawn open and the route to the pool clear of the outdoor kitchen and dining table.'],
 ['Whole plot',0,13.7,44.5,1,72,43,98,51,'The main drive serves the house. The proposed side drive takes deliveries straight to the studio and loading court.'],
 ['House',2,15.65,39.7,1,35,48,25,21,'The fourth room can take temporary desks. Compare the existing arches with a wider opening in the roof-off view.'],
 ['Office',3,20.6,76.3,1,31,37,19,14,'Three desks face a solid wall. The larger studio has space to sit down for coffee away from the screens.'],
 ['Loading court',4,13.5,66,1,-29,46,26,23,'Test the side gate with a delivery van. Leave room to open both container doors and move crates on a trolley.'],
 ['Workshop',5,18.2,49.9,1,141,42,18,14,'Turn the existing rear store into a workshop. Check for damp and confirm the electrical supply first.'],
 ['Dining',6,13.5,28.4,1,-22,38,24,17,'A shaded table for eight sits near the existing prep area. The freestanding braai has a separate spot in the open.']
 ],plan:[[30,35],[33,94],[16,18],[13,10],[23,21],[14,12],[23,16]],
 existing:['The swimming pool is retained. The new dining and paving are hidden.','The gate exists but does not yet have a driveway through the grass.','This is a photo-based interpretation. Check all four bedrooms and the two kitchen arches on site.','The proposed studio is hidden.','The side access has no new drive or delivery court.','Check the existing store and its roof before installing benches.','The proposed dining pergola and braai are hidden.'],
 shots:[
 ['master','Whole plot','The lane is at the bottom of this concept. The orchard sits beyond the studio.'],
 ['garden-pool','Pool garden','The garden stays clear between the loungers and the lane.'],
 ['living','Living room','Preserve both arches and the fireplace.'],
 ['studio','Garden office','Allow three desks, a WC and a kitchenette.'],
 ['yard','Loading court','Check the turn from the new side drive to the container.'],
 ['tools','Workshop','Separate dust and power tools from the electronics bench.'],
 ['terrace','Dining terrace','Keep a separate path from the porch to the pool.'],
 ['kitchen','Kitchen','Keep the sink under the window and work with the current peninsula.'],
 ['nursery','Nursery','Use the former three-bed room and retain the wardrobe.'],
 ['suite','Main bedroom','Check the window sill and wardrobe clearance before ordering.'],
 ['bath','Bathroom','Fit a shower and laundry into the indoor bathroom.'],
 ['decor','Décor storage','Use both container doors for larger pieces.'],
 ['porch','Porch','Keep the glazed entrance as a quieter sitting area.'],
 ['house-move.svg','House plan','Working layout inferred from the photos. Measure the room sizes before ordering.'],
 ['proposed-v4.svg','Site plan','The side drive serves the studio and delivery court.']
 ]},
 pinar:{
 north:-9,size:[139,34],label:'Pinar de los Franceses',
 office:['40.3 m²','75.6 m²','A compact 6.35 × 6.35 m test fit.','11.90 × 6.35 m with a separate meeting room.'],
 places:[
 ['Pool garden',1,76,23,1,-19,44,32,28,'Keep the lawn open between the swimming pool and house. Confirm the pool outline, ownership and exclusive use.'],
 ['Whole plot',0,69.5,17,1,-12,39,153,52,'Arrive by the sports court. The office sits before the pool, with the house and braai at the far end.'],
 ['House',2,114,24.8,1.8,25,42,24,18,'Compare the house on two levels. Check the position of the return stair and the route to the bedrooms.'],
 ['Office',3,49.8,27,1,23,40,21,15,'A separate workspace and meeting room sit between the pool and sports court.'],
 ['Court',4,20.8,27,1,-15,47,45,24,'Try padel and an enclosed simulator on the old court, or retain the original layout. Verify the slab before choosing.'],
 ['Workshop',5,57.5,5.7,1,155,44,20,16,'Divide the existing outbuilding into a dry bay for event stock and a separate workshop. Check access to both doors.'],
 ['Dining',6,130.5,28.5,1,-24,36,21,15,'Place the braai pavilion near the house, away from vehicle arrivals at the other end of the plot.']
 ],plan:[[32,26],[148,40],[19,16],[18,11],[43,22],[16,12],[17,14]],
 existing:['The pool location and size still need confirmation.','This version keeps the original court and removes the proposed studio and sports fit-out.','Room locations are inferred. Verify the fifth bedroom and the separate shower shown in the listing photos.','The proposed garden office is hidden.','The court stays in its current footprint.','Test whether the existing building can be split into two dry, separately accessible bays.','The proposed dining pavilion is hidden.'],
 shots:[
 ['aerial','Whole plot','The gate is on the left. The house sits beyond the pool.'],
 ['plot-plan','Pool and lawn','The proposed site overlay shows the distance from the pool to the house.'],
 ['combined','House','The open kitchen and return stair are a proposal. The detailed plans place the stair further into the side room.'],
 ['office','Garden office','Three desks and a separate meeting space.'],
 ['sports','Court','The enclosed golf simulator fits between the padel court and office in this concept.'],
 ['workshop','Workshop','Keep sawdust away from the event storage bay.'],
 ['braai','Braai pavilion','Outdoor dining is close to the house.'],
 ['kitchen','Kitchen','The serving ledge is an alternative to the wider opening.'],
 ['nursery','Nursery','Test cot and wardrobe positions in the twin room.'],
 ['bedroom','Main bedroom','Preserve the patterned floor and introduce warm timber.'],
 ['bath','Shower room','The shower location is unconfirmed.'],
 ['store','Two bays','Use independent entrances for stock and tools.'],
 ['garden','Porch','Retain the arches and the tiled roof.'],
 ['golf','Golf simulator','Check headroom and the full swing envelope.'],
 ['retained','Existing court','A lower-intervention alternative keeps the existing surface and footprint.'],
 ['both-levels','Both floors','Concept plans from the Pinar study. Confirm the stair opening and internal walls.'],
 ['fireplace','Living room','Keep circulation clear from the porch to the table.']
 ]}
};

config.campano={north:5,label:'Campano',size:[37,114],office:['52.4 m²','75.6 m²','6.35 × 8.25 m releases 23.2 m² of garden.','6.35 × 11.90 m with room for a meeting table.'],places:[
 ['Pool garden',7,20.8,27.2,1.2,25,36,39,36,'Compare the distance from the house to the water, with dinner under the pergola beside the porch.'],
 ['Whole plot',1,17.8,57.4,1,69,42,122,56,'Arrive at the north gate, pass the studio and follow the drive around the pines to the house.'],
 ['House',8,19.5,34,1.7,-18,42,24,16,'Lift the roof to explore one possible layout, with a nursery and kitchen facing the pool.'],
 ['Office',2,9.3,93,1.1,52,40,32,24,'Try two studio sizes beside the visitor bays. The screened décor store sits between the office and workshop.'],
 ['Practice green',3,26,91,0,158,46,26,32,'Three practice stations face south. The four flags mark possible cups. Containment still needs a specialist.'],
 ['Workshop',4,7.6,79.8,1,60,35,20,15,'A loading area connects the store to the drive. The 20 ft container holds event décor.'],
 ['Dining',6,28,30,1.3,34,33,19,15,'Eight places at the table, a short walk from the porch and a separate spot for the charcoal braai.']
],plan:[[36,34],[42,119],[19,15],[15,17],[20,39],[15,18],[16,14]],existing:['The house and pool remain. Compare the two source positions before setting out a terrace.','The proposed drive, studio, golf area and orchard are hidden.','The outer walls follow the mapped outline. Room divisions are an illustrative test.','The space beside the gate is shown without the proposed studio.','The eastern strip is clear. Choose Proposed to see the practice area.','The existing store is shown before adding the loading bay and décor storage.','The corner porch is shown before adding the dining pergola.'], gallery:[{"key": "aerial", "title": "The whole plot", "description": "The gate is at the top. The 24 m\u00b2 store is shown as a workshop.", "photo": "/campano/aerial.jpg", "before": null, "idx": 0}, {"key": "oblique", "title": "From the orchard", "description": "The trees divide the office and practice area from the house, pool and dining terrace.", "photo": "/campano/oblique.jpg", "before": null, "idx": 0}, {"key": "arrivalcourt", "title": "The office and driveway", "description": "Looking south from the gate. The 76 m\u00b2 studio has its own visitor parking. A screened 20 ft container for d\u00e9cor sits between the office and workshop.", "photo": "/campano/arrivalcourt.jpg", "before": null, "idx": 0}, {"key": "shortgame", "title": "Putting and chipping", "description": "A 14 \u00d7 33 m practice strip with a four-cup green and 5, 10 and 15 m stations. Use it for putting until a specialist designs and checks containment.", "photo": "/campano/shortgame.jpg", "before": null, "idx": 0}, {"key": "bench", "title": "A proper place for tools", "description": "Keep the terracotta floor and the single door. A full-width bench at the back leaves a clear aisle. The printer gets its own side bench, away from metalwork.", "photo": "/campano/bench.jpg", "before": "/campano/bench-listing.jpg", "idx": 29}, {"key": "entrance", "title": "The walk from the kitchen", "description": "The existing trees do most of the work here. A curved limestone path replaces the green mat and leads to the gravel parking area, with a bench in the shade.", "photo": "/campano/entrance.jpg", "before": "/campano/entrance-listing.jpg", "idx": 31}, {"key": "pergola", "title": "Dinner off the covered porch", "description": "An open timber pergola extends the dining area beside the porch. Keep the charcoal kettle braai on its own paved patch, away from the timber and planting.", "photo": "/campano/pergola.jpg", "before": "/campano/pergola-listing.jpg", "idx": 5}, {"key": "swim", "title": "The pool terrace", "description": "Keep the original pool shape and small white service building. Put loungers on the garden side, with a narrow stone edge and a shaded spot for reading.", "photo": "/campano/swim.jpg", "before": "/campano/swim-listing.jpg", "idx": 10}, {"key": "lounge", "title": "Living and dining together", "description": "Keep the fireplace, TV position, floors and windows. A lower sofa, a rounded walnut table and a single large artwork give the long room a more relaxed feel.", "photo": "/campano/lounge.jpg", "before": "/campano/lounge-listing.jpg", "idx": 13}, {"key": "kitchen", "title": "A kitchen for everyday use", "description": "Keep both cabinet runs, counters, sink and dishwasher. An oak prep table under the window adds a work surface and open storage. The coffee station stays on the right.", "photo": "/campano/kitchen.jpg", "before": "/campano/kitchen-listing.jpg", "idx": 15}, {"key": "bedroom", "title": "The main bedroom", "description": "Retain the fitted wardrobes, existing floor and fan. A low linen headboard, two lamps, a woven rug and olive bedding soften the room without changing its layout.", "photo": "/campano/bedroom.jpg", "before": "/campano/bedroom-listing.jpg", "idx": 24}, {"key": "nursery", "title": "A room that can grow", "description": "One of the smaller twin rooms could become a neutral nursery. Oak, warm white and a little terracotta work with the existing floor, wardrobes and garden view.", "photo": "/campano/nursery.jpg", "before": "/campano/nursery-listing.jpg", "idx": 20}],thumbs:["Aerial", "Orchard", "Arrival", "Practice green", "Workshop", "Pines", "Dining", "Pool", "Living room", "Kitchen", "Bedroom", "Nursery"]};
