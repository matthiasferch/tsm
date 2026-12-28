import { expect } from 'chai'
import { rejects } from 'node:assert/strict'
import { Matrix2, Matrix3, Matrix4, Quaternion, Vector2, Vector3, Vector4 } from '../src/tsm'

describe('Math document decoding', () => {
  for (const [MathClass, componentCount] of [
    [Vector2, 2],
    [Vector3, 3],
    [Vector4, 4],
    [Quaternion, 4],
    [Matrix2, 4],
    [Matrix3, 9],
    [Matrix4, 16]
  ] as const) {
    it(`requires fixed finite Float32 components for ${MathClass.name}`, async () => {
      const definition = Array.from({ length: componentCount }, (_, index) => index + 0.25)
      const value = await MathClass.deserialize(definition)

      expect(Array.from(value)).to.deep.equal(definition)
      expect(value.serialize()).to.deep.equal(definition)

      for (const invalidDefinition of [
        null,
        {},
        '1,2,3',
        definition.slice(1),
        [...definition, 1],
        definition.map(() => NaN),
        definition.map(() => Infinity),
        definition.map(() => 1e100),
        definition.map(() => '1')
      ]) {
        await rejects(MathClass.deserialize(invalidDefinition), /finite Float32 components/)
      }
    })
  }
})
