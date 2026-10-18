/** Photos supplied in public/assets/uploads. */
export const photos = {
  homeVisit: '/assets/uploads/106455.jpg',
  childrenIndoor: '/assets/uploads/106449.jpg',
  childrenIndoorAgain: '/assets/uploads/106453.jpg',
  classroom: '/assets/uploads/106451.jpg',
  schoolyard: '/assets/uploads/106947.jpg',
  buildingWindows: '/assets/uploads/106463.jpg',
  buildingTree: '/assets/uploads/106464.jpg',
  buildingSide: '/assets/uploads/106465.jpg',
  buildingFront: '/assets/uploads/106466.jpg',
  buildingCorner: '/assets/uploads/106467.jpg',
  buildingBricks: '/assets/uploads/106468.jpg',
} as const;

export const communityPhotos = [
  { src: photos.homeVisit, alt: 'A woman prepares a meal outside a brick home' },
  { src: photos.childrenIndoor, alt: 'Children gathered indoors' },
  { src: photos.childrenIndoorAgain, alt: 'Children sitting and standing together indoors' },
  { src: photos.classroom, alt: 'Children in blue school uniforms standing in a classroom' },
  { src: photos.schoolyard, alt: 'Children and an adult standing together outdoors' },
  { src: photos.buildingWindows, alt: 'A brick building with open window spaces' },
  { src: photos.buildingFront, alt: 'The front of a brick building under construction' },
  { src: photos.buildingTree, alt: 'A young tree in front of a brick wall' },
  { src: photos.buildingSide, alt: 'The side of a brick building' },
  { src: photos.buildingCorner, alt: 'A brick corner with loose bricks in front' },
  { src: photos.buildingBricks, alt: 'Piles of bricks beside a new brick wall' },
] as const;
