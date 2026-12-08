export const centerGameObjects = (objects) => {
  objects.forEach((object) => {
    object.anchor.setTo(0.5)
  })
}

// Fills the screen with an image like CSS object-fit: cover: the 4:3 art keeps
// its shape on the 16:9 world, centered, with the top and bottom cropped
export const addCoverBackground = (game, key) => {
  const image = game.add.image(game.width / 2, game.height / 2, key)
  image.anchor.setTo(0.5)
  image.scale.setTo(Math.max(game.width / image.texture.width, game.height / image.texture.height))
  return image
}
