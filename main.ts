namespace SpriteKind {
    export const comida = SpriteKind.create()
    export const NPC = SpriteKind.create()
    export const Cientista = SpriteKind.create()
    export const C2 = SpriteKind.create()
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    game.setGameOverMessage(false, "COME ON, YOU CAN DO THIS!")
    game.setGameOverEffect(false, effects.melt)
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.NPC, function (sprite, otherSprite) {
    if (controller.A.isPressed()) {
        game.showLongText("This scientist HAS to have an explanation for this, everything is gone, and it's all his fault.", DialogLayout.Top)
        mySprite.vy = 123456789
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    music.setVolume(255)
    music.play(music.createSoundEffect(WaveShape.Noise, 324, 5000, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
    if (controller.right.isPressed()) {
        projectile = sprites.createProjectileFromSprite(img`
            .........................
            .........................
            .........bbbbbbb.........
            ......bd111111111d.......
            .....b111111111111db.....
            ....b1111ddddddd1111b....
            ...d111dd1111111dd111d...
            ...b111d111111111d111b...
            ...b111d111111111d111b...
            ....d11bd1111111db11d....
            .....d111bbddddd111d.....
            ......d11111111111b......
            .......bbb1111dbbb.......
            .........................
            .........................
            .........................
            `, mySprite, 100, 0)
    } else {
        if (controller.left.isPressed()) {
            projectile = sprites.createProjectileFromSprite(img`
                .........................
                .........................
                .........bbbbbbb.........
                ......bd111111111d.......
                .....b111111111111db.....
                ....b1111ddddddd1111b....
                ...d111dd1111111dd111d...
                ...b111d111111111d111b...
                ...b111d111111111d111b...
                ....d11bd1111111db11d....
                .....d111bbddddd111d.....
                ......d11111111111b......
                .......bbb1111dbbb.......
                .........................
                .........................
                .........................
                `, mySprite, -100, 0)
        } else {
            projectile = sprites.createProjectileFromSprite(img`
                .........................
                .........................
                .........bbbbbbb.........
                ......bd111111111d.......
                .....b111111111111db.....
                ....b1111ddddddd1111b....
                ...d111dd1111111dd111d...
                ...b111d111111111d111b...
                ...b111d111111111d111b...
                ....d11bd1111111db11d....
                .....d111bbddddd111d.....
                ......d11111111111b......
                .......bbb1111dbbb.......
                .........................
                .........................
                .........................
                `, mySprite, 100, 0)
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile15`, function (sprite, location) {
    music.stopAllSounds()
    music.setVolume(30)
    music.play(music.createSong(hex`0078000408030504001c00100500640000041e000004000000000000000000000000000a04000420000000040003080c0f2000240003080c0f4000440003080c0f58005c0003080c0f06001c00010a006400f401640000040000000000000000000000000000000002180000002000031d202420004000032024274000600003191d2007001c00020a006400f401640000040000000000000000000000000000000003120008001800011d28003800011d48005800011d08001c000e050046006603320000040a002d0000006400140001320002010002360000000400012408000c00012418002000011920002400012428002c00012438004000011940004400012448004c00012458006000011909010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c80036000000010001081800190001081c001d0001082000210001083800390001083c003d0001084000410001085800590001085c005d000108`), music.PlaybackMode.LoopingInBackground)
    tiles.setCurrentTilemap(tilemap`level5`)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, img`
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        bbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        bbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        bbbbbbbbbbbbbbbbcccccbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbb444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbb4444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444bbbbbbbbbbbbbbbbb
        4444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb44444444444444444444444444444
        44444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444444444444444444444444
        444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444444444444444444444444444
        444444444444444444444444444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb44444444444444444444444444444444444444
        444444444444444444444444444444444444444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbb44444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        `)
    game.showLongText("People arround you are starting to become more mad about the scientist and his creations but nobody is sure about what is true or not", DialogLayout.Center)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    info.setLife(3)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 7))
    for (let value of tiles.getTilesByType(assets.tile`myTile5`)) {
        mySprite2 = sprites.create(img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `, SpriteKind.Food)
        animation.runImageAnimation(
        mySprite2,
        [img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 4 4 4 5 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 4 4 5 5 5 5 5 5 5 1 f . . 
            . . . f f 5 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 5 5 5 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 1 5 f . . 
            . . . f f 1 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 5 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 5 5 f . . 
            . . . f f 1 1 1 1 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 1 1 5 5 5 5 5 5 5 4 f . . 
            . . . f f 1 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 5 4 5 4 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 5 5 5 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 5 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 5 4 5 5 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 1 4 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 1 5 f f . . 
            . f 1 1 5 5 1 4 1 1 5 5 5 5 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 1 f 4 4 f 1 1 f f . . 
            . f 5 5 5 5 1 4 1 1 5 5 1 1 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `],
        100,
        true
        )
        tiles.placeOnTile(mySprite2, value)
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    zz = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    zz,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(zz, assets.tile`myTile6`)
    a1 = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a1,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a1, assets.tile`myTile8`)
    a2 = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a2,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a2, assets.tile`myTile7`)
    a3 = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a3,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a3, assets.tile`myTile9`)
    BOLO = sprites.create(img`
        ................
        ................
        ................
        ........ff......
        ....fffff4ff....
        ...f44444444f...
        ..f4445444444f..
        .f44445444455f..
        .f445554444455f.
        f5555444444445f.
        .f444444444445f.
        ..feef1e4ee445f.
        ..feef1eeee55f..
        ..feeeeeee55f...
        ...f7777777f....
        ...f77eee77f....
        ...f77eee77f....
        ...f77eee77f....
        ...f7777777f....
        ...fffffffff....
        ....fffffff.....
        .....fffff......
        `, SpriteKind.NPC)
    tiles.placeOnRandomTile(BOLO, assets.tile`myTile24`)
    for (let value of tiles.getTilesByType(assets.tile`myTile6`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile7`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile9`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile24`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile22`, function (sprite, location) {
    music.stopAllSounds()
    music.setVolume(30)
    music.play(music.createSong(hex`0096000408020901001c000f05001202c102c201000405002800000064002800031400060200040d0018001c00010f28002c00020d0f02001c000c960064006d019001000478002c010000640032000000000a0600050e0008000c00020c1838003c00020c1803001c0001dc00690000045e01000400000000000000000000056400010400030a000000400005081114182404001c00100500640000041e000004000000000000000000000000000a040004180000000400011610001400011620002400011630003400011605001c000f0a006400f4010a0000040000000000000000000000000000000002060000004000010606001c00010a006400f4016400000400000000000000000000000000000000020c000c001400012924002c00012907001c00020a006400f4016400000400000000000000000000000000000000030d0014001800010f3400380002060c08001c000e050046006603320000040a002d0000006400140001320002010002060000004000010509010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8001c0010001100060001020304052000210006000102030405380039000117`), music.PlaybackMode.LoopingInBackground)
    tiles.setCurrentTilemap(tilemap`level6`)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, img`
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccc
        1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccc
        cccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        `)
    game.showLongText("As you're approaching the cursed scientist's lab, you smell suffering, condemnation and doom all together, and the sight you see is not too different.", DialogLayout.Center)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.NPC)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    info.setLife(3)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 12))
    for (let value of tiles.getTilesByType(assets.tile`myTile5`)) {
        mySprite2 = sprites.create(img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `, SpriteKind.Food)
        animation.runImageAnimation(
        mySprite2,
        [img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 4 4 4 5 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 4 4 5 5 5 5 5 5 5 1 f . . 
            . . . f f 5 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 5 5 5 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 1 5 f . . 
            . . . f f 1 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 5 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 5 5 f . . 
            . . . f f 1 1 1 1 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 1 1 5 5 5 5 5 5 5 4 f . . 
            . . . f f 1 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 5 4 5 4 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 5 5 5 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 5 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 5 4 5 5 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 1 4 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 1 5 f f . . 
            . f 1 1 5 5 1 4 1 1 5 5 5 5 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 1 f 4 4 f 1 1 f f . . 
            . f 5 5 5 5 1 4 1 1 5 5 1 1 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `],
        100,
        true
        )
        tiles.placeOnTile(mySprite2, value)
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    aa = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    aa,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(aa, assets.tile`myTile6`)
    a4 = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a4,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a4, assets.tile`myTile8`)
    a22 = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a22,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a22, assets.tile`myTile7`)
    _45 = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    _45,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(_45, assets.tile`myTile9`)
    sa2 = sprites.create(assets.image`scitensit`, SpriteKind.Cientista)
    tiles.placeOnRandomTile(sa2, assets.tile`myTile24`)
    for (let value of tiles.getTilesByType(assets.tile`myTile6`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile7`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile9`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile24`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vy == 0) {
        characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving))
        music.setVolume(255)
        music.play(music.createSoundEffect(WaveShape.Square, 400, 1027, 255, 0, 100, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
        mySprite.vy += -175
        if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight))) {
            animation.runImageAnimation(
            mySprite,
            [img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199911f...
                ....f1119941f...
                ....f1111441f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f119999ef...
                ....f1199994f...
                ....f1111111f...
                ....f1111111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee4444ee44f..
                ...fee4499e44f..
                ....f1199911f...
                ....f1199111f...
                ....f1111111f...
                ....f1111111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeee44eeeeef.
                ..fee4499df44f..
                ..fee44991f44f..
                ...fee4994444f..
                ....f1199111f...
                ....f1166111f...
                ....f1111111f...
                ....f1111111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `],
            100,
            false
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving, Predicate.FacingRight))
        }
        if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft))) {
            animation.runImageAnimation(
            mySprite,
            [img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1199911f....
                ...f1499111f....
                ...f1441111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...fe999911f....
                ...f4999911f....
                ...f1111111f....
                ...f1111111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44ee4444eef..
                ..f44e9944eef...
                ...f1199911f....
                ...f1119911f....
                ...f1111111f....
                ...f1111111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeee44eeefff.
                ..f44fd9944eef..
                ..f44f19944eef..
                ..f4444994eef...
                ...f1119911f....
                ...f1116611f....
                ...f1111111f....
                ...f1111111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `],
            100,
            false
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving, Predicate.FacingLeft))
        }
        if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.MovingLeft, Predicate.FacingLeft))) {
            animation.runImageAnimation(
            mySprite,
            [img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1199911f....
                ...f1499111f....
                ...f1441111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...fe999911f....
                ...f4999911f....
                ...f1111111f....
                ...f1111111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44ee4444eef..
                ..f44e9944eef...
                ...f1199911f....
                ...f1119911f....
                ...f1111111f....
                ...f1111111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeee44eeefff.
                ..f44fd9944eef..
                ..f44f19944eef..
                ..f4444994eef...
                ...f1119911f....
                ...f1116611f....
                ...f1111111f....
                ...f1111111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `],
            100,
            false
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving, Predicate.FacingLeft))
        }
        if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.MovingRight, Predicate.FacingRight))) {
            animation.runImageAnimation(
            mySprite,
            [img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199911f...
                ....f1119941f...
                ....f1111441f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f119999ef...
                ....f1199994f...
                ....f1111111f...
                ....f1111111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee4444ee44f..
                ...fee4499e44f..
                ....f1199911f...
                ....f1199111f...
                ....f1111111f...
                ....f1111111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeee44eeeeef.
                ..fee4499df44f..
                ..fee44991f44f..
                ...fee4994444f..
                ....f1199111f...
                ....f1166111f...
                ....f1111111f...
                ....f1111111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `],
            100,
            false
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving, Predicate.FacingRight))
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile4`, function (sprite, location) {
    music.stopAllSounds()
    music.setVolume(30)
    music.play(music.createSong(hex`0078000408020801001c000f05001202c102c20100040500280000006400280003140006020004130000000400021b1d04000800012738003c00012002001c000c960064006d019001000478002c010000640032000000000a060005120014001800012a24002800012a34003800012a03001c0001dc00690000045e01000400000000000000000000056400010400032a0004000800012510001400011b14001800011d20002400011b24002800011d30003400011b34003800011d05001c000f0a006400f4010a0000040000000000000000000000000000000002060020002400011906001c00010a006400f4016400000400000000000000000000000000000000021b000c001000021e251c002000021d242c003000021d243c004000012407001c00020a006400f40164000004000000000000000000000000000000000307000800400002192008001c000e050046006603320000040a002d0000006400140001320002010002060030004000011909010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8002f00000001000604050708090a10001100070305060708090a20002100070305060708090a30003100070305060708090a`), music.PlaybackMode.LoopingInBackground)
    game.showLongText("While you explored, you hear rumors, rumors that tell you shops from the neighbourhood were shattered into mere pieces, you knew that of course ", DialogLayout.Center)
    game.showLongText("what you didn't know, was that a scientist was behind all of this, creating the food creatures and such.", DialogLayout.Center)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    info.setLife(3)
    tiles.setCurrentTilemap(tilemap`level4`)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 6))
    for (let value of tiles.getTilesByType(assets.tile`myTile5`)) {
        mySprite2 = sprites.create(img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `, SpriteKind.Food)
        animation.runImageAnimation(
        mySprite2,
        [img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 4 4 4 5 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 4 4 5 5 5 5 5 5 5 1 f . . 
            . . . f f 5 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 5 5 5 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 1 5 f . . 
            . . . f f 1 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 5 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 5 5 f . . 
            . . . f f 1 1 1 1 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 1 1 5 5 5 5 5 5 5 4 f . . 
            . . . f f 1 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 5 4 5 4 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 5 5 5 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 5 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 5 4 5 5 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 1 4 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 1 5 f f . . 
            . f 1 1 5 5 1 4 1 1 5 5 5 5 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 1 f 4 4 f 1 1 f f . . 
            . f 5 5 5 5 1 4 1 1 5 5 1 1 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `],
        100,
        true
        )
        tiles.placeOnTile(mySprite2, value)
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    _0 = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    _0,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(_0, assets.tile`myTile6`)
    z = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    z,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(z, assets.tile`myTile8`)
    f = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    f,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(f, assets.tile`myTile7`)
    r = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    r,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(r, assets.tile`myTile9`)
    for (let value of tiles.getTilesByType(assets.tile`myTile6`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile7`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile9`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vy < 0 || mySprite.vy > 0) {
        animation.runImageAnimation(
        mySprite,
        [img`
            ...ffff.........
            ..f1111f..ffff..
            .f111111ff1111f.
            f111d111f111111f
            f111d111f11d111f
            f111d11111d1111f
            .f11d11111d1111f
            .fddd1111d1111f.
            .f111dddddddddf.
            feee1111111111f.
            .feeeee44eeefff.
            ..f44fd9944eef..
            ..f44f19944eef..
            ..f4444994eef...
            ...f1119911f....
            ...f1116611f....
            ...f1111111f....
            ...f1111111f....
            ...f1fffffff....
            ...f1fffffff....
            ....fffffff.....
            .....fffff......
            `],
        100,
        false
        )
        characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving, Predicate.FacingLeft))
    } else {
        animation.runImageAnimation(
        mySprite,
        [img`
            ...ffff.........
            ..f1111f..ffff..
            .f111111ff1111f.
            f111d111f111111f
            f111d111f11d111f
            f111d11111d1111f
            .f11d11111d1111f
            .fddd1111d1111f.
            .f111dddddddddf.
            feee1111111111f.
            .feeeeeeeeeefff.
            ..f44fd4e44eef..
            ..f44f14444eef..
            ..f4444444eef...
            ...f1119911f....
            ...f1199911f....
            ...f1199111f....
            ...f1441111f....
            ...f1fffffff....
            ...f1fffffff....
            ....fffffff.....
            .....fffff......
            `,img`
            ...ffff.........
            ..f1111f..ffff..
            .f111111ff1111f.
            f111d111f111111f
            f111d111f11d111f
            f111d11111d1111f
            .f11d11111d1111f
            .fddd1111d1111f.
            .f111dddddddddf.
            feee1111111111f.
            .feeeeeeeeeefff.
            ..f44fd4e44eef..
            ..f44f14444eef..
            ..f4444444eef...
            ...f1119911f....
            ...f1119911f....
            ...f1119911f....
            ...f1114411f....
            ...f1fffffff....
            ...f1fffffff....
            ....fffffff.....
            ....ff...ff.....
            `,img`
            ...ffff.........
            ..f1111f..ffff..
            .f111111ff1111f.
            f111d111f111111f
            f111d111f11d111f
            f111d11111d1111f
            .f11d11111d1111f
            .fddd1111d1111f.
            .f111dddddddddf.
            feee1111111111f.
            .feeeeeeeeeefff.
            ..f44fd4e44eef..
            ..f44f14444eef..
            ..f4444444eef...
            ...f1119911f....
            ...f1119991f....
            ...f1111991f....
            ...f1111144f....
            ...f1fffffff....
            ...f1fffffff....
            ....fffffff.....
            .....fffff......
            `,img`
            ...ffff.........
            ..f1111f..ffff..
            .f111111ff1111f.
            f111d111f111111f
            f111d111f11d111f
            f111d11111d1111f
            .f11d11111d1111f
            .fddd1111d1111f.
            .f111dddddddddf.
            feee1111111111f.
            .feeeeeeeeeefff.
            ..f44444e44eef..
            ..f44ff4444eef..
            ..f4444444eef...
            ...f1119911f....
            ...f1119911f....
            ...f1119911f....
            ...f1114411f....
            ...f1fffffff....
            ...f1fffffff....
            ....fffffff.....
            ....ff...ff.....
            `],
        200,
        true
        )
        characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.MovingLeft, Predicate.FacingLeft))
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile3`, function (sprite, location) {
    music.stopAllSounds()
    music.setVolume(30)
    music.play(music.createSong(hex`0078000408020801001c000f05001202c102c20100040500280000006400280003140006020004130000000400021b1d04000800012738003c00012002001c000c960064006d019001000478002c010000640032000000000a060005120014001800012a24002800012a34003800012a03001c0001dc00690000045e01000400000000000000000000056400010400032a0004000800012510001400011b14001800011d20002400011b24002800011d30003400011b34003800011d05001c000f0a006400f4010a0000040000000000000000000000000000000002060020002400011906001c00010a006400f4016400000400000000000000000000000000000000021b000c001000021e251c002000021d242c003000021d243c004000012407001c00020a006400f40164000004000000000000000000000000000000000307000800400002192008001c000e050046006603320000040a002d0000006400140001320002010002060030004000011909010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8002f00000001000604050708090a10001100070305060708090a20002100070305060708090a30003100070305060708090a`), music.PlaybackMode.LoopingInBackground)
    game.showLongText("While you explored, you hear rumors, rumors that tell you shops from the neighbourhood were shattered into mere pieces, you knew that of course ", DialogLayout.Center)
    game.showLongText("what you didn't know, was that a scientist was behind all of this, creating the food creatures and such.", DialogLayout.Center)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    info.setLife(3)
    tiles.setCurrentTilemap(tilemap`level4`)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 6))
    for (let value of tiles.getTilesByType(assets.tile`myTile5`)) {
        mySprite2 = sprites.create(img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `, SpriteKind.Food)
        animation.runImageAnimation(
        mySprite2,
        [img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 4 4 4 5 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 4 4 5 5 5 5 5 5 5 1 f . . 
            . . . f f 5 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 5 5 5 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 1 5 f . . 
            . . . f f 1 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 5 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 5 5 f . . 
            . . . f f 1 1 1 1 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 1 1 5 5 5 5 5 5 5 4 f . . 
            . . . f f 1 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 5 4 5 4 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 5 5 5 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 5 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 5 4 5 5 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 1 4 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 1 5 f f . . 
            . f 1 1 5 5 1 4 1 1 5 5 5 5 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 1 f 4 4 f 1 1 f f . . 
            . f 5 5 5 5 1 4 1 1 5 5 1 1 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `],
        100,
        true
        )
        tiles.placeOnTile(mySprite2, value)
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    _0 = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    _0,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(_0, assets.tile`myTile6`)
    z = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    z,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(z, assets.tile`myTile8`)
    f = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    f,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(f, assets.tile`myTile7`)
    r = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    r,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(r, assets.tile`myTile9`)
    for (let value of tiles.getTilesByType(assets.tile`myTile6`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile7`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile9`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
})
controller.right.onEvent(ControllerButtonEvent.Released, function () {
    if (controller.left.isPressed()) {
        if (mySprite.vy < 0 || mySprite.vy > 0) {
            animation.runImageAnimation(
            mySprite,
            [img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeee44eeefff.
                ..f44fd9944eef..
                ..f44f19944eef..
                ..f4444994eef...
                ...f1119911f....
                ...f1116611f....
                ...f1111111f....
                ...f1111111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `],
            100,
            false
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving, Predicate.FacingLeft))
        } else {
            animation.runImageAnimation(
            mySprite,
            [img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1199911f....
                ...f1199111f....
                ...f1441111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                ....ff...ff.....
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119991f....
                ...f1111991f....
                ...f1111144f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44444e44eef..
                ..f44ff4444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                ....ff...ff.....
                `],
            200,
            true
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft))
        }
    } else {
        if (mySprite.vy < 0 || mySprite.vy > 0) {
            animation.runImageAnimation(
            mySprite,
            [img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeee44eeeeef.
                ..fee4499df44f..
                ..fee44991f44f..
                ...fee4994444f..
                ....f1199111f...
                ....f1166111f...
                ....f1111111f...
                ....f1111111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `],
            100,
            false
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving, Predicate.FacingRight))
        } else {
            animation.runImageAnimation(
            mySprite,
            [img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e44444f..
                ..fee4444ff44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `],
            200,
            true
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight))
        }
    }
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    if (controller.right.isPressed()) {
        if (mySprite.vy < 0 || mySprite.vy > 0) {
            animation.runImageAnimation(
            mySprite,
            [img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeee44eeeeef.
                ..fee4499df44f..
                ..fee44991f44f..
                ...fee4994444f..
                ....f1199111f...
                ....f1166111f...
                ....f1111111f...
                ....f1111111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `],
            100,
            false
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving, Predicate.FacingRight))
        } else {
            animation.runImageAnimation(
            mySprite,
            [img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199911f...
                ....f1119911f...
                ....f1111441f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                .....ff...ff....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1999111f...
                ....f1991111f...
                ....f4411111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e44444f..
                ..fee4444ff44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                .....ff...ff....
                `],
            200,
            true
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight))
        }
    } else {
        if (mySprite.vy < 0 || mySprite.vy > 0) {
            animation.runImageAnimation(
            mySprite,
            [img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeee44eeefff.
                ..f44fd9944eef..
                ..f44f19944eef..
                ..f4444994eef...
                ...f1119911f....
                ...f1116611f....
                ...f1111111f....
                ...f1111111f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `],
            100,
            false
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving, Predicate.FacingLeft))
        } else {
            animation.runImageAnimation(
            mySprite,
            [img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44444e44eef..
                ..f44ff4444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `],
            200,
            true
            )
            characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft))
        }
    }
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Cientista, function (sprite, otherSprite) {
    if (info.score() == 40) {
        sprites.destroy(sprite)
        sprites.destroy(otherSprite)
        sa1 = sprites.create(img`
            ................
            ...66.8888.8....
            ...8686666868...
            .88866666666668.
            9666666666666668
            9666666666666668
            8966696666666668
            8688969888666968
            .844866444869698
            .444f1844848898.
            .9b919b8bbbb868.
            .14191444444e868
            .b4bbb444444e88.
            ..f11d11d11f.8.8
            ..fb1d11d11f....
            ..f11d11d11f....
            ..f11d11d11f....
            ..ff114411ff....
            ..fcffffffcf....
            ..fccccccccf....
            ...fccccccf.....
            ....ffffff......
            `, SpriteKind.C2)
        tiles.placeOnRandomTile(sa1, assets.tile`myTile25`)
        sa1.vy = 9000
        pause(500)
        game.showLongText("I- I can't even put it into words I'm... Thanks.", DialogLayout.Top)
        game.showLongText("Thanks for rescuing me. I am fully aware that every single sentient being in this town must despise me, I would too. But I do have an explanation for my actions: I was trying to form a recipe to turn expired and moldy food to edible and healthy, so we would NOT have to waste any sorts of food. However, things went south and... All that happened. I hope you and the others can forgive me, I understand if not, but I will get to spreading the antidote for the corrupted aliments as soon as possible, and go back to my journey agaisnt food waste, which we all know is VERY inadequate. Once more, I am extremely grateful for you, thank you.", DialogLayout.Top)
        tiles.setCurrentTilemap(tilemap`level7`)
        sprites.destroyAllSpritesOfKind(SpriteKind.Player)
        sprites.destroyAllSpritesOfKind(SpriteKind.Cientista)
        sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
        sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
        sprites.destroyAllSpritesOfKind(SpriteKind.Food)
        sprites.destroyAllSpritesOfKind(SpriteKind.comida)
        sprites.destroyAllSpritesOfKind(SpriteKind.C2)
        game.showLongText("After some months city is reconstructed, the scientist made a new recipe that works this time, everyone is grateful, and everyone considers you are a hero for saving the scientist. Good Job", DialogLayout.Center)
        game.showLongText("Game made by: Carolina Serra and Gonçalo Miranda", DialogLayout.Center)
        pause(200)
        game.setGameOverMessage(true, "Good Ending, 40/40 Coins")
        game.gameOver(true)
    } else {
        sprites.destroy(sprite)
        sprites.destroy(otherSprite)
        sa1 = sprites.create(img`
            ................
            ...66.8888.8....
            ...8686666868...
            .88866666666668.
            9666666666666668
            9666666666666668
            8966696666666668
            8688969888666968
            .844866444869698
            .444f1844848898.
            .9b919b8bbbb868.
            .14191444444e868
            .b4bbb444444e88.
            ..f11d11d11f.8.8
            ..fb1d11d11f....
            ..f11d11d11f....
            ..f11d11d11f....
            ..ff114411ff....
            ..fcffffffcf....
            ..fccccccccf....
            ...fccccccf.....
            ....ffffff......
            `, SpriteKind.C2)
        tiles.placeOnRandomTile(sa1, assets.tile`myTile25`)
        sa1.vy = 9000
        pause(500)
        game.showLongText("I- I can't even put it into words I'm... Thanks.", DialogLayout.Top)
        game.showLongText("Thanks for rescuing me. I am fully aware that every single sentient being in this town must despise me, I would too. But I do have an explanation for my actions: I was trying to form a recipe to turn expired and moldy food to edible and healthy, so we would NOT have to waste any sorts of food. However, things went south and... All that happened. I hope you and the others can forgive me, I understand if not, but I will get to spreading the antidote for the corrupted aliments as soon as possible, and go back to my journey agaisnt food waste, which we all know is VERY inadequate. Once more, I am extremely grateful for you, thank you.", DialogLayout.Top)
        tiles.setCurrentTilemap(tilemap`level7`)
        sprites.destroyAllSpritesOfKind(SpriteKind.Player)
        sprites.destroyAllSpritesOfKind(SpriteKind.Cientista)
        sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
        sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
        sprites.destroyAllSpritesOfKind(SpriteKind.Food)
        sprites.destroyAllSpritesOfKind(SpriteKind.comida)
        sprites.destroyAllSpritesOfKind(SpriteKind.C2)
        game.showLongText("After some years the city is reconstructed, the scientist is still working on a new recipe and now you are just a random donut seller", DialogLayout.Center)
        game.showLongText("Game made by: Carolina Serra and Gonçalo Miranda", DialogLayout.Center)
        pause(200)
        game.gameOver(true)
        game.setGameOverMessage(true, "Bad ending, Need more coins")
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile21`, function (sprite, location) {
    music.stopAllSounds()
    music.setVolume(30)
    music.play(music.createSong(hex`0096000408020901001c000f05001202c102c201000405002800000064002800031400060200040d0018001c00010f28002c00020d0f02001c000c960064006d019001000478002c010000640032000000000a0600050e0008000c00020c1838003c00020c1803001c0001dc00690000045e01000400000000000000000000056400010400030a000000400005081114182404001c00100500640000041e000004000000000000000000000000000a040004180000000400011610001400011620002400011630003400011605001c000f0a006400f4010a0000040000000000000000000000000000000002060000004000010606001c00010a006400f4016400000400000000000000000000000000000000020c000c001400012924002c00012907001c00020a006400f4016400000400000000000000000000000000000000030d0014001800010f3400380002060c08001c000e050046006603320000040a002d0000006400140001320002010002060000004000010509010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8001c0010001100060001020304052000210006000102030405380039000117`), music.PlaybackMode.LoopingInBackground)
    tiles.setCurrentTilemap(tilemap`level6`)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, img`
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccc
        1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccc
        cccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        `)
    game.showLongText("As you're approaching the cursed scientist's lab, you smell suffering, condemnation and doom all together, and the sight you see is not too different.", DialogLayout.Center)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.NPC)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    info.setLife(3)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 12))
    for (let value of tiles.getTilesByType(assets.tile`myTile5`)) {
        mySprite2 = sprites.create(img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `, SpriteKind.Food)
        animation.runImageAnimation(
        mySprite2,
        [img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 4 4 4 5 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 4 4 5 5 5 5 5 5 5 1 f . . 
            . . . f f 5 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 5 5 5 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 1 5 f . . 
            . . . f f 1 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 5 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 5 5 f . . 
            . . . f f 1 1 1 1 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 1 1 5 5 5 5 5 5 5 4 f . . 
            . . . f f 1 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 5 4 5 4 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 5 5 5 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 5 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 5 4 5 5 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 1 4 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 1 5 f f . . 
            . f 1 1 5 5 1 4 1 1 5 5 5 5 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 1 f 4 4 f 1 1 f f . . 
            . f 5 5 5 5 1 4 1 1 5 5 1 1 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `],
        100,
        true
        )
        tiles.placeOnTile(mySprite2, value)
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    aa = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    aa,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(aa, assets.tile`myTile6`)
    a4 = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a4,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a4, assets.tile`myTile8`)
    a22 = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a22,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a22, assets.tile`myTile7`)
    _45 = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    _45,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(_45, assets.tile`myTile9`)
    sa2 = sprites.create(assets.image`scitensit`, SpriteKind.Cientista)
    tiles.placeOnRandomTile(sa2, assets.tile`myTile24`)
    for (let value of tiles.getTilesByType(assets.tile`myTile6`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile7`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile9`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile24`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile16`, function (sprite, location) {
    music.stopAllSounds()
    music.setVolume(30)
    music.play(music.createSong(hex`0078000408030504001c00100500640000041e000004000000000000000000000000000a04000420000000040003080c0f2000240003080c0f4000440003080c0f58005c0003080c0f06001c00010a006400f401640000040000000000000000000000000000000002180000002000031d202420004000032024274000600003191d2007001c00020a006400f401640000040000000000000000000000000000000003120008001800011d28003800011d48005800011d08001c000e050046006603320000040a002d0000006400140001320002010002360000000400012408000c00012418002000011920002400012428002c00012438004000011940004400012448004c00012458006000011909010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c80036000000010001081800190001081c001d0001082000210001083800390001083c003d0001084000410001085800590001085c005d000108`), music.PlaybackMode.LoopingInBackground)
    tiles.setCurrentTilemap(tilemap`level5`)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, img`
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        bbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        bbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        bbbbbbbbbbbbbbbbcccccbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbb444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbb4444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444bbbbbbbbbbbbbbbbb
        4444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb44444444444444444444444444444
        44444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444444444444444444444444
        444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444444444444444444444444444
        444444444444444444444444444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb44444444444444444444444444444444444444
        444444444444444444444444444444444444444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbb44444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        `)
    game.showLongText("People arround you are starting to become more mad about the scientist and his creations but nobody is sure about what is true or not", DialogLayout.Center)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    info.setLife(3)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 7))
    for (let value of tiles.getTilesByType(assets.tile`myTile5`)) {
        mySprite2 = sprites.create(img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `, SpriteKind.Food)
        animation.runImageAnimation(
        mySprite2,
        [img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 4 4 4 5 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 4 4 5 5 5 5 5 5 5 1 f . . 
            . . . f f 5 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 5 5 5 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 1 5 f . . 
            . . . f f 1 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 5 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 5 5 f . . 
            . . . f f 1 1 1 1 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 1 1 5 5 5 5 5 5 5 4 f . . 
            . . . f f 1 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 5 4 5 4 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 5 5 5 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 5 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 5 4 5 5 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 1 4 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 1 5 f f . . 
            . f 1 1 5 5 1 4 1 1 5 5 5 5 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 1 f 4 4 f 1 1 f f . . 
            . f 5 5 5 5 1 4 1 1 5 5 1 1 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `],
        100,
        true
        )
        tiles.placeOnTile(mySprite2, value)
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    zz = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    zz,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(zz, assets.tile`myTile6`)
    a1 = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a1,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a1, assets.tile`myTile8`)
    a2 = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a2,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a2, assets.tile`myTile7`)
    a3 = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a3,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a3, assets.tile`myTile9`)
    BOLO = sprites.create(img`
        ................
        ................
        ................
        ........ff......
        ....fffff4ff....
        ...f44444444f...
        ..f4445444444f..
        .f44445444455f..
        .f445554444455f.
        f5555444444445f.
        .f444444444445f.
        ..feef1e4ee445f.
        ..feef1eeee55f..
        ..feeeeeee55f...
        ...f7777777f....
        ...f77eee77f....
        ...f77eee77f....
        ...f77eee77f....
        ...f7777777f....
        ...fffffffff....
        ....fffffff.....
        .....fffff......
        `, SpriteKind.NPC)
    tiles.placeOnRandomTile(BOLO, assets.tile`myTile24`)
    for (let value of tiles.getTilesByType(assets.tile`myTile6`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile7`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile9`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile24`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vy < 0 || mySprite.vy > 0) {
        animation.runImageAnimation(
        mySprite,
        [img`
            .........ffff...
            ..ffff..f1111f..
            .f1111ff111111f.
            f111111f111d111f
            f111d11f111d111f
            f1111d11111d111f
            f1111d11111d11f.
            .f1111d1111dddf.
            .fddddddddd111f.
            .f1111111111eeef
            .fffeee44eeeeef.
            ..fee4499df44f..
            ..fee44991f44f..
            ...fee4994444f..
            ....f1199111f...
            ....f1166111f...
            ....f1111111f...
            ....f1111111f...
            ....fffffff1f...
            ....fffffff1f...
            .....fffffff....
            ......fffff.....
            `],
        100,
        false
        )
        characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.Moving, Predicate.FacingRight))
    } else {
        animation.runImageAnimation(
        mySprite,
        [img`
            .........ffff...
            ..ffff..f1111f..
            .f1111ff111111f.
            f111111f111d111f
            f111d11f111d111f
            f1111d11111d111f
            f1111d11111d11f.
            .f1111d1111dddf.
            .fddddddddd111f.
            .f1111111111eeef
            .fffeeeeeeeeeef.
            ..fee44e4df44f..
            ..fee44441f44f..
            ...fee4444444f..
            ....f1199111f...
            ....f1199911f...
            ....f1119911f...
            ....f1111441f...
            ....fffffff1f...
            ....fffffff1f...
            .....fffffff....
            ......fffff.....
            `,img`
            .........ffff...
            ..ffff..f1111f..
            .f1111ff111111f.
            f111111f111d111f
            f111d11f111d111f
            f1111d11111d111f
            f1111d11111d11f.
            .f1111d1111dddf.
            .fddddddddd111f.
            .f1111111111eeef
            .fffeeeeeeeeeef.
            ..fee44e4df44f..
            ..fee44441f44f..
            ...fee4444444f..
            ....f1199111f...
            ....f1199111f...
            ....f1199111f...
            ....f1144111f...
            ....fffffff1f...
            ....fffffff1f...
            .....fffffff....
            .....ff...ff....
            `,img`
            .........ffff...
            ..ffff..f1111f..
            .f1111ff111111f.
            f111111f111d111f
            f111d11f111d111f
            f1111d11111d111f
            f1111d11111d11f.
            .f1111d1111dddf.
            .fddddddddd111f.
            .f1111111111eeef
            .fffeeeeeeeeeef.
            ..fee44e4df44f..
            ..fee44441f44f..
            ...fee4444444f..
            ....f1199111f...
            ....f1999111f...
            ....f1991111f...
            ....f4411111f...
            ....fffffff1f...
            ....fffffff1f...
            .....fffffff....
            ......fffff.....
            `,img`
            .........ffff...
            ..ffff..f1111f..
            .f1111ff111111f.
            f111111f111d111f
            f111d11f111d111f
            f1111d11111d111f
            f1111d11111d11f.
            .f1111d1111dddf.
            .fddddddddd111f.
            .f1111111111eeef
            .fffeeeeeeeeeef.
            ..fee44e44444f..
            ..fee4444ff44f..
            ...fee4444444f..
            ....f1199111f...
            ....f1199111f...
            ....f1199111f...
            ....f1144111f...
            ....fffffff1f...
            ....fffffff1f...
            .....fffffff....
            .....ff...ff....
            `],
        200,
        true
        )
        characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.MovingRight, Predicate.FacingRight))
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile17`, function (sprite, location) {
    music.stopAllSounds()
    music.setVolume(30)
    music.play(music.createSong(hex`0078000408030504001c00100500640000041e000004000000000000000000000000000a04000420000000040003080c0f2000240003080c0f4000440003080c0f58005c0003080c0f06001c00010a006400f401640000040000000000000000000000000000000002180000002000031d202420004000032024274000600003191d2007001c00020a006400f401640000040000000000000000000000000000000003120008001800011d28003800011d48005800011d08001c000e050046006603320000040a002d0000006400140001320002010002360000000400012408000c00012418002000011920002400012428002c00012438004000011940004400012448004c00012458006000011909010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c80036000000010001081800190001081c001d0001082000210001083800390001083c003d0001084000410001085800590001085c005d000108`), music.PlaybackMode.LoopingInBackground)
    tiles.setCurrentTilemap(tilemap`level5`)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, img`
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        bbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        bbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        bbbbbbbbbbbbbbbbcccccbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbb444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbb4444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444bbbbbbbbbbbbbbbbb
        4444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb44444444444444444444444444444
        44444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444444444444444444444444
        444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444444444444444444444444444
        444444444444444444444444444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb44444444444444444444444444444444444444
        444444444444444444444444444444444444444444444444444444444444444444444444444444bbbbbbbbbbbbbbbbbbbbbbbbbb44444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
        `)
    game.showLongText("People arround you are starting to become more mad about the scientist and his creations but nobody is sure about what is true or not", DialogLayout.Center)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    info.setLife(3)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 7))
    for (let value of tiles.getTilesByType(assets.tile`myTile5`)) {
        mySprite2 = sprites.create(img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `, SpriteKind.Food)
        animation.runImageAnimation(
        mySprite2,
        [img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 4 4 4 5 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 4 4 5 5 5 5 5 5 5 1 f . . 
            . . . f f 5 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 5 5 5 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 1 5 f . . 
            . . . f f 1 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 5 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 5 5 f . . 
            . . . f f 1 1 1 1 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 1 1 5 5 5 5 5 5 5 4 f . . 
            . . . f f 1 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 5 4 5 4 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 5 5 5 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 5 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 5 4 5 5 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 1 4 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 1 5 f f . . 
            . f 1 1 5 5 1 4 1 1 5 5 5 5 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 1 f 4 4 f 1 1 f f . . 
            . f 5 5 5 5 1 4 1 1 5 5 1 1 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `],
        100,
        true
        )
        tiles.placeOnTile(mySprite2, value)
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    zz = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    zz,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(zz, assets.tile`myTile6`)
    a1 = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a1,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a1, assets.tile`myTile8`)
    a2 = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a2,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a2, assets.tile`myTile7`)
    a3 = sprites.create(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a3,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a3, assets.tile`myTile9`)
    BOLO = sprites.create(img`
        ................
        ................
        ................
        ........ff......
        ....fffff4ff....
        ...f44444444f...
        ..f4445444444f..
        .f44445444455f..
        .f445554444455f.
        f5555444444445f.
        .f444444444445f.
        ..feef1e4ee445f.
        ..feef1eeee55f..
        ..feeeeeee55f...
        ...f7777777f....
        ...f77eee77f....
        ...f77eee77f....
        ...f77eee77f....
        ...f7777777f....
        ...fffffffff....
        ....fffffff.....
        .....fffff......
        `, SpriteKind.NPC)
    tiles.placeOnRandomTile(BOLO, assets.tile`myTile24`)
    for (let value of tiles.getTilesByType(assets.tile`myTile6`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile7`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile9`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile24`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.vy += 175
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile2`, function (sprite, location) {
    music.stopAllSounds()
    music.setVolume(30)
    music.play(music.createSong(hex`0078000408020801001c000f05001202c102c20100040500280000006400280003140006020004130000000400021b1d04000800012738003c00012002001c000c960064006d019001000478002c010000640032000000000a060005120014001800012a24002800012a34003800012a03001c0001dc00690000045e01000400000000000000000000056400010400032a0004000800012510001400011b14001800011d20002400011b24002800011d30003400011b34003800011d05001c000f0a006400f4010a0000040000000000000000000000000000000002060020002400011906001c00010a006400f4016400000400000000000000000000000000000000021b000c001000021e251c002000021d242c003000021d243c004000012407001c00020a006400f40164000004000000000000000000000000000000000307000800400002192008001c000e050046006603320000040a002d0000006400140001320002010002060030004000011909010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8002f00000001000604050708090a10001100070305060708090a20002100070305060708090a30003100070305060708090a`), music.PlaybackMode.LoopingInBackground)
    game.showLongText("While you explored, you hear rumors, rumors that tell you shops from the neighbourhood were shattered into mere pieces, you knew that of course ", DialogLayout.Center)
    game.showLongText("what you didn't know, was that a scientist was behind all of this, creating the food creatures and such.", DialogLayout.Center)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    info.setLife(3)
    tiles.setCurrentTilemap(tilemap`level4`)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 6))
    for (let value of tiles.getTilesByType(assets.tile`myTile5`)) {
        mySprite2 = sprites.create(img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `, SpriteKind.Food)
        animation.runImageAnimation(
        mySprite2,
        [img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 4 4 4 5 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 4 4 5 5 5 5 5 5 5 1 f . . 
            . . . f f 5 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 5 5 5 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 1 5 f . . 
            . . . f f 1 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 5 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 5 5 f . . 
            . . . f f 1 1 1 1 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 1 1 5 5 5 5 5 5 5 4 f . . 
            . . . f f 1 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 5 4 5 4 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 5 5 5 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 5 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 5 4 5 5 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 1 4 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 1 5 f f . . 
            . f 1 1 5 5 1 4 1 1 5 5 5 5 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 1 f 4 4 f 1 1 f f . . 
            . f 5 5 5 5 1 4 1 1 5 5 1 1 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `],
        100,
        true
        )
        tiles.placeOnTile(mySprite2, value)
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    _0 = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    _0,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(_0, assets.tile`myTile6`)
    z = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    z,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(z, assets.tile`myTile8`)
    f = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    f,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(f, assets.tile`myTile7`)
    r = sprites.create(img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    r,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(r, assets.tile`myTile9`)
    for (let value of tiles.getTilesByType(assets.tile`myTile6`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile7`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile9`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    music.setVolume(255)
    music.play(music.createSoundEffect(WaveShape.Square, 5000, 1710, 255, 0, 150, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    sprites.destroy(otherSprite, effects.rings, 100)
    info.changeScoreBy(1)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    music.setVolume(255)
    music.play(music.createSoundEffect(WaveShape.Noise, 2607, 1, 255, 0, 200, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    sprites.destroy(sprite, effects.disintegrate, 200)
    sprites.destroy(otherSprite, effects.ashes, 200)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile23`, function (sprite, location) {
    music.stopAllSounds()
    music.setVolume(30)
    music.play(music.createSong(hex`0096000408020901001c000f05001202c102c201000405002800000064002800031400060200040d0018001c00010f28002c00020d0f02001c000c960064006d019001000478002c010000640032000000000a0600050e0008000c00020c1838003c00020c1803001c0001dc00690000045e01000400000000000000000000056400010400030a000000400005081114182404001c00100500640000041e000004000000000000000000000000000a040004180000000400011610001400011620002400011630003400011605001c000f0a006400f4010a0000040000000000000000000000000000000002060000004000010606001c00010a006400f4016400000400000000000000000000000000000000020c000c001400012924002c00012907001c00020a006400f4016400000400000000000000000000000000000000030d0014001800010f3400380002060c08001c000e050046006603320000040a002d0000006400140001320002010002060000004000010509010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8001c0010001100060001020304052000210006000102030405380039000117`), music.PlaybackMode.LoopingInBackground)
    tiles.setCurrentTilemap(tilemap`level6`)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, img`
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccc
        1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccc
        cccccccccccccccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccc1ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1cccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        `)
    game.showLongText("As you're approaching the cursed scientist's lab, you smell suffering, condemnation and doom all together, and the sight you see is not too different.", DialogLayout.Center)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.NPC)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    info.setLife(3)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 12))
    for (let value of tiles.getTilesByType(assets.tile`myTile5`)) {
        mySprite2 = sprites.create(img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `, SpriteKind.Food)
        animation.runImageAnimation(
        mySprite2,
        [img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 1 1 f f . . 
            . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 5 4 5 5 5 5 1 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 4 4 5 5 5 5 5 5 5 5 f . . 
            . . . f f 4 4 4 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 5 5 f f . . 
            . f 4 4 5 5 4 4 4 5 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 4 4 5 5 5 5 5 5 5 1 f . . 
            . . . f f 5 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 5 5 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 5 5 5 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
            . . f 5 5 5 5 5 5 5 5 1 1 f . . 
            . . . f f 5 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 4 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 1 5 f . . 
            . . . f f 1 1 1 1 1 1 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 4 4 f 4 4 f 4 4 f f . . 
            . f 5 4 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 1 1 5 5 5 5 5 5 5 5 f . . 
            . . . f f 1 1 1 1 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 4 4 4 4 5 5 4 4 f . 
            . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 1 1 5 5 5 5 5 5 5 4 f . . 
            . . . f f 1 5 5 5 5 5 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 5 f 4 4 f 4 4 f f . . 
            . f 5 5 5 5 5 4 5 4 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 5 5 5 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 5 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 5 4 5 5 5 5 4 4 f . 
            . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 5 5 5 5 5 5 5 5 4 4 f . . 
            . . . f f 5 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 5 5 f f . . 
            . f 1 1 5 5 1 4 5 5 5 5 5 5 f . 
            . f 1 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
            f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 1 1 f 4 4 f 1 5 f f . . 
            . f 1 1 5 5 1 4 1 1 5 5 5 5 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 4 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `,img`
            . . . . . . 4 4 4 . . . . . . . 
            . . . . f f . 4 4 . f f . . . . 
            . . f f 5 1 f 4 4 f 1 1 f f . . 
            . f 5 5 5 5 1 4 1 1 5 5 1 1 f . 
            . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
            f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
            f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
            . . f 4 4 5 5 5 5 5 5 4 4 f . . 
            . . . f f 4 4 4 4 4 4 f f . . . 
            . . . . . f f f f f f . . . . . 
            `],
        100,
        true
        )
        tiles.placeOnTile(mySprite2, value)
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    aa = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    aa,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(aa, assets.tile`myTile6`)
    a4 = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a4,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a4, assets.tile`myTile8`)
    a22 = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    a22,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(a22, assets.tile`myTile7`)
    _45 = sprites.create(img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    _45,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    100,
    true
    )
    tiles.placeOnRandomTile(_45, assets.tile`myTile9`)
    sa2 = sprites.create(assets.image`scitensit`, SpriteKind.Cientista)
    tiles.placeOnRandomTile(sa2, assets.tile`myTile24`)
    for (let value of tiles.getTilesByType(assets.tile`myTile6`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile7`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile9`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`myTile24`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 1000)
    music.setVolume(255)
    music.play(music.createSoundEffect(WaveShape.Square, 200, 1, 255, 0, 250, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    if (controller.left.isPressed()) {
        animation.runImageAnimation(
        mySprite,
        [img`
            ...ffff.........
            ..f1111f..ffff..
            .f111111ff1111f.
            f111d111f111111f
            f111d111f11d111f
            f111d11111d1111f
            .f11d11111d1111f
            .fddd1111d1111f.
            .f111dddddddddf.
            feee1111111111f.
            .feeeeeeeeeefff.
            ..f44fd4e44eef..
            ..f44f14444eef..
            ..f4444444eef...
            ...f1119911f....
            ...f1119911f....
            ...f1119911f....
            ...f1114411f....
            ...f1fffffff....
            ...f1fffffff....
            ....fffffff.....
            .....fffff......
            `,img`
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ..f44fd4e44eef..
            ..f44f14444eef..
            ..f4444444eef...
            ...f1119911f....
            ...f1119911f....
            ...f1119911f....
            ...f1114411f....
            ...f1fffffff....
            ...f1fffffff....
            ....fffffff.....
            .....fffff......
            `,img`
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            .....fffff......
            `,img`
            ...ffff.........
            ..f1111f..ffff..
            .f111111ff1111f.
            f111d111f111111f
            f111d111f11d111f
            f111d11111d1111f
            .f11d11111d1111f
            .fddd1111d1111f.
            .f111dddddddddf.
            feee1111111111f.
            .feeeeeeeeeefff.
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            .....fffff......
            `,img`
            ...ffff.........
            ..f1111f..ffff..
            .f111111ff1111f.
            f111d111f111111f
            f111d111f11d111f
            f111d11111d1111f
            .f11d11111d1111f
            .fddd1111d1111f.
            .f111dddddddddf.
            feee1111111111f.
            .feeeeeeeeeefff.
            ..f44fd4e44eef..
            ..f44f14444eef..
            ..f4444444eef...
            ...f1119911f....
            ...f1119911f....
            ...f1119911f....
            ...f1114411f....
            ...f1fffffff....
            ...f1fffffff....
            ....fffffff.....
            .....fffff......
            `,img`
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ..f44fd4e44eef..
            ..f44f14444eef..
            ..f4444444eef...
            ...f1119911f....
            ...f1119911f....
            ...f1119911f....
            ...f1114411f....
            ...f1fffffff....
            ...f1fffffff....
            ....fffffff.....
            .....fffff......
            `,img`
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            .....fffff......
            `,img`
            ...ffff.........
            ..f1111f..ffff..
            .f111111ff1111f.
            f111d111f111111f
            f111d111f11d111f
            f111d11111d1111f
            .f11d11111d1111f
            .fddd1111d1111f.
            .f111dddddddddf.
            feee1111111111f.
            .feeeeeeeeeefff.
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            .....fffff......
            `,img`
            ...ffff.........
            ..f1111f..ffff..
            .f111111ff1111f.
            f111d111f111111f
            f111d111f11d111f
            f111d11111d1111f
            .f11d11111d1111f
            .fddd1111d1111f.
            .f111dddddddddf.
            feee1111111111f.
            .feeeeeeeeeefff.
            ..f44fd4e44eef..
            ..f44f14444eef..
            ..f4444444eef...
            ...f1119911f....
            ...f1119911f....
            ...f1119911f....
            ...f1114411f....
            ...f1fffffff....
            ...f1fffffff....
            ....fffffff.....
            .....fffff......
            `],
        200,
        false
        )
        pause(1000)
    } else {
        animation.runImageAnimation(
        mySprite,
        [img`
            .........ffff...
            ..ffff..f1111f..
            .f1111ff111111f.
            f111111f111d111f
            f111d11f111d111f
            f1111d11111d111f
            f1111d11111d11f.
            .f1111d1111dddf.
            .fddddddddd111f.
            .f1111111111eeef
            .fffeeeeeeeeeef.
            ..fee44e4df44f..
            ..fee44441f44f..
            ...fee4444444f..
            ....f1199111f...
            ....f1199111f...
            ....f1199111f...
            ....f1144111f...
            ....fffffff1f...
            ....fffffff1f...
            .....fffffff....
            ......fffff.....
            `,img`
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ..fee44e4df44f..
            ..fee44441f44f..
            ...fee4444444f..
            ....f1199111f...
            ....f1199111f...
            ....f1199111f...
            ....f1144111f...
            ....fffffff1f...
            ....fffffff1f...
            .....fffffff....
            ......fffff.....
            `,img`
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ......fffff.....
            `,img`
            .........ffff...
            ..ffff..f1111f..
            .f1111ff111111f.
            f111111f111d111f
            f111d11f111d111f
            f1111d11111d111f
            f1111d11111d11f.
            .f1111d1111dddf.
            .fddddddddd111f.
            .f1111111111eeef
            .fffeeeeeeeeeef.
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ......fffff.....
            `,img`
            .........ffff...
            ..ffff..f1111f..
            .f1111ff111111f.
            f111111f111d111f
            f111d11f111d111f
            f1111d11111d111f
            f1111d11111d11f.
            .f1111d1111dddf.
            .fddddddddd111f.
            .f1111111111eeef
            .fffeeeeeeeeeef.
            ..fee44e4df44f..
            ..fee44441f44f..
            ...fee4444444f..
            ....f1199111f...
            ....f1199111f...
            ....f1199111f...
            ....f1144111f...
            ....fffffff1f...
            ....fffffff1f...
            .....fffffff....
            ......fffff.....
            `,img`
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ..fee44e4df44f..
            ..fee44441f44f..
            ...fee4444444f..
            ....f1199111f...
            ....f1199111f...
            ....f1199111f...
            ....f1144111f...
            ....fffffff1f...
            ....fffffff1f...
            .....fffffff....
            ......fffff.....
            `,img`
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ......fffff.....
            `,img`
            .........ffff...
            ..ffff..f1111f..
            .f1111ff111111f.
            f111111f111d111f
            f111d11f111d111f
            f1111d11111d111f
            f1111d11111d11f.
            .f1111d1111dddf.
            .fddddddddd111f.
            .f1111111111eeef
            .fffeeeeeeeeeef.
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ................
            ......fffff.....
            `,img`
            .........ffff...
            ..ffff..f1111f..
            .f1111ff111111f.
            f111111f111d111f
            f111d11f111d111f
            f1111d11111d111f
            f1111d11111d11f.
            .f1111d1111dddf.
            .fddddddddd111f.
            .f1111111111eeef
            .fffeeeeeeeeeef.
            ..fee44e4df44f..
            ..fee44441f44f..
            ...fee4444444f..
            ....f1199111f...
            ....f1199111f...
            ....f1199111f...
            ....f1144111f...
            ....fffffff1f...
            ....fffffff1f...
            .....fffffff....
            ......fffff.....
            `],
        200,
        false
        )
        pause(1000)
    }
})
let sa2: Sprite = null
let BOLO: Sprite = null
let projectile: Sprite = null
let sa1: Sprite = null
let aa: Sprite = null
let a4: Sprite = null
let a22: Sprite = null
let a3: Sprite = null
let a2: Sprite = null
let a1: Sprite = null
let zz: Sprite = null
let r: Sprite = null
let f: Sprite = null
let z: Sprite = null
let mySprite2: Sprite = null
let mySprite: Sprite = null
let _45: Sprite = null
let _0: Sprite = null
game.splash("While you were working", "in the Donut shop")
game.splash("you heard a noise", "and went outside.")
game.splash("However, ", "everything was destroyed,")
game.splash("with piles of rumbble", "filling your sights.")
scene.setBackgroundColor(9)
mySprite = sprites.create(img`
    .........ffff...
    ..ffff..f1111f..
    .f1111ff111111f.
    f111111f111d111f
    f111d11f111d111f
    f1111d11111d111f
    f1111d11111d11f.
    .f1111d1111dddf.
    .fddddddddd111f.
    .f1111111111eeef
    .fffeeeeeeeeeef.
    ..fee44e4df44f..
    ..fee44441f44f..
    ...fee4444444f..
    ....f1199111f...
    ....f1199111f...
    ....f1199111f...
    ....f1144111f...
    ....fffffff1f...
    ....fffffff1f...
    .....fffffff....
    ......fffff.....
    `, SpriteKind.Player)
mySprite.setPosition(10, 100)
controller.moveSprite(mySprite, 100, 0)
tiles.setCurrentTilemap(tilemap`level3`)
mySprite.ay = 300
scene.cameraFollowSprite(mySprite)
music.setVolume(30)
music.play(music.createSong(hex`0078000408020800001c00010a006400f401640000040000000000000000000000000005000004300000000400011d08000c0001200c001000012010001c0001241c003000012030003400012034003800012038004000012401001c000f05001202c102c201000405002800000064002800031400060200040c0000000400011928002c00012004001c00100500640000041e000004000000000000000000000000000a040004060010001400011d05001c000f0a006400f4010a00000400000000000000000000000000000000020c0008000c00012730003400012706001c00010a006400f40164000004000000000000000000000000000000000206001c002400012707001c00020a006400f401640000040000000000000000000000000000000003060020002800011d08001c000e050046006603320000040a002d0000006400140001320002010002060038004000011d09010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8001900000001000604050607090b0800090002060a1000110002080a`), music.PlaybackMode.LoopingInBackground)
scroller.setLayerImage(scroller.BackgroundLayer.Layer0, img`
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999dddd11199999999999999999999999999999999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999dddd111119999999999999999999999999999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999ddddd111111999999999999999999999999999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999ddd11111111199999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999dddddd111111111199999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999ddddd1111111111119999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999dddd11111111111119999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999ddd111111111111119999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999ddd111111111111119999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999ddd111111111111111999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999ddd111111111111111999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999dddd11111111111111999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999dddd11111111111111199999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999dddd11111111111111111999999999999999999999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999ddddd111111111111111199999999999999999999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999ddddd111111111111111119999999999999999999999999999999999999999111111199999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999dddd1111111111111119999999999999999999999999999999999999991111111111111199999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999dddd1111991111111199999999999999999999999999999999999999111111111111111111999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999dddd1111199911111199999999999999999999999999999999999991111111111111111111111111199999999
    99999999999999999999999999999999999999999999999999999999999999999999999dddd1111119999999999999999999999999999999999999991111111111111111111111111111111119999999
    9999999999999999999999999ddd9999999999999999999999999999999999999999999dddddd11111999999999999999999999999999999999999911111111111111111111111111111111119999999
    99999999999999999999999dddddd999999999999999999999999999999999999999999dddddd11111999999999999999999999999999999999911111111111111111111111111111111111119999999
    999999999999999999999ddddddd1119999999999999999999999999999999999999999ddddddddd11999999999999999999999999999999991111111111111111111111111111111111111119999999
    99999999999999999999dddddd111111999999999999999999999999999999999999999999dddddddd999999999999999999999999999999111111111111111111111111111111111111111119999999
    9999999999999999999ddddd111111111111111111111199999999999999999999999999999ddddddd9999999999999999999999999999dd111111111111111111111111111111111111111119999999
    9999999999999999999dddd1111111111111111111111199999999999999999999999999999999dddd9999999999999999999999999999ddd11111111111111111111111111111111111111119999999
    9999999999999999999dddd111111111111111111111119999999999999999999999999999999999999999999999999999999999999999ddd11111111111111111111111111111111111111119999999
    9999999999999999999dddd111111111111111111111119999999999999999999999999999999999999999999999999999999999999999ddd11111111111111111111111111111111111111119999999
    9999999999999999999dddd111111111111111111111119999999999999999999999999999999999999999999999999999999999999999ddd11111111111111111111111111111111111111119999999
    9999999999999999999dddd111111111111111111111199999999999999999999999999999999999999999999999999999999999999999dddd1111111111111111111111111111111111111119999999
    9999999999999999999dddd111111111111111111111999999999999999999999999999999999999999999999999999999999999999999dddd1111111111111111111111111111111111111199999999
    9999999999999999999dddd1111111111111111119999999999999999999999999999999999999999999999999999999999999999999999dddd111111111111111111111111111111111111d99999999
    9999999999999999999ddddd111111111111111119999999999999999999999999999999999999999999999999999999999999999999999ddddd11111111111111111111111111111dddddd999999999
    9999999999999999999ddddd1111111111111111111119999999999999999999999999999999999999999999999999999999999999999999dddd11111111111111111111111111ddddddddd999999999
    99999999999999999999dddddddd111111111111111111999999999999999999999999999999999999999999999999999999999999999999dddd111111111111111111111111ddddddddddd999999999
    99999999999999999999999ddddd11111111111111111d9999999999999999999999999999999999999999999999999999999999999999999ddd1111111111111111111111dddddddddd999999999999
    999999999999999999999999dddd1111111111111111dd9999999999999999999999999999999999999999999999999999999999999999999dddd111111111111111111dddddddddd999999999999999
    9999999999999999999999999ddddd1111111111111ddd9999999999999999999999999999999999999999999999999999999999999999999ddddddddddddddddddddddddddddddd9999999999999999
    9999999999999999999999999ddddddd1111111111dddd9999999999999999999999999999999999999999999999999999999999999999999dddddddddddddddddddddddddddd9999999999999999999
    99999999999999999999999999dddddddddddddddddddd99999999999999999999999999999999999999999999999999999999999999999999dddddddddddddddddddddddd9999999999999999999999
    999999999999999999999999999ddddddddddddddddddd999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999dddddddddddddddd9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999dddddddddddd99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999dddd9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999991199999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999ddd19919999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999111111111111119999999999999999999999999999999999999999999999999d11111111199999999999999999999999999999999999999999999999999
    9999999999999999999999999999911111111111111111111111999999999999999999999999999999999999999999999ddddd1111111119999999999999999999999999999999999999999999999999
    999999999999999999999999111111111111111111111111111199999999999999999999999999999999999999999999999999d111111119999999999999999999999999999999999999999999999999
    9999999999999999999999111111111111111111111111111111999999999999999999999999999999999999999999999999999d111111d9999999999999999999999999999999999999999999999999
    99999999999999999911111111111111111111111111111111111999999999999999999999999999999999999999999999999999d1111dd9999999999999999999999999999999999999999999999999
    99999999999999991111111111111111111111111111111111111199999999999999999999999999999999999999999999999999ddddd999999999999999999999999999999999999999999999999999
    9999999999999111111111111111111111111111111111111111119999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    99999999999d1111111111111111111111111111111111111111111999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    999999999dd11111111111111111111111111111111111111111111199999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999ddd111111111111111111111111111111111111111111111199999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    9999999ddd111111111111111111111111111111111111111111111119999999999999999999999999999999999999999999999999999999999999999999999999999999999911199999999111999999
    99999ddddd11111111111111111111111111111111111111111111111199999999999999999999999999999999999999999999999999999999999999999999999ddd1111199911119999991111999999
    999dddddd111111111111111111111111111111111111111111111111199999999999999999999999999999999999999999999999999999999999999999999dddd111111119991111999911119999999
    99dddddd111111111111111111111111111111111111111111111111111999999999999999999999999999999999999999999999999999999999999999999dddd1111111119999111199111199999999
    99dddddd111111111111111111111111111111111111111111111111111119999999999999999999999999999999999999999999999999999999999999999dddddd11111119999911111111999999999
    99ddddd1111111111111111111111111111111111111111111111111111111199999999999999999999999999999999999999999999999999999999999999dddddd11111111111111111111999999999
    99ddddd11111111111111111111111111111111111111111111111111111111119999999999999999999999999999999999999999999999999999999999999ddddd11111111111111111111999999999
    999dddd11111111111111111111ddddddddd11111111111111111111111111111111999999999999999999999999999999999999999999999999999999999999ddd11111111111111111111199999999
    999dddddddd111111111111dddddddddddddd1111111111111111111111111111111111999999999999999999999999999999999999999999999999999999999ddd11111111111111111111119999999
    9999ddddddddddddddddddddddddddddddddddd11111111111111111111111111111111119999999999999999999999999999999999999999999999999999999ddd111111111111111111111d9999999
    9999dddddddddddddddddddddddddd999dddddddd111111111111111111111111111111119999999999999999999999999999999999999999999999999999999ddd1111111111111111111ddd9999999
    99999999dddddddddddddddddd999999999ddddddd11111111111111111111111111111119999999999999999999999999999999999999999999999999999999dddd1111111111111111ddddd9999999
    99999999999999999dddddd99999999999999ddddd11111111111111111111111111111111999999999999999999999999999999999999999999999999999999ddddd1111111111111ddddddd9999999
    99999999999999999999999999999999999999dddd11111111111111111111111111111111999999999999999999999999999999999999999999999999999999dddddd1111111111ddddddddd9999999
    999999999999999999999999999999999999999dddddddddddd111111111111111111111ddd99999999999999999999999999999999999999999999999999999ddddddddddddddddddddddddd9999999
    999999999999999999999999999999999999999dddddddddddddddddddddddd111111111ddd9999999999999999999999999999999999999999999999999999999dddddddddddddddddd999999999999
    999999999999999999999999999999999999999ddddddddddddddddddddddddddd11111dddd99999999999999999999999999999999999999999999999999999999dddddddddddddddd9999999999999
    9999999999999999999d11111999999999999999ddddddddddddddddddddddddddd111ddddd9999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    999999999999999999dd111111111999999999999dddd999999999999999ddddddddddddddd9999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    999999999999999999d111111111199999999999999999999999999999999999dddddddddd99999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    999999999999999999ddd1dddddd999999999999999999999999999999999999ddddddddd999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    99999999999999999999ddd99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    999999999999999999999dd99999999999999999999999999999999999999999999999999999999999999999999999911199999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999111119999999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999111111111111999999999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999999999999999999dd111111111111119999999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999999999999999999dd111111111111111999999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999ddd111111111111111199999999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999999999999999ddddd111111111111111119999999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999ddddd1111111111111111111999999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999ddddd11111111111111111111199999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999dddd111111111111111111111199999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999dddd111111111111111111111199999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999dddd111111111111111111111199999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999dddd111111111111111111111199999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999dddd111111111111111111111199999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999dddd111111111111111111111199999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999dddd111111111111111111111119999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999ddddd11111111111111111111119999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999ddddd11111111111111111111199999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999dddddddd1111111111111111199999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999ddddd1111111111111111199999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999999999999999999dddd1111111111111111d99999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999999999ddddd1111111111111dd99999999999999999999999999999999999999999999999999999
    999999999999999999999999999999999999999999999999999999999999999999999999999999999999999ddddddd1111111111ddd99999999999999999999999999999999999999999999999999999
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999ddddddddddddddddddd99999999999999999999999999999999999999999999999999999
    99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999ddddddddddddddddd999999999999999999999999999999999999999999999999999999
    `)
scroller.scrollBackgroundWithCamera(scroller.CameraScrollMode.OnlyHorizontal, scroller.BackgroundLayer.Layer0)
info.setScore(0)
info.setLife(3)
for (let value of tiles.getTilesByType(assets.tile`myTile5`)) {
    mySprite2 = sprites.create(img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 5 5 f 4 4 f 1 1 f f . . 
        . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
        . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
        f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
        . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
        . . f 4 4 5 5 5 5 5 5 5 5 f . . 
        . . . f f 4 4 4 4 4 4 f f . . . 
        . . . . . f f f f f f . . . . . 
        `, SpriteKind.Food)
    animation.runImageAnimation(
    mySprite2,
    [img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 5 5 f 4 4 f 1 1 f f . . 
        . f 4 5 5 5 5 4 5 5 5 5 1 1 f . 
        . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
        f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
        . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
        . . f 4 4 5 5 5 5 5 5 5 5 f . . 
        . . . f f 4 4 4 4 4 4 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 4 4 f 4 4 f 5 5 f f . . 
        . f 4 4 5 5 5 4 5 5 5 5 1 1 f . 
        . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
        f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
        . f 4 5 5 5 5 5 5 5 5 5 5 5 f . 
        . . f 4 4 5 5 5 5 5 5 5 5 f . . 
        . . . f f 4 4 4 5 5 5 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 4 4 f 4 4 f 5 5 f f . . 
        . f 4 4 5 5 4 4 4 5 5 5 5 5 f . 
        . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
        f 4 5 5 5 5 5 5 5 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
        . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
        . . f 4 4 5 5 5 5 5 5 5 1 f . . 
        . . . f f 5 5 5 5 5 5 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 4 4 f 4 4 f 4 4 f f . . 
        . f 4 4 5 5 4 4 4 4 5 5 5 5 f . 
        . f 4 5 5 5 5 4 5 5 5 5 5 5 f . 
        f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 1 f 
        . f 4 5 5 5 5 5 5 5 5 5 5 1 f . 
        . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
        . . f 5 5 5 5 5 5 5 5 1 1 f . . 
        . . . f f 5 5 5 5 1 1 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 4 4 f 4 4 f 4 4 f f . . 
        . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
        . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
        f 4 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
        . f 5 5 5 5 5 5 5 5 5 5 5 1 f . 
        . . f 5 5 5 5 5 5 5 5 1 1 f . . 
        . . . f f 5 1 1 1 1 1 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 4 4 f 4 4 f 4 4 f f . . 
        . f 4 4 5 5 4 4 4 4 5 5 4 4 f . 
        . f 4 5 5 5 5 4 5 5 5 5 5 4 f . 
        f 4 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
        . f 5 5 5 5 5 5 5 5 5 5 5 5 f . 
        . . f 1 1 5 5 5 5 5 5 1 5 f . . 
        . . . f f 1 1 1 1 1 1 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 4 4 f 4 4 f 4 4 f f . . 
        . f 5 4 5 5 4 4 4 4 5 5 4 4 f . 
        . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
        f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
        . f 1 5 5 5 5 5 5 5 5 5 5 5 f . 
        . . f 1 1 5 5 5 5 5 5 5 5 f . . 
        . . . f f 1 1 1 1 5 5 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 5 5 f 4 4 f 4 4 f f . . 
        . f 5 5 5 5 4 4 4 4 5 5 4 4 f . 
        . f 5 5 5 5 5 4 5 5 5 5 5 4 f . 
        f 5 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
        . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
        . . f 1 1 5 5 5 5 5 5 5 4 f . . 
        . . . f f 1 5 5 5 5 5 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 5 5 f 4 4 f 4 4 f f . . 
        . f 5 5 5 5 5 4 5 4 5 5 4 4 f . 
        . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
        f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
        . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
        . . f 5 5 5 5 5 5 5 5 4 4 f . . 
        . . . f f 5 5 5 5 4 4 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 1 5 f 4 4 f 5 5 f f . . 
        . f 1 1 5 5 5 4 5 5 5 5 4 4 f . 
        . f 1 5 5 5 5 5 5 5 5 5 5 4 f . 
        f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
        . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
        . . f 5 5 5 5 5 5 5 5 4 4 f . . 
        . . . f f 5 4 4 4 4 4 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 1 1 f 4 4 f 5 5 f f . . 
        . f 1 1 5 5 1 4 5 5 5 5 5 5 f . 
        . f 1 5 5 5 5 1 5 5 5 5 5 5 f . 
        f 1 5 5 5 5 5 5 5 5 5 5 5 5 4 f 
        f 1 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
        . f 5 5 5 5 5 5 5 5 5 5 5 4 f . 
        . . f 4 4 5 5 5 5 5 5 4 4 f . . 
        . . . f f 4 4 4 4 4 4 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 1 1 f 4 4 f 1 5 f f . . 
        . f 1 1 5 5 1 4 1 1 5 5 5 5 f . 
        . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
        f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 4 f 
        . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
        . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
        . . f 4 4 5 5 5 5 5 5 4 4 f . . 
        . . . f f 4 4 4 4 4 4 f f . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . 4 4 4 . . . . . . . 
        . . . . f f . 4 4 . f f . . . . 
        . . f f 5 1 f 4 4 f 1 1 f f . . 
        . f 5 5 5 5 1 4 1 1 5 5 1 1 f . 
        . f 5 5 5 5 5 1 5 5 5 5 5 5 f . 
        f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f 
        f 5 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        f 4 5 5 5 5 5 f f 5 5 5 5 5 5 f 
        . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
        . f 4 5 5 5 5 5 5 5 5 5 5 4 f . 
        . . f 4 4 5 5 5 5 5 5 4 4 f . . 
        . . . f f 4 4 4 4 4 4 f f . . . 
        . . . . . f f f f f f . . . . . 
        `],
    100,
    true
    )
    tiles.placeOnTile(mySprite2, value)
    tiles.setTileAt(value, assets.tile`transparency16`)
}
let mySprite3 = sprites.create(img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . 2 . b d d d 3 3 3 3 3 3 2 a . 
    . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
    . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
    . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
    b 3 3 3 3 3 a a 3 3 3 3 e e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e e f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `, SpriteKind.Enemy)
animation.runImageAnimation(
mySprite3,
[img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . 2 . b d d d 3 3 3 3 3 3 2 a . 
    . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
    . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
    . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
    b 3 3 3 3 3 a a 3 3 3 3 e e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e e f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e . f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 3 3 3 3 e 4 4 e 4 4 e 
    a 3 3 3 3 2 2 3 3 e 4 4 4 e e e 
    a 3 3 3 2 2 2 2 e 4 e 4 4 e . . 
    a a 3 2 2 2 2 2 2 4 4 e f . . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . f . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e . f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `],
