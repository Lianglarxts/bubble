// Seed data — real Daejeon spots (approximate coordinates), sample materials using the mood-board images.
window.BUBBLE_SEED = {
  start: { lat: 36.37243, lng: 127.38940, label: "expo bridge, west bank" },
  places: [
    { id: "p01", name: "hanbat arboretum", lat: 36.36705, lng: 127.38795, mood: "slow leaves, a pond that holds the sky" },
    { id: "p02", name: "gapcheon steps",   lat: 36.37105, lng: 127.39235, mood: "water talking under the city" },
    { id: "p03", name: "expo bridge",      lat: 36.37265, lng: 127.38915, mood: "left between rain and dusk" },
    { id: "p04", name: "hanbit tower",     lat: 36.37615, lng: 127.38735, mood: "a tower of borrowed light" },
    { id: "p05", name: "museum of art",    lat: 36.36655, lng: 127.38475, mood: "the lawn where people pretend to be statues" },
    { id: "p06", name: "science museum",   lat: 36.37625, lng: 127.37555, mood: "fossils, comets and a vending machine" },
    { id: "p07", name: "kaist duck pond",  lat: 36.36865, lng: 127.36265, mood: "ducks reviewing your thesis" },
    { id: "p08", name: "yuseong footbath", lat: 36.35455, lng: 127.34325, mood: "warm water, strangers' ankles" },
    { id: "p09", name: "eunhaeng-dong",    lat: 36.32775, lng: 127.42735, mood: "bread smell, old signs, new paint" },
    { id: "p10", name: "daejeon station",  lat: 36.33235, lng: 127.43445, mood: "every goodbye has a timetable" },
    { id: "p11", name: "daedong sky park", lat: 36.33035, lng: 127.45305, mood: "a windmill above the rooftops" }
  ],
  materials: [
    // expo bridge
    { id: "m01", place: "p03", type: "photo", src: "assets/window.jpg", author: "haneul", time: "4:12 pm · nov 26", note: "light through the window at 4 pm — the whole field looked underwater." },
    { id: "m02", place: "p03", type: "photo", src: "assets/goldfish.jpg", author: "ocean_jae", time: "5 days ago", note: "goldfish in the fountain looked like they swam through the bubbles." },
    { id: "m03", place: "p03", type: "voice", dur: 24, author: "anonymous", time: "nov 21", note: "wind under the bridge. close your eyes." },
    { id: "m04", place: "p03", type: "text", text: "the puddle looked like a sleeping cat.", author: "minji.walks", time: "nov 19", note: "" },
    { id: "m05", place: "p03", type: "photo", src: "assets/ripples.jpg", author: "seo", time: "nov 14", note: "ripples, but drawn by someone patient." },
    { id: "m06", place: "p03", type: "photo", src: "assets/eye.jpg", author: "anonymous", time: "nov 02", note: "i looked at the river so long it looked back." },
    // arboretum
    { id: "m07", place: "p01", type: "photo", src: "assets/leaves.jpg", author: "dahye", time: "nov 25", note: "shadows of leaves on paper, traced at 3 pm." },
    { id: "m08", place: "p01", type: "photo", src: "assets/tree.jpg", author: "anonymous", time: "nov 20", note: "a tree that forgot which way is up." },
    { id: "m09", place: "p01", type: "text", text: "the pond is a mirror that only works on cloudy days.", author: "ocean_jae", time: "nov 18", note: "" },
    { id: "m10", place: "p01", type: "voice", dur: 31, author: "haneul", time: "nov 11", note: "frogs, then a bicycle bell." },
    { id: "m11", place: "p01", type: "photo", src: "assets/paintings.jpg", author: "yuna.paints", time: "oct 30", note: "three studies of the same hill." },
    // gapcheon
    { id: "m12", place: "p02", type: "photo", src: "assets/birds.jpg", author: "anonymous", time: "nov 24", note: "egrets landing like paper planes." },
    { id: "m13", place: "p02", type: "text", text: "count the stepping stones. i got eleven, then twelve.", author: "seo", time: "nov 09", note: "" },
    // hanbit
    { id: "m14", place: "p04", type: "photo", src: "assets/bubble.jpg", author: "haneul", time: "nov 22", note: "a bubble caught the sun and the tower at once." },
    { id: "m15", place: "p04", type: "voice", dur: 18, author: "anonymous", time: "nov 03", note: "the fountain show, from far away." },
    // museum
    { id: "m16", place: "p05", type: "photo", src: "assets/collage.jpg", author: "yuna.paints", time: "nov 27", note: "i fall in love with the light, again." },
    { id: "m17", place: "p05", type: "text", text: "stand still on the lawn for one minute. someone will think you are art.", author: "minji.walks", time: "nov 15", note: "" },
    // others
    { id: "m18", place: "p07", type: "photo", src: "assets/goldfish.jpg", author: "kaist_night", time: "nov 10", note: "not goldfish. ducks. same energy." },
    { id: "m19", place: "p09", type: "text", text: "the bakery queue is a choir that only hums.", author: "anonymous", time: "nov 16", note: "" },
    { id: "m20", place: "p09", type: "photo", src: "assets/paintings.jpg", author: "dahye", time: "nov 06", note: "old sign, new paint." },
    { id: "m21", place: "p10", type: "voice", dur: 22, author: "anonymous", time: "nov 12", note: "platform 3, the 6:40 to busan." },
    { id: "m22", place: "p11", type: "photo", src: "assets/leaves.jpg", author: "seo", time: "oct 28", note: "the windmill makes shadows like handwriting." },
    { id: "m23", place: "p06", type: "photo", src: "assets/eye.jpg", author: "ocean_jae", time: "nov 01", note: "a comet, probably. or a lamp." },
    { id: "m24", place: "p08", type: "text", text: "everyone's feet look shy here.", author: "haneul", time: "nov 07", note: "" }
  ],
  comments: {
    m01: [ { who: "minji.walks", text: "I stood here at dusk yesterday. The light is unreal." }, { who: "ocean_jae", text: "This made me want to paint again." } ],
    m02: [ { who: "seo", text: "the fish look like they are flying" } ],
    m07: [ { who: "haneul", text: "going to try this with tracing paper" } ]
  }
};
