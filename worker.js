import { evaluate } from './engine.js'
self.onmessage = async ({ data }) => {
  try {
    self.postMessage(await evaluate(data))
  } catch (error) {
    self.postMessage({ error: error.message })
  }
}