100,
true
)
tiles.placeOnRandomTile(mySprite3, assets.tile`myTile6`)
let _5 = sprites.create(img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . 2 . b d d d 3 3 3 3 3 3 2 a . 
    . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
    . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
    . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
    b 3 3 3 3 3 a a 3 3 3 3 e e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e e f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `, SpriteKind.Enemy)
animation.runImageAnimation(
_5,
[img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . 2 . b d d d 3 3 3 3 3 3 2 a . 
    . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
    . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
    . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
    b 3 3 3 3 3 a a 3 3 3 3 e e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e e f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e . f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 3 3 3 3 e 4 4 e 4 4 e 
    a 3 3 3 3 2 2 3 3 e 4 4 4 e e e 
    a 3 3 3 2 2 2 2 e 4 e 4 4 e . . 
    a a 3 2 2 2 2 2 2 4 4 e f . . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . f . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e . f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `],
100,
true
)
tiles.placeOnRandomTile(_5, assets.tile`myTile7`)
let T = sprites.create(img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . 2 . b d d d 3 3 3 3 3 3 2 a . 
    . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
    . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
    . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
    b 3 3 3 3 3 a a 3 3 3 3 e e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e e f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `, SpriteKind.Enemy)
animation.runImageAnimation(
T,
[img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . 2 . b d d d 3 3 3 3 3 3 2 a . 
    . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
    . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
    . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
    b 3 3 3 3 3 a a 3 3 3 3 e e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e e f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e . f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 3 3 3 3 e 4 4 e 4 4 e 
    a 3 3 3 3 2 2 3 3 e 4 4 4 e e e 
    a 3 3 3 2 2 2 2 e 4 e 4 4 e . . 
    a a 3 2 2 2 2 2 2 4 4 e f . . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . f . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e . f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `],
