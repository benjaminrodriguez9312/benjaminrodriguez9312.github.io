// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [{ x: 100, width: 100, height: 300, speedX: -1 },{ x: 350, width: 100, height: 200, speedX: -1 },{ x: 950, width: 130, height: 175, speedX: -1},{ x: 650, width: 200, height: 200, speedX: -1 }, { x: 1050, width: 250, height:350, speedX: -1 }, { x: 1050, width: 275, height:350, speedX: -1 }],
    x:0,
    width: 100,
    height:300,
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [{ x: 300, width: 30, height: 130, speedX: -3 },{ x: 600, width: 50, height: 150, speedX: -3 },{ x: 1000, width: 70, height: 170, speedX: -3 },{ x: 900, width: 70, height: 175, speedX: -3 },{ x: 1200, width: 90, height: 100, speedX: -3 },{ x: 0, width: 90, height: 100, speedX: -3 }],
  },
};
