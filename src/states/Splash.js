const Phaser = window.Phaser
import { centerGameObjects } from '../utils'

export default class extends Phaser.State {
  init () {}

  preload () {
    // The HTML poster covers loading; the title screen takes over from here
    document.querySelector('.poster').remove()

    const titleBg = this.game.add.image(0, 0, 'titleBg')
    titleBg.width = this.game.width
    titleBg.height = this.game.height

    const effect = this.game.make.bitmapData()
    effect.load('title')

    const image = this.game.add.image(this.game.world.centerX, this.game.world.centerY - 50, effect)
    image.anchor.set(0.5)
    image.smoothed = true

    this.game.add.tween(image.scale).to({ x: 4, y: 4 }, 3000, Phaser.Easing.Quartic.InOut, true, 0, 100, true)

    let text = this.add.text(this.world.centerX, this.world.centerY + 300, 'Click or press the spacebar to start', {
      font: '75px Arial',
      fill: '#dddddd',
      align: 'center'
    })
    centerGameObjects([text])
  }

  create () {
    let music = this.game.add.audio('Ferrari')
    music.loopFull(0.6)

    this.spaceBar = this.game.input.keyboard.addKey(Phaser.Keyboard.SPACEBAR)
    // A click starts too: in an embed, that first click is also what gives the
    // game the keyboard
    this.input.onDown.addOnce(() => this.state.start('Game'))
  }

  render () {
    if (this.spaceBar.isDown) {
      this.state.start('Game')
    }
  }
}