100,
true
)
tiles.placeOnRandomTile(T, assets.tile`myTile8`)
let _4 = sprites.create(img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . 2 . b d d d 3 3 3 3 3 3 2 a . 
    . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
    . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
    . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
    b 3 3 3 3 3 a a 3 3 3 3 e e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e e f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `, SpriteKind.Enemy)
animation.runImageAnimation(
_4,
[img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . 2 . b d d d 3 3 3 3 3 3 2 a . 
    . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
    . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
    . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
    b 3 3 3 3 3 a a 3 3 3 3 e e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e e f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e . f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 3 3 3 3 e 4 4 e 4 4 e 
    a 3 3 3 3 2 2 3 3 e 4 4 4 e e e 
    a 3 3 3 2 2 2 2 e 4 e 4 4 e . . 
    a a 3 2 2 2 2 2 2 4 4 e f . . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . f . . 
    f f . . . . . . . . . f f . . . 
    `,img`
    . . . . . . b b b b a a . . . . 
    . . . . b b d d d 3 3 3 a a . . 
    . . . b d d d 3 3 3 3 3 3 3 a . 
    . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
    . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
    . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
    b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
    b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
    b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
    a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
    a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
    a a 3 3 3 3 3 3 e 4 4 e . f . . 
    . e a a a a a a 4 e f e . f . . 
    . f e e b b 4 4 4 4 f . . f . . 
    . f . e e e e e e e e f . . . . 
    f f . . . . . . . . . f f . . . 
    `],
