import { expect } from 'chai'
import { Vector2, Vector3, Vector4 } from '../src/tsm'

interface VectorConstructor<Value> {
  new (values?: ArrayLike<number>): Value
  calculateSum(...vectors: Value[]): Value
  calculateDifference(...vectors: Value[]): Value
  calculateProduct(...vectors: Value[]): Value
  calculateDivision(...vectors: Value[]): Value
}

function testArithmetic<Value extends Float32Array>(Vector: VectorConstructor<Value>): void {
  const dimension = new Vector().length
  const first = new Vector([24, -30, 12, 48].slice(0, dimension))
  const second = new Vector([2, 3, -2, 4].slice(0, dimension))
  const third = new Vector([3, 2, 2, -3].slice(0, dimension))

  for (const [operation, expected, identity] of [
    [Vector.calculateSum, [29, -25, 12, 49], 0],
    [Vector.calculateDifference, [19, -35, 12, 47], 0],
    [Vector.calculateProduct, [144, -180, -48, -576], 1],
    [Vector.calculateDivision, [4, -5, -3, -4], 1]
  ] as const) {
    it(`${Vector.name}.${operation.name} combines components from left to right without changing inputs`, () => {
      const inputs = [first, second, third]
      const snapshots = inputs.map((vector) => [...vector])

      expect([...operation(...inputs)]).to.deep.equal(expected.slice(0, dimension))
      expect(inputs.map((vector) => [...vector])).to.deep.equal(snapshots)
      expect([...operation(first)]).to.deep.equal(snapshots[0])
      expect(operation(first).buffer).not.to.equal(first.buffer)
      expect([...operation()]).to.deep.equal(Array(dimension).fill(identity))
    })
  }
}

describe('Variadic vector arithmetic', () => {
  testArithmetic(Vector2)
  testArithmetic(Vector3)
  testArithmetic(Vector4)
})
