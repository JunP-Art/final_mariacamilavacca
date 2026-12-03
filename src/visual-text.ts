import * as ecs from '@8thwall/ecs'

ecs.registerComponent({
  name: 'visual-text',
  add: () => {
    console.log('visual-text adjuntado')
  },
})