100,
true
)
tiles.placeOnRandomTile(_4, assets.tile`myTile9`)
for (let value of tiles.getTilesByType(assets.tile`myTile6`)) {
    tiles.setTileAt(value, assets.tile`transparency16`)
}
for (let value of tiles.getTilesByType(assets.tile`myTile7`)) {
    tiles.setTileAt(value, assets.tile`transparency16`)
}
for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
    tiles.setTileAt(value, assets.tile`transparency16`)
}
for (let value of tiles.getTilesByType(assets.tile`myTile9`)) {
    tiles.setTileAt(value, assets.tile`transparency16`)
}
z = sprites.create(img`
    ..............ee........
    .............edde.ee....
    ..........eeedddde......
    ......e..edddddde.......
    .....e2eedddddde........
    ....e222edddd22ef.......
    ....e222edddddddeee.....
    ...ee222edddddddddef...e
    ..ede2222eddd2ddddee..ee
    .ede2222eddddddd11eeeeee
    edddeeeedddddd11eee4444e
    efdddddddddf11eee444422e
    efff2ddddfffeee4444d22de
    effff111ffff4444422d444e
    e111eeeee44444422224444e
    .eeee44444422ddd2244444e
    .e444444222224444444444e
    .ed222ddd22244ff444444ef
    .e222444444444fff4444eff
    .e4444444444444fffeee.ff
    ..e44444444444efff.....f
    ..feeeeeeeeeee..fff.....
    .fff............ffff....
    .ff..............ffff...
    `, SpriteKind.Enemy)
