const services = {
  "birthday-decoration": "Birthday Decoration",
  "anniversary-decoration": "Anniversary Decoration",
  "baby-shower-decoration": "Baby Shower Decoration",
  "car-decoration": "Car Decoration",
  "corporate-events": "Corporate Event Decoration",
  "custom-theme-decoration": "Custom Theme Decoration",
  "room-decoration": "Room Decoration",
  "wedding-decoration": "Wedding Decoration",
};

type Service = keyof typeof services;
type Brief = [intro: string, question: string, answer: string];

const briefs: Record<string, Record<Service, Brief>> = {
  jaipur: {
    "birthday-decoration": [
      "At a Mansarovar birthday lunch, the whole family tends to gather behind the cake. A garland on one side leaves space for everyone in the picture.",
      "Where should the birthday name go?",
      "Mark the top of the cake on the wall in a photo. Place the name above that line so the candles and cake topper leave it visible.",
    ],
    "anniversary-decoration": [
      "For a dinner in C-Scheme, bring a favourite wedding photo. We can pick two colours from it and frame the table without blocking the view across it.",
      "Can I use old family photographs?",
      "Send scans and keep the originals at home. A few larger prints are easier to see in evening light than a long strip of tiny ones.",
    ],
    "baby-shower-decoration": [
      "A shaded corner in Vaishali Nagar can double as a seat for the guest of honour and a family photo spot. Choose the chair before sizing the backdrop.",
      "How much space should we keep for grandparents?",
      "Put two spare chairs beside the main seat and take a wide photo. We can size the balloon arch around the full group.",
    ],
    "car-decoration": [
      "Planning a car boot surprise in Malviya Nagar? A photo of the open boot helps us fit flowers, a message and a gift below the hinges.",
      "Can a tall gift box go inside the display?",
      "Share its height and the depth of the boot. If it catches the lid, keep it beside the parked car for the reveal.",
    ],
    "corporate-events": [
      "For a Tonk Road office opening, plan where visitors will queue before choosing a logo wall. The reception desk still needs a clear line of sight.",
      "Which logo file should our office send?",
      "A vector file and the approved brand colours help us size the sign. Include the width of the reception wall and the opening time.",
    ],
    "custom-theme-decoration": [
      "A block print or an invitation can set the palette for a Raja Park party. Pick one motif for the backdrop and repeat it on the cake table.",
      "Can the design match a printed invitation?",
      "Send a daylight photo of the card and point out the detail you like. We can use that shape for the name board and simplify the rest.",
    ],
    "room-decoration": [
      "For a hotel surprise near Ajmer Road, check when staff can open the room. A freestanding display works well where wall tape is restricted.",
      "What if the hotel assigns the room at check-in?",
      "Ask for a photo of the room category and its access rules. Choose pieces that can move easily if the layout changes.",
    ],
    "wedding-decoration": [
      "For a Sanganer engagement, walk the route from the entrance to the stage. Keep the welcome sign where guests can stop without holding up the procession.",
      "Can we reuse the engagement backdrop for family photos?",
      "Choose a removable name panel and agree on a changeover time with the venue. Keep the frame in place between sessions.",
    ],
  },
  pune: {
    "birthday-decoration": [
      "For a birthday in a Baner clubhouse, save a stretch of empty floor for games. A short balloon arch around the cake table keeps the play area open.",
      "Can we put the cake table on wheels?",
      "Yes, if the wheels lock. Keep the garland on its own stand so the table can move when the games start.",
    ],
    "anniversary-decoration": [
      "Turn a Koregaon Park dinner into a walk through the years. A few dated photos along the wall can lead to a handwritten note at the table.",
      "How do I choose pictures for a milestone anniversary?",
      "Pick a photo from each chapter of your life together. Add the year below each one so guests can follow the story.",
    ],
    "baby-shower-decoration": [
      "For a Kothrud dohale jevan, choose a fabric shade that works with the saree. A small flower border leaves room for the traditional ceremony.",
      "Can the family bring its own swing?",
      "Check the venue?s support and installation rules first. Send the swing width so the flowers can sit clear of its moving parts.",
    ],
    "car-decoration": [
      "At a Wakad apartment, a parked hatchback can hide a birthday surprise until the lift doors open. Plan the approach before arranging the gifts.",
      "How can I keep the surprise hidden from the balcony?",
      "Choose a covered bay with permission and open the boot only when your friend reaches the parking level.",
    ],
    "corporate-events": [
      "A Kharadi team celebration often shares space with a working office. Use a removable photo corner that can come down before the next shift.",
      "What should we tell the facilities team?",
      "Send the footprint of the display, the installation window and the pickup time. Ask which lift contractors can use.",
    ],
    "custom-theme-decoration": [
      "For a cricket party in Viman Nagar, a scoreboard with the birthday age makes a useful centrepiece. Carry the team colours through to the table.",
      "Can each guest have a personalised place card?",
      "Share the final spelling list before printing. Keep a few blank cards for guests who join at the last minute.",
    ],
    "room-decoration": [
      "For a surprise in a Hadapsar flat, build the scene around what the guest sees from the doorway. A single lit corner can be enough.",
      "How do I show you the room while keeping it a surprise?",
      "Send a short video from the door to the window and tell us which furniture must stay in place.",
    ],
    "wedding-decoration": [
      "At a Hinjewadi lawn wedding, plan the welcome area for daylight and the stage for evening photos. A fabric sample helps match both settings.",
      "Should the stage and entrance have the same flowers?",
      "Repeat one flower or colour across both. Reserve the fuller arrangement for the spot where you expect most photographs.",
    ],
  },
  bangalore: {
    "birthday-decoration": [
      "In a Whitefield clubhouse, the cake cutting might follow a noisy round of games. A low display gives small children a clear view from the front.",
      "Where can we display return gifts?",
      "Set a small table near the exit. Label the bags before the party so children can collect them on the way out.",
    ],
    "anniversary-decoration": [
      "For an Indiranagar anniversary brunch, use the window light for portraits. A row of small vases leaves room on the table for coffee and plates.",
      "What colours work well beside a bright window?",
      "Soft colours show up better against a solid panel. Send a photo at brunch time so we can see where the glare falls.",
    ],
    "baby-shower-decoration": [
      "A Jayanagar family gathering may include a traditional blessing and a sit-down meal. Keep the decorated seat away from the serving line.",
      "Can we add a message in Kannada?",
      "Send the final wording in Kannada and check a proof with a family member before the sign goes to print.",
    ],
    "car-decoration": [
      "For a surprise near HSR Layout, a compact display can fit inside a sedan boot. Put the note at the front so it is the first thing they see.",
      "What measurements do you need for a sedan?",
      "Measure the opening at its narrowest point and the height under the open lid. A picture of the hinges helps too.",
    ],
    "corporate-events": [
      "For a product demo in Bellandur, place the launch sign where remote viewers can read it. Test the backdrop through the meeting camera before guests arrive.",
      "How do we keep the branding visible on a video call?",
      "Share a screenshot from the room camera. Place the logo above seated head height and keep it inside the frame.",
    ],
    "custom-theme-decoration": [
      "A space party in Koramangala can start with a single moon backdrop. Let children add stars with their names to a separate activity board.",
      "Can we keep the activity board after the party?",
      "Ask for a take-home board in the quote and check its dimensions against your car. Rental stands stay with the team.",
    ],
    "room-decoration": [
      "A Marathahalli apartment bedroom may have little free wall space. A narrow bedside arrangement keeps the wardrobe and balcony doors usable.",
      "Can the display sit in front of a mirrored wardrobe?",
      "Check the reflection from the doorway first. A side angle can hide the stand and keep the mirror accessible.",
    ],
    "wedding-decoration": [
      "For a morning ceremony in Hebbal, plan the flower work around the first family photographs. Reserve a separate spot for garlands and gifts.",
      "How should we coordinate with the photographer?",
      "Share the first shot time and the preferred camera angle. We can position the backdrop before the family gathers.",
    ],
  },
  hyderabad: {
    "birthday-decoration": [
      "For a Jubilee Hills birthday with several generations, leave a clear strip in front of the cake table. That way everyone can gather for a wide photo.",
      "Can we include a separate spot for a first birthday portrait?",
      "A small mat and a low name sign work well beside the main backdrop. Take the portrait before guests gather for cake.",
    ],
    "anniversary-decoration": [
      "For a Banjara Hills anniversary, set an old wedding portrait beside a new one. Two matching frames can tell the story without a long message.",
      "How do we reveal the second picture during dinner?",
      "Keep it covered until the toast. Ask the restaurant which side of the table staff need for service.",
    ],
    "baby-shower-decoration": [
      "For a family celebration in Kondapur, a soft fabric panel behind the main seat keeps busy hall walls out of the pictures.",
      "Can we keep the baby name a surprise?",
      "Use a removable sign or a covered panel. Tell us who will unveil it so the fastening sits within reach.",
    ],
    "car-decoration": [
      "A boot full of handwritten notes can make a Secunderabad homecoming feel personal. Keep the first envelope easy to reach when the lid opens.",
      "How do I include messages from relatives abroad?",
      "Collect short messages in one document and confirm the print size. A numbered bundle helps the recipient read them in order.",
    ],
    "corporate-events": [
      "At a Hi Tech City hiring event, candidates need to find registration quickly. Place the welcome display above the desk and photos further inside.",
      "Can the signs point visitors to different interview rooms?",
      "Send a floor plan and final room names. Reusable holders let your team swap printed directions if rooms change.",
    ],
    "custom-theme-decoration": [
      "For a Madhapur movie night, turn the invitation into a cinema ticket and use the same lettering on a small entrance sign.",
      "Will the backdrop interfere with the projector?",
      "Share the screen position and projector beam path. Keep shiny pieces away from the screen and place the photo spot near the entrance.",
    ],
    "room-decoration": [
      "For a Gachibowli hotel stay, a tabletop welcome can be ready for a late arrival without covering the bed or unpacking space.",
      "What if our arrival time changes?",
      "Tell the hotel who can accept the setup. Share a revised arrival time before dispatch so we can check access again.",
    ],
    "wedding-decoration": [
      "For a Manikonda reception with a long guest list, a second photo corner can ease the queue at the stage. Match it with one colour from the flowers.",
      "Where should we put the family photo corner?",
      "Choose a spot near the seating area with a clear route for older guests. Keep it away from the catering entrance.",
    ],
  },
  chandigarh: {
    "birthday-decoration": [
      "For a Sector 17 birthday, check which wall stays in shade at cake time. A small arch there can work for both the cake and the family photos.",
      "How can we avoid shadows across the birthday sign?",
      "Take a photo at the planned party hour. If a tree casts a strong pattern, try the covered side of the venue.",
    ],
    "anniversary-decoration": [
      "A Panchkula garden dinner feels more private with a few lights around the seating area. Keep the path to the table clear for guests.",
      "Can we plan the reveal before sunset?",
      "Choose a spot with the light behind the photographer and save the table lights for the second round of photos.",
    ],
    "baby-shower-decoration": [
      "For a Mohali baby shower at home, arrange a comfortable chair near the family seating. A light floral frame can fit behind it without moving the sofa.",
      "Can we fit a gift table beside the chair?",
      "Measure the gap with the chair in place. A narrow side table works if guests can still walk past with gifts.",
    ],
    "car-decoration": [
      "For a send-off in Zirakpur, decorate the parked car where the family can gather. Choose a message that reads clearly from the front gate.",
      "Can we use a ribbon for the send-off photos?",
      "Plan a removable bow while the car is parked. Remove loose decorations before the driver sets off.",
    ],
    "corporate-events": [
      "At a Chandigarh Sector 35 store opening, fit the ribbon to the actual entrance width and leave space on both sides for the opening photo.",
      "What if customers need to enter before the ribbon cutting?",
      "Plan a separate entry with the manager or put the ribbon on a freestanding frame beside the doorway.",
    ],
    "custom-theme-decoration": [
      "For a Kharar music party, turn a favourite playlist into table names. One record-shaped sign can tie the tables to the main backdrop.",
      "Can guests leave song requests on the display?",
      "Add a set of blank cards and a small box beside the sign. Give the cards to the DJ before the dance session.",
    ],
    "room-decoration": [
      "For a room surprise in Manimajra, start with the wall opposite the door. A short banner and a pair of balloon clusters can frame a handwritten message.",
      "Can I set out my own cake after the team leaves?",
      "Reserve a clear tabletop away from the display. Share the cake box size so the arrangement leaves enough space.",
    ],
    "wedding-decoration": [
      "For a New Chandigarh lawn ceremony, mark the aisle before choosing the flower stands. The couple and their families need room to walk together.",
      "How should we mark the aisle for the decorator?",
      "Send the seating plan and show where the first row starts. Confirm the walking width with the venue before placing stands.",
    ],
  },
  "mumbai": {
    "birthday-decoration": [
      "In a Bandra West flat, a birthday garland above the sideboard leaves the dining table free for cake and snacks.",
      "Can we use the sideboard as a cake stand?",
      "Check its depth against the cake board. Leave space behind the cake for the name sign and in front for candles.",
    ],
    "anniversary-decoration": [
      "For a Juhu dinner, let the window frame your anniversary photo. A narrow row of flowers below the sill keeps the view open.",
      "Will a sunset photo work indoors?",
      "Try a phone photo from your seat at the same hour. If faces look dark, turn the chairs towards the window.",
    ],
    "baby-shower-decoration": [
      "At a Powai baby shower, a low floral border around a wide bench gives relatives room to sit beside the parents.",
      "Can we tuck gifts behind the bench?",
      "Keep gifts on a separate table by the entrance so guests can reach them without stepping through the photo area.",
    ],
    "car-decoration": [
      "An Andheri West parking bay may leave little room for a grand reveal. A shallow box of notes fits neatly inside the open boot.",
      "How much clearance does the boot need?",
      "Open it fully in the intended bay and photograph the gap above the lid and behind the bumper before ordering a sign.",
    ],
    "corporate-events": [
      "For a Lower Parel office launch, a narrow branded panel beside reception can double as a photo wall after registration.",
      "Can the panel move after check-in?",
      "Ask for a portable base and measure both positions. Agree on a handover time with the reception team.",
    ],
    "custom-theme-decoration": [
      "Bring a favourite ticket stub to a Worli film party. Its colours and lettering can guide the invitation board and table cards.",
      "Could each table have its own film name?",
      "Send the seating list with a film beside each table number. Keep the numbers large enough to read from the aisle.",
    ],
    "room-decoration": [
      "In a Thane bedroom with sliding cupboards, a message over the headboard keeps the floor clear for a surprise arrival.",
      "Can I avoid fixings on the headboard?",
      "Send a side view of the bed. A slim stand beside it can hold the message without attaching anything to the furniture.",
    ],
    "wedding-decoration": [
      "At a Navi Mumbai reception, stagger the welcome sign and the guest book so one group can sign while another takes photos.",
      "Where should we place a seating chart?",
      "Choose a point before the hall doors where guests can step aside to check their table without blocking arrivals.",
    ],
  },
  "delhi-ncr": {
    "birthday-decoration": [
      "A Dwarka birthday often starts with games and ends with a crowd around the cake. Put the party games on the opposite side of the hall.",
      "Where should the magician perform?",
      "Leave a clear space facing the children. Move the cake into position once the last trick is over.",
    ],
    "anniversary-decoration": [
      "For a Saket anniversary dinner, mark the places where you met, married and settled down on a small map beside the flowers.",
      "Can the map include places outside Delhi?",
      "Send the place names in order with a date for each. A simple line between them makes the story easy to follow.",
    ],
    "baby-shower-decoration": [
      "At a Rohini godh bharai, reserve a low table for the ceremony. A garland behind the chair leaves the front open for blessings.",
      "Can we use our own ceremonial cloth?",
      "Measure the table with the cloth draped over it. Choose flowers that pick up one colour from the border.",
    ],
    "car-decoration": [
      "Outside a Janakpuri family home, a parked car can hold the last clue in a treasure hunt. Hide the gift under a sheet of coloured paper.",
      "Can the last clue be a photograph?",
      "A print of a familiar landmark works well. Write the final instruction on the back and tuck it into the boot.",
    ],
    "corporate-events": [
      "For a Connaught Place event, check the unloading entrance before deciding on the size of the exhibition panel.",
      "What if the venue only accepts early deliveries?",
      "Request a secure holding space and a named contact. Label each piece with the hall name and installation time.",
    ],
    "custom-theme-decoration": [
      "At a Hauz Khas art party, let guests finish a shared canvas. A plain backdrop in two paint colours gives the finished piece a place to shine.",
      "How can we display wet paintings?",
      "Reserve a drying table with labelled spaces. Photograph the pictures flat before anyone packs them away.",
    ],
    "room-decoration": [
      "A Mayur Vihar study can become a surprise corner between work and dinner. Clear a single shelf for flowers and a handwritten card.",
      "Can we leave the desk equipment in place?",
      "Keep a clear zone around the screen and cables. Put the display on the shelf or a separate stool beside the desk.",
    ],
    "wedding-decoration": [
      "For a Greater Kailash mehendi, place the decorated seats near a source of daylight and plan a clear path back to the dining area.",
      "Where should guests keep their bags during mehendi?",
      "Set a small side table beside each row of seats so guests can reach their things without crossing the artists.",
    ],
  },
  "noida": {
    "birthday-decoration": [
      "At a first birthday in Sector 75, twelve small prints can show a year of changes. Place the newest one beside the cake for the family portrait.",
      "How do I order the milestone photos?",
      "Number each file by month before sharing it. A landscape photo of the wall helps us choose one row or two.",
    ],
    "anniversary-decoration": [
      "For a Sector 137 balcony dinner, place the flowers on the inside edge of the table. Keep the balcony doors free for carrying plates.",
      "What if it gets windy during dinner?",
      "Choose a tabletop arrangement you can carry indoors. Leave a second spot ready by the window.",
    ],
    "baby-shower-decoration": [
      "For a Sector 150 shower, set up a wish station with cards for the parents. A basket of sealed envelopes can go home with them afterwards.",
      "Can guests write notes before the ceremony?",
      "Place pens and cards at each seat before guests arrive. Ask a relative to collect them as everyone moves for photos.",
    ],
    "car-decoration": [
      "A car boot surprise near Sector 18 works best when the recipient approaches from behind. Pick a parked spot away from the crossing lane.",
      "How can I include a large bunch of flowers?",
      "Measure the stems against the boot depth. For a tall bouquet, arrange a handoff beside the car once the gift is revealed.",
    ],
    "corporate-events": [
      "For a Sector 62 office anniversary, put team milestones along the corridor leading to the cake. Let each department pick a favourite moment.",
      "Can we add last-minute award winners?",
      "Leave a few slide-in holders empty. Print the final names at the office once the results are confirmed.",
    ],
    "custom-theme-decoration": [
      "A Sector 93 storybook party can start at the door with a chapter title. A reading corner gives younger guests somewhere quieter to settle.",
      "Can children take a part of the theme home?",
      "Choose printed bookmarks with the party date. A stack beside the books doubles as a guest favour.",
    ],
    "room-decoration": [
      "For a Sector 128 homecoming, decorate the first wall visible from the hall. Keep the bed and bedside table free for bags and essentials.",
      "Can we change the greeting after the arrival?",
      "Use individual cards in a frame so the welcome message can give way to a family photo.",
    ],
    "wedding-decoration": [
      "At a venue along the Noida Expressway, a wide family stage needs a clear way on and off. Set floral pieces behind the line of chairs.",
      "Can we plan for seated group portraits?",
      "Count how many relatives will sit in the first row and share the chair width. Leave space behind them for a standing row.",
    ],
  },
  "gurgaon": {
    "birthday-decoration": [
      "For a Sector 56 birthday with guests drifting in after school, keep a small craft table near the entrance so early arrivals can get started.",
      "Where can we show the finished crafts?",
      "Clip them to a freestanding display near the cake. Give each child a name label so they can find their work at pickup.",
    ],
    "anniversary-decoration": [
      "For a DLF Phase 1 anniversary, arrange a familiar dinner menu beside an old restaurant bill or a copy of your first invitation.",
      "Can we recreate the look of our first date?",
      "Send a photo of the place and one detail you both remember. A checked cloth or a menu card might be all it takes.",
    ],
    "baby-shower-decoration": [
      "At a Sohna Road clubhouse, give the guest of honour a seat facing the door. A soft arch behind it works for both hellos and photographs.",
      "How do we include relatives joining by video?",
      "Reserve a side table for a phone stand and check the camera view from the chair before the call.",
    ],
    "car-decoration": [
      "For a Manesar weekend getaway, reveal a travel bag in the boot with a printed itinerary on top. Keep packing space clear under the display.",
      "Can I fit luggage in the boot afterwards?",
      "Choose a removable tray for the decorations. Take it out after the reveal and check that all loose items have been cleared.",
    ],
    "corporate-events": [
      "In a Cyber City lobby, make the anniversary number readable from the lift. Move detailed team stories to a board where people can stop.",
      "How do we include teams from different floors?",
      "Give each floor one photo and a short caption. Confirm the order with an office coordinator before printing.",
    ],
    "custom-theme-decoration": [
      "For a golf party on Golf Course Road, turn the table plan into a scorecard. Each guest can find their seat by looking up a hole number.",
      "Can guests keep their scorecards?",
      "Ask for individual printed copies and leave a blank line for a personal message from the host.",
    ],
    "room-decoration": [
      "A guest room near Dwarka Expressway can feel welcoming with a framed greeting and a trail of family pictures along one shelf.",
      "How can I leave space for a suitcase?",
      "Show us where the luggage rack opens. Keep that wall free and position the photos near the reading chair.",
    ],
    "wedding-decoration": [
      "At a wedding in Udyog Vihar, plan the guest entrance and supplier access separately. Place the welcome display along the route from drop-off.",
      "Can we use bilingual welcome signs?",
      "Share both spellings of each name and approve a proof. Pick a board wide enough to give both scripts equal space.",
    ],
  },
  "chennai": {
    "birthday-decoration": [
      "For a T Nagar birthday breakfast, set the cake near a shaded wall. A short row of bright balloons can frame a child seated in a high chair.",
      "Should I decorate the high chair itself?",
      "Keep the tray clear for food and hands. Put the birthday number on a separate board behind the chair.",
    ],
    "anniversary-decoration": [
      "Bring a favourite song to an Adyar anniversary lunch. A printed line from your own wedding vows can sit beside a pair of framed portraits.",
      "Can we include an audio greeting?",
      "Record a short message and ask the host to play it just before dessert. Test the speaker from the far end of the table.",
    ],
    "baby-shower-decoration": [
      "For a Mylapore valaikappu, leave room for bangle trays beside the main chair. Match a narrow flower border to the colours of the bangles.",
      "Where can we set out the bangles by size?",
      "Arrange labelled trays on a side table within reach of the family. Send the table length before choosing the border.",
    ],
    "car-decoration": [
      "At a Velachery home, a decorated boot can hold a surprise breakfast hamper. Put the note where it will be visible as the lid opens.",
      "When should I add the food hamper?",
      "Keep food indoors until the reveal. Send the dimensions first so the hamper has a level place to sit.",
    ],
    "corporate-events": [
      "For an Anna Salai conference, a compact sponsor board beside the badge counter gives delegates a place to take pictures between sessions.",
      "How do we handle sponsor logo sizes?",
      "Send the approved order and logo files together. Check a scaled proof with the event lead before anything goes to print.",
    ],
    "custom-theme-decoration": [
      "For a Besant Nagar beach-themed party, use ripples of blue fabric and paper boats. A dry indoor table makes a good spot for folding boats.",
      "Can we write guest names on the boats?",
      "Use thicker paper and write the names before folding. Place one boat at each setting as a name card.",
    ],
    "room-decoration": [
      "For a Nungambakkam room surprise, pick a corner with an existing lamp. A small photo accordion opens neatly across a narrow bedside table.",
      "What if the table is fixed to the wall?",
      "Share its width and the position of the lamp. A vertical card holder can fit where a long display would overhang.",
    ],
    "wedding-decoration": [
      "At a Sholinganallur morning wedding, work back from the first ceremony. Leave a clear route from the dressing room to the stage.",
      "Can the family check the stage before guests arrive?",
      "Agree on a review time with the hall and nominate one relative to confirm the names, seating and flower placement.",
    ],
  },
  "kolkata": {
    "birthday-decoration": [
      "For a Ballygunge birthday, pair the cake with a tray of favourite sweets. A short balloon garland above the side table leaves space to serve both.",
      "Can the sweets have their own labels?",
      "Send the names with the tray count. Small folded cards are easy to move when the trays need refilling.",
    ],
    "anniversary-decoration": [
      "An Alipore anniversary tea can begin with a stack of postcards from friends. Display a few on the mantel and save the rest for the couple to read.",
      "Can we include handwritten Bengali notes?",
      "Share clear scans of the handwriting. Print one sample at the intended size to check the lettering before making the set.",
    ],
    "baby-shower-decoration": [
      "For a Gariahat shaad, let the family meal take centre stage. A fabric panel behind the main seat keeps the table open for serving dishes.",
      "How can we photograph the traditional platter?",
      "Choose a separate spot near a window for a few minutes before serving. Keep a matching cloth ready for the picture.",
    ],
    "car-decoration": [
      "For an arrival in Howrah, decorate the family car after parking at home. A small sign with a childhood nickname makes the first picture personal.",
      "Can we keep the boot free for bags?",
      "Put the sign on a freestanding easel beside the parked car. Move it indoors before unloading the luggage.",
    ],
    "corporate-events": [
      "In Salt Lake City, turn the office canteen into a farewell spot with a row of team photographs. Keep the serving counter open for the next break.",
      "How do we include remote colleagues in the farewell?",
      "Ask for a portrait and a short note from each person. Print them at the same size as the office photos.",
    ],
    "custom-theme-decoration": [
      "A New Town book party can take its colours from a favourite cover. Guests can write recommendations on library cards at the entrance.",
      "How can the host keep all the suggestions?",
      "Use a small file box with dividers for each genre. Pack it with the guest book at the end of the evening.",
    ],
    "room-decoration": [
      "For a Park Street hotel stay, ask whether staff can set aside a writing desk for the surprise. A folded photo book can open beside the welcome card.",
      "Can the hotel staff add a personal letter?",
      "Check the handover policy with reception and send a sealed envelope marked with the booking name.",
    ],
    "wedding-decoration": [
      "At a Rajarhat reception, a flower frame around the couple can also suit formal family portraits. Check the view from both sides of the hall.",
      "Will a raised stage hide the lower flowers?",
      "Ask for a photo from the first row. Move a portion of the flowers to the side pillars if the front edge blocks the view.",
    ],
  },
  "udaipur": {
    "birthday-decoration": [
      "For a Hiran Magri birthday, give visiting cousins a place to pin a picture from their journey. The board can grow as each family arrives.",
      "How can we include children who arrive after cake time?",
      "Leave labelled spaces on the board and keep a few blank cards beside it for late arrivals.",
    ],
    "anniversary-decoration": [
      "On Lake Palace Road, a pair of chairs beside a window can make a lovely setting for an anniversary toast. Keep the flowers below eye level.",
      "Can the hotel arrange the toast while we are out?",
      "Confirm room entry and food service separately with the hotel. Share the return time so glasses arrive after the flowers.",
    ],
    "baby-shower-decoration": [
      "In a Fatehpura courtyard, use the covered section for family blessings. A light fabric backdrop behind the seated parents softens the stone wall.",
      "Where should we put the keepsake book?",
      "Choose a desk in the shade beside the family seating. Leave space for a guest to sit while writing.",
    ],
    "car-decoration": [
      "A welcome at a Sukher hotel can begin beside a parked car. Keep the flowers in a portable basket so they can travel up to the room.",
      "Can the driver collect the display before our guests arrive?",
      "Confirm the handover point and vehicle description with the driver. Allow time to position the basket after parking.",
    ],
    "corporate-events": [
      "For a Bhuwana team retreat, a welcome board can show the day plan alongside the company name. Place it where delegates pick up their keys.",
      "Can the schedule change on the second day?",
      "Use a printed insert behind a clear cover. Leave the next sheet with the coordinator for the morning swap.",
    ],
    "custom-theme-decoration": [
      "For a Saheli Nagar celebration, take a colour from a family textile and echo it on the table runners. One patterned panel can frame the portraits.",
      "Can we use an heirloom fabric in the theme?",
      "Share a close-up of the pattern. We can match a few colours while the original stays safely packed away.",
    ],
    "room-decoration": [
      "At a Shobhagpura stay, a small collection of travel photos can lead from the writing desk to a surprise note by the bed.",
      "What if we get a room upgrade on arrival?",
      "Tell us which pieces of furniture are available after check-in. Loose frames can move from a desk to a console.",
    ],
    "wedding-decoration": [
      "For a Pratap Nagar wedding with outstation guests, put the event order beside the welcome flowers. A second copy can travel with each family.",
      "How do we handle two ceremonies at different venues?",
      "Label each event with the venue, gathering point and departure time. Check the final wording with the transport coordinator.",
    ],
  },
  "sikar": {
    "birthday-decoration": [
      "On Piprali Road, a birthday at home can begin with a photo of the whole family seated together. Place the age sign above the back row.",
      "How can a small child reach the cake comfortably?",
      "Choose a low stable table and try its height before the party. Arrange the photos around the child rather than moving the cake repeatedly.",
    ],
    "anniversary-decoration": [
      "For a Nawalgarh Road anniversary, invite each household to bring one picture of the couple. A simple year tag can turn the collection into a timeline.",
      "What if we do not know the year of a photograph?",
      "Use a family memory as the caption instead. A place name or the occasion can be easier for everyone to recognise.",
    ],
    "baby-shower-decoration": [
      "For a Devipura baby shower, place a decorated chair near the family circle. Small trays of flowers can move as different relatives come forward.",
      "Can we make space for floor seating?",
      "Share the size of the rug and the number of relatives sitting there. Keep the flower stands outside the rug edges.",
    ],
    "car-decoration": [
      "At a Jaipur Road home, a car boot reveal can be the last stop after a family lunch. Tuck the gift behind a card signed by everyone.",
      "Where should we keep the card until the reveal?",
      "Leave it with the host while relatives sign it. A clip on the gift box makes it easy to add just before going outside.",
    ],
    "corporate-events": [
      "For a shop opening on Bajaj Road, frame the nameboard with two short balloon columns. Keep the steps free for the first customers.",
      "Can the shop stay open while the display goes up?",
      "Discuss a quiet time with the manager and mark a clear customer route. Assemble the columns away from the entrance.",
    ],
    "custom-theme-decoration": [
      "A Fatehpur Road family party can borrow the colours of a favourite bandhani dupatta. Repeat its dotted pattern on the welcome cards.",
      "Can each family have a different card colour?",
      "Pick a small set of colours and send the names by group. Use the same lettering throughout so the cards look related.",
    ],
    "room-decoration": [
      "For guests arriving near Station Road, set out a framed greeting beside fresh towels and a small flower bowl. Keep the bed free for a rest.",
      "Can we prepare the room before the train arrives?",
      "Ask the person with the keys to confirm the access window. Choose a greeting that can stay in place if the train runs late.",
    ],
    "wedding-decoration": [
      "For a Rani Sati Road wedding, mark where the procession will pause for greetings. A pair of side arrangements leaves the centre clear.",
      "How can we use the entrance flowers again at dinner?",
      "Ask for portable arrangements and agree on who will move them. Pick the second position before guests arrive.",
    ],
  },
  "agra": {
    "birthday-decoration": [
      "In Kamla Nagar, a birthday cake on a sideboard leaves the centre of the room free for family photos.",
      "Can I fit a second cake for guests?",
      "Keep the larger serving cake in the kitchen and bring it out after the first photographs.",
    ],
    "anniversary-decoration": [
      "For a Tajganj hotel anniversary, frame a postcard from your first trip together beside the window.",
      "Can I leave the postcard with reception?",
      "Use a copy in a sealed envelope with the booking reference and agree on a collection time.",
    ],
    "baby-shower-decoration": [
      "A Sikandra baby shower can make room for three generations with a decorated bench and two loose chairs.",
      "Where can we keep the blessing trays?",
      "Set a small table at the open end of the bench so relatives can reach the trays between photos.",
    ],
    "car-decoration": [
      "For a station pickup, save the boot reveal until the car is parked at home. Build the display on a removable tray.",
      "What about the suitcases?",
      "Unload them first and ask a relative to slide the prepared tray into the empty boot.",
    ],
    "corporate-events": [
      "In Sanjay Place, a launch board can help visitors find the right floor before the formal welcome.",
      "Can the sign double as a directory?",
      "Use a removable strip for directions and lift it off before the team photograph.",
    ],
    "custom-theme-decoration": [
      "Turn a travel journal into a party theme with luggage labels for place cards and a map behind the cake.",
      "Which map should we print?",
      "Mark two or three meaningful stops on a simple route so the details stay legible from the table.",
    ],
    "room-decoration": [
      "A narrow console in a guest room can hold a letter and flowers without hiding the view from the bed.",
      "What if the hotel changes our room?",
      "Choose tabletop pieces that fit on a desk or bedside unit and confirm access when the key is issued.",
    ],
    "wedding-decoration": [
      "For a Dayal Bagh wedding, sort welcome baskets by household and display a large family name above the collection table.",
      "Can the guests collect baskets in batches?",
      "Arrange them by arrival time and keep a short checklist with the family host.",
    ],
  },
  "amritsar": {
    "birthday-decoration": [
      "For a Model Town birthday, let cousins write their names on paper pennants while the cake comes out.",
      "Can we hang the pennants afterwards?",
      "Leave an empty ribbon beside the main sign and clip the signed flags to it after the group picture.",
    ],
    "anniversary-decoration": [
      "At a Ranjit Avenue anniversary lunch, pair a wedding portrait with a new picture taken in the same pose.",
      "What if the old print is tiny?",
      "Scan the original at high resolution and test a small enlargement before ordering the frame.",
    ],
    "baby-shower-decoration": [
      "In Green Avenue, a family shower can include a chair for each grandmother beside the expectant parent.",
      "How can the seats look coordinated?",
      "Repeat a single fabric colour on all three chairs and reserve the fuller flowers for the middle seat.",
    ],
    "car-decoration": [
      "Park beside the family gate and put the welcome message inside the boot so everyone can see it from the steps.",
      "Can children hand over the gifts?",
      "Arrange a separate handover spot on the porch after the parked car has been unpacked.",
    ],
    "corporate-events": [
      "A Lawrence Road shop anniversary calls for a group picture with the original team. Frame the store name above them.",
      "How can staff join between shifts?",
      "Mark one standing position and photograph each shift against the same sign for a matching pair of prints.",
    ],
    "custom-theme-decoration": [
      "A phulkari pattern can inspire a bright party border while the centre stays plain for names.",
      "Can we feature a family textile?",
      "Display a photograph of the embroidery and pick out its two strongest colours for the table.",
    ],
    "room-decoration": [
      "In White Avenue, an upstairs room can hold a quiet surprise after a busy family dinner.",
      "How do we keep guests from walking in early?",
      "Ask one host to look after the key and bring the couple upstairs when the room is ready.",
    ],
    "wedding-decoration": [
      "Plan a welcome arch around the largest family group likely to arrive together. Keep the greeting line to one side.",
      "Can the arch appear in full-length photos?",
      "Share the distance from the arch to the opposite wall so the photographer has room to step back.",
    ],
  },
  "aurangabad": {
    "birthday-decoration": [
      "For a Garkheda birthday reel, put the number above the cake and bring the balloons down just one side.",
      "Will the cake topper hide the age?",
      "Take a test photo with a bottle the height of the cake and topper before fixing the number.",
    ],
    "anniversary-decoration": [
      "Two chairs on a diagonal can bring both faces into a close anniversary shot at a CIDCO dinner.",
      "Where should we put a framed message?",
      "Rest it on the far side of the flowers so the camera sees the lettering between the chairs.",
    ],
    "baby-shower-decoration": [
      "A baby shower in Osmanpura can have a simple backdrop that works even when the guest of honour sits down.",
      "Can we test the seated view?",
      "Photograph someone sitting in the chosen chair and mark where the top of their head falls on screen.",
    ],
    "car-decoration": [
      "Plan a boot reveal as one continuous video from the doorway to the gift. Keep the lettering inside the open lid.",
      "How do we avoid a reflection in the glass?",
      "Try a slight angle from the passenger side and check the screen before choosing a filming spot.",
    ],
    "corporate-events": [
      "For a Chikalthana briefing, test your logo wall through the camera used for the live feed.",
      "Why does the lettering look backwards?",
      "Check the view on a second device before printing anything differently. A mirrored preview can be misleading.",
    ],
    "custom-theme-decoration": [
      "Build a comic party around three tall panels in Samarth Nagar. Each panel can hold one part of the story.",
      "Can guests pose inside the story?",
      "Leave a blank speech bubble on a hand-held card and a clear space in front of the last panel.",
    ],
    "room-decoration": [
      "A hotel room walk-through looks calmer with one lit message at the end of the camera path.",
      "Should the main room lights stay on?",
      "Record a short clip with each light setting and choose the one that keeps the lettering readable.",
    ],
    "wedding-decoration": [
      "A wide wedding stage can still suit a vertical portrait when flowers frame the centre as well as the wings.",
      "How do we allow for a long veil?",
      "Mark the full length on the stage before placing floor arrangements so the fabric can spread freely.",
    ],
  },
  "bhopal": {
    "birthday-decoration": [
      "On Kolar Road, a birthday picnic can start on the lawn and finish with cake under the porch.",
      "Can the birthday sign travel between spots?",
      "Ask for a light tabletop sign with its own base and reserve a dry surface at both ends.",
    ],
    "anniversary-decoration": [
      "For an Arera Colony anniversary, start with a garden portrait and bring the flower posies indoors for dinner.",
      "Will the same colours work under warm bulbs?",
      "Test a fabric swatch under the dining light before settling on cream or white.",
    ],
    "baby-shower-decoration": [
      "A Shahpura baby shower can use a shaded bench with a small cushion for each guest joining the portrait.",
      "Which way should the bench face?",
      "Check where the sun falls during the ceremony and turn the seat away from direct glare.",
    ],
    "car-decoration": [
      "Plan the parked car reveal beside a covered entrance so the gift stays dry during a shower.",
      "How do we protect paper messages?",
      "Bring the cards in a sleeve and place them on the gift just before opening the boot.",
    ],
    "corporate-events": [
      "For an MP Nagar team event, set the photo board where the lobby lights stay on after closing.",
      "Who should check the evening lighting?",
      "Ask the facilities lead to confirm which switches and sockets remain available throughout the event.",
    ],
    "custom-theme-decoration": [
      "Turn the greens of a garden into a leaf-print party theme with pressed shapes on the place cards.",
      "Can we use leaves collected by the children?",
      "Trace their outlines onto card and let the children match each shape to a table.",
    ],
    "room-decoration": [
      "A room near Hoshangabad Road can feel different after dark with a paper silhouette beside a warm lamp.",
      "Will the silhouette show against patterned curtains?",
      "Put a plain card panel behind it to separate the outline from the print.",
    ],
    "wedding-decoration": [
      "For a wedding that crosses sunset, plan the aisle flowers in daylight and judge the stage colours under evening lights.",
      "When should the stage test happen?",
      "Request a lighting check at the rehearsal using the exact settings planned for portraits.",
    ],
  },
  "bhubaneswar": {
    "birthday-decoration": [
      "In Patia, a birthday blessing can take place on a floor mat before the cake comes out.",
      "Can the name be read from floor level?",
      "Place it lower on a side panel and check from the seated position of the youngest guest.",
    ],
    "anniversary-decoration": [
      "For a Saheed Nagar anniversary, place a family photograph above a small table of handwritten wishes.",
      "How can grandparents read the notes easily?",
      "Use dark writing on plain cards and leave a seat with good light beside the table.",
    ],
    "baby-shower-decoration": [
      "A Nayapalli baby shower can keep ceremonial gifts within reach while leaving the main seat open for portraits.",
      "Which gifts should go on display?",
      "Ask the family which items are presented first and arrange only those on the front tray.",
    ],
    "car-decoration": [
      "At a family send-off, frame the parked car with two flower baskets that can return indoors after the pictures.",
      "Can we keep the doorstep clear?",
      "Set both baskets on the driveway side and leave the full door swing free.",
    ],
    "corporate-events": [
      "In Jaydev Vihar, a ribbon opening can follow a brief address from the founder. Leave space beside the sign for a microphone.",
      "Can we change the order on the day?",
      "Use a separate ribbon stand so the entrance can open before or after the speech.",
    ],
    "custom-theme-decoration": [
      "A hand-painted invitation can guide a celebration in Chandrasekharpur. Repeat a narrow border on the photo frame.",
      "Can the family artist supply the design?",
      "Ask for a scan of the border with a ruler beside it so the printed scale feels familiar.",
    ],
    "room-decoration": [
      "Make a guest bedroom ready for visiting relatives with a welcome card and small flowers on the dresser.",
      "Where should personal gifts go?",
      "Place a labelled basket inside the room so guests can open it after settling in.",
    ],
    "wedding-decoration": [
      "Set the wedding seats and ritual table before marking the floral boundary. Leave an open side for family members to join.",
      "Can we keep a clear view from the floor?",
      "Ask a seated relative to check the sightline before adding flowers along the front.",
    ],
  },
  "coimbatore": {
    "birthday-decoration": [
      "For a Peelamedu birthday, display a childhood hobby beside a photograph of the person enjoying it today.",
      "Can we celebrate an age without number balloons?",
      "Put their name above a favourite object and use the cake for the year if they prefer.",
    ],
    "anniversary-decoration": [
      "In RS Puram, a row of home addresses can tell an anniversary story from the first flat to the family home.",
      "What if we have no old house photos?",
      "Use street names on little illustrated doors and add a memory inside each one.",
    ],
    "baby-shower-decoration": [
      "A baby shower near Race Course can start a family time capsule with notes from each generation.",
      "Can we seal the box during the party?",
      "Put the lid and a ribbon beside the last card and invite the parents to close it together.",
    ],
    "car-decoration": [
      "Turn a driving milestone into a parked car surprise with a road map and a key-shaped card.",
      "Where does the map fit in a small boot?",
      "Fold it to show the destination and hold it upright inside a shallow box.",
    ],
    "corporate-events": [
      "For a Saravanampatti work anniversary, show the first prototype beside the current product.",
      "Can we use a photo of a large machine?",
      "Print a scaled picture on a stand and place the smaller original part in front.",
    ],
    "custom-theme-decoration": [
      "A workshop theme can grow from a family collection of tools, with paper outlines marking each table.",
      "Can children help make the outlines?",
      "Give them printed shapes to colour and keep the real tools off the activity table.",
    ],
    "room-decoration": [
      "For a Saibaba Colony room surprise, turn a bedside drawer into a box of small memories with one note on top.",
      "Can I keep a fragile keepsake off the bed?",
      "Put it in a padded box on a stable shelf and point to it with a card.",
    ],
    "wedding-decoration": [
      "For a wedding welcome, display two short timelines that meet at the couple's first shared photograph.",
      "How can both families contribute evenly?",
      "Give each side the same number of frames and ask for captions of a similar length.",
    ],
  },
  "dehradun": {
    "birthday-decoration": [
      "In Jakhan, use a porch pillar for the birthday colours and keep the cake under the deepest part of the roof.",
      "Can the games move inside at short notice?",
      "Pick activities that fit the living room rug and keep the props together in a basket.",
    ],
    "anniversary-decoration": [
      "For a Rajpur Road anniversary tea, arrange two seats near the verandah rail with flowers on a low stool.",
      "Where should we take a picture if the garden is wet?",
      "Shoot from the doorway towards the seated couple with the garden behind them.",
    ],
    "baby-shower-decoration": [
      "A Clement Town family shower can begin outdoors with a second seat ready inside for the guest of honour.",
      "Do we need two flower frames?",
      "A matching pair of chair ribbons connects the seats without a second full setup.",
    ],
    "car-decoration": [
      "Start a holiday surprise with a packed picnic basket inside a stationary car under the porch.",
      "How should I present a folded blanket?",
      "Roll it behind the basket and tie a card to the strap so the destination stays visible.",
    ],
    "corporate-events": [
      "For a Ballupur training day, welcome visitors on the porch and put the badge table inside the doorway.",
      "How can late arrivals find the training room?",
      "Leave a small arrow panel at the entrance after the welcome desk closes.",
    ],
    "custom-theme-decoration": [
      "A pine forest theme in Vasant Vihar can use layered paper hills behind a family photograph.",
      "How do I choose the shades of green?",
      "Pick a light and dark shade from one landscape picture and alternate them across the layers.",
    ],
    "room-decoration": [
      "A room with a mountain view needs very little on the window side. Use a reading chair for the first surprise note.",
      "Can we keep the curtains working?",
      "Keep the frame on the opposite wall and test the curtain track before handing over.",
    ],
    "wedding-decoration": [
      "For a verandah wedding lunch, arrange guest tables parallel to the house and leave the inner path open for serving.",
      "Can we move the aisle flowers under cover?",
      "Agree on a sheltered spot for each freestanding arrangement before the guests arrive.",
    ],
  },
  "dhanbad": {
    "birthday-decoration": [
      "For siblings in Saraidhela, give each child a name panel and connect them with a shared birthday garland.",
      "Can the children choose different colours?",
      "Repeat one neutral shade in both halves and give each child a separate accent.",
    ],
    "anniversary-decoration": [
      "In Hirapur, celebrate two generations of anniversaries with a portrait of each couple and a common family tree.",
      "How do we label two wedding dates?",
      "Put each date directly below its portrait and leave the shared heading for the family name.",
    ],
    "baby-shower-decoration": [
      "For a twin shower in Dhaiya, pair two little book covers with one basket of family wishes.",
      "Can we keep the names private?",
      "Use matching symbols on the covers and add the names at home after the celebration.",
    ],
    "car-decoration": [
      "Two gift bags inside a parked car can hold separate clues to a shared day out.",
      "How can both children find a gift at once?",
      "Put one bag at each side of the opening with a different coloured handle.",
    ],
    "corporate-events": [
      "For a Bank More office milestone, let the sales and support teams share a single wall of customer stories.",
      "How should we credit several people per story?",
      "Print the project name above a group caption and list everyone in the same type size.",
    ],
    "custom-theme-decoration": [
      "Mix dinosaurs and outer space at a Bartand party by giving each child a planet to decorate.",
      "Can guests visit both themes?",
      "Put the activity tables at opposite ends and hand out a two-stop explorer card.",
    ],
    "room-decoration": [
      "A shared bedroom surprise can give both beds their own pennant while keeping the middle desk free.",
      "Can we separate the banners later?",
      "Order individual strings with the same end loops so either can hang on its own.",
    ],
    "wedding-decoration": [
      "For a double wedding welcome, split the seating guide into two panels under one greeting.",
      "What if guests know only one of the couples?",
      "Head each list with the couple's names and use the same table numbers as the hall.",
    ],
  },
  "faridabad": {
    "birthday-decoration": [
      "In Greenfield Colony, put the birthday welcome just inside the gate so the child can greet friends on the porch.",
      "Can we use the gate for a group picture?",
      "Check that everyone fits on the property side before marking where to stand.",
    ],
    "anniversary-decoration": [
      "An anniversary in Sector 15 can start with a replica of the couple's first doorstep sign.",
      "What if the original plaque is gone?",
      "Sketch the lettering from memory and share an old envelope for the spelling.",
    ],
    "baby-shower-decoration": [
      "For a shower in Sector 86, make the welcome table a place to leave a wish and collect a small flower.",
      "How do we keep the line moving?",
      "Keep blank cards at the seats as well so guests can write during the meal.",
    ],
    "car-decoration": [
      "At a showroom handover, position a removable bow for the first picture beside the parked vehicle.",
      "Who removes the handover bow?",
      "Nominate a showroom contact to clear every piece before the car moves.",
    ],
    "corporate-events": [
      "For a Sector 81 opening, measure the clear strip below the shop name before choosing balloon sizes.",
      "Can the shutter close after the event?",
      "Fit the frame outside the shutter track and arrange collection before closing.",
    ],
    "custom-theme-decoration": [
      "A miniature market in NIT Faridabad can give each snack station a hand-lettered shopfront.",
      "Can a guest run a pretend stall?",
      "Set up one empty counter with paper tokens and let children take turns with a host.",
    ],
    "room-decoration": [
      "For a home surprise, put the greeting on the inside wall opposite the door where it appears as the door opens.",
      "Can the greeting stay hidden from the hall?",
      "Check the view through a partly open door before fixing the panel.",
    ],
    "wedding-decoration": [
      "A wedding entrance can echo the couple's initials on separate side columns without narrowing the gate.",
      "How do we allow for a wide procession?",
      "Confirm the widest entry with the organiser and mark the free span between the columns.",
    ],
  },
  "ghaziabad": {
    "birthday-decoration": [
      "A Vaishali clubhouse birthday can use a game zone by the windows and a cake wall near the pantry.",
      "Where should we put the return gifts in a shared hall?",
      "Use a labelled table inside the booked room where the host can watch it.",
    ],
    "anniversary-decoration": [
      "In Indirapuram, surprise your partner with a small anniversary supper in the community lounge.",
      "Can we use a shared lounge privately?",
      "Confirm the reservation rules first and select a tabletop design if other residents will be present.",
    ],
    "baby-shower-decoration": [
      "For a Vasundhara shower, make a separate corner for relatives arriving with children and pushchairs.",
      "Does the backdrop need to cover the full wall?",
      "A narrower panel behind the main chair leaves a clear path to family seating.",
    ],
    "car-decoration": [
      "In a basement bay, a birthday card inside the stationary car can point to a second surprise upstairs.",
      "Can we reserve a bay for a visitor?",
      "Check the society parking process and keep the reveal within the assigned space.",
    ],
    "corporate-events": [
      "A Kaushambi staff event in a hired hall needs a welcome panel that the caretaker can identify at pickup.",
      "How do we label hired stands?",
      "Put the event name and pickup contact on the back of each base before installation.",
    ],
    "custom-theme-decoration": [
      "For a Raj Nagar Extension treasure hunt, turn the clubhouse floor plan into a map of indoor clues.",
      "Can we keep the game inside one room?",
      "Use coloured table signs as landmarks and make the final clue lead to the cake.",
    ],
    "room-decoration": [
      "A narrow flat entrance can open onto a surprise without any pieces in the common corridor.",
      "How do I measure the space behind the door?",
      "Open the door fully and photograph the remaining wall with a tape measure in view.",
    ],
    "wedding-decoration": [
      "For a society wedding function, give out-of-town guests a sign with the tower and hall name.",
      "Can we reuse it for the next function?",
      "Print the room details on a separate card and replace it when the venue changes.",
    ],
  },
  "goa": {
    "birthday-decoration": [
      "A Candolim holiday birthday can start with a breakfast tray and a garland over the dining nook.",
      "How can we time it around a boat trip?",
      "Confirm the pickup hour and leave breakfast clear of the departure window.",
    ],
    "anniversary-decoration": [
      "For a Panjim anniversary, turn a holiday itinerary into place cards for two at dinner.",
      "Can each card carry a different memory?",
      "Send a line about each trip and choose one picture for the shared centre frame.",
    ],
    "baby-shower-decoration": [
      "A family shower in Margao can include guests flying home with only hand luggage.",
      "Which favours pack flat?",
      "Choose printed wishes or small photo sleeves and send bulky gifts directly to the parents.",
    ],
    "car-decoration": [
      "For a hire car surprise in Calangute, use a removable gift crate and leave the vehicle finish untouched.",
      "Do I need the owner's consent?",
      "Confirm what is allowed before adding anything and keep the crate separate from the vehicle.",
    ],
    "corporate-events": [
      "At a Mapusa offsite, use a portable welcome frame that moves from check-in to the final team picture.",
      "How can we include the retreat schedule?",
      "Put a printed agenda in a clip frame beside registration and remove it for photos.",
    ],
    "custom-theme-decoration": [
      "A postcard party can pair each guest with a beach memory drawn in their own handwriting.",
      "Can the postcards double as a guest book?",
      "Number the backs and collect them in an album before everyone leaves.",
    ],
    "room-decoration": [
      "For a rented room, set a freestanding photo ladder beside the luggage bench and leave painted walls clear.",
      "What if the host forbids balloons?",
      "Ask about a paper and flower arrangement before finalising the materials.",
    ],
    "wedding-decoration": [
      "Plan the wedding welcome indoors if the sea breeze reaches the guest tables. Use the outdoor view for portraits.",
      "Can the couple still have an outdoor entrance?",
      "Keep a clear walking route outside and place the signed welcome point just inside.",
    ],
  },
  "guwahati": {
    "birthday-decoration": [
      "At a Beltola birthday, put a woven runner below the cake and echo one stripe in the balloon colours.",
      "Will a patterned cake look too busy?",
      "Place it on a plain board wider than the cake so the patterns have some space between them.",
    ],
    "anniversary-decoration": [
      "An Uzan Bazar anniversary can tell a story through gifts saved from earlier years.",
      "Which gift belongs in the centre?",
      "Choose the one both people recognise immediately and keep its caption short.",
    ],
    "baby-shower-decoration": [
      "A family shower on Zoo Road can feature a folded gift cloth beside the blessing cards.",
      "Can we keep the fabric unpinned?",
      "Drape it over a smooth rail and ask a relative to collect it before the stand is packed.",
    ],
    "car-decoration": [
      "For a welcome ride, let a ribbon around a gift box carry the family colours inside the parked car.",
      "What if the box slides around?",
      "Set it in place only after parking and pack it away before travel.",
    ],
    "corporate-events": [
      "At a G.S. Road presentation, reserve a clean surface for ceremonial gifts near the lectern.",
      "How should the gifts be ordered?",
      "Label the back of each tray in the sequence guests will be called.",
    ],
    "custom-theme-decoration": [
      "For a Six Mile craft party, use a simple weave as the starting point for paper table mats.",
      "Can guests make their own mats?",
      "Prepare paper strips in two colours and finish one sample before guests arrive.",
    ],
    "room-decoration": [
      "Make the room welcome personal by framing a note in the same shade as a favourite shawl.",
      "Can a dark wall work behind the shawl?",
      "Use a lighter backing card that separates the edge of the fabric from the paint.",
    ],
    "wedding-decoration": [
      "A wedding gift display looks easier to follow when each household has a named tray.",
      "Can family members add gifts during the ceremony?",
      "Leave a spare tray with the coordinator and update the label away from the stage.",
    ],
  },
  "indore": {
    "birthday-decoration": [
      "In Nipania, a breakfast birthday works well with a short garland over the tea trolley and a single name card.",
      "When do we roll out the cake?",
      "Bring it in after hot dishes have been served so the trolley has a clear path.",
    ],
    "anniversary-decoration": [
      "For a Vijay Nagar anniversary, fill a breakfast tray with tiny envelopes marked by year.",
      "What belongs in the last envelope?",
      "A handwritten invitation for the next outing gives the morning a little surprise ending.",
    ],
    "baby-shower-decoration": [
      "A Sudama Nagar shower can begin with a small family welcome before the larger lunch crowd arrives.",
      "Can we take the parents' pictures first?",
      "Set aside the first few minutes after the room is ready and let the photographer know.",
    ],
    "car-decoration": [
      "A morning boot surprise in Saket can hold a picnic kit beneath a folded route card.",
      "How can we reveal the destination slowly?",
      "Use two envelopes with the first stop on one and the full route in the other.",
    ],
    "corporate-events": [
      "For a Palasia office breakfast, put a photo panel beside the coffee queue where colleagues can step out for pictures.",
      "Will the display slow down service?",
      "Separate the coffee pickup point from the frame and keep the return path clear.",
    ],
    "custom-theme-decoration": [
      "Build a sunrise party around peach, yellow and a curved paper horizon behind the birthday name.",
      "How can I use a round table with this theme?",
      "Repeat the horizon shape on the cake board and place the taller curve on the wall.",
    ],
    "room-decoration": [
      "A surprise in a shared home can be arranged in the spare room while the guest is at breakfast.",
      "Which pieces are quiet to install?",
      "Choose prewritten cards, a folded cloth and a ready-made tabletop arrangement.",
    ],
    "wedding-decoration": [
      "For a wedding brunch, match the welcome flowers to the daylight in the dining hall before choosing the linens.",
      "Can we arrange the family tables the night before?",
      "Check the hall handover and leave perishable details for the agreed morning slot.",
    ],
  },
  "jamshedpur": {
    "birthday-decoration": [
      "For a Sakchi birthday, ask each generation for one funny story to print next to a picture.",
      "Can the host read the stories aloud?",
      "Keep a numbered copy at the microphone so guests can follow the display.",
    ],
    "anniversary-decoration": [
      "At a Bistupur anniversary, celebrate the jobs and homes that brought the couple together with little illustrated signs.",
      "How can we include a former workplace?",
      "Use the name and year on a simple card alongside a personal memory.",
    ],
    "baby-shower-decoration": [
      "In Kadma, turn congratulations from colleagues into a keepsake book for the new parents.",
      "Should we display every message at the shower?",
      "Feature a handful on the welcome table and bind the rest for reading at home.",
    ],
    "car-decoration": [
      "Give a retiring relative a farewell beside the parked family car with a small model of their first vehicle.",
      "Can the model sit on the bonnet?",
      "Use a separate plinth beside the car to protect both the model and the finish.",
    ],
    "corporate-events": [
      "A Telco retirement event can pair a first-day portrait with a current team photograph at the exit.",
      "How can shift workers leave their wishes?",
      "Put a card box at reception before the farewell and bring it to the stage for the handover.",
    ],
    "custom-theme-decoration": [
      "Turn a career spanning several sites into a map party with a coloured pin for each posting.",
      "How do we include years spent away?",
      "Add a dotted route with the dates underneath and a small legend in the corner.",
    ],
    "room-decoration": [
      "For a Sonari room welcome, lay out the keys, a note and a photograph of the family waiting at home.",
      "Can we include a message from someone overseas?",
      "Print a still from a video call with their permission and add the message underneath.",
    ],
    "wedding-decoration": [
      "At a wedding with colleagues and relatives meeting for the first time, use table cards that explain each connection.",
      "What if a guest belongs to both groups?",
      "Use a shared memory as the table heading instead of dividing people by role.",
    ],
  },
  "jodhpur": {
    "birthday-decoration": [
      "In Paota, let the birthday child's favourite jacket set the colour for a bold number board.",
      "What if the jacket has several bright colours?",
      "Repeat the smallest stripe on the board and leave the main jacket colour for the child.",
    ],
    "anniversary-decoration": [
      "A Ratanada anniversary portrait can pair a wedding dupatta with flowers in a softer shade.",
      "How do we stop the fabric blending into the wall?",
      "Hold a sample against the wall from a few steps back and choose a contrasting border.",
    ],
    "baby-shower-decoration": [
      "For a Shastri Nagar shower, pick a chair fabric that lets embroidered sleeves stand out in close-ups.",
      "Can I change outfits halfway through?",
      "Share both colours so a plain seat cover can work with each without a reset.",
    ],
    "car-decoration": [
      "For a parked wedding car, hold ribbon samples against the paint before matching them to the turban.",
      "What if the ribbon disappears in pictures?",
      "Use a wider bow with a thin contrasting edge and test it in daylight.",
    ],
    "corporate-events": [
      "At a Basni trade event, a fabric sample wall can guide visitors through a product range.",
      "How should the swatches be labelled?",
      "Put a short reference code below every piece and keep a matching list at the enquiry desk.",
    ],
    "custom-theme-decoration": [
      "Turn a bandhani pattern into a playful dot theme for a Sardarpura family celebration.",
      "Can we use the pattern on every surface?",
      "Save it for one panel and repeat a single dot colour across the rest of the room.",
    ],
    "room-decoration": [
      "A room surprise with a bright bedspread needs only a small cluster by the mirror and a handwritten greeting.",
      "Can the bedspread stay in the picture?",
      "Use a plain card at the foot of the bed to separate the lettering from the print.",
    ],
    "wedding-decoration": [
      "Before a group wedding portrait, line up the outfit colours of both families beside the proposed flower palette.",
      "How do we handle clashing family colours?",
      "Choose a quiet background and reserve brighter flowers for the outer edges.",
    ],
  },
  "kanpur": {
    "birthday-decoration": [
      "At a Kidwai Nagar birthday, turn a favourite pastime into three clues for guests to guess the next activity.",
      "Can we keep the answer hidden behind the cake?",
      "Put it inside a folded panel and open it once the candles are out.",
    ],
    "anniversary-decoration": [
      "For a Swaroop Nagar anniversary, pair a photograph of the first home with a sketch of the current one.",
      "How can the children contribute to the sketch?",
      "Ask each to draw a room they remember and join the drawings on one board.",
    ],
    "baby-shower-decoration": [
      "A family shower in Kakadeo can include a wish from every aunt and uncle on a paper tree.",
      "How many branches should the tree have?",
      "Count households and save one branch for cards from relatives who join later.",
    ],
    "car-decoration": [
      "At a parked car handover, tuck a thank-you letter inside a small model key for the person who taught you to drive.",
      "Can two people share the handover?",
      "Use a pair of note pockets on the same key and label each one.",
    ],
    "corporate-events": [
      "For a Fazalganj factory milestone, put the first order and the latest team portrait at the same eye level.",
      "Can we show an order without customer details?",
      "Make a display copy showing only the year and product with the business owner's approval.",
    ],
    "custom-theme-decoration": [
      "A Civil Lines quiz party can follow the life of the guest of honour in four rounds.",
      "How do the decorations help run the quiz?",
      "Put one numbered envelope on each theme board and let the host reveal the rounds.",
    ],
    "room-decoration": [
      "A room arranged for a new graduate can feature a family note beside a framed copy of the course programme.",
      "Where should we hang the graduation gown?",
      "Use a hanger on a clear rail beside the display and keep space for a full-length photo.",
    ],
    "wedding-decoration": [
      "For a wedding lunch, dedicate a small corner to the people who introduced the couple.",
      "How can we acknowledge a long list of helpers?",
      "Collect messages in a book with a single thank-you on the cover and place it by the entrance.",
    ],
  },
  "kochi": {
    "birthday-decoration": [
      "For a Kakkanad birthday, collect short greetings from friends overseas and project them beside the cake.",
      "Can the garland go above the screen?",
      "Test the full projection first and keep the frame outside the lit rectangle.",
    ],
    "anniversary-decoration": [
      "At a Fort Kochi anniversary stay, use a luggage tag from an old holiday as the starting point for a travel album.",
      "What if the tag is too faded to read?",
      "Pair a scan with a typed destination and year on a separate card.",
    ],
    "baby-shower-decoration": [
      "An Edappally shower can bring two households together around a table of baby photos from both sides.",
      "Can guests guess who is in the photographs?",
      "Number the frames and keep the answers inside an envelope with the parents.",
    ],
    "car-decoration": [
      "For an airport homecoming, make the parked car the second stop after bags are unloaded at home.",
      "How do we time the surprise with baggage collection?",
      "Have the pickup contact message the host after leaving the terminal so the display goes out at home.",
    ],
    "corporate-events": [
      "In Panampilly Nagar, a welcome board for a visiting team can carry a simple walking map to the meeting rooms.",
      "Can the same board greet a second group?",
      "Slide in a fresh team card and keep the route panel in place.",
    ],
    "custom-theme-decoration": [
      "Build a Vyttila party around illustrated postcards from the places the family has lived.",
      "How do we group several cards from one place?",
      "Use a separate pocket behind the main postcard for extra photographs and notes.",
    ],
    "room-decoration": [
      "A room prepared for a late arrival can have one soft light and a note pointing to the next morning's plans.",
      "Can I leave space for an open suitcase?",
      "Place the welcome basket on the writing desk and leave the bench and floor beside it clear.",
    ],
    "wedding-decoration": [
      "For a wedding with relatives on different flights, set aside a greeting board at the hotel as well as the hall.",
      "Which times belong on the hotel board?",
      "List the next transfer and ceremony with the coordinator's contact for schedule changes.",
    ],
  },
  "lucknow": {
    "birthday-decoration": [
      "In Indira Nagar, tell a birthday story with three school pictures and one photograph from this year.",
      "Can we use old class photographs?",
      "Crop a copy around the birthday guest and keep the original page in its album.",
    ],
    "anniversary-decoration": [
      "A Gomti Nagar anniversary can begin with the first letter the couple saved and end with a note from the grandchildren.",
      "Can we show only part of a private letter?",
      "Print the approved line alone and keep the rest of the letter in its envelope.",
    ],
    "baby-shower-decoration": [
      "In Aliganj, give guests a small family tree to fill with a memory for the baby.",
      "Where can we add a relative joining by phone?",
      "Leave a leaf beside their name for the host to write down their message.",
    ],
    "car-decoration": [
      "A parked car reveal can recreate a family road trip with a paper route and a favourite snack box.",
      "How do I stop the route map curling?",
      "Mount a copy on a thin board and slide it behind the hamper once the car is parked.",
    ],
    "corporate-events": [
      "For a Vibhuti Khand office anniversary, pair the founder's first desk with a recent team illustration.",
      "Can we tell the story without original furniture?",
      "A captioned photograph and one familiar desk item can stand in for the full scene.",
    ],
    "custom-theme-decoration": [
      "Plan a Hazratganj storytelling party with a chair for the reader and a row of illustrated chapter covers.",
      "How can children choose the next story?",
      "Give each a paper token to place in a pocket under their favourite cover.",
    ],
    "room-decoration": [
      "A photo trail around a bedroom can lead to a handwritten ending tucked inside a book.",
      "How should we number the photographs?",
      "Place the first number nearest the door and follow the natural route around the furniture.",
    ],
    "wedding-decoration": [
      "A wedding welcome can show how two family histories meet with a shared portrait at the centre.",
      "How do we avoid a crowded family tree?",
      "Show the immediate families on the board and put longer stories in an album below.",
    ],
  },
  "ludhiana": {
    "birthday-decoration": [
      "A Model Town birthday can put a favourite jersey number above the cake and leave the television free for kickoff.",
      "Can the number differ from the birthday age?",
      "Put the jersey number on the wall and save the actual age for the candles.",
    ],
    "anniversary-decoration": [
      "At a Sarabha Nagar anniversary, turn two favourite teams into a friendly match card with the wedding date.",
      "How do we make rival colours work together?",
      "Use one colour for each place setting and a common white centrepiece.",
    ],
    "baby-shower-decoration": [
      "For a BRS Nagar shower, a little team sheet can introduce relatives by the roles they want to play.",
      "What can we use instead of a baby name?",
      "Put a family nickname at the top and leave the final shirt number blank.",
    ],
    "car-decoration": [
      "A cricket kit bag in the boot can hide a surprise ticket for a family match day.",
      "How do we keep real tickets protected?",
      "Wrap a printed invitation around the bat handle and leave the actual tickets with the host.",
    ],
    "corporate-events": [
      "For a Focal Point sports day, make a results board that the winning team can stand beside.",
      "Can we update scores between rounds?",
      "Use removable number cards and nominate a scorekeeper who can change them from the side.",
    ],
    "custom-theme-decoration": [
      "A Civil Lines watch party can give guests paper pennants and a space for half-time predictions.",
      "Where can we hang the prediction cards?",
      "Put the board beside the snack table away from the screen and speaker stands.",
    ],
    "room-decoration": [
      "Surprise a returning player with a medal display on the room desk and a note from the squad.",
      "Can we include a signed jersey without pins?",
      "Use a broad hanger on a garment stand and keep the signatures facing the doorway.",
    ],
    "wedding-decoration": [
      "At a wedding reception, a playful team photo can follow the formal portraits without changing the stage.",
      "How can we organise the team picture quickly?",
      "Pack the hand-held signs by row and give each group a captain to distribute them.",
    ],
  },
  "mangalore": {
    "birthday-decoration": [
      "For a Bejai birthday, keep the paper birthday letters on an interior wall and save the tiled porch for arrivals.",
      "How can we move the cake in from outside?",
      "Leave a clear path to a dry side table before the guests take their seats.",
    ],
    "anniversary-decoration": [
      "A Kadri anniversary dinner can start with a small photo book waiting under a folded napkin.",
      "Can we protect the album during dinner?",
      "Display it on a side shelf after the first toast and keep drinks on the dining table.",
    ],
    "baby-shower-decoration": [
      "In Bendoor, a baby shower gift table can hold a covered box for cards beside the larger parcels.",
      "How should we separate envelopes from gifts?",
      "Label the box clearly and give the host a small list for noting who brought each parcel.",
    ],
    "car-decoration": [
      "A parked vehicle under a carport can shelter the gift reveal when outdoor plans change.",
      "How can we keep the open boot out of the rain?",
      "Check the roof line with the lid raised and move the reveal indoors if water reaches the opening.",
    ],
    "corporate-events": [
      "A Hampankatta workshop can use an indoor sign facing the glass doors so visitors see it from under cover.",
      "Will glare make the sign hard to read?",
      "Test a matte print from the entrance at guest arrival time before choosing the final angle.",
    ],
    "custom-theme-decoration": [
      "Bring a seaside idea indoors in Kankanady with layered paper waves and a boat-shaped guest book.",
      "Can we make the waves fit a low ceiling?",
      "Build them across the table front and keep the tallest crest below the tabletop.",
    ],
    "room-decoration": [
      "A reading nook away from the balcony makes a dry spot for a welcome letter and framed pictures.",
      "Should the flower vase share the same shelf?",
      "Use a separate stool so the pages can be opened without moving water around the prints.",
    ],
    "wedding-decoration": [
      "For a wedding hall with two entrances, put a small shared symbol on both signs to help guests find the family.",
      "What happens if the outdoor entrance closes?",
      "Keep a spare direction card with the usher and update it to point to the covered door.",
    ],
  },
  "meerut": {
    "birthday-decoration": [
      "A Ganga Nagar birthday can open with a gift in the drive and finish with matching colours around the cake.",
      "Can we use the same sign twice?",
      "Choose a light board with its own stand and give one person the job of moving it inside.",
    ],
    "anniversary-decoration": [
      "For a Shastri Nagar anniversary, hang a small collection of travel photos beside a framed invitation to the next outing.",
      "Can the final destination stay secret?",
      "Cover just the destination with a pull-out card and let the couple reveal it together.",
    ],
    "baby-shower-decoration": [
      "A Pallavpuram shower can turn relatives' first photographs into a guessing game beside the welcome seat.",
      "Should the answer cards be visible at first?",
      "Put the names inside numbered envelopes and open them as each round ends.",
    ],
    "car-decoration": [
      "For a parked car in Saket, choose the camera spot before placing the boot message. An offset angle can include both faces and gifts.",
      "Where should the person filming stand?",
      "Test the framing from a fixed spot inside the driveway outside the path of other vehicles.",
    ],
    "corporate-events": [
      "At an Abu Lane store event, line up product samples under a clear launch message for close-up pictures.",
      "How can we include a team shot too?",
      "Set the samples on a movable table and reserve space behind it for one standing row.",
    ],
    "custom-theme-decoration": [
      "A garage party can use a paper dashboard with the birthday age in the speedometer window.",
      "Can guests add their own racing names?",
      "Leave blank paper badges and a marker at the start of the activity table.",
    ],
    "room-decoration": [
      "Make a home surprise unfold in stages with the first clue by the door and the last gift in the room.",
      "Can someone else reset the clues after a rehearsal?",
      "Number the backs and photograph the final positions for the person helping you.",
    ],
    "wedding-decoration": [
      "At a wedding departure, coordinate the flower frame at the door with the parked car waiting beyond it.",
      "Can the driver see when to move forward?",
      "Agree on a single coordinator and finish the photographs before clearing all loose decor and people.",
    ],
  },
  "mysore": {
    "birthday-decoration": [
      "For a Vijayanagar birthday tea, use a low cake stand so the guest of honour can see the children opposite.",
      "How can we display tall number balloons?",
      "Move the numbers to the wall behind the main chair and keep the table at serving height.",
    ],
    "anniversary-decoration": [
      "At a Gokulam anniversary, arrange favourite teacups beside a picture of the couple at their first home.",
      "Can the cups still be used for tea?",
      "Photograph the setting before guests arrive and move the picture to a shelf for service.",
    ],
    "baby-shower-decoration": [
      "A Jayalakshmipuram shower can seat older relatives close to the guest of honour and leave one chair for changing portraits.",
      "How should we arrange a photo rotation?",
      "Keep the main seats fixed and ask each household to join from the open side.",
    ],
    "car-decoration": [
      "Reveal a small tea hamper in the parked car before taking a visiting parent indoors.",
      "What if the hamper has delicate china?",
      "Put the wrapped set in a firm basket after parking and carry it inside before opening each piece.",
    ],
    "corporate-events": [
      "A Hebbal retirement tea can feature one note from each year of service on a freestanding board.",
      "Can the retiree keep all the cards?",
      "Use removable clips and provide an envelope large enough for the full set.",
    ],
    "custom-theme-decoration": [
      "Turn a Kuvempunagar tea table into a garden scene with hand-painted plant labels for each dish.",
      "Can we add the dish names that morning?",
      "Prepare blank labels in holders and let the host write the menu when the food arrives.",
    ],
    "room-decoration": [
      "A chair beside the window can become the centre of a room surprise with one cushion and a stack of letters.",
      "How do I keep the reading light usable?",
      "Position the letters on the side away from the lamp switch and keep the cord clear.",
    ],
    "wedding-decoration": [
      "For a wedding tea between ceremonies, give elders a quiet decorated seating row near the refreshments.",
      "Can the same seats appear in family portraits?",
      "Choose a simple wall behind them and keep the serving trolley to the side.",
    ],
  },
  "nagpur": {
    "birthday-decoration": [
      "In Manish Nagar, turn the birthday child's favourite crayon into an oversized sign with their name on the wrapper.",
      "Can we match a very specific crayon shade?",
      "Share a daylight picture beside white paper and ask about available balloon colours before booking.",
    ],
    "anniversary-decoration": [
      "For a Dharampeth anniversary, use two shades from the wedding album and a single fresh flower in each place setting.",
      "What if the photographs have faded?",
      "Ask a relative which shade they remember best and test it against the original fabric if available.",
    ],
    "baby-shower-decoration": [
      "A Pratap Nagar baby shower can have bright cushions and a calm ivory frame for photographs.",
      "Can we avoid choosing a gender colour?",
      "Start with a fruit or flower the parents like and carry its colour through the table.",
    ],
    "car-decoration": [
      "A bold gift box can stand out inside a dark boot when the car is parked in a covered space.",
      "How can we test contrast in the parking bay?",
      "Put a sheet of the chosen colour inside and photograph it without flash.",
    ],
    "corporate-events": [
      "For a Sadar awards night, use the company colours on the stage edges and a plain panel behind each trophy.",
      "Will the gold awards reflect the backdrop?",
      "Try a sample trophy in the stage light and adjust the angle before guests arrive.",
    ],
    "custom-theme-decoration": [
      "A Wardha Road rainbow party can give each game a colour and each child a matching activity card.",
      "How do we guide children who prefer symbols?",
      "Add a star, circle or other shape beside each colour on the cards and game signs.",
    ],
    "room-decoration": [
      "For a surprise in a room with a bright feature wall, match the display to one small detail in the curtains.",
      "Should the message be another strong colour?",
      "Hold up a dark and a light version and pick the one that reads clearly from the doorway.",
    ],
    "wedding-decoration": [
      "A colourful wedding stage needs a quieter area for group photos in different outfits.",
      "How can we preview the family palette?",
      "Arrange small fabric samples side by side and take a single photograph under the hall lights.",
    ],
  },
  "nashik": {
    "birthday-decoration": [
      "A College Road birthday supper can start with a tiny party hat at each plate and a taller birthday sign behind the cake.",
      "Can we keep the centre free for sharing plates?",
      "Use the chair backs for colour and put the cake on a separate trolley.",
    ],
    "anniversary-decoration": [
      "For a Gangapur Road anniversary, take the green from a favourite glass and repeat it in the menu lettering.",
      "Will coloured glass change the flower colours?",
      "View the flowers beside the empty glasses in the actual dinner light before confirming the mix.",
    ],
    "baby-shower-decoration": [
      "At an Indira Nagar baby shower, tuck a small wish card inside each folded napkin.",
      "When should the cards be collected?",
      "Invite guests to write before the meal and pass a basket around just before plates arrive.",
    ],
    "car-decoration": [
      "A surprise dinner can begin with the menu hidden in a parked car and a flower marking each seat inside.",
      "Can the menu reveal the restaurant name?",
      "Put the name on a second fold so the guest sees the occasion first.",
    ],
    "corporate-events": [
      "For a Satpur business dinner, reserve space for a short award presentation between courses.",
      "How do we clear the table for awards?",
      "Use a separate display console beside the host and bring each award forward as it is announced.",
    ],
    "custom-theme-decoration": [
      "A Panchavati harvest party can pair grape colours with kraft-paper menus and small illustrated place cards.",
      "How do we keep dark shades from dominating?",
      "Use pale cloth over the table and repeat the darker colour only in lettering and ribbon.",
    ],
    "room-decoration": [
      "For a room dinner, let the shape of the table decide whether to use one small arrangement or several bud vases.",
      "How can we leave room for a hotel tray?",
      "Get the tray width from room service and mark its spot before arranging the table.",
    ],
    "wedding-decoration": [
      "A wedding dining aisle can carry the same flower shade as the ceremony entrance in small repeating bunches.",
      "Can we keep the servers' route clear?",
      "Fix the colour to the table ends facing the guests and keep the service side bare.",
    ],
  },
  "patna": {
    "birthday-decoration": [
      "For a Kankarbagh birthday, hang a row of drawings showing what the birthday child wants to be when they grow up.",
      "Can we include an oversized painting?",
      "Give it an easel of its own and arrange the smaller sheets on the wall beside it.",
    ],
    "anniversary-decoration": [
      "A Boring Road anniversary can pair handwritten recipes from the family with a favourite dinner photograph.",
      "Can the originals stay in the kitchen?",
      "Display scanned copies on thick card and keep the recipe book at home.",
    ],
    "baby-shower-decoration": [
      "In Patliputra Colony, save a low section of the shower board for messages from the baby's older siblings.",
      "How do we include a child too young to write?",
      "Leave a large blank card for a drawing and have an adult add the date.",
    ],
    "car-decoration": [
      "For a Bailey Road welcome, a handmade banner can appear inside the parked car before it moves to the house.",
      "How do we stop the paper tearing during the move?",
      "Clip it to a light backing board and carry the full board by the edges.",
    ],
    "corporate-events": [
      "A Fraser Road employee celebration can feature thank-you cards written by clients and colleagues.",
      "How do we handle confidential notes?",
      "Ask permission for selected lines and leave names or account details off the display.",
    ],
    "custom-theme-decoration": [
      "Build a neighbourhood art party around a small gallery of family drawings with blank labels for the artists.",
      "Can guests vote for a favourite detail?",
      "Give them paper stars to place on the labels without touching the artwork.",
    ],
    "room-decoration": [
      "A welcome room can feature one family greeting at the entrance and a clear resting space beyond it.",
      "Can the decorations stay outside the bedroom?",
      "Use the hall wall for the full greeting and leave only a framed note inside.",
    ],
    "wedding-decoration": [
      "A wedding gallery can show drawings of the couple made by younger relatives beside the formal portraits.",
      "How can we keep the pictures after the function?",
      "Number the backs and bring a portfolio large enough to lay the drawings flat.",
    ],
  },
  "prayagraj": {
    "birthday-decoration": [
      "In George Town, put the birthday age on a round cake table so relatives upstairs can see it during the song.",
      "Can the guests on the balcony join the photo?",
      "Test a wide shot from the opposite side and decide where each group should stand.",
    ],
    "anniversary-decoration": [
      "A Civil Lines anniversary can use a ring of petals around the central table and two chairs facing the family.",
      "How can we keep the petals out of the walkway?",
      "Use a shallow tray on the table instead of scattering them across the floor.",
    ],
    "baby-shower-decoration": [
      "For a Tagore Town shower, bring the main seat into the shaded side of the courtyard and leave the middle for visitors.",
      "How can we check the shade before booking?",
      "Take a photo at the planned blessing hour and mark the chair position on it.",
    ],
    "car-decoration": [
      "A courtyard reveal can use the same family initials on the gate and a gift in the parked car.",
      "Which direction should the boot face?",
      "Pick a parked position where the lid opens towards the gathering without blocking the gate.",
    ],
    "corporate-events": [
      "For a Katra trade gathering, make the registration desk easy to find from the upper gallery.",
      "Should the desk sign face upwards?",
      "Keep a clear upright label and repeat its symbol on a flat tabletop panel visible from above.",
    ],
    "custom-theme-decoration": [
      "A Lukerganj kite theme can bring bright paper shapes to the courtyard walls without filling the open sky.",
      "How should we hang a kite collection?",
      "Use a framed grid along one wall and keep trailing strings within the frame.",
    ],
    "room-decoration": [
      "Create a quiet room surprise upstairs with a card inviting the guest to look down into the decorated courtyard.",
      "Can the family wait out of sight?",
      "Rehearse the view from the doorway and choose a waiting spot behind the inside wall.",
    ],
    "wedding-decoration": [
      "For a home wedding, sketch the courtyard from above and leave a path between the stairs and the main seats.",
      "Can flower stands frame the bottom step?",
      "Put them beyond the landing so guests have room to turn and meet the family.",
    ],
  },
  "raipur": {
    "birthday-decoration": [
      "For a first birthday in Telibandha, set up the little portrait seat before the cake table so the first smile is easy to catch.",
      "Can we finish the baby's photos early?",
      "Take a few pictures with the parents as soon as the child is comfortable and save larger groups for later.",
    ],
    "anniversary-decoration": [
      "For a Shankar Nagar anniversary, bring out a second framed portrait after the younger guests have gone home.",
      "Can we have a quiet toast after the family lunch?",
      "Keep two place settings aside and arrange a small flower tray for the second sitting.",
    ],
    "baby-shower-decoration": [
      "An Avanti Vihar shower can use a resting chair just outside the main photo corner.",
      "How do we keep visits short for the parent?",
      "Invite small groups in turn and leave a break between the ceremony and pictures.",
    ],
    "car-decoration": [
      "A parked boot surprise can carry a tiny pair of shoes and a note for the grandparents.",
      "How should I photograph something so small?",
      "Put the shoes on a plain raised box and take a close-up before the family gathers.",
    ],
    "corporate-events": [
      "At a Pandri office family day, a play table near the photo wall gives waiting families something to do.",
      "Can we include staggered team photos?",
      "Assign a short window to each group and leave a free slot near the end for late arrivals.",
    ],
    "custom-theme-decoration": [
      "In Samta Colony, a first-year party can pair each month with a small illustration of a new skill.",
      "What if we missed a month of pictures?",
      "Use a date card describing a sound, gesture or favourite toy from that month.",
    ],
    "room-decoration": [
      "For a family room welcome, set the display up near the entrance and leave a quieter sleeping area at the far end.",
      "How can we take pictures without disturbing a nap?",
      "Finish the room photographs before the family arrives and save portraits for a later window.",
    ],
    "wedding-decoration": [
      "A daytime wedding with young guests benefits from a shaded group portrait area close to the family seats.",
      "Which portraits should we arrange first?",
      "Start with households that have small children and let them return to their seats between ceremonies.",
    ],
  },
  "rajkot": {
    "birthday-decoration": [
      "For a Raiya Road birthday, let the scoreboard become the birthday sign once the final game ends.",
      "Can we reuse a game board for cake time?",
      "Prepare a panel with the child's name that clips over the scores.",
    ],
    "anniversary-decoration": [
      "At a Kalawad Road anniversary, ask guests to match old photographs with stories told by the couple.",
      "How can guests at the back follow the game?",
      "Number the enlarged prints and give each table a matching list of clues.",
    ],
    "baby-shower-decoration": [
      "Amin Marg shower guests can fill in family predictions on small cards while waiting for lunch.",
      "How do we include seated guests in the games?",
      "Give each table a card bundle and let one person read out the answers.",
    ],
    "car-decoration": [
      "Make a parked vehicle the final checkpoint for a family treasure hunt with a prize chest in the boot.",
      "How do we keep players away from moving cars?",
      "Finish the game in a closed private space or bring the chest indoors.",
    ],
    "corporate-events": [
      "For a Yagnik Road sales meet, put the target chart high enough to read above the last row of chairs.",
      "How large should the score numbers be?",
      "Print one number at the suggested size and check it from the farthest seat.",
    ],
    "custom-theme-decoration": [
      "Build a board-game party near University Road with coloured table markers and a giant paper dice prop.",
      "Can we play without laying a track on the floor?",
      "Move counters on a wall chart and give each group a turn from their seats.",
    ],
    "room-decoration": [
      "A room surprise can start with a puzzle on the pillow and end with a photo behind a folding screen.",
      "How many clues fit a small room?",
      "Three distinct stops are usually enough to lead from the bed to the final picture.",
    ],
    "wedding-decoration": [
      "At a wedding sangeet, keep the main floor open and put family name signs beside the waiting groups.",
      "Can we show the running order discreetly?",
      "Put a small programme board at the performers' entrance facing away from the guests.",
    ],
  },
  "ranchi": {
    "birthday-decoration": [
      "A Lalpur birthday singalong can have a printed song list near the cake and a stool for the performer.",
      "Where should guests put their requests?",
      "Set a box of blank slips beside the song list and collect them before the first set.",
    ],
    "anniversary-decoration": [
      "In Morabadi, celebrate an anniversary by displaying the couple's favourite concert dates in a row of framed tickets.",
      "Can we use a ticket without its barcode?",
      "Cover the code on a copy and keep the event name and date visible.",
    ],
    "baby-shower-decoration": [
      "A Doranda shower can collect lullaby suggestions from the family on illustrated music cards.",
      "How can we save suggestions in different languages?",
      "Ask guests to write the song title in their own script and add the singer's name.",
    ],
    "car-decoration": [
      "A surprise concert invitation can appear in a parked car with a paper microphone and a backstage-style pass.",
      "Can we keep the actual booking private?",
      "Display a handmade pass with the date and give the recipient the booking details separately.",
    ],
    "corporate-events": [
      "For a Harmu award evening, check the background from the lectern and from the band positions.",
      "How should we accommodate a drum kit?",
      "Get the full kit dimensions from the musicians and leave access for setup before placing the backdrop.",
    ],
    "custom-theme-decoration": [
      "A Kanke Road music party can use instrument silhouettes as table signs and a record sleeve for each menu.",
      "Can we show guests which instruments to try?",
      "Put a matching silhouette on the activity table and have a host introduce each instrument.",
    ],
    "room-decoration": [
      "Turn a quiet room into a listening corner with two chairs, a small speaker and a handwritten dedication.",
      "How can we avoid visible wires in the picture?",
      "Choose a position close to the power point and photograph the room from the opposite side.",
    ],
    "wedding-decoration": [
      "For a live wedding set, plan the flower panels around the musicians' sightlines to each other.",
      "Can the singer walk to the front edge?",
      "Agree on a clear performance zone and keep stands outside the rehearsal marks.",
    ],
  },
  "siliguri": {
    "birthday-decoration": [
      "For a Sevoke Road birthday, pair small cakes with paper tea tags carrying the guest of honour's initials.",
      "Can each tag include a short message?",
      "Keep the greeting on one side and put the guest's name on the reverse.",
    ],
    "anniversary-decoration": [
      "A Pradhan Nagar anniversary can use two familiar cups and a framed memory of the couple's first meeting.",
      "What if the cups do not match?",
      "Choose a shared tray that picks up a colour from each cup.",
    ],
    "baby-shower-decoration": [
      "In Hakim Para, let shower guests add a small wish to a keepsake tin beside the tea tray.",
      "Can the tin become a gift for the parents?",
      "Add a dated label and give the sealed tin to them at the end of tea.",
    ],
    "car-decoration": [
      "A family pickup can end with a tea hamper in the parked car and a note inviting everyone inside.",
      "Should we include hot tea in the display?",
      "Keep the cups empty for the reveal and serve the tea after everyone is seated.",
    ],
    "corporate-events": [
      "For a Hill Cart Road business meet, use a standing welcome sign that guests can see over the refreshment counter.",
      "How do we keep invitations separate from refreshments?",
      "Give the check-in host a narrow side table with a covered tray for name cards.",
    ],
    "custom-theme-decoration": [
      "A Matigara tea garden party can turn a series of green paper hills into a backdrop for the tasting table.",
      "Can guests label their preferred blends?",
      "Put numbered cards in holders and give everyone a matching tasting sheet.",
    ],
    "room-decoration": [
      "Arrange a hotel room welcome with a local tea packet and a handwritten card near the kettle.",
      "Where can we display the flowers without crowding the tray?",
      "Put a small arrangement on the dresser and keep the kettle surface clear.",
    ],
    "wedding-decoration": [
      "A wedding tea lounge can use a different table colour for each family gathering before the ceremony.",
      "How will relatives recognise their meeting spot?",
      "Repeat the table colour on a printed family card handed out at reception.",
    ],
  },
  "solapur": {
    "birthday-decoration": [
      "At a Hotgi Road birthday, repeat the cushion colours in a row of flags over the main sofa.",
      "Can we hang a long birthday name above the sofa?",
      "Divide the name and greeting into two lines so both can be read from the door.",
    ],
    "anniversary-decoration": [
      "For a Jule Solapur anniversary, let a favourite bedspread inspire a small fabric frame around the wedding portrait.",
      "Will two patterns compete in the photograph?",
      "Put a solid mat between the portrait and patterned edge to give the faces space.",
    ],
    "baby-shower-decoration": [
      "A Vijapur Road shower can use soft cushions on a wooden bench and a basket of cloth flowers beside the seat.",
      "Can relatives bring handmade cushions?",
      "Share the sizes and put them on the bench together before choosing the remaining fabric.",
    ],
    "car-decoration": [
      "A folded quilt in the parked boot can carry a collection of gifts for a family visit.",
      "How can I show the quilt pattern behind the gifts?",
      "Fold one edge over a firm backing panel and keep the boxes below the border.",
    ],
    "corporate-events": [
      "A Railway Lines showroom can introduce a new collection through numbered fabric panels paired with product cards.",
      "How do we keep a swatch available for customers?",
      "Hang a separate sample ring beside the panel so the main display stays in order.",
    ],
    "custom-theme-decoration": [
      "For a Saat Rasta craft theme, use scraps of favourite colours for a family patchwork board.",
      "Can guests attach squares as they arrive?",
      "Prepare a marked grid with reusable tabs and a tray for each fabric colour.",
    ],
    "room-decoration": [
      "A bedroom surprise can repeat the colour of a blanket in a short run of photographs above the reading chair.",
      "Can we use the window recess for the pictures?",
      "Check the depth with the curtains open and choose frames that stand securely inside it.",
    ],
    "wedding-decoration": [
      "Use the border of a family sari as inspiration for the wedding welcome panels and chair ties.",
      "How do we choose the right border width?",
      "Hold two paper strips against the chair back and compare them from the aisle.",
    ],
  },
  "surat": {
    "birthday-decoration": [
      "An Adajan birthday can feature a table of small snacks and a birthday number on the wall above it.",
      "Can the snacks come out in rounds?",
      "Use removable trays with the same footprint and keep the permanent decorations off the serving surface.",
    ],
    "anniversary-decoration": [
      "For a Vesu anniversary dinner, tuck a personal message into each menu and frame the couple's place settings with flowers.",
      "Can guests sign the menus as keepsakes?",
      "Reserve a blank back page and leave pens on a dry side table.",
    ],
    "baby-shower-decoration": [
      "In Pal, a baby shower buffet can finish at a wish station where guests collect a small gift.",
      "How can the wish station stay accessible during lunch?",
      "Put it beyond the last serving dish with a separate approach from the seats.",
    ],
    "car-decoration": [
      "Arrange a box of favourite treats inside the parked car as the first hint of a surprise meal.",
      "Can the welcome card double as a menu?",
      "Fold it into two panels with the greeting outside and the courses within.",
    ],
    "corporate-events": [
      "For an Athwa team lunch, keep the logo above the buffet line and use small department signs on the tables.",
      "Where can we take photographs before food arrives?",
      "Use the end wall beside the hall entrance so servers can prepare the buffet independently.",
    ],
    "custom-theme-decoration": [
      "A City Light dessert party can use a colour chart for the sweets and a different shape for every flavour.",
      "How can we mark the dessert names clearly?",
      "Print labels in dark lettering on a light background and match the shape to the tray.",
    ],
    "room-decoration": [
      "For a living room dinner, decorate the wall behind the low table and keep each corner free for plates.",
      "Can we cover a glass table without hiding it?",
      "Use a narrow runner between settings and leave the edges visible.",
    ],
    "wedding-decoration": [
      "At a wedding dinner, station floral markers at the start of each dining row to help families find their seats.",
      "Can we change a row assignment during service?",
      "Use a removable name card in each marker and give the updated list to the host.",
    ],
  },
  "thiruvananthapuram": {
    "birthday-decoration": [
      "For a Pattom birthday, place the cake beside the family seats so older guests can join without crossing the serving line.",
      "Can the birthday child greet each table?",
      "Arrange a clear circuit around the chairs and finish beside the cake.",
    ],
    "anniversary-decoration": [
      "A Kowdiar anniversary lunch can pair a small family portrait at each table with a single larger one at the entrance.",
      "How can we choose a picture for each table?",
      "Pick a shared memory that includes the relatives seated there and add a short caption.",
    ],
    "baby-shower-decoration": [
      "In Sreekariyam, a family shower can use a half arch on the wall side of the chair to leave the aisle open.",
      "Can the seat turn towards the blessing table?",
      "Check the full turning space before positioning the flowers and footrest.",
    ],
    "car-decoration": [
      "A parked car greeting can start a family celebration with a basket of folded invitation cards.",
      "How do we distribute cards to several households?",
      "Tie each set with its own label and arrange them in the order relatives are expected.",
    ],
    "corporate-events": [
      "For a Kazhakkoottam conference, leave a corridor between the display boards and the first dining row.",
      "How should we plan for delegates carrying bags?",
      "Ask for a staffed storage point near check-in and keep bags out of the seating aisles.",
    ],
    "custom-theme-decoration": [
      "A Vazhuthacaud celebration can take its colours from a family meal served on green leaves with bright flower accents.",
      "Can we use leaf shapes on a welcome board?",
      "A broad paper silhouette frames short names while the actual serving leaves stay on the tables.",
    ],
    "room-decoration": [
      "A room welcome can carry a simple message in Malayalam beside a favourite family picture.",
      "How should I send Malayalam lettering?",
      "Send the final text in an editable message and check a proof for spelling and line breaks.",
    ],
    "wedding-decoration": [
      "A wedding meal with several sittings benefits from a clear waiting spot and a sign at each row entrance.",
      "Can we show which sitting is open?",
      "Use a reversible card at the entry desk and have the dining coordinator turn it between groups.",
    ],
  },
  "vadodara": {
    "birthday-decoration": [
      "At a Gotri birthday, invite guests to dance around an open floor before bringing in the cake.",
      "Where should the cake wait during dancing?",
      "Reserve a separate side table beyond the dancers' route and ask a host to bring it forward later.",
    ],
    "anniversary-decoration": [
      "An Alkapuri anniversary can feature two decorated sticks beside an old dance photograph and a new family picture.",
      "Can the couple use the sticks for a dance?",
      "Rest them in a removable holder and leave a clear route from the portrait table to the floor.",
    ],
    "baby-shower-decoration": [
      "For an Akota shower, echo colourful mirror work with paper shapes on a panel behind the seat.",
      "How can we reduce glare on the panel?",
      "Mix small reflective details with matte shapes and test a flash photograph from the front.",
    ],
    "car-decoration": [
      "Plan a parked car surprise around a pair of dance passes and a bag for the evening.",
      "Can we hide the passes inside a prop?",
      "Put them inside a labelled envelope in the bag and let a ribbon point to the pocket.",
    ],
    "corporate-events": [
      "At a Sayajigunj staff gathering, place the team photo wall along the perimeter so the dance circle stays intact.",
      "How do we schedule photographs without stopping the music?",
      "Invite one team at a time to the side wall during a planned break in the set.",
    ],
    "custom-theme-decoration": [
      "A Manjalpur garba theme can use a different colour for each entrance and a matching wrist card for guests.",
      "Can guests identify their group in low light?",
      "Pair every colour with a large symbol and repeat it on the meeting sign.",
    ],
    "room-decoration": [
      "A room prepared for the evening can include a mirror, a note and a tray for accessories beside the outfit.",
      "Can we leave the full mirror uncovered?",
      "Run the colour along the side wall and keep the reflection clear for dressing.",
    ],
    "wedding-decoration": [
      "For a wedding dance night, position the musicians and family seats outside the largest planned circle.",
      "How should we handle a second dance circle?",
      "Mark both paths on the floor plan and leave the access route open between sets.",
    ],
  },
  "varanasi": {
    "birthday-decoration": [
      "For a Lanka birthday, use one bright fabric runner behind the cake and a plain board for the birthday name.",
      "Can the fabric come from a favourite outfit?",
      "Use a separate length in a matching colour and keep the original garment ready to wear.",
    ],
    "anniversary-decoration": [
      "An Assi anniversary can frame the couple's wedding picture with a narrow strip inspired by a silk border.",
      "How can we keep the old photo visible?",
      "Put a plain mount between the picture and the patterned strip to draw attention to the faces.",
    ],
    "baby-shower-decoration": [
      "At a Sigra shower, choose a solid cushion colour that keeps embroidered gifts easy to see on the main seat.",
      "Can we photograph the gifts before the ceremony?",
      "Reserve a short window with the chair empty and move the gifts to a tray afterwards.",
    ],
    "car-decoration": [
      "For a wedding morning departure, carry the fabric palette through to a removable bow beside the parked car.",
      "Can we use the bow in family pictures first?",
      "Place it on a stand by the gate and move it beside the vehicle for the final photograph.",
    ],
    "corporate-events": [
      "In Cantonment, a textile exhibition can group samples by weave with a simple sign above each rail.",
      "How can we photograph fine woven details?",
      "Provide one plain tabletop near the display where a sample can be spread flat.",
    ],
    "custom-theme-decoration": [
      "A Mahmoorganj craft party can begin with a paper border that guests complete one pattern at a time.",
      "Can we turn the border into a keepsake?",
      "Use numbered panels on a backing strip so they can be packed flat in order.",
    ],
    "room-decoration": [
      "Arrange a bridal room around the dressing mirror and leave a long clean surface for the outfit.",
      "Where should the welcome flowers sit during dressing?",
      "Choose a separate shelf across the room and keep the dressing surface clear for jewellery.",
    ],
    "wedding-decoration": [
      "For a wedding at home, mark the sitting area for rituals before adding a flower frame to the wall.",
      "How can the family stand together in silk outfits?",
      "Leave extra width in the standing row and keep floor pieces away from trailing fabric.",
    ],
  },
  "vijayawada": {
    "birthday-decoration": [
      "A Patamata birthday can open with the child's nickname behind a curtain and finish with the full name in photographs.",
      "Can we reveal the sign after the birthday song?",
      "Give one adult the release ribbon and practise opening the curtain before guests arrive.",
    ],
    "anniversary-decoration": [
      "For a Benz Circle anniversary dinner, hide a new family portrait behind a copy of the wedding invitation.",
      "Can we keep the invitation intact?",
      "Print a copy on a hinged card so the original stays in its album.",
    ],
    "baby-shower-decoration": [
      "At a Poranki shower, use an empty central frame for family wishes until the name is announced.",
      "Can we add the name after the blessing?",
      "Prepare a separate insert and give it to the person leading the reveal.",
    ],
    "car-decoration": [
      "Turn the open boot of a parked car into a private welcome for grandparents with a sealed name card.",
      "How do we stop the name showing through?",
      "Use an opaque envelope with a plain outer sleeve and check it against the light.",
    ],
    "corporate-events": [
      "For a Governorpet unveiling, keep the product name covered while guests gather at the stage.",
      "Can the team rehearse with a substitute sign?",
      "Use a blank panel of the same size and install the final artwork only after the rehearsal.",
    ],
    "custom-theme-decoration": [
      "A Moghalrajpuram alphabet party can lead guests from picture clues to the first letter of a name.",
      "Can the clue cards work in Telugu?",
      "Share the chosen characters and ask a family member to check each illustrated match.",
    ],
    "room-decoration": [
      "Make the first room welcome personal with a handwritten name card beside a picture of the family.",
      "Can the room be photographed before the reveal?",
      "Take a wide shot with the card closed and wait for permission before photographing the name.",
    ],
    "wedding-decoration": [
      "For a wedding entrance, place names in both scripts on one central panel with flowers to either side.",
      "Who should check the order of the names?",
      "Ask both families to approve one shared proof before printing the welcome panel.",
    ],
  },
  "visakhapatnam": {
    "birthday-decoration": [
      "A Seethammadhara birthday can turn a child's beach drawing into a cake backdrop with a paper sun and waves.",
      "Can we preserve the original drawing?",
      "Enlarge a scan for the backdrop and put the original in a small frame on the side table.",
    ],
    "anniversary-decoration": [
      "For an MVP Colony anniversary, pair a shoreline picture from an early trip with one taken this year.",
      "How do we match two different horizons?",
      "Crop copies to a similar height and line up the water across the two frames.",
    ],
    "baby-shower-decoration": [
      "A Dwaraka Nagar shower can use soft sea colours around a family seat with a basket of shell-shaped wish cards.",
      "Can the cards become a nursery print?",
      "Arrange the signed shapes on a backing sheet and photograph the layout before framing.",
    ],
    "car-decoration": [
      "For a parked car reveal in Rushikonda, tuck a coastal route card into a beach bag with the first gift.",
      "How do we manage a breezy parking spot?",
      "Keep papers inside the zipped bag and move the reveal under cover if needed.",
    ],
    "corporate-events": [
      "A Siripuram office welcome can use a panoramic team picture behind the registration counter.",
      "How do we stop faces being hidden by the desk?",
      "Mark the counter height on the print proof and place the team photograph above that line.",
    ],
    "custom-theme-decoration": [
      "Build a harbour theme from blue paper boats and a large illustrated lighthouse beside the guest book.",
      "Can each boat carry a table number?",
      "Write the numbers on upright sails and test the view from across the table.",
    ],
    "room-decoration": [
      "For a room overlooking the water, use the view as part of the surprise and put a low greeting below the sill.",
      "Will the window wash out the message?",
      "Try the greeting at an angle to the glass and check the exposure on a phone.",
    ],
    "wedding-decoration": [
      "A coastal wedding palette can follow the colour of the sky at ceremony time and deepen for the evening.",
      "Can we change the look without rebuilding the stage?",
      "Keep the main fabric neutral and swap a few accent panels during the dinner break.",
    ],
  },
};

export function serviceBrief(city: string, slug: string) {
  const service = slug as Service;
  const brief = briefs[city]?.[service];
  if (!Array.isArray(brief)) return;
  const [intro, question, answer] = brief;
  const name = city === "delhi-ncr" ? "Delhi NCR" : city[0].toUpperCase() + city.slice(1);
  return { title: `${services[service]} in ${name}`, intro, question, answer };
}
