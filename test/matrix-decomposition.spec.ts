import { expect } from 'chai'
import { Matrix3, Matrix4, Quaternion, Vector3 } from '../src/tsm'

describe('Matrix4 decomposition', () => {
  const offset = new Vector3([5, -6, 7])
  const orientation = Quaternion.setFromEulerAngles(0.3, 0.4, 0.5)

  it('extracts the same rotation with or without a scale destination', () => {
    const scale = new Vector3([2, 3, 4])
    const transform = Matrix4.createTransform(offset, orientation, scale)
    const translation = new Vector3()
    const rotation = new Matrix3()
    const scaling = new Vector3()

    transform.decompose(translation, rotation)
    expect(rotation.equals(orientation.toMatrix3())).to.equal(true)
    transform.decompose(translation, rotation, scaling)
    expect(translation.equals(offset)).to.equal(true)
    expect(rotation.equals(orientation.toMatrix3())).to.equal(true)
    expect(scaling.equals(scale)).to.equal(true)
  })

  for (const components of [
    [2, 3, 4],
    [-2, 3, 4],
    [2, -3, 4],
    [2, 3, -4],
    [-2, -3, 4],
    [0, 3, 4],
    [2, 0, -4],
    [2, 3, 0],
    [2, 0, 0],
    [0, -3, 0],
    [0, 0, 4],
    [0, 0, 0]
  ]) {
    it(`round-trips scale [${components}] with a proper rotation`, () => {
      const transform = Matrix4.createTransform(offset, orientation, new Vector3(components))
      const translation = new Vector3()
      const rotation = new Matrix3()
      const scaling = new Vector3()

      transform.decompose(translation, rotation, scaling)

      expect(rotation.determinant).to.be.closeTo(1, 1e-6)
      expect(rotation.clone().transpose().multiply(rotation).equals(Matrix3.createIdentity())).to.equal(true)
      expect(Matrix4.createTransform(translation, rotation.toQuaternion(), scaling).equals(transform)).to.equal(true)
    })
  }
})