sprites.destroy(z)
_0 = sprites.create(img`
    ..............ee........
    .............edde.ee....
    ..........eeedddde......
    ......e..edddddde.......
    .....e2eedddddde........
    ....e222edddd22ef.......
    ....e222edddddddeee.....
    ...ee222edddddddddef...e
    ..ede2222eddd2ddddee..ee
    .ede2222eddddddd11eeeeee
    edddeeeedddddd11eee4444e
    efdddddddddf11eee444422e
    efff2ddddfffeee4444d22de
    effff111ffff4444422d444e
    e111eeeee44444422224444e
    .eeee44444422ddd2244444e
    .e444444222224444444444e
    .ed222ddd22244ff444444ef
    .e222444444444fff4444eff
    .e4444444444444fffeee.ff
    ..e44444444444efff.....f
    ..feeeeeeeeeee..fff.....
    .fff............ffff....
    .ff..............ffff...
    `, SpriteKind.Enemy)
sprites.destroy(_0)
f = sprites.create(img`
    ..............ee........
    .............edde.ee....
    ..........eeedddde......
    ......e..edddddde.......
    .....e2eedddddde........
    ....e222edddd22ef.......
    ....e222edddddddeee.....
    ...ee222edddddddddef...e
    ..ede2222eddd2ddddee..ee
    .ede2222eddddddd11eeeeee
    edddeeeedddddd11eee4444e
    efdddddddddf11eee444422e
    efff2ddddfffeee4444d22de
    effff111ffff4444422d444e
    e111eeeee44444422224444e
    .eeee44444422ddd2244444e
    .e444444222224444444444e
    .ed222ddd22244ff444444ef
    .e222444444444fff4444eff
    .e4444444444444fffeee.ff
    ..e44444444444efff.....f
    ..feeeeeeeeeee..fff.....
    .fff............ffff....
    .ff..............ffff...
    `, SpriteKind.Enemy)
sprites.destroy(f)
r = sprites.create(img`
    ..............ee........
    .............edde.ee....
    ..........eeedddde......
    ......e..edddddde.......
    .....e2eedddddde........
    ....e222edddd22ef.......
    ....e222edddddddeee.....
    ...ee222edddddddddef...e
    ..ede2222eddd2ddddee..ee
    .ede2222eddddddd11eeeeee
    edddeeeedddddd11eee4444e
    efdddddddddf11eee444422e
    efff2ddddfffeee4444d22de
    effff111ffff4444422d444e
    e111eeeee44444422224444e
    .eeee44444422ddd2244444e
    .e444444222224444444444e
    .ed222ddd22244ff444444ef
    .e222444444444fff4444eff
    .e4444444444444fffeee.ff
    ..e44444444444efff.....f
    ..feeeeeeeeeee..fff.....
    .fff............ffff....
    .ff..............ffff...
    `, SpriteKind.Enemy)
sprites.destroy(r)
zz = sprites.create(img`
    . . . . . . b b b b . . . . . . 
    . . . . . . b 4 4 4 b . . . . . 
    f f f . . . b b 4 4 4 b . . . . 
    . . f f . b 4 b b b 4 4 b . . . 
    . . . f b d f f 5 4 b 4 4 b . . 
    . . . f b 3 2 3 f 5 4 e 4 4 b . 
    . . . b d 2 f 2 5 7 5 4 e 4 4 e 
    . . . b 5 3 2 3 5 f f 5 e e e e 
    . . b d 7 5 5 5 3 2 3 f 5 e e e 
    . . b 5 5 5 5 5 2 f 2 5 5 d e e 
    . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
    . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
    b d 3 e f . 4 e 4 e e e 4 f . . 
    b 5 4 f f . . f e f f f e f f . 
    4 d e f f . . . . . f . . . f f 
    4 e e . f . . . . . f f . . . f 
    `, SpriteKind.Enemy)
sprites.destroy(zz)
a1 = sprites.create(img`
    . . . . . . b b b b . . . . . . 
    . . . . . . b 4 4 4 b . . . . . 
    f f f . . . b b 4 4 4 b . . . . 
    . . f f . b 4 b b b 4 4 b . . . 
    . . . f b d f f 5 4 b 4 4 b . . 
    . . . f b 3 2 3 f 5 4 e 4 4 b . 
    . . . b d 2 f 2 5 7 5 4 e 4 4 e 
    . . . b 5 3 2 3 5 f f 5 e e e e 
    . . b d 7 5 5 5 3 2 3 f 5 e e e 
    . . b 5 5 5 5 5 2 f 2 5 5 d e e 
    . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
    . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
    b d 3 e f . 4 e 4 e e e 4 f . . 
    b 5 4 f f . . f e f f f e f f . 
    4 d e f f . . . . . f . . . f f 
    4 e e . f . . . . . f f . . . f 
    `, SpriteKind.Enemy)
sprites.destroy(a1)
a2 = sprites.create(img`
    . . . . . . b b b b . . . . . . 
    . . . . . . b 4 4 4 b . . . . . 
    f f f . . . b b 4 4 4 b . . . . 
    . . f f . b 4 b b b 4 4 b . . . 
    . . . f b d f f 5 4 b 4 4 b . . 
    . . . f b 3 2 3 f 5 4 e 4 4 b . 
    . . . b d 2 f 2 5 7 5 4 e 4 4 e 
    . . . b 5 3 2 3 5 f f 5 e e e e 
    . . b d 7 5 5 5 3 2 3 f 5 e e e 
    . . b 5 5 5 5 5 2 f 2 5 5 d e e 
    . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
    . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
    b d 3 e f . 4 e 4 e e e 4 f . . 
    b 5 4 f f . . f e f f f e f f . 
    4 d e f f . . . . . f . . . f f 
    4 e e . f . . . . . f f . . . f 
    `, SpriteKind.Enemy)
sprites.destroy(a2)
a3 = sprites.create(img`
    . . . . . . b b b b . . . . . . 
    . . . . . . b 4 4 4 b . . . . . 
    f f f . . . b b 4 4 4 b . . . . 
    . . f f . b 4 b b b 4 4 b . . . 
    . . . f b d f f 5 4 b 4 4 b . . 
    . . . f b 3 2 3 f 5 4 e 4 4 b . 
    . . . b d 2 f 2 5 7 5 4 e 4 4 e 
    . . . b 5 3 2 3 5 f f 5 e e e e 
    . . b d 7 5 5 5 3 2 3 f 5 e e e 
    . . b 5 5 5 5 5 2 f 2 5 5 d e e 
    . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
    . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
    b d 3 e f . 4 e 4 e e e 4 f . . 
    b 5 4 f f . . f e f f f e f f . 
    4 d e f f . . . . . f . . . f f 
    4 e e . f . . . . . f f . . . f 
    `, SpriteKind.Enemy)
sprites.destroy(a3)
_45 = sprites.create(img`
    . . . . . . b b b b . . . . . . 
    . . . . . . b 4 4 4 b . . . . . 
    f f f . . . b b 4 4 4 b . . . . 
    . . f f . b 4 b b b 4 4 b . . . 
    . . . f b d f f 5 4 b 4 4 b . . 
    . . . f b 3 2 3 f 5 4 e 4 4 b . 
    . . . b d 2 f 2 5 7 5 4 e 4 4 e 
    . . . b 5 3 2 3 5 f f 5 e e e e 
    . . b d 7 5 5 5 3 2 3 f 5 e e e 
    . . b 5 5 5 5 5 2 f 2 5 5 d e e 
    . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
    . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
    b d 3 e f . 4 e 4 e e e 4 f . . 
    b 5 4 f f . . f e f f f e f f . 
    4 d e f f . . . . . f . . . f f 
    4 e e . f . . . . . f f . . . f 
    `, SpriteKind.Enemy)
sprites.destroy(_45)
a22 = sprites.create(img`
    . . . . . . b b b b . . . . . . 
    . . . . . . b 4 4 4 b . . . . . 
    f f f . . . b b 4 4 4 b . . . . 
    . . f f . b 4 b b b 4 4 b . . . 
    . . . f b d f f 5 4 b 4 4 b . . 
    . . . f b 3 2 3 f 5 4 e 4 4 b . 
    . . . b d 2 f 2 5 7 5 4 e 4 4 e 
    . . . b 5 3 2 3 5 f f 5 e e e e 
    . . b d 7 5 5 5 3 2 3 f 5 e e e 
    . . b 5 5 5 5 5 2 f 2 5 5 d e e 
    . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
    . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
    b d 3 e f . 4 e 4 e e e 4 f . . 
    b 5 4 f f . . f e f f f e f f . 
    4 d e f f . . . . . f . . . f f 
    4 e e . f . . . . . f f . . . f 
    `, SpriteKind.Enemy)
sprites.destroy(a22)
a4 = sprites.create(img`
    . . . . . . b b b b . . . . . . 
    . . . . . . b 4 4 4 b . . . . . 
    f f f . . . b b 4 4 4 b . . . . 
    . . f f . b 4 b b b 4 4 b . . . 
    . . . f b d f f 5 4 b 4 4 b . . 
    . . . f b 3 2 3 f 5 4 e 4 4 b . 
    . . . b d 2 f 2 5 7 5 4 e 4 4 e 
    . . . b 5 3 2 3 5 f f 5 e e e e 
    . . b d 7 5 5 5 3 2 3 f 5 e e e 
    . . b 5 5 5 5 5 2 f 2 5 5 d e e 
    . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
    . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
    b d 3 e f . 4 e 4 e e e 4 f . . 
    b 5 4 f f . . f e f f f e f f . 
    4 d e f f . . . . . f . . . f f 
    4 e e . f . . . . . f f . . . f 
    `, SpriteKind.Enemy)
sprites.destroy(a4)
aa = sprites.create(img`
    . . . . . . b b b b . . . . . . 
    . . . . . . b 4 4 4 b . . . . . 
    f f f . . . b b 4 4 4 b . . . . 
    . . f f . b 4 b b b 4 4 b . . . 
    . . . f b d f f 5 4 b 4 4 b . . 
    . . . f b 3 2 3 f 5 4 e 4 4 b . 
    . . . b d 2 f 2 5 7 5 4 e 4 4 e 
    . . . b 5 3 2 3 5 f f 5 e e e e 
    . . b d 7 5 5 5 3 2 3 f 5 e e e 
    . . b 5 5 5 5 5 2 f 2 5 5 d e e 
    . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
    . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
    b d 3 e f . 4 e 4 e e e 4 f . . 
    b 5 4 f f . . f e f f f e f f . 
    4 d e f f . . . . . f . . . f f 
    4 e e . f . . . . . f f . . . f 
    `, SpriteKind.Enemy)
sprites.destroy(aa)
sa1 = sprites.create(img`
    ................
    ...66.8888.8....
    ...8686666868...
    .88866666666668.
    9666666666666668
    9666666666666668
    8966696666666668
    8688969888666968
    .844866444869698
    .444f1844848898.
    .9b919b8bbbb868.
    .14191444444e868
    .b4bbb444444e88.
    ..f11d11d11f.8.8
    ..fb1d11d11f....
    ..f11d11d11f....
    ..f11d11d11f....
    ..ff114411ff....
    ..fcffffffcf....
    ..fccccccccf....
    ...fccccccf.....
    ....ffffff......
    `, SpriteKind.Cientista)
sprites.destroy(sa1)
game.onUpdateInterval(1, function () {
    if (mySprite.vy == 0) {
        if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight))) {
            animation.runImageAnimation(
            mySprite,
            [img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e4df44f..
                ..fee44441f44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `,img`
                .........ffff...
                ..ffff..f1111f..
                .f1111ff111111f.
                f111111f111d111f
                f111d11f111d111f
                f1111d11111d111f
                f1111d11111d11f.
                .f1111d1111dddf.
                .fddddddddd111f.
                .f1111111111eeef
                .fffeeeeeeeeeef.
                ..fee44e44444f..
                ..fee4444ff44f..
                ...fee4444444f..
                ....f1199111f...
                ....f1199111f...
                ....f1199111f...
                ....f1144111f...
                ....fffffff1f...
                ....fffffff1f...
                .....fffffff....
                ......fffff.....
                `],
            200,
            false
            )
        }
        if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft))) {
            animation.runImageAnimation(
            mySprite,
            [img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44fd4e44eef..
                ..f44f14444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `,img`
                ...ffff.........
                ..f1111f..ffff..
                .f111111ff1111f.
                f111d111f111111f
                f111d111f11d111f
                f111d11111d1111f
                .f11d11111d1111f
                .fddd1111d1111f.
                .f111dddddddddf.
                feee1111111111f.
                .feeeeeeeeeefff.
                ..f44444e44eef..
                ..f44ff4444eef..
                ..f4444444eef...
                ...f1119911f....
                ...f1119911f....
                ...f1119911f....
                ...f1114411f....
                ...f1fffffff....
                ...f1fffffff....
                ....fffffff.....
                .....fffff......
                `],
            200,
            false
            )
        }
    } else {
        if (mySprite.vy > 0 || mySprite.vy < 0) {
            if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.FacingLeft))) {
                animation.runImageAnimation(
                mySprite,
                [img`
                    ...ffff.........
                    ..f1111f..ffff..
                    .f111111ff1111f.
                    f111d111f111111f
                    f111d111f11d111f
                    f111d11111d1111f
                    .f11d11111d1111f
                    .fddd1111d1111f.
                    .f111dddddddddf.
                    feee1111111111f.
                    .feeeee44eeefff.
                    ..f44fd9944eef..
                    ..f44f19944eef..
                    ..f4444994eef...
                    ...f1119911f....
                    ...f1116611f....
                    ...f1111111f....
                    ...f1111111f....
                    ...f1fffffff....
                    ...f1fffffff....
                    ....fffffff.....
                    .....fffff......
                    `],
                100,
                false
                )
            }
            if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.FacingRight))) {
                animation.runImageAnimation(
                mySprite,
                [img`
                    .........ffff...
                    ..ffff..f1111f..
                    .f1111ff111111f.
                    f111111f111d111f
                    f111d11f111d111f
                    f1111d11111d111f
                    f1111d11111d11f.
                    .f1111d1111dddf.
                    .fddddddddd111f.
                    .f1111111111eeef
                    .fffeee44eeeeef.
                    ..fee4499df44f..
                    ..fee44991f44f..
                    ...fee4994444f..
                    ....f1199111f...
                    ....f1166111f...
                    ....f1111111f...
                    ....f1111111f...
                    ....fffffff1f...
                    ....fffffff1f...
                    .....fffffff....
                    ......fffff.....
                    `],
                100,
                false
                )
            }
        }
    }
})
forever(function () {
    _45.setVelocity(51, 0)
    animation.runImageAnimation(
    _45,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    300,
    true
    )
    pause(1000)
    _45.setVelocity(-50, 0)
    animation.runImageAnimation(
    _45,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        .........3............
        ........31............
        ........d13d..44......
        .......d111db4d544....
        ....23d11112d4d55d44..
        ...3221d1222d4d5d5554.
        ..33d1111d11b4dd5555d4
        31111122211b444444444.
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        .........3............
        ........31............
        ........d13d..44......
        .......d111db4d544....
        ....33d1111dd4d55d44..
        ...3211d1112d4d5d5554.
        ..3322111222b4dd5555d4
        .31111222111b444444444
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    a4.setVelocity(51, 0)
    animation.runImageAnimation(
    a4,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    300,
    true
    )
    pause(1000)
    a4.setVelocity(-50, 0)
    animation.runImageAnimation(
    a4,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        .........3............
        ........31............
        ........d13d..44......
        .......d111db4d544....
        ....23d11112d4d55d44..
        ...3221d1222d4d5d5554.
        ..33d1111d11b4dd5555d4
        31111122211b444444444.
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        .........3............
        ........31............
        ........d13d..44......
        .......d111db4d544....
        ....33d1111dd4d55d44..
        ...3211d1112d4d5d5554.
        ..3322111222b4dd5555d4
        .31111222111b444444444
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    aa.setVelocity(51, 0)
    animation.runImageAnimation(
    aa,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    300,
    true
    )
    pause(1000)
    aa.setVelocity(-50, 0)
    animation.runImageAnimation(
    aa,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        .........3............
        ........31............
        ........d13d..44......
        .......d111db4d544....
        ....23d11112d4d55d44..
        ...3221d1222d4d5d5554.
        ..33d1111d11b4dd5555d4
        31111122211b444444444.
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        .........3............
        ........31............
        ........d13d..44......
        .......d111db4d544....
        ....33d1111dd4d55d44..
        ...3211d1112d4d5d5554.
        ..3322111222b4dd5555d4
        .31111222111b444444444
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    a22.setVelocity(51, 0)
    animation.runImageAnimation(
    a22,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4d21111d32....
        .4555d5d4d2221d1223...
        4d5555dd4b11d1111d33..
        .444444444b11222111113
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ............3.........
        ............13........
        ......44..d31d........
        ....445d4bd111d.......
        ..44d55d4dd1111d33....
        .4555d5d4d2111d1123...
        4d5555dd4b2221112233..
        444444444b11122211113.
        `],
    300,
    true
    )
    pause(1000)
    a22.setVelocity(-50, 0)
    animation.runImageAnimation(
    a22,
    [img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        .........3............
        ........31............
        ........d13d..44......
        .......d111db4d544....
        ....23d11112d4d55d44..
        ...3221d1222d4d5d5554.
        ..33d1111d11b4dd5555d4
        31111122211b444444444.
        `,img`
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        ......................
        .........3............
        ........31............
        ........d13d..44......
        .......d111db4d544....
        ....33d1111dd4d55d44..
        ...3211d1112d4d5d5554.
        ..3322111222b4dd5555d4
        .31111222111b444444444
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    r.setVelocity(51, 0)
    animation.runImageAnimation(
    r,
    [img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe4444fff444444444222e.
        f..eeeeff4444444444444e.
        ff....ffff44444444444e..
        ......ffffeeeeeeeeeeef..
        .....ffff..........f.ff.
        ....ffff............ff..
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe44444ff444444444222e.
        f..eeeeff4444444444444e.
        f......ffeff444444444e..
        ff....ff.fffeeeeeeeeef..
        .....ffffff.........fff.
        ....ffffff........fff...
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe4444fff444444444222e.
        f..eeeeff4444444444444e.
        ff....ffff44444444444e..
        ......ffffeeeeeeeeeeef..
        .....ffff..........f.ff.
        ....ffff............ff..
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe444444ff44222ddd222de.
        ffe4444fff444444444222e.
        ff.eeefff4444444444444e.
        f.....fffe44444444444e..
        .....fff..eeeeeeeeeeef..
        ....ffff............fff.
        ...ffff..............ff.
        `],
    300,
    true
    )
    pause(1000)
    r.setVelocity(-50, 0)
    animation.runImageAnimation(
    r,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    mySprite3.setVelocity(51, 0)
    animation.runImageAnimation(
    mySprite3,
    [img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 2 3 3 3 3 3 3 d d d b . 2 . 
        . a 2 2 3 3 3 3 3 3 3 d d 2 2 . 
        b a 2 2 2 3 b 3 3 3 3 3 2 2 2 . 
        b a 3 2 2 2 3 a a 3 3 2 2 2 b . 
        b e e e 3 3 3 3 a a 3 3 3 3 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . f e e e e e e e e . f f 
        . . . . f f . . . . . . . . . f 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . . f e e e e e e e . f . 
        . . . . . f f . . . . . . . f f 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 3 3 3 3 3 3 b 
        e e e 4 4 4 e 3 3 2 2 3 3 3 3 a 
        . . e 4 4 e 4 e 2 2 2 2 3 3 3 a 
        . . . f e 4 4 2 2 2 2 2 2 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e . f . 
        . . f . . e f e e e e e e f . . 
        . . . . . . f f . . . . . f f . 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . . f e e e e e e e . f . 
        . . . . . f f . . . . . . . f f 
        `],
    300,
    true
    )
    pause(1000)
    mySprite3.setVelocity(-50, 0)
    animation.runImageAnimation(
    mySprite3,
    [img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . 2 . b d d d 3 3 3 3 3 3 2 a . 
        . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
        . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
        . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
        b 3 3 3 3 3 a a 3 3 3 3 e e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        f f . e e e e e e e e f . . . . 
        f . . . . . . . . . f f . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        . f . e e e e e e e f . . . . . 
        f f . . . . . . . f f . . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 3 3 3 3 e 4 4 e 4 4 e 
        a 3 3 3 3 2 2 3 3 e 4 4 4 e e e 
        a 3 3 3 2 2 2 2 e 4 e 4 4 e . . 
        a a 3 2 2 2 2 2 2 4 4 e f . . . 
        . e a a a a a a 4 e f e . f . . 
        . f . e b b 4 4 4 4 f . . f . . 
        . . f e e e e e e f e . . f . . 
        . f f . . . . . f f . . . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        . f . e e e e e e e f . . . . . 
        f f . . . . . . . f f . . . . . 
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    _4.setVelocity(51, 0)
    animation.runImageAnimation(
    _4,
    [img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 2 3 3 3 3 3 3 d d d b . 2 . 
        . a 2 2 3 3 3 3 3 3 3 d d 2 2 . 
        b a 2 2 2 3 b 3 3 3 3 3 2 2 2 . 
        b a 3 2 2 2 3 a a 3 3 2 2 2 b . 
        b e e e 3 3 3 3 a a 3 3 3 3 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . f e e e e e e e e . f f 
        . . . . f f . . . . . . . . . f 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . . f e e e e e e e . f . 
        . . . . . f f . . . . . . . f f 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 3 3 3 3 3 3 b 
        e e e 4 4 4 e 3 3 2 2 3 3 3 3 a 
        . . e 4 4 e 4 e 2 2 2 2 3 3 3 a 
        . . . f e 4 4 2 2 2 2 2 2 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e . f . 
        . . f . . e f e e e e e e f . . 
        . . . . . . f f . . . . . f f . 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . . f e e e e e e e . f . 
        . . . . . f f . . . . . . . f f 
        `],
    300,
    true
    )
    pause(1000)
    _4.setVelocity(-50, 0)
    animation.runImageAnimation(
    _4,
    [img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . 2 . b d d d 3 3 3 3 3 3 2 a . 
        . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
        . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
        . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
        b 3 3 3 3 3 a a 3 3 3 3 e e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        f f . e e e e e e e e f . . . . 
        f . . . . . . . . . f f . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        . f . e e e e e e e f . . . . . 
        f f . . . . . . . f f . . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 3 3 3 3 e 4 4 e 4 4 e 
        a 3 3 3 3 2 2 3 3 e 4 4 4 e e e 
        a 3 3 3 2 2 2 2 e 4 e 4 4 e . . 
        a a 3 2 2 2 2 2 2 4 4 e f . . . 
        . e a a a a a a 4 e f e . f . . 
        . f . e b b 4 4 4 4 f . . f . . 
        . . f e e e e e e f e . . f . . 
        . f f . . . . . f f . . . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        . f . e e e e e e e f . . . . . 
        f f . . . . . . . f f . . . . . 
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    T.setVelocity(51, 0)
    animation.runImageAnimation(
    T,
    [img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 2 3 3 3 3 3 3 d d d b . 2 . 
        . a 2 2 3 3 3 3 3 3 3 d d 2 2 . 
        b a 2 2 2 3 b 3 3 3 3 3 2 2 2 . 
        b a 3 2 2 2 3 a a 3 3 2 2 2 b . 
        b e e e 3 3 3 3 a a 3 3 3 3 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . f e e e e e e e e . f f 
        . . . . f f . . . . . . . . . f 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . . f e e e e e e e . f . 
        . . . . . f f . . . . . . . f f 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 3 3 3 3 3 3 b 
        e e e 4 4 4 e 3 3 2 2 3 3 3 3 a 
        . . e 4 4 e 4 e 2 2 2 2 3 3 3 a 
        . . . f e 4 4 2 2 2 2 2 2 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e . f . 
        . . f . . e f e e e e e e f . . 
        . . . . . . f f . . . . . f f . 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . . f e e e e e e e . f . 
        . . . . . f f . . . . . . . f f 
        `],
    300,
    true
    )
    pause(1000)
    T.setVelocity(-50, 0)
    animation.runImageAnimation(
    T,
    [img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . 2 . b d d d 3 3 3 3 3 3 2 a . 
        . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
        . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
        . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
        b 3 3 3 3 3 a a 3 3 3 3 e e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        f f . e e e e e e e e f . . . . 
        f . . . . . . . . . f f . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        . f . e e e e e e e f . . . . . 
        f f . . . . . . . f f . . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 3 3 3 3 e 4 4 e 4 4 e 
        a 3 3 3 3 2 2 3 3 e 4 4 4 e e e 
        a 3 3 3 2 2 2 2 e 4 e 4 4 e . . 
        a a 3 2 2 2 2 2 2 4 4 e f . . . 
        . e a a a a a a 4 e f e . f . . 
        . f . e b b 4 4 4 4 f . . f . . 
        . . f e e e e e e f e . . f . . 
        . f f . . . . . f f . . . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        . f . e e e e e e e f . . . . . 
        f f . . . . . . . f f . . . . . 
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    _5.setVelocity(51, 0)
    animation.runImageAnimation(
    _5,
    [img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 2 3 3 3 3 3 3 d d d b . 2 . 
        . a 2 2 3 3 3 3 3 3 3 d d 2 2 . 
        b a 2 2 2 3 b 3 3 3 3 3 2 2 2 . 
        b a 3 2 2 2 3 a a 3 3 2 2 2 b . 
        b e e e 3 3 3 3 a a 3 3 3 3 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . f e e e e e e e e . f f 
        . . . . f f . . . . . . . . . f 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . . f e e e e e e e . f . 
        . . . . . f f . . . . . . . f f 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 3 3 3 3 3 3 b 
        e e e 4 4 4 e 3 3 2 2 3 3 3 3 a 
        . . e 4 4 e 4 e 2 2 2 2 3 3 3 a 
        . . . f e 4 4 2 2 2 2 2 2 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e . f . 
        . . f . . e f e e e e e e f . . 
        . . . . . . f f . . . . . f f . 
        `,img`
        . . . . a a b b b b . . . . . . 
        . . a a 3 3 3 d d d b b . . . . 
        . a 3 3 3 3 3 3 3 d d d b . . . 
        . a 2 3 3 3 3 3 3 3 3 d d b 2 . 
        b a 2 2 3 3 b 3 3 3 3 3 3 2 2 . 
        b a 2 2 2 3 3 a a 3 3 3 2 2 2 . 
        b e e 2 2 2 3 3 a a 3 2 2 2 3 b 
        e 4 4 4 e e 3 3 3 a b 3 3 3 3 b 
        e 4 4 e 4 4 e 3 3 2 2 3 3 3 3 b 
        e e e 4 4 4 e 3 2 2 2 2 3 3 3 a 
        . . e f 4 e 4 2 2 2 2 2 2 3 3 a 
        . . f e e 4 4 e 3 3 3 3 3 3 a a 
        . . f . e f e 4 a a a a a a e . 
        . . f . . f 4 4 4 4 b b e e f . 
        . . . . . f e e e e e e e . f . 
        . . . . . f f . . . . . . . f f 
        `],
    300,
    true
    )
    pause(1000)
    _5.setVelocity(-50, 0)
    animation.runImageAnimation(
    _5,
    [img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . 2 . b d d d 3 3 3 3 3 3 2 a . 
        . 2 2 d d 3 3 3 3 3 3 3 2 2 a . 
        . 2 2 2 3 3 3 3 3 b 3 2 2 2 a b 
        . b 2 2 2 3 3 a a 3 2 2 2 3 a b 
        b 3 3 3 3 3 a a 3 3 3 3 e e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        f f . e e e e e e e e f . . . . 
        f . . . . . . . . . f f . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        . f . e e e e e e e f . . . . . 
        f f . . . . . . . f f . . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 3 3 3 3 e 4 4 e 4 4 e 
        a 3 3 3 3 2 2 3 3 e 4 4 4 e e e 
        a 3 3 3 2 2 2 2 e 4 e 4 4 e . . 
        a a 3 2 2 2 2 2 2 4 4 e f . . . 
        . e a a a a a a 4 e f e . f . . 
        . f . e b b 4 4 4 4 f . . f . . 
        . . f e e e e e e f e . . f . . 
        . f f . . . . . f f . . . . . . 
        `,img`
        . . . . . . b b b b a a . . . . 
        . . . . b b d d d 3 3 3 a a . . 
        . . . b d d d 3 3 3 3 3 3 3 a . 
        . 2 b d d 3 3 3 3 3 3 3 3 2 a . 
        . 2 2 3 3 3 3 3 3 b 3 3 2 2 a b 
        . 2 2 2 3 3 3 a a 3 3 2 2 2 a b 
        b 3 2 2 2 3 a a 3 3 2 2 2 e e b 
        b 3 3 3 3 b a 3 3 3 e e 4 4 4 e 
        b 3 3 3 3 2 2 3 3 e 4 4 e 4 4 e 
        a 3 3 3 2 2 2 2 3 e 4 4 4 e e e 
        a 3 3 2 2 2 2 2 2 4 e 4 f e . . 
        a a 3 3 3 3 3 3 e 4 4 e e f . . 
        . e a a a a a a 4 e f e . f . . 
        . f e e b b 4 4 4 4 f . . f . . 
        . f . e e e e e e e f . . . . . 
        f f . . . . . . . f f . . . . . 
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    z.setVelocity(51, 0)
    animation.runImageAnimation(
    z,
    [img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe4444fff444444444222e.
        f..eeeeff4444444444444e.
        ff....ffff44444444444e..
        ......ffffeeeeeeeeeeef..
        .....ffff..........f.ff.
        ....ffff............ff..
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe44444ff444444444222e.
        f..eeeeff4444444444444e.
        f......ffeff444444444e..
        ff....ff.fffeeeeeeeeef..
        .....ffffff.........fff.
        ....ffffff........fff...
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe4444fff444444444222e.
        f..eeeeff4444444444444e.
        ff....ffff44444444444e..
        ......ffffeeeeeeeeeeef..
        .....ffff..........f.ff.
        ....ffff............ff..
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe444444ff44222ddd222de.
        ffe4444fff444444444222e.
        ff.eeefff4444444444444e.
        f.....fffe44444444444e..
        .....fff..eeeeeeeeeeef..
        ....ffff............fff.
        ...ffff..............ff.
        `],
    300,
    true
    )
    pause(1000)
    z.setVelocity(-50, 0)
    animation.runImageAnimation(
    z,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    a1.setVelocity(51, 0)
    animation.runImageAnimation(
    a1,
    [img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . f f 
        . . . . b 4 4 4 b b . . . f . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 3 2 3 b f . . . 
        e 4 4 e 4 5 7 5 2 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 3 2 3 5 5 5 7 d b . . 
        e e d 5 5 2 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f f . e f f . e f . . f f 4 5 b 
        f . . . f f . . . . f f . e d 4 
        . . . f f . . . . . f . . e e 4 
        `,img`
        . . . . . . b b b b . . f f . . 
        . . . . . b 4 4 4 b . . f . f . 
        . . . . b 4 4 4 b b . f . . . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 2 3 b f . . . 
        e 4 4 e 4 5 7 5 2 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 5 2 3 5 5 5 7 d b . . 
        e e d 5 5 2 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f . . e f . . e f . . f . 4 5 b 
        . . . f f . . . . . f . . e d 4 
        . . f f . . . . . f f . . e e 4 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . f f 
        . . . . b 4 4 4 b b . . . f . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 5 3 b f . . . 
        e 4 4 e 4 5 7 5 5 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 5 5 3 5 5 5 7 d b . . 
        e e d 5 5 5 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f f . e f f . e f . . f f 4 5 b 
        f . . . f f . . . . f f . e d 4 
        . . . f f . . . . . f . . e e 4 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . . . 
        . . . . b 4 4 4 b b . . . f f f 
        . . . b 4 4 b b b 4 b . f f . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 5 2 b f . . . 
        e 4 4 e 4 5 7 5 5 5 2 d b . . . 
        e e e e 5 f f 5 2 2 2 5 b . . . 
        e e e 5 f 5 5 2 5 5 5 7 d b . . 
        e e d 5 5 5 5 2 5 5 5 5 5 b . . 
        4 e d d 5 2 2 2 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . . f 4 e e e 4 e 4 . f e 3 d b 
        . f f e f f f e f . . f f 4 5 b 
        f f . . . f . . . . . f f e d 4 
        f . . . f f . . . . . f . e e 4 
        `],
    300,
    true
    )
    pause(1000)
    a1.setVelocity(-50, 0)
    animation.runImageAnimation(
    a1,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 2 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 5 5 5 7 5 4 e 4 4 e 
        . . . b 5 2 2 2 5 f f 5 e e e e 
        . . b d 7 5 5 5 2 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 5 5 5 5 d e e 
        . b 3 2 3 5 7 5 2 2 2 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    f.setVelocity(51, 0)
    animation.runImageAnimation(
    f,
    [img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe4444fff444444444222e.
        f..eeeeff4444444444444e.
        ff....ffff44444444444e..
        ......ffffeeeeeeeeeeef..
        .....ffff..........f.ff.
        ....ffff............ff..
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe44444ff444444444222e.
        f..eeeeff4444444444444e.
        f......ffeff444444444e..
        ff....ff.fffeeeeeeeeef..
        .....ffffff.........fff.
        ....ffffff........fff...
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe4444fff444444444222e.
        f..eeeeff4444444444444e.
        ff....ffff44444444444e..
        ......ffffeeeeeeeeeeef..
        .....ffff..........f.ff.
        ....ffff............ff..
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe444444ff44222ddd222de.
        ffe4444fff444444444222e.
        ff.eeefff4444444444444e.
        f.....fffe44444444444e..
        .....fff..eeeeeeeeeeef..
        ....ffff............fff.
        ...ffff..............ff.
        `],
    300,
    true
    )
    pause(1000)
    f.setVelocity(-50, 0)
    animation.runImageAnimation(
    f,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    a2.setVelocity(51, 0)
    animation.runImageAnimation(
    a2,
    [img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . f f 
        . . . . b 4 4 4 b b . . . f . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 3 2 3 b f . . . 
        e 4 4 e 4 5 7 5 2 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 3 2 3 5 5 5 7 d b . . 
        e e d 5 5 2 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f f . e f f . e f . . f f 4 5 b 
        f . . . f f . . . . f f . e d 4 
        . . . f f . . . . . f . . e e 4 
        `,img`
        . . . . . . b b b b . . f f . . 
        . . . . . b 4 4 4 b . . f . f . 
        . . . . b 4 4 4 b b . f . . . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 2 3 b f . . . 
        e 4 4 e 4 5 7 5 2 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 5 2 3 5 5 5 7 d b . . 
        e e d 5 5 2 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f . . e f . . e f . . f . 4 5 b 
        . . . f f . . . . . f . . e d 4 
        . . f f . . . . . f f . . e e 4 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . f f 
        . . . . b 4 4 4 b b . . . f . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 5 3 b f . . . 
        e 4 4 e 4 5 7 5 5 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 5 5 3 5 5 5 7 d b . . 
        e e d 5 5 5 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f f . e f f . e f . . f f 4 5 b 
        f . . . f f . . . . f f . e d 4 
        . . . f f . . . . . f . . e e 4 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . . . 
        . . . . b 4 4 4 b b . . . f f f 
        . . . b 4 4 b b b 4 b . f f . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 5 2 b f . . . 
        e 4 4 e 4 5 7 5 5 5 2 d b . . . 
        e e e e 5 f f 5 2 2 2 5 b . . . 
        e e e 5 f 5 5 2 5 5 5 7 d b . . 
        e e d 5 5 5 5 2 5 5 5 5 5 b . . 
        4 e d d 5 2 2 2 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . . f 4 e e e 4 e 4 . f e 3 d b 
        . f f e f f f e f . . f f 4 5 b 
        f f . . . f . . . . . f f e d 4 
        f . . . f f . . . . . f . e e 4 
        `],
    300,
    true
    )
    pause(1000)
    a2.setVelocity(-50, 0)
    animation.runImageAnimation(
    a2,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 2 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 5 5 5 7 5 4 e 4 4 e 
        . . . b 5 2 2 2 5 f f 5 e e e e 
        . . b d 7 5 5 5 2 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 5 5 5 5 d e e 
        . b 3 2 3 5 7 5 2 2 2 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    a3.setVelocity(51, 0)
    animation.runImageAnimation(
    a3,
    [img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . f f 
        . . . . b 4 4 4 b b . . . f . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 3 2 3 b f . . . 
        e 4 4 e 4 5 7 5 2 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 3 2 3 5 5 5 7 d b . . 
        e e d 5 5 2 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f f . e f f . e f . . f f 4 5 b 
        f . . . f f . . . . f f . e d 4 
        . . . f f . . . . . f . . e e 4 
        `,img`
        . . . . . . b b b b . . f f . . 
        . . . . . b 4 4 4 b . . f . f . 
        . . . . b 4 4 4 b b . f . . . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 2 3 b f . . . 
        e 4 4 e 4 5 7 5 2 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 5 2 3 5 5 5 7 d b . . 
        e e d 5 5 2 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f . . e f . . e f . . f . 4 5 b 
        . . . f f . . . . . f . . e d 4 
        . . f f . . . . . f f . . e e 4 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . f f 
        . . . . b 4 4 4 b b . . . f . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 5 3 b f . . . 
        e 4 4 e 4 5 7 5 5 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 5 5 3 5 5 5 7 d b . . 
        e e d 5 5 5 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f f . e f f . e f . . f f 4 5 b 
        f . . . f f . . . . f f . e d 4 
        . . . f f . . . . . f . . e e 4 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . . . 
        . . . . b 4 4 4 b b . . . f f f 
        . . . b 4 4 b b b 4 b . f f . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 5 2 b f . . . 
        e 4 4 e 4 5 7 5 5 5 2 d b . . . 
        e e e e 5 f f 5 2 2 2 5 b . . . 
        e e e 5 f 5 5 2 5 5 5 7 d b . . 
        e e d 5 5 5 5 2 5 5 5 5 5 b . . 
        4 e d d 5 2 2 2 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . . f 4 e e e 4 e 4 . f e 3 d b 
        . f f e f f f e f . . f f 4 5 b 
        f f . . . f . . . . . f f e d 4 
        f . . . f f . . . . . f . e e 4 
        `],
    300,
    true
    )
    pause(1000)
    a3.setVelocity(-50, 0)
    animation.runImageAnimation(
    a3,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 2 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 5 5 5 7 5 4 e 4 4 e 
        . . . b 5 2 2 2 5 f f 5 e e e e 
        . . b d 7 5 5 5 2 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 5 5 5 5 d e e 
        . b 3 2 3 5 7 5 2 2 2 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    _0.setVelocity(51, 0)
    animation.runImageAnimation(
    _0,
    [img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe4444fff444444444222e.
        f..eeeeff4444444444444e.
        ff....ffff44444444444e..
        ......ffffeeeeeeeeeeef..
        .....ffff..........f.ff.
        ....ffff............ff..
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe44444ff444444444222e.
        f..eeeeff4444444444444e.
        f......ffeff444444444e..
        ff....ff.fffeeeeeeeeef..
        .....ffffff.........fff.
        ....ffffff........fff...
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe4444444f44222ddd222de.
        ffe4444fff444444444222e.
        f..eeeeff4444444444444e.
        ff....ffff44444444444e..
        ......ffffeeeeeeeeeeef..
        .....ffff..........f.ff.
        ....ffff............ff..
        `,img`
        ........ee..............
        ....ee.edde.............
        ......eddddeee..........
        .......edddddde..e......
        ........eddddddee2e.....
        .......fe22dddde222e....
        .....eeeddddddde222e....
        e...feddddddddde222ee...
        ee..eedddd2ddde2222ede..
        eeeeee11ddddddde2222ede.
        e4444eee11ddddddeeeeddde
        e224444eee11fdddddddddfe
        ed22d4444eeefffdddd2fffe
        e444d2244444ffff111ffffe
        e44442222444444eeeee111e
        e4444422ddd22444444eeee.
        e444444444422222444444e.
        fe444444ff44222ddd222de.
        ffe4444fff444444444222e.
        ff.eeefff4444444444444e.
        f.....fffe44444444444e..
        .....fff..eeeeeeeeeeef..
        ....ffff............fff.
        ...ffff..............ff.
        `],
    300,
    true
    )
    pause(1000)
    _0.setVelocity(-50, 0)
    animation.runImageAnimation(
    _0,
    [img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444ff44444eff
        .e4444444444444ffeeee..f
        ..e444444444ffeff......f
        ..feeeeeeeeefff.ff....ff
        .fff.........ffffff.....
        ...fff........ffffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244f4444444ef
        .e222444444444fff4444eff
        .e4444444444444ffeeee..f
        ..e44444444444ffff....ff
        ..feeeeeeeeeeeffff......
        .ff.f..........ffff.....
        ..ff............ffff....
        `,img`
        ..............ee........
        .............edde.ee....
        ..........eeedddde......
        ......e..edddddde.......
        .....e2eedddddde........
        ....e222edddd22ef.......
        ....e222edddddddeee.....
        ...ee222edddddddddef...e
        ..ede2222eddd2ddddee..ee
        .ede2222eddddddd11eeeeee
        edddeeeedddddd11eee4444e
        efdddddddddf11eee444422e
        efff2ddddfffeee4444d22de
        effff111ffff4444422d444e
        e111eeeee44444422224444e
        .eeee44444422ddd2244444e
        .e444444222224444444444e
        .ed222ddd22244ff444444ef
        .e222444444444fff4444eff
        .e4444444444444fffeee.ff
        ..e44444444444efff.....f
        ..feeeeeeeeeee..fff.....
        .fff............ffff....
        .ff..............ffff...
        `],
    300,
    true
    )
    pause(1000)
})
forever(function () {
    zz.setVelocity(51, 0)
    animation.runImageAnimation(
    zz,
    [img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . f f 
        . . . . b 4 4 4 b b . . . f . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 3 2 3 b f . . . 
        e 4 4 e 4 5 7 5 2 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 3 2 3 5 5 5 7 d b . . 
        e e d 5 5 2 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f f . e f f . e f . . f f 4 5 b 
        f . . . f f . . . . f f . e d 4 
        . . . f f . . . . . f . . e e 4 
        `,img`
        . . . . . . b b b b . . f f . . 
        . . . . . b 4 4 4 b . . f . f . 
        . . . . b 4 4 4 b b . f . . . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 2 3 b f . . . 
        e 4 4 e 4 5 7 5 2 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 5 2 3 5 5 5 7 d b . . 
        e e d 5 5 2 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f . . e f . . e f . . f . 4 5 b 
        . . . f f . . . . . f . . e d 4 
        . . f f . . . . . f f . . e e 4 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . f f 
        . . . . b 4 4 4 b b . . . f . . 
        . . . b 4 4 b b b 4 b . f . . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 5 3 b f . . . 
        e 4 4 e 4 5 7 5 5 f 2 d b . . . 
        e e e e 5 f f 5 3 2 3 5 b . . . 
        e e e 5 f 5 5 3 5 5 5 7 d b . . 
        e e d 5 5 5 f 2 5 5 5 5 5 b . . 
        4 e d d 5 3 2 3 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . f f 4 e e e 4 e 4 . f e 3 d b 
        f f . e f f . e f . . f f 4 5 b 
        f . . . f f . . . . f f . e d 4 
        . . . f f . . . . . f . . e e 4 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . b 4 4 4 b . . . . . . 
        . . . . b 4 4 4 b b . . . f f f 
        . . . b 4 4 b b b 4 b . f f . . 
        . . b 4 4 b 4 5 f f d b f . . . 
        . b 4 4 e 4 5 f 5 5 2 b f . . . 
        e 4 4 e 4 5 7 5 5 5 2 d b . . . 
        e e e e 5 f f 5 2 2 2 5 b . . . 
        e e e 5 f 5 5 2 5 5 5 7 d b . . 
        e e d 5 5 5 5 2 5 5 5 5 5 b . . 
        4 e d d 5 2 2 2 5 7 5 3 2 3 b . 
        . 4 e d d 5 5 5 5 e 4 4 2 2 b . 
        . . f 4 e e e 4 e 4 . f e 3 d b 
        . f f e f f f e f . . f f 4 5 b 
        f f . . . f . . . . . f f e d 4 
        f . . . f f . . . . . f . e e 4 
        `],
    300,
    true
    )
    pause(1000)
    zz.setVelocity(-50, 0)
    animation.runImageAnimation(
    zz,
    [img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 3 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 3 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . f f . . b b b b . . . . . . 
        . f . f . . b 4 4 4 b . . . . . 
        . . . . f . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 2 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 2 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 . f . . f e . . f e . . f 
        4 d e . . f . . . . . f f . . . 
        4 e e . . f f . . . . . f f . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        f f . . . . b 4 4 4 b . . . . . 
        . . f . . . b b 4 4 4 b . . . . 
        . . . f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 3 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 f 5 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 f f 5 e e e e 
        . . b d 7 5 5 5 3 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 f 5 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f f . 
        b 5 4 f f . . f e . f f e . f f 
        4 d e . f f . . . . f f . . . f 
        4 e e . . f . . . . . f f . . . 
        `,img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        f f f . . . b b 4 4 4 b . . . . 
        . . f f . b 4 b b b 4 4 b . . . 
        . . . f b d f f 5 4 b 4 4 b . . 
        . . . f b 2 5 5 f 5 4 e 4 4 b . 
        . . . b d 2 5 5 5 7 5 4 e 4 4 e 
        . . . b 5 2 2 2 5 f f 5 e e e e 
        . . b d 7 5 5 5 2 5 5 f 5 e e e 
        . . b 5 5 5 5 5 2 5 5 5 5 d e e 
        . b 3 2 3 5 7 5 2 2 2 5 d d e 4 
        . b 2 2 4 4 e 5 5 5 5 d d e 4 . 
        b d 3 e f . 4 e 4 e e e 4 f . . 
        b 5 4 f f . . f e f f f e f f . 
        4 d e f f . . . . . f . . . f f 
        4 e e . f . . . . . f f . . . f 
        `],
    300,
    true
    )
    pause(1000)
})
